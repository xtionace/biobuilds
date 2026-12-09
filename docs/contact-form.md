# Contact form (PHP webhook)

Production is a static Vite build on DreamHost (Apache + PHP). The React form posts to `public/api/contact.php`, which forwards to Tank’s webhook. There is no Node server.

## DreamHost config file

| Item | Value |
|------|--------|
| Path | `dirname($_SERVER['DOCUMENT_ROOT']) . '/biobuilds-contact-config.php'` |
| Example | If `DOCUMENT_ROOT` is `/home/<account>/biobuildsystems.com`, the file is `/home/<account>/biobuilds-contact-config.php` |
| Permissions | `chmod 640` or `600`; owned by the site user; **not** world-readable |
| Must not live under | the web root / `public/` / anything Apache serves |

Private runtime state (rate-limit + PHP error logs) lives beside the config, outside the web root:

`dirname(DOCUMENT_ROOT) . '/biobuilds-contact-private/'` (created `0700` on first use)

Copy from [`deploy/contact-config.example.php`](../deploy/contact-config.example.php) and replace the placeholders:

```php
<?php
declare(strict_types=1);

return [
    'CONTACT_WEBHOOK_URL' => 'https://…',
    'CONTACT_WEBHOOK_KEY' => '…',
];
```

The webhook URL **must** be `https://`. Plain `http://` is refused with **503** (`not configured`) unless the process env `CONTACT_ALLOW_HTTP_WEBHOOK=1` is set (local `php -S` tests only — never read from the config file).

### Environment fallbacks

If a key is missing from the PHP file, the endpoint reads:

- `CONTACT_WEBHOOK_URL`
- `CONTACT_WEBHOOK_KEY`

If either URL or key is still empty after file + env → **503** fail-closed (`not configured`).

## Webhook forward shape

`POST` JSON (built only with `json_encode`):

```json
{
  "source": "biobuildsystems.com/contact",
  "name": "…",
  "email": "…",
  "company": "…",
  "message": "…",
  "receivedAt": "2026-12-09T00:00:00+00:00"
}
```

Header: `Authorization: Bearer <CONTACT_WEBHOOK_KEY>` (same pattern as christianjwallace.com).

## Deploy notes

- Ship `api/contact.php` with the static build (`public/` → site root).
- Place the config file **once** outside the docroot; redeploys of the site do not overwrite it.
- Do **not** put secrets in the Vite/JS bundle.
- GitHub Pages preview builds (`PAGES_BASE=/biobuilds/`) disable the form client-side; the PHP endpoint is production-only.
