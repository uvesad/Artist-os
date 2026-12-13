# Security policy

Security reports are welcome for the current main branch. Please use GitHub's private vulnerability reporting if available; otherwise open an issue asking for a private reporting channel without posting exploit details or personal data.

Include affected version/commit, reproduction steps using synthetic data, impact and suggested mitigation. Never include a real backup, credentials or sensitive information.

Artist OS stores data in browser localStorage. Backups are plain JSON, not encrypted. Anyone with access to the browser profile or exported file may be able to read it. This project is not a secure vault or accounting system. The development server is intended for local use only.
