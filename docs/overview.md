# Artist OS — English overview

Artist OS is a lightweight, local-first browser application for independent musicians and small creative teams. It helps coordinate releases, social content and music expenses without an account, hosted database or paid API.

## Quick start

Requires Node.js 20+ and npm. Clone the repository, run `npm ci` and `npm run dev`, then open the local address displayed. Use `npm run check` to validate syntax, run tests and build static assets. Run `npm run preview` to preview the build.

All workspace data is stored in browser localStorage. Export a JSON backup from the sidebar before changing browsers or clearing storage. Imports replace existing data after validation and confirmation. Backup files may contain sensitive business data.

The interface is currently Spanish. Contributions to internationalization, accessibility, data portability and browser testing are welcome. This is an early-stage project, not a claim of existing broad adoption.

See [contributing guidelines](../CONTRIBUTING.md), [security policy](../SECURITY.md) and [roadmap](ROADMAP.md).
