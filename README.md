# COBBA Budget

build budget app for salary budgeting

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://cobbabudget.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d41d61fd-11dd-45b5-9f3a-93f67a4dfe7a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## cPanel shared hosting

COBBA Budget has an opt-in static export for Apache/cPanel. The interface runs
on your hosting; accounts and private budgets still use the existing Lovable
Cloud backend. This is not a PHP app or a database migration. Internet access
and the existing backend are still required.

### Build on your computer

1. Download or clone the connected GitHub repository.
2. Install [Bun](https://bun.sh) on your computer.
3. In the project folder, run `bun install --frozen-lockfile`.
4. Run `bun run build:cpanel`.

Use the existing client-visible `VITE_SUPABASE_URL`,
`VITE_SUPABASE_PUBLISHABLE_KEY`, and `VITE_SUPABASE_PROJECT_ID` settings in your
local `.env` before building. If your download excludes `.env`, get these public
connection settings from the project's environment settings. Do not copy a
preview-only URL, and never supply a service-role key or other server secret.
Keep `.env` on your computer; do not upload it to cPanel.

The build creates **`dist/cpanel`**, containing `index.html`, browser assets,
and a hidden `.htaccess`. The packaging command rejects unexpected source,
hidden, or server files. Do not upload the repository, `dist/server`,
dependencies, or `.env`.

### Upload to your domain

1. In cPanel, add your domain under **Domains** and note its document root.
2. Back up any existing website in that folder before replacing its files.
3. In **File Manager → Settings**, enable **Show Hidden Files**.
4. Upload the **contents** of `dist/cpanel` into the domain's document root
   (usually `public_html`), including `.htaccess`. `index.html` must be directly
   in the document root, not inside a `cpanel` subfolder.
5. Point the domain to your hosting provider using the DNS instructions they
   supply, then enable HTTPS through cPanel's SSL/AutoSSL tools.

This export targets a dedicated domain or subdomain at `/`, not a subdirectory.
It needs Apache rewrite support (`mod_rewrite` and `.htaccess` overrides), which
most cPanel plans provide. If the host rejects the `Options` directive, ask the
host to enable `-MultiViews` and directory-index protection for this document
root, then remove the `Options` line. If refreshed pages return 404, ask the
host to enable rewrite overrides; do not remove the route fallback rule.

### Allow sign-in to return to your domain

In Lovable, open **More → Users → Auth settings → Advanced**. Add your exact
HTTPS domain to **Redirect URLs**, ending in `/**`. Keep the existing Lovable
addresses allowed. After switching your primary site, set **Site URL** to your
new HTTPS origin so email links default to that site. Google sign-in continues
using the existing managed provider; do not replace it with raw OAuth code.

Before announcing the site, test email sign-in, Google sign-in, confirmation
and password-reset links, creating a budget, adding an expense, reloading
`/budget`, and signing out. A hosting export does not itself configure DNS,
HTTPS, or the new sign-in address. Run the export again and replace the static
files whenever you update the app; publishing on Lovable does not update cPanel.
