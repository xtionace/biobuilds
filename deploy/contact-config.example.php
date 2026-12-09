<?php
/**
 * Example DreamHost contact webhook config.
 *
 * Place the real file OUTSIDE the web root at:
 *   dirname(DOCUMENT_ROOT) . '/biobuilds-contact-config.php'
 *
 * Example: if DOCUMENT_ROOT is /home/<account>/biobuildsystems.com,
 * the config file is /home/<account>/biobuilds-contact-config.php
 *
 * Runtime state (rate limits + error logs) is created next to it at:
 *   dirname(DOCUMENT_ROOT) . '/biobuilds-contact-private/'  (0700)
 *
 * Permissions: chmod 640 (or 600), owned by the site user. Not world-readable.
 * Do not commit the real file. Do not put it under public/ or the site docroot.
 *
 * CONTACT_WEBHOOK_URL must be https:// in production.
 * Env fallbacks (optional): CONTACT_WEBHOOK_URL, CONTACT_WEBHOOK_KEY
 * Test-only (never put in this file): CONTACT_ALLOW_HTTP_WEBHOOK=1 for php -S http mocks
 */
declare(strict_types=1);

return [
    'CONTACT_WEBHOOK_URL' => 'https://example.com/hooks/contact',
    'CONTACT_WEBHOOK_KEY' => 'replace-with-real-bearer-token',

    // Optional override for local/php -S tests. Production defaults are apex + www.
    // 'allowed_origins' => [
    //     'https://biobuildsystems.com',
    //     'https://www.biobuildsystems.com',
    // ],
];
