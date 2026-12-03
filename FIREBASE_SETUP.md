# Firebase, Cloudinary, and Vercel setup

This app uses Firebase Authentication for accounts, Firestore for product/order data, Firebase Admin SDK in server functions, and Cloudinary for product images. Supabase is not used by the updated app flows.

## Vercel environment variables

Set these in Vercel Project Settings → Environment Variables for the environments you deploy:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`
- `FIREBASE_PROJECT_ID`
- `FIREBASE_CLIENT_EMAIL`
- `FIREBASE_PRIVATE_KEY` (paste the service-account PEM; escaped `\\n` line breaks are supported)
- `VITE_CLOUDINARY_CLOUD_NAME`
- `VITE_CLOUDINARY_UPLOAD_PRESET`

Only Firebase web config and Cloudinary cloud name/upload preset are public values. Never expose the Firebase service-account private key in a `VITE_` variable, source control, or browser code.

## Firebase console

1. Create a Firebase project and register the web app; enable Email/Password under Authentication.
2. Create the Firestore database and deploy `firestore.rules`.
3. Create a service account in Firebase Project Settings → Service accounts. Store its project ID, client email, and private key in Vercel as the server-only variables above.
4. Bootstrap the first admin by creating a Firestore document at `admins/{Firebase Auth UID}`. Admin SDK server functions check this document (or an `admin: true` custom claim). Do not allow the public client to create admin records.
5. Add the deployed Vercel domain to Firebase Authentication → Authorized domains.

## Cloudinary

Create an unsigned upload preset limited to images and configure the product folder and file-size limits in Cloudinary. Set its name as `VITE_CLOUDINARY_UPLOAD_PRESET`. For production hardening, switch to signed uploads issued by a protected Vercel server endpoint; never put the Cloudinary API secret in client variables.

## Deploy

The app requires `@tanstack/react-start` 1.168.60 or later due to CVE-2026-102989. The manifest now requires `^1.168.60`. Refresh the Bun lockfile with `bun install` (do not use npm) and commit the updated `bun.lock` before relying on the production deployment. Redeploy after Vercel installs the patched version. Do not set `DANGEROUSLY_DEPLOY_VULNERABLE_TANSTACK_START_XSS`.

## Current scope

The admin route provides order status management, basic product creation/deletion, and Cloudinary image uploads. Product documents are stored in Firestore. The existing storefront catalogue is still locally defined in `src/lib/products.ts`; wire its product/shop readers to Firestore before expecting admin-edited catalogue entries to appear in the public shop. Payment is not connected to a live M-Pesa/Daraja provider; checkout records the order and mock STK helper explicitly returns a simulated pending result.
