# Secure Cloud Backend

This static frontend does not contain Firebase Admin credentials.

For production cloud synchronisation, deploy an authenticated API (Firebase Cloud Functions or another serverless backend) that:

- verifies authenticated device/session identity;
- manages authorised devices;
- validates all financial fields and amounts;
- writes records through the Firebase Admin SDK;
- returns server timestamps and sync status.

Use strict Firestore rules that deny direct browser access until authentication and server verification are complete. See `../firestore.rules`.
