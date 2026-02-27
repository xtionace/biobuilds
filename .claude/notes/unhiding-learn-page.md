# Unhiding the /learn Page

The digital design course page at `/learn` is currently hidden from main navigation. When ready to make it public, follow these steps:

## 1. Update Header Navigation

**File**: `src/components/layout/Header.tsx`

Change the `navLinks` array to use route-based hrefs and add the Learn link:

```tsx
const navLinks = [
  { label: "Home", href: "/" },
  { label: "Benefits", href: "/#benefits" },
  { label: "Product", href: "/#product" },
  { label: "Why Rice Husks", href: "/#why-rice" },
  { label: "Learn", href: "/learn" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const
```

**Note**: All anchor hrefs need `/#` prefix for cross-page navigation with React Router.

Also update the logo link from `#hero` to `/`.

## 2. Update Footer Navigation

**File**: `src/components/layout/Footer.tsx`

Apply the same route-based href changes to the footer `navLinks` array and add the "Learn" link.

## 3. Test Navigation

- Click "Learn" in header -> navigates to /learn page
- Click other nav links from /learn -> navigates to home page sections
- Test mobile menu includes "Learn" link and works correctly
- Test browser back/forward buttons between pages

## 4. Server Configuration

For DreamHost (or any static hosting), ensure `.htaccess` handles SPA routing:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

This ensures direct URL access to `/learn` and page refreshes work correctly.

## 5. Update PRD

Mark Phase 4 items as complete in `.claude/PRD.md`.
