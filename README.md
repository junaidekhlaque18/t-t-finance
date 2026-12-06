# Twist & Turn Finance Manager

A mobile-first, installable financial management PWA for Twist & Turn.

## Run locally

Serve the folder over HTTP (required for PWA features):

```powershell
python -m http.server 8080
```

Open `http://localhost:8080`.

## Firebase setup

1. Create a Firebase project.
2. Enable Cloud Firestore.
3. Copy your web app configuration into `js/firebase.js`.
4. Configure authentication and server-side device pairing before enabling browser access.
5. Never place Admin SDK private keys in this repository or any browser file.

The included `firestore.rules` intentionally denies access until secure authentication rules are configured. Firebase web configuration is not a secret, but unrestricted Firestore rules are unsafe.

## Data storage

The app stores records locally in IndexedDB for offline use. Firebase placeholders are documented for optional cloud integration. Synchronisation must use an authenticated backend or securely authenticated Firebase clients.

## Deployment

GitHub Pages: push the project to a repository, enable Pages from the repository settings, and select the branch/root folder. Every device can install the PWA from the browser menu.

## Backup

Use Settings → Export All Data to download a JSON backup. CSV exports are available from Reports and Transactions.

## Free-tier caution

Firebase, Chart.js CDN delivery, and GitHub Pages may have free tiers with quotas. Review current provider pricing; usage beyond limits may incur charges.
