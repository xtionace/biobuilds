#!/usr/bin/env bash
# Local php -S smoke tests for public/api/contact.php
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TMP="${TMPDIR:-/tmp}/biobuilds-contact-php-test-$$"
DOCROOT="$TMP/docroot"
PARENT="$TMP/parent"
LOG="$TMP/results.txt"
MOCK_OK_PORT=8765
MOCK_DOWN_PORT=8766
PHP_PORT=8767

cleanup() {
  if [[ -n "${PHP_PID:-}" ]]; then kill "$PHP_PID" 2>/dev/null || true; fi
  if [[ -n "${OK_PID:-}" ]]; then kill "$OK_PID" 2>/dev/null || true; fi
  if [[ -n "${DOWN_PID:-}" ]]; then kill "$DOWN_PID" 2>/dev/null || true; fi
  rm -rf "$TMP"
}
trap cleanup EXIT

rm -rf "$TMP"
mkdir -p "$DOCROOT/api" "$PARENT" "$TMP/mock"

cp "$ROOT/public/api/contact.php" "$DOCROOT/api/contact.php"

# Mock webhook that returns 200 and echoes auth presence (never the key value in our asserts)
cat > "$TMP/mock/ok.php" <<'PHP'
<?php
header('Content-Type: application/json');
$headers = function_exists('getallheaders') ? getallheaders() : [];
$auth = $headers['Authorization'] ?? $headers['authorization'] ?? '';
$raw = file_get_contents('php://input');
file_put_contents(sys_get_temp_dir() . '/biobuilds-mock-ok-last.json', $raw);
http_response_code(200);
echo json_encode(['received' => true, 'hasBearer' => str_starts_with($auth, 'Bearer ')]);
PHP

cat > "$TMP/mock/down.php" <<'PHP'
<?php
http_response_code(500);
header('Content-Type: application/json');
echo '{"ok":false}';
PHP

# php built-in server routers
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

# Default config pointing at healthy mock; allowed_origins includes test origin
cat > "$PARENT/biobuilds-contact-config.php" <<PHP
<?php
declare(strict_types=1);
return [
    'CONTACT_WEBHOOK_URL' => 'http://127.0.0.1:$MOCK_OK_PORT/',
    'CONTACT_WEBHOOK_KEY' => 'test-secret-key-do-not-leak',
    'allowed_origins' => [
        'https://biobuildsystems.com',
        'https://www.biobuildsystems.com',
        'https://biobuildsystems.com',
    ],
];
PHP

# DOCUMENT_ROOT for php -S is the -t path; dirname => PARENT when we nest
# Use a wrapper so DOCUMENT_ROOT's parent is $PARENT
rm -rf "$PARENT/site"
mkdir -p "$PARENT/site/api"
cp "$DOCROOT/api/contact.php" "$PARENT/site/api/contact.php"

php -S "127.0.0.1:$PHP_PORT" -t "$PARENT/site" >/dev/null 2>&1 &
PHP_PID=$!
sleep 0.4

ORIGIN='https://biobuildsystems.com'
BASE="http://127.0.0.1:$PHP_PORT/api/contact.php"
STARTED=$(($(date +%s%3N) - 5000))

pass=0
fail=0

run_case() {
  local name="$1"
  local expect_code="$2"
  shift 2
  local out code body
  out=$(curl -sS -D - "$@" -o "$TMP/body.json" -w "\n%{http_code}" "$BASE" || true)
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
  local extra="${3:-}"
  printf '{"name":"%s","email":"%s","company":"Acme","message":"Hello from tests","website":"","startedAt":%s%s}' \
    "$name" "$email" "$STARTED" "$extra"
}

echo "BioBuilds contact.php php -S tests" | tee "$LOG"
echo "TMP=$TMP" | tee -a "$LOG"
echo | tee -a "$LOG"

# 1) GET -> 405
run_case "GET returns 405" 405 -X GET "${common_headers[@]}"

# 2) success 2xx -> ok:true
run_case "success (webhook 2xx -> ok:true)" 200 -X POST "${common_headers[@]}" --data "$(valid_json)"

# Assert webhook payload shape (no key in body file)
if [[ -f "$(php -r 'echo sys_get_temp_dir();')/biobuilds-mock-ok-last.json" ]]; then
  payload=$(cat "$(php -r 'echo sys_get_temp_dir();')/biobuilds-mock-ok-last.json")
  echo "webhook_payload=$payload" | tee -a "$LOG"
  if echo "$payload" | grep -q 'biobuildsystems.com/contact' \
    && echo "$payload" | grep -q '"name"' \
    && ! echo "$payload" | grep -qi 'test-secret-key'; then
    echo "webhook payload shape OK" | tee -a "$LOG"
  else
    echo "FAIL: webhook payload shape" | tee -a "$LOG"
    fail=$((fail + 1))
  fi
fi

# 3) webhook down -> 502
cat > "$PARENT/biobuilds-contact-config.php" <<PHP
<?php
declare(strict_types=1);
return [
    'CONTACT_WEBHOOK_URL' => 'http://127.0.0.1:$MOCK_DOWN_PORT/',
    'CONTACT_WEBHOOK_KEY' => 'test-secret-key-do-not-leak',
    'allowed_origins' => ['https://biobuildsystems.com','https://www.biobuildsystems.com'],
];
PHP
# clear rate limit for this IP between clusters
rm -rf "$(php -r 'echo sys_get_temp_dir();')/biobuilds-contact-ratelimit" || true
run_case "webhook down -> 502" 502 -X POST "${common_headers[@]}" --data "$(valid_json "Down User" "down@example.com")"

# 4) config missing -> 503
rm -f "$PARENT/biobuilds-contact-config.php"
unset CONTACT_WEBHOOK_URL CONTACT_WEBHOOK_KEY || true
rm -rf "$(php -r 'echo sys_get_temp_dir();')/biobuilds-contact-ratelimit" || true
run_case "config missing -> 503" 503 -X POST "${common_headers[@]}" --data "$(valid_json "Cfg User" "cfg@example.com")"

# restore healthy config for remaining cases
cat > "$PARENT/biobuilds-contact-config.php" <<PHP
<?php
declare(strict_types=1);
return [
    'CONTACT_WEBHOOK_URL' => 'http://127.0.0.1:$MOCK_OK_PORT/',
    'CONTACT_WEBHOOK_KEY' => 'test-secret-key-do-not-leak',
    'allowed_origins' => ['https://biobuildsystems.com','https://www.biobuildsystems.com'],
];
PHP
rm -rf "$(php -r 'echo sys_get_temp_dir();')/biobuilds-contact-ratelimit" || true

# 5) honeypot
run_case "honeypot filled -> 400" 400 -X POST "${common_headers[@]}" \
  --data '{"name":"Bot","email":"bot@example.com","company":"","message":"spam","website":"http://spam.example","startedAt":'"$STARTED"'}'

# 6) bad email
run_case "bad email -> 400" 400 -X POST "${common_headers[@]}" \
  --data '{"name":"A","email":"not-an-email","company":"","message":"Hi","website":"","startedAt":'"$STARTED"'}'

# 7) oversize body -> 413
oversize=$(python3 - <<'PY'
print('{"name":"A","email":"a@b.co","company":"","message":"' + ('x'*12000) + '","website":"","startedAt":1}')
PY
)
run_case "oversize body -> 413" 413 -X POST "${common_headers[@]}" --data "$oversize"

# 8) bad Origin -> 403
run_case "bad Origin -> 403" 403 -X POST \
  -H "Content-Type: application/json" \
  -H "Origin: https://evil.example" \
  -H "X-Forwarded-Proto: https" \
  --data "$(valid_json "Origin User" "origin@example.com")"

# 9) CRLF in name — stripped then accepted if remaining name valid; ensure no echo of raw CR
# After strip, "Evil\r\nInjected" becomes "EvilInjected" which is valid — expect 200
# Also test that a name that is ONLY controls becomes empty -> 400
run_case "CRLF-only name -> 400" 400 -X POST "${common_headers[@]}" \
  --data $'{"name":"\\r\\n\\r\\n","email":"crlf@example.com","company":"","message":"Hi","website":"","startedAt":'"$STARTED"'}'

# Explicit JSON with embedded CR/LF sequences in name (should strip, succeed)
run_case "CRLF in name stripped -> 200" 200 -X POST "${common_headers[@]}" \
  --data '{"name":"Eve\r\nInjected","email":"crlf2@example.com","company":"Co\r\nX","message":"Hi","website":"","startedAt":'"$STARTED"'}'

# 10) HTTPS required without X-Forwarded-Proto / HTTPS -> 403
run_case "HTTP without forwarded proto -> 403" 403 -X POST \
  -H "Content-Type: application/json" \
  -H "Origin: $ORIGIN" \
  --data "$(valid_json "Http User" "http@example.com")"

# 11) rate limit — 5 ok then 429 (fresh bucket)
rm -rf "$(php -r 'echo sys_get_temp_dir();')/biobuilds-contact-ratelimit" || true
for i in 1 2 3 4 5; do
  curl -sS -o /dev/null -w "%{http_code}\n" -X POST "${common_headers[@]}" \
    --data "$(valid_json "Rate$i" "rate$i@example.com")" "$BASE" | tee -a "$LOG" >/dev/null
done
run_case "rate limit 6th -> 429" 429 -X POST "${common_headers[@]}" \
  --data "$(valid_json "Rate6" "rate6@example.com")"

# Ensure secret never appeared in any response body we captured
if grep -R "test-secret-key-do-not-leak" "$LOG" "$TMP/body.json" 2>/dev/null; then
  echo "FAIL: secret leaked into log/response" | tee -a "$LOG"
  fail=$((fail + 1))
else
  echo "secret not present in client-visible output" | tee -a "$LOG"
fi

echo | tee -a "$LOG"
echo "RESULT pass=$pass fail=$fail" | tee -a "$LOG"

# Copy log next to repo for PR inclusion
cp "$LOG" "$ROOT/scripts/contact-php-test-output.txt"
if [[ "$fail" -ne 0 ]]; then
  exit 1
fi
