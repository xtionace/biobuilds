<?php
declare(strict_types=1);

/**
 * Contact form endpoint for biobuildsystems.com (static Vite build + PHP on DreamHost).
 *
 * Accepts POST JSON, validates, rate-limits, and forwards to CONTACT_WEBHOOK_URL
 * with Authorization: Bearer <CONTACT_WEBHOOK_KEY> — same shape as christianjwallace.com.
 *
 * Secrets never appear in responses or logs.
 */

ini_set('display_errors', '0');
ini_set('log_errors', '1');
error_reporting(E_ALL);

// Fixed config path — never derived from request input.
const CONTACT_CONFIG_PATH_SUFFIX = '/biobuilds-contact-config.php';
const CONTACT_PRIVATE_DIR_SUFFIX = '/biobuilds-contact-private';

/** Easy to see / extend for local tests (override via config 'allowed_origins'). */
const CONTACT_DEFAULT_ALLOWED_ORIGINS = [
    'https://biobuildsystems.com',
    'https://www.biobuildsystems.com',
];

const CONTACT_MAX_BODY_BYTES = 10240; // 10 KB
const CONTACT_NAME_MAX = 100;
const CONTACT_EMAIL_MAX = 254;
const CONTACT_COMPANY_MAX = 120;
const CONTACT_MESSAGE_MAX = 5000;
const CONTACT_MIN_SUBMIT_MS = 3000;
const CONTACT_RATE_LIMIT_MAX = 5;
const CONTACT_RATE_LIMIT_GLOBAL_MAX = 30;
const CONTACT_RATE_LIMIT_WINDOW_SEC = 3600;
const CONTACT_CURL_TIMEOUT_SEC = 10;
const CONTACT_SOURCE = 'biobuildsystems.com/contact';

/**
 * Private state next to the config file: dirname(DOCUMENT_ROOT)/biobuilds-contact-private
 * (logs + rate-limit files). Never under the web root.
 */
function contact_private_base(): string
{
    $documentRoot = $_SERVER['DOCUMENT_ROOT'] ?? '';
    if (!is_string($documentRoot) || $documentRoot === '') {
        return '';
    }
    return dirname($documentRoot) . CONTACT_PRIVATE_DIR_SUFFIX;
}

function contact_ensure_dir(string $path): bool
{
    if ($path === '') {
        return false;
    }
    if (!is_dir($path)) {
        if (!@mkdir($path, 0700, true) && !is_dir($path)) {
            return false;
        }
    }
    // Always tighten mode on existing dirs too (e.g. pre-created 0755).
    @chmod($path, 0700);
    return is_dir($path) && is_writable($path);
}

$privateBase = contact_private_base();
$logDir = $privateBase !== '' ? ($privateBase . '/logs') : '';
if ($logDir !== '' && contact_ensure_dir($logDir)) {
    ini_set('error_log', $logDir . '/php-errors.log');
}

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');
header('Referrer-Policy: same-origin');

function contact_json(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_SLASHES);
    exit;
}

/** REMOTE_ADDR only — never trust X-Forwarded-For / X-Real-IP (spoofable). */
function contact_client_ip(): string
{
    $remote = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    return is_string($remote) && $remote !== '' ? $remote : 'unknown';
}

function contact_is_https(): bool
{
    $https = $_SERVER['HTTPS'] ?? '';
    if (is_string($https) && strtolower($https) !== 'off' && $https !== '' && $https !== '0') {
        return true;
    }
    $proto = $_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '';
    if (is_string($proto) && strtolower(trim(explode(',', $proto)[0])) === 'https') {
        return true;
    }
    return false;
}

function contact_strip_control_and_crlf(string $value): string
{
    // Remove CR/LF (header-injection style) and other C0 controls except tab.
    $cleaned = preg_replace('/[\x00-\x08\x0A-\x1F\x7F]/u', '', $value);
    return is_string($cleaned) ? $cleaned : '';
}

/**
 * Test-only: getenv('CONTACT_ALLOW_HTTP_WEBHOOK') === '1' permits http:// mock webhooks.
 * Never read from the config file — production config cannot enable this by accident.
 */
function contact_allow_http_webhook(): bool
{
    return getenv('CONTACT_ALLOW_HTTP_WEBHOOK') === '1';
}

function contact_webhook_url_allowed(string $url): bool
{
    $scheme = parse_url($url, PHP_URL_SCHEME);
    if (!is_string($scheme)) {
        return false;
    }
    $scheme = strtolower($scheme);
    if ($scheme === 'https') {
        return true;
    }
    return $scheme === 'http' && contact_allow_http_webhook();
}

function contact_load_config(): array
{
    $documentRoot = $_SERVER['DOCUMENT_ROOT'] ?? '';
    $config = [];

    if (is_string($documentRoot) && $documentRoot !== '') {
        $path = dirname($documentRoot) . CONTACT_CONFIG_PATH_SUFFIX;
        if (is_file($path) && is_readable($path)) {
            $loaded = include $path;
            if (is_array($loaded)) {
                $config = $loaded;
            }
        }
    }

    $url = '';
    $key = '';
    if (isset($config['CONTACT_WEBHOOK_URL']) && is_string($config['CONTACT_WEBHOOK_URL'])) {
        $url = trim($config['CONTACT_WEBHOOK_URL']);
    }
    if (isset($config['CONTACT_WEBHOOK_KEY']) && is_string($config['CONTACT_WEBHOOK_KEY'])) {
        $key = trim($config['CONTACT_WEBHOOK_KEY']);
    }

    if ($url === '') {
        $envUrl = getenv('CONTACT_WEBHOOK_URL');
        if (is_string($envUrl)) {
            $url = trim($envUrl);
        }
    }
    if ($key === '') {
        $envKey = getenv('CONTACT_WEBHOOK_KEY');
        if (is_string($envKey)) {
            $key = trim($envKey);
        }
    }

    $origins = CONTACT_DEFAULT_ALLOWED_ORIGINS;
    if (isset($config['allowed_origins']) && is_array($config['allowed_origins'])) {
        $fromConfig = [];
        foreach ($config['allowed_origins'] as $origin) {
            if (is_string($origin) && $origin !== '') {
                $fromConfig[] = $origin;
            }
        }
        if ($fromConfig !== []) {
            $origins = $fromConfig;
        }
    }

    return [
        'url' => $url,
        'key' => $key,
        'allowed_origins' => $origins,
    ];
}

function contact_origin_allowed(array $allowedOrigins): bool
{
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if (is_string($origin) && $origin !== '') {
        return in_array($origin, $allowedOrigins, true);
    }

    // Fallback: Referer scheme+host must match an allowed origin.
    $referer = $_SERVER['HTTP_REFERER'] ?? '';
    if (!is_string($referer) || $referer === '') {
        return false;
    }
    $parts = parse_url($referer);
    if (!is_array($parts) || !isset($parts['scheme'], $parts['host'])) {
        return false;
    }
    $refOrigin = $parts['scheme'] . '://' . $parts['host'];
    if (isset($parts['port'])) {
        $refOrigin .= ':' . $parts['port'];
    }
    return in_array($refOrigin, $allowedOrigins, true);
}

/**
 * Ensure the private ratelimit directory exists and is writable.
 * @return string|null Absolute ratelimit dir, or null if unavailable.
 */
function contact_ratelimit_dir(): ?string
{
    $base = contact_private_base();
    if ($base === '') {
        return null;
    }
    $dir = $base . '/ratelimit';
    if (!contact_ensure_dir($base) || !contact_ensure_dir($dir)) {
        return null;
    }
    return $dir;
}

/**
 * Consume one slot in a rate-limit bucket file.
 * @return 'ok'|'limited'|'unavailable'
 */
function contact_rate_bucket_consume(string $file, int $max): string
{
    $fh = @fopen($file, 'c+');
    if ($fh === false) {
        return 'unavailable';
    }

    try {
        if (!flock($fh, LOCK_EX)) {
            return 'unavailable';
        }

        $now = time();
        $windowStart = $now - CONTACT_RATE_LIMIT_WINDOW_SEC;
        $raw = stream_get_contents($fh);
        $hits = [];
        if (is_string($raw) && $raw !== '') {
            $decoded = json_decode($raw, true);
            if (is_array($decoded)) {
                foreach ($decoded as $stamp) {
                    if (is_int($stamp) && $stamp > $windowStart) {
                        $hits[] = $stamp;
                    } elseif (is_numeric($stamp) && (int) $stamp > $windowStart) {
                        $hits[] = (int) $stamp;
                    }
                }
            }
        }

        if (count($hits) >= $max) {
            rewind($fh);
            ftruncate($fh, 0);
            fwrite($fh, json_encode($hits, JSON_UNESCAPED_SLASHES));
            fflush($fh);
            flock($fh, LOCK_UN);
            return 'limited';
        }

        $hits[] = $now;
        rewind($fh);
        ftruncate($fh, 0);
        fwrite($fh, json_encode($hits, JSON_UNESCAPED_SLASHES));
        fflush($fh);
        flock($fh, LOCK_UN);
        return 'ok';
    } finally {
        fclose($fh);
    }
}

/** Per-IP limit (early, after field validation). @return 'ok'|'limited'|'unavailable' */
function contact_rate_limit_ip(string $ip): string
{
    $dir = contact_ratelimit_dir();
    if ($dir === null) {
        return 'unavailable';
    }
    return contact_rate_bucket_consume(
        $dir . '/ip-' . hash('sha256', $ip) . '.json',
        CONTACT_RATE_LIMIT_MAX
    );
}

/**
 * Global cap — only call AFTER validation + config/URL checks pass
 * (so bad origin / non-https / missing config cannot exhaust it).
 * @return 'ok'|'limited'|'unavailable'
 */
function contact_rate_limit_global(): string
{
    $dir = contact_ratelimit_dir();
    if ($dir === null) {
        return 'unavailable';
    }
    return contact_rate_bucket_consume($dir . '/global.json', CONTACT_RATE_LIMIT_GLOBAL_MAX);
}

function contact_rate_limit_respond(string $result): void
{
    if ($result === 'ok') {
        return;
    }
    if ($result === 'unavailable') {
        contact_json(503, ['ok' => false, 'error' => 'not configured']);
    }
    contact_json(429, ['ok' => false, 'error' => 'Too many messages. Please try again later.']);
}

// --- Method ---
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method !== 'POST') {
    header('Allow: POST');
    contact_json(405, ['ok' => false, 'error' => 'Method not allowed.']);
}

// --- HTTPS (use X-Forwarded-Proto under php -S / reverse proxies) ---
if (!contact_is_https()) {
    contact_json(403, ['ok' => false, 'error' => 'HTTPS required.']);
}

$config = contact_load_config();

if (!contact_origin_allowed($config['allowed_origins'])) {
    contact_json(403, ['ok' => false, 'error' => 'Forbidden.']);
}

// --- Body size + JSON ---
$contentLength = isset($_SERVER['CONTENT_LENGTH']) ? (int) $_SERVER['CONTENT_LENGTH'] : 0;
if ($contentLength > CONTACT_MAX_BODY_BYTES) {
    contact_json(413, ['ok' => false, 'error' => 'Request too large.']);
}

$raw = file_get_contents('php://input', false, null, 0, CONTACT_MAX_BODY_BYTES + 1);
if (!is_string($raw) || $raw === '') {
    contact_json(400, ['ok' => false, 'error' => 'Invalid request.']);
}
if (strlen($raw) > CONTACT_MAX_BODY_BYTES) {
    contact_json(413, ['ok' => false, 'error' => 'Request too large.']);
}

$data = json_decode($raw, true);
if (!is_array($data) || json_last_error() !== JSON_ERROR_NONE) {
    contact_json(400, ['ok' => false, 'error' => 'Invalid request.']);
}

// --- Honeypot ---
$website = isset($data['website']) && is_string($data['website']) ? trim($data['website']) : '';
if ($website !== '') {
    contact_json(400, ['ok' => false, 'error' => 'Unable to send message.']);
}

// --- Fields ---
$nameRaw = isset($data['name']) && is_string($data['name']) ? $data['name'] : '';
$emailRaw = isset($data['email']) && is_string($data['email']) ? $data['email'] : '';
$companyRaw = isset($data['company']) && is_string($data['company']) ? $data['company'] : '';
$messageRaw = isset($data['message']) && is_string($data['message']) ? $data['message'] : '';

$name = trim(contact_strip_control_and_crlf($nameRaw));
$email = trim(contact_strip_control_and_crlf($emailRaw));
$company = trim(contact_strip_control_and_crlf($companyRaw));
$message = trim($messageRaw);
// Message may contain newlines; strip other C0 controls.
$messageClean = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $message);
$message = is_string($messageClean) ? trim($messageClean) : '';

$startedAt = isset($data['startedAt']) && is_numeric($data['startedAt'])
    ? (float) $data['startedAt']
    : NAN;

if ($name === '' || strlen($name) > CONTACT_NAME_MAX) {
    contact_json(400, ['ok' => false, 'error' => 'Please add your name.']);
}
if ($email === '' || strlen($email) > CONTACT_EMAIL_MAX || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    contact_json(400, ['ok' => false, 'error' => 'Please enter a valid email.']);
}
if (strlen($company) > CONTACT_COMPANY_MAX) {
    contact_json(400, ['ok' => false, 'error' => 'Company name is too long.']);
}
if ($message === '' || strlen($message) > CONTACT_MESSAGE_MAX) {
    contact_json(400, ['ok' => false, 'error' => 'Please add a message.']);
}
if (!is_finite($startedAt)) {
    contact_json(400, ['ok' => false, 'error' => 'Unable to send message.']);
}

$nowMs = (int) round(microtime(true) * 1000);
if (($nowMs - (int) $startedAt) < CONTACT_MIN_SUBMIT_MS) {
    contact_json(400, ['ok' => false, 'error' => 'Please wait a moment and try again.']);
}

$ip = contact_client_ip();
contact_rate_limit_respond(contact_rate_limit_ip($ip));

if ($config['url'] === '' || $config['key'] === '') {
    // Fail closed — never log the key.
    error_log('[contact] webhook config missing (url or key unset)');
    contact_json(503, ['ok' => false, 'error' => 'not configured']);
}

if (!contact_webhook_url_allowed($config['url'])) {
    error_log('[contact] webhook URL rejected (https required unless CONTACT_ALLOW_HTTP_WEBHOOK=1)');
    contact_json(503, ['ok' => false, 'error' => 'not configured']);
}

// Global cap only after validation + config/URL pass (not on bad origin / https / config).
contact_rate_limit_respond(contact_rate_limit_global());

$receivedAt = gmdate('c');
$payload = [
    'source' => CONTACT_SOURCE,
    'name' => $name,
    'email' => $email,
    'company' => $company,
    'message' => $message,
    'receivedAt' => $receivedAt,
];

$payloadJson = json_encode($payload, JSON_UNESCAPED_SLASHES);
if ($payloadJson === false) {
    contact_json(500, ['ok' => false, 'error' => 'Unable to send message.']);
}

$ch = curl_init($config['url']);
if ($ch === false) {
    contact_json(502, ['ok' => false, 'error' => 'Delivery failed.']);
}

$curlProtocols = CURLPROTO_HTTPS;
if (contact_allow_http_webhook()) {
    $curlProtocols = CURLPROTO_HTTPS | CURLPROTO_HTTP;
}

curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/json',
        'Authorization: Bearer ' . $config['key'],
    ],
    CURLOPT_POSTFIELDS => $payloadJson,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => CONTACT_CURL_TIMEOUT_SEC,
    CURLOPT_CONNECTTIMEOUT => CONTACT_CURL_TIMEOUT_SEC,
    CURLOPT_SSL_VERIFYPEER => true,
    CURLOPT_SSL_VERIFYHOST => 2,
    CURLOPT_FOLLOWLOCATION => false,
    CURLOPT_PROTOCOLS => $curlProtocols,
    CURLOPT_REDIR_PROTOCOLS => 0,
]);

$responseBody = curl_exec($ch);
$curlErrno = curl_errno($ch);
$httpStatus = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

// Never log Authorization or the key.
if ($curlErrno !== 0 || $responseBody === false) {
    error_log('[contact] webhook transport error code=' . $curlErrno);
    contact_json(502, ['ok' => false, 'error' => 'Delivery failed.']);
}

if ($httpStatus < 200 || $httpStatus > 299) {
    error_log('[contact] webhook non-2xx status=' . $httpStatus);
    contact_json(502, ['ok' => false, 'error' => 'Delivery failed.']);
}

contact_json(200, ['ok' => true]);
