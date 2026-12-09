<?php
/**
 * Example DreamHost contact webhook config.
 *
 * Place the real file OUTSIDE the web root at:
 *   dirname(DOCUMENT_ROOT) . '/biobuilds-contact-config.php'
 * e.g. /home/xtionace/biobuilds-contact-config.php
 * when DOCUMENT_ROOT is /home/xtionace/biobuildsystems.com
 *
 * Permissions: chmod 640 (or 600), owned by the site user. Not world-readable.
 * Do not commit the real file. Do not put it under public/ or the site docroot.
 *
 * Env fallbacks (optional): CONTACT_WEBHOOK_URL, CONTACT_WEBHOOK_KEY
 */
declare(strict_types=1);

return [
    'CONTACT_WEBHOOK_URL' => 'https://example.com/hooks/contact',
    'CONTACT_WEBHOOK_KEY' => 'replace-with-real-bearer-token',

    // Optional override for local/php -S tests. Production defaults are apex + www.
    // 'allowed_origins' => [
    //     'https://biobuildsystems.com',
    //     'https://www.biobuildsystems.com',
    //     'http://127.0.0.1:8080',
    // ],
];
