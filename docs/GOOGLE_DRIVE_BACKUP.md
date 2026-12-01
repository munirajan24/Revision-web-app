# Google Drive backup setup

The app's Google Drive backup is optional. It uses Google Identity Services in the browser and stores one JSON backup in the signed-in user's private Drive `appDataFolder`. The app does not run a backend or automatically sync data. Existing local JSON export/import remains available.

## Configure Google OAuth

1. In Google Cloud Console, create or select a project and enable the **Google Drive API**.
2. Configure the OAuth consent screen / Google Auth Platform for the app. Add the `openid`, `email`, `profile`, and `https://www.googleapis.com/auth/drive.appdata` scopes.
3. Create an OAuth 2.0 client ID of type **Web application**.
4. Add the app's origins under **Authorized JavaScript origins**. For local Vite development, include the exact origin you use, for example `http://localhost:4176` or `http://127.0.0.1:4176`. Add the production origin when deploying.
5. Copy `.env.example` to `.env.local`, set `VITE_GOOGLE_CLIENT_ID` to the client ID, and restart Vite. The client ID is public browser configuration; never put a client secret in this frontend app.

## Configure the deployed Render build

The local `.env.local` file is not sent to Render. In the Render dashboard, open the service serving `trainer.mojeemo.com`, then go to **Environment**. Add `VITE_GOOGLE_CLIENT_ID` with the OAuth **Web client ID**, save, and trigger a new production deployment so Vite can embed it in the static build.

In Google Cloud Console, add `https://trainer.mojeemo.com` (origin only: no path or trailing slash) to that OAuth client's **Authorized JavaScript origins**. The production deployment must be rebuilt after changing the Render environment variable; refreshing the old deployment cannot load it retroactively.

Google Drive backup controls are in **Settings → Data**. Sign in to check whether a Drive backup exists; the UI shows the filename, last-updated time, and size when available. Choose **Refresh backup status** to check again, **Save to Google Drive** to create/update it, or **Restore from Google Drive**. Restore validates the downloaded backup and uses the same **Merge / Add** or **Replace** confirmation as local import. The app remembers the Google account email on this device so after a page refresh you can continue as that account without selecting it again. OAuth access tokens are not stored in browser storage; Google issues a fresh short-lived token when reconnecting. **Forget account** / **Sign out** clears the remembered email and in-memory token, but does not delete the Drive backup or revoke the app's Google consent.

In the Android app's embedded WebView, Settings shows the Google profile from native Android sign-in and offers native sign-in/sign-out when needed. Only profile fields are returned to the page; OAuth tokens stay in Android. **Save backup to Google Drive** and **Restore from Google Drive** call the native Android layer. Android requests Google Drive authorization when needed, then uses the Drive API to maintain one user-visible `RevisionAppBackup.json` file in the user's Drive. A metadata-only check can ask whether a backup exists without downloading its contents. When no meaningful local progress is present, Settings prompts the user if a Drive backup is found; it never restores or overwrites data automatically. Restore validates the downloaded backup in the web app and presents the same **Merge / Add** or **Replace** confirmation as browser restore.

On Android, local **Export Local Backup** and **Import Local Backup** use the system document picker (Storage Access Framework), so they work without Google sign-in and can use local storage or a document provider. Browser backup and restore continue to use the private `appDataFolder` flow described above.

### Configure native Android Drive access

1. In the Google Cloud project, enable the **Google Drive API** and finish the Google Auth Platform branding / consent configuration. Add `https://www.googleapis.com/auth/drive.file` to the project's data access scopes. The Android app requests this scope when the user taps Save or Restore; no Web OAuth client ID or client secret is embedded in the Android app.
2. In Google Auth Platform → **Clients**, create an OAuth client with application type **Android**. Use package name `com.mojeemo.interviewtrainer` and the SHA-1 fingerprint for the signing certificate used by the build. For local debug builds, get the fingerprint with `gradlew signingReport` from the Android project; add the Play App Signing fingerprint separately for a Play release.
3. If the consent screen is in **Testing**, add the Google accounts that will test the app as test users. A public release may require Google verification depending on the project and requested scopes.
4. Install a build signed with the matching certificate on a device with Google Play services. The first Save or Restore prompts for account selection and Drive permission. Later operations reuse the granted authorization where available.

The native OAuth client is bound to the Android package and signing certificate, not to a secret stored in source code. The app creates or updates a single app-managed file marked with private Drive app properties, so it can find its own backup without searching or changing unrelated files. The JSON file remains visible in Google Drive.

The backup includes all data currently included in the app's full JSON export, including saved coding drafts, notes, interview records, and Mobile Interview active/completed sessions, schedules, and per-question attended/correct/wrong/skipped statistics. The user must explicitly choose to upload or restore; no data is sent to Google before that action.
