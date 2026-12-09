#!/usr/bin/env bash
# Local php -S smoke tests for public/api/contact.php
# Uses a per-run temp tree so rate-limit/log state never bleeds across runs.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TMP="${TMPDIR:-/tmp}/biobuilds-contact-php-test-$$"
PARENT="$TMP/parent"
STATE_DIR="$PARENT/biobuilds-contact-private"
MOCK_PAYLOAD="$TMP/mock-ok-last.json"
LOG="$TMP/results.txt"
MOCK_OK_PORT=8765
MOCK_DOWN_PORT=8766
PHP_PORT=8767
PHP_STRICT_PORT=8768

cleanup() {
  if [[ -n "${PHP_PID:-}" ]]; then kill "$PHP_PID" 2>/dev/null || true; fi
  if [[ -n "${PHP_STRICT_PID:-}" ]]; then kill "$PHP_STRICT_PID" 2>/dev/null || true; fi
  if [[ -n "${OK_PID:-}" ]]; then kill "$OK_PID" 2>/dev/null || true; fi
  if [[ -n "${DOWN_PID:-}" ]]; then kill "$DOWN_PID" 2>/dev/null || true; fi
  rm -rf "$TMP"
}
trap cleanup EXIT

rm -rf "$TMP"
mkdir -p "$PARENT/site/api" "$TMP/mock"
cp "$ROOT/public/api/contact.php" "$PARENT/site/api/contact.php"

clear_state() {
  rm -rf "$STATE_DIR"
}

write_config() {
  local url="$1"
  cat > "$PARENT/biobuilds-contact-config.php" <<PHP
<?php
declare(strict_types=1);
return [
    'CONTACT_WEBHOOK_URL' => '$url',
    'CONTACT_WEBHOOK_KEY' => 'test-secret-key-do-not-leak',
    'allowed_origins' => [
        'https://biobuildsystems.com',
        'https://www.biobuildsystems.com',
    ],
];
PHP
}

# Mock webhook (http) — only reachable when CONTACT_ALLOW_HTTP_WEBHOOK=1 on the contact server
cat > "$TMP/mock/ok.php" <<PHP
<?php
header('Content-Type: application/json');
\$headers = function_exists('getallheaders') ? getallheaders() : [];
\$auth = \$headers['Authorization'] ?? \$headers['authorization'] ?? '';
\$raw = file_get_contents('php://input');
file_put_contents('$MOCK_PAYLOAD', \$raw);
http_response_code(200);
echo json_encode(['received' => true, 'hasBearer' => str_starts_with(\$auth, 'Bearer ')]);
PHP

cat > "$TMP/mock/down.php" <<'PHP'
<?php
http_response_code(500);
header('Content-Type: application/json');
echo '{"ok":false}';
PHP

cat > "$TMP/mock/ok-router.php" <<'PHP'
<?php
require __DIR__ . '/ok.php';
PHP
cat > "$TMP/mock/down-router.php" <<'PHP'
<?php
require __DIR__ . '/down.php';
PHP

php -S "127.0.0.1:$MOCK_OK_PORT" -t "$TMP/mock" "$TMP/mock/ok-router.php" >/dev/null 2>&1 &
OK_PID=$!
php -S "127.0.0.1:$MOCK_DOWN_PORT" -t "$TMP/mock" "$TMP/mock/down-router.php" >/dev/null 2>&1 &
DOWN_PID=$!

write_config "http://127.0.0.1:$MOCK_OK_PORT/"

# Main contact server: allow http mocks via env (never via config file)
CONTACT_ALLOW_HTTP_WEBHOOK=1 php -S "127.0.0.1:$PHP_PORT" -t "$PARENT/site" >/dev/null 2>&1 &
PHP_PID=$!

# Strict server: same tree, but NO http-webhook flag (production-like)
php -S "127.0.0.1:$PHP_STRICT_PORT" -t "$PARENT/site" >/dev/null 2>&1 &
PHP_STRICT_PID=$!
sleep 0.4

ORIGIN='https://biobuildsystems.com'
BASE="http://127.0.0.1:$PHP_PORT/api/contact.php"
STRICT_BASE="http://127.0.0.1:$PHP_STRICT_PORT/api/contact.php"
STARTED=$(($(date +%s%3N) - 5000))

pass=0
fail=0

run_case() {
  local name="$1"
  local expect_code="$2"
  local url="$3"
  shift 3
  local out code body
  out=$(curl -sS -D - "$@" -o "$TMP/body.json" -w "\n%{http_code}" "$url" || true)
  code=$(printf '%s' "$out" | tail -n1)
  body=$(cat "$TMP/body.json" 2>/dev/null || true)
  {
    echo "=== $name ==="
    echo "expected_http=$expect_code actual_http=$code"
    echo "body=$body"
    echo
  } | tee -a "$LOG"
  if [[ "$code" == "$expect_code" ]]; then
    pass=$((pass + 1))
  else
    fail=$((fail + 1))
    echo "FAIL: $name (expected $expect_code got $code)" | tee -a "$LOG"
  fi
}

common_headers=(-H "Content-Type: application/json" -H "Origin: $ORIGIN" -H "X-Forwarded-Proto: https")

valid_json() {
  local name="${1:-Test User}"
  local email="${2:-tester@example.com}"
  printf '{"name":"%s","email":"%s","company":"Acme","message":"Hello from tests","website":"","startedAt":%s}' \
    "$name" "$email" "$STARTED"
}

echo "BioBuilds contact.php php -S tests" | tee "$LOG"
echo "TMP=$TMP" | tee -a "$LOG"
echo "STATE_DIR=$STATE_DIR" | tee -a "$LOG"
echo | tee -a "$LOG"

clear_state

# 1) GET -> 405
run_case "GET returns 405" 405 "$BASE" -X GET "${common_headers[@]}"

# 2) success 2xx -> ok:true
run_case "success (webhook 2xx -> ok:true)" 200 "$BASE" -X POST "${common_headers[@]}" --data "$(valid_json)"

if [[ -f "$MOCK_PAYLOAD" ]]; then
  payload=$(cat "$MOCK_PAYLOAD")
  echo "webhook_payload=$payload" | tee -a "$LOG"
  if echo "$payload" | grep -q 'biobuildsystems.com/contact' \
    && echo "$payload" | grep -q '"name"' \
    && ! echo "$payload" | grep -qi 'test-secret-key'; then
    echo "webhook payload shape OK" | tee -a "$LOG"
  else
    echo "FAIL: webhook payload shape" | tee -a "$LOG"
    fail=$((fail + 1))
  fi
else
  echo "FAIL: missing mock webhook payload file" | tee -a "$LOG"
  fail=$((fail + 1))
fi

# 3) webhook down -> 502
write_config "http://127.0.0.1:$MOCK_DOWN_PORT/"
clear_state
run_case "webhook down -> 502" 502 "$BASE" -X POST "${common_headers[@]}" --data "$(valid_json "Down User" "down@example.com")"

# 4) config missing -> 503
rm -f "$PARENT/biobuilds-contact-config.php"
unset CONTACT_WEBHOOK_URL CONTACT_WEBHOOK_KEY || true
clear_state
run_case "config missing -> 503" 503 "$BASE" -X POST "${common_headers[@]}" --data "$(valid_json "Cfg User" "cfg@example.com")"

# restore healthy http mock config for remaining allow-http cases
write_config "http://127.0.0.1:$MOCK_OK_PORT/"
clear_state

# 5) honeypot
run_case "honeypot filled -> 400" 400 "$BASE" -X POST "${common_headers[@]}" \
  --data '{"name":"Bot","email":"bot@example.com","company":"","message":"spam","website":"http://spam.example","startedAt":'"$STARTED"'}'

# 6) bad email
run_case "bad email -> 400" 400 "$BASE" -X POST "${common_headers[@]}" \
  --data '{"name":"A","email":"not-an-email","company":"","message":"Hi","website":"","startedAt":'"$STARTED"'}'

# 7) oversize body -> 413
oversize=$(python3 - <<'PY'
print('{"name":"A","email":"a@b.co","company":"","message":"' + ('x'*12000) + '","website":"","startedAt":1}')
PY
)
run_case "oversize body -> 413" 413 "$BASE" -X POST "${common_headers[@]}" --data "$oversize"

# 8) bad Origin -> 403
run_case "bad Origin -> 403" 403 "$BASE" -X POST \
  -H "Content-Type: application/json" \
  -H "Origin: https://evil.example" \
  -H "X-Forwarded-Proto: https" \
  --data "$(valid_json "Origin User" "origin@example.com")"

# 9) CRLF
run_case "CRLF-only name -> 400" 400 "$BASE" -X POST "${common_headers[@]}" \
  --data $'{"name":"\\r\\n\\r\\n","email":"crlf@example.com","company":"","message":"Hi","website":"","startedAt":'"$STARTED"'}'

run_case "CRLF in name stripped -> 200" 200 "$BASE" -X POST "${common_headers[@]}" \
  --data '{"name":"Eve\r\nInjected","email":"crlf2@example.com","company":"Co\r\nX","message":"Hi","website":"","startedAt":'"$STARTED"'}'

# 10) HTTPS required without X-Forwarded-Proto / HTTPS -> 403
run_case "HTTP without forwarded proto -> 403" 403 "$BASE" -X POST \
  -H "Content-Type: application/json" \
  -H "Origin: $ORIGIN" \
  --data "$(valid_json "Http User" "http@example.com")"

# 11) rate limit — 5 ok then 429 (fresh bucket in per-run state dir)
clear_state
for i in 1 2 3 4 5; do
  curl -sS -o /dev/null -w "%{http_code}\n" -X POST "${common_headers[@]}" \
    --data "$(valid_json "Rate$i" "rate$i@example.com")" "$BASE" | tee -a "$LOG" >/dev/null
done
run_case "rate limit 6th -> 429" 429 "$BASE" -X POST "${common_headers[@]}" \
  --data "$(valid_json "Rate6" "rate6@example.com")"

# 12) X-Forwarded-For spoofing must NOT bypass (still REMOTE_ADDR keyed) -> 429
run_case "X-Forwarded-For spoof still 429" 429 "$BASE" -X POST \
  -H "Content-Type: application/json" \
  -H "Origin: $ORIGIN" \
  -H "X-Forwarded-Proto: https" \
  -H "X-Forwarded-For: 203.0.113.$((RANDOM % 200 + 1))" \
  --data "$(valid_json "Spoof User" "spoof@example.com")"

# 13) http webhook refused without CONTACT_ALLOW_HTTP_WEBHOOK (strict server)
write_config "http://127.0.0.1:$MOCK_OK_PORT/"
clear_state
run_case "http webhook URL refused -> 503" 503 "$STRICT_BASE" -X POST "${common_headers[@]}" \
  --data "$(valid_json "Strict User" "strict@example.com")"

# 14) Invalid / bad-origin / non-https / missing-config must NOT consume global bucket
write_config "http://127.0.0.1:$MOCK_OK_PORT/"
clear_state
mkdir -p "$STATE_DIR/ratelimit"
# Seed global at cap so a mistaken consume would block a later valid request
python3 - <<PY
import json, time, pathlib
path = pathlib.Path("$STATE_DIR/ratelimit/global.json")
now = int(time.time())
path.write_text(json.dumps([now] * 30))
PY
global_before=$(cat "$STATE_DIR/ratelimit/global.json")

# bad origin
curl -sS -o /dev/null -X POST \
  -H "Content-Type: application/json" \
  -H "Origin: https://evil.example" \
  -H "X-Forwarded-Proto: https" \
  --data "$(valid_json "NoGlobal1" "ng1@example.com")" "$BASE" >/dev/null || true
# non-https
curl -sS -o /dev/null -X POST \
  -H "Content-Type: application/json" \
  -H "Origin: $ORIGIN" \
  --data "$(valid_json "NoGlobal2" "ng2@example.com")" "$BASE" >/dev/null || true
# invalid email (fails field validation)
curl -sS -o /dev/null -X POST "${common_headers[@]}" \
  --data '{"name":"X","email":"bad","company":"","message":"Hi","website":"","startedAt":'"$STARTED"'}' \
  "$BASE" >/dev/null || true
# missing config
rm -f "$PARENT/biobuilds-contact-config.php"
curl -sS -o /dev/null -X POST "${common_headers[@]}" \
  --data "$(valid_json "NoGlobal3" "ng3@example.com")" "$BASE" >/dev/null || true

global_after=$(cat "$STATE_DIR/ratelimit/global.json")
{
  echo "=== global bucket untouched by invalid requests ==="
  echo "before=$global_before"
  echo "after=$global_after"
  echo
} | tee -a "$LOG"
if [[ "$global_before" == "$global_after" ]]; then
  pass=$((pass + 1))
  echo "global bucket unchanged OK" | tee -a "$LOG"
else
  fail=$((fail + 1))
  echo "FAIL: global bucket changed after invalid requests" | tee -a "$LOG"
fi

# Restore config; with global still at 30, a fully-valid request should hit global 429
write_config "http://127.0.0.1:$MOCK_OK_PORT/"
# Clear per-IP so we isolate global
rm -f "$STATE_DIR/ratelimit"/ip-*.json
run_case "global cap after validation -> 429" 429 "$BASE" -X POST "${common_headers[@]}" \
  --data "$(valid_json "GlobalCap" "gcap@example.com")"

# 15) Unwritable / blocked private state -> 503 (not 429)
# A file at the ratelimit path blocks mkdir; ensure_dir fails closed.
write_config "http://127.0.0.1:$MOCK_OK_PORT/"
clear_state
mkdir -p "$STATE_DIR"
touch "$STATE_DIR/ratelimit"
run_case "unwritable state dir -> 503" 503 "$BASE" -X POST "${common_headers[@]}" \
  --data "$(valid_json "State User" "state@example.com")"
clear_state

# 16) Pre-existing 0755 private dir becomes 0700
write_config "http://127.0.0.1:$MOCK_OK_PORT/"
clear_state
mkdir -p "$STATE_DIR" "$STATE_DIR/ratelimit" "$STATE_DIR/logs"
chmod 0755 "$STATE_DIR" "$STATE_DIR/ratelimit" "$STATE_DIR/logs"
run_case "0755 private dir request succeeds" 200 "$BASE" -X POST "${common_headers[@]}" \
  --data "$(valid_json "Chmod User" "chmod@example.com")"
mode=$(stat -c '%a' "$STATE_DIR" 2>/dev/null || stat -f '%OLp' "$STATE_DIR")
rl_mode=$(stat -c '%a' "$STATE_DIR/ratelimit" 2>/dev/null || stat -f '%OLp' "$STATE_DIR/ratelimit")
{
  echo "=== private dir mode after request ==="
  echo "STATE_DIR mode=$mode ratelimit mode=$rl_mode"
  echo
} | tee -a "$LOG"
if [[ "$mode" == "700" && "$rl_mode" == "700" ]]; then
  pass=$((pass + 1))
  echo "chmod 0700 OK" | tee -a "$LOG"
else
  fail=$((fail + 1))
  echo "FAIL: expected 0700 got state=$mode ratelimit=$rl_mode" | tee -a "$LOG"
fi

# Ensure secret never appeared in any response body we captured
if grep -R "test-secret-key-do-not-leak" "$LOG" "$TMP/body.json" 2>/dev/null; then
  echo "FAIL: secret leaked into log/response" | tee -a "$LOG"
  fail=$((fail + 1))
else
  echo "secret not present in client-visible output" | tee -a "$LOG"
fi

echo | tee -a "$LOG"
echo "RESULT pass=$pass fail=$fail" | tee -a "$LOG"

cp "$LOG" "$ROOT/scripts/contact-php-test-output.txt"
if [[ "$fail" -ne 0 ]]; then
  exit 1
fi
