export interface GoogleDriveAccount {
  accessToken: string;
  email: string;
  expiresAt: number;
}

interface GoogleTokenResponse {
  access_token?: string;
  expires_in?: number;
  error?: string;
  error_description?: string;
}

interface GoogleTokenClient {
  requestAccessToken(options?: { prompt?: string }): void;
}

interface GoogleDriveFile {
  id: string;
  name: string;
  modifiedTime?: string;
  size?: string;
  isLegacyAppData?: boolean;
}

export interface GoogleDriveBackupDetails {
  fileName: string;
  modifiedTime?: string;
  sizeBytes?: number;
  isLegacyAppData?: boolean;
}

declare global {
  interface Window {
    google?: {
      accounts?: {
        oauth2?: {
          initTokenClient(options: {
            client_id: string;
            scope: string;
            callback: (response: GoogleTokenResponse) => void;
            error_callback: (error: { message?: string }) => void;
          }): GoogleTokenClient;
        };
      };
    };
  }
}

const DRIVE_FILE_SCOPE = 'https://www.googleapis.com/auth/drive.file';
const LEGACY_DRIVE_APPDATA_SCOPE = 'https://www.googleapis.com/auth/drive.appdata';
const BACKUP_FILE_NAME = 'RevisionAppBackup.json';
const LEGACY_BACKUP_FILE_NAME = 'kotlin-interview-trainer-backup.json';
const BACKUP_MARKER_KEY = 'revisionAppBackup';
const BACKUP_MARKER_VALUE = 'v1';
const MAX_BACKUP_SIZE_BYTES = 25 * 1024 * 1024;
const DRIVE_FILES_URL = 'https://www.googleapis.com/drive/v3/files';
const DRIVE_UPLOAD_URL = 'https://www.googleapis.com/upload/drive/v3/files';

export function loadGoogleIdentityServices(): Promise<void> {
  if (window.google?.accounts?.oauth2) return Promise.resolve();

  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      if (window.google?.accounts?.oauth2) resolve();
      else reject(new Error('Google sign-in loaded without its authorization API.'));
    };
    script.onerror = () => reject(new Error('Google sign-in could not be loaded. Check your internet connection and try again.'));
    document.head.appendChild(script);
  });
}

export async function signInToGoogleDrive(clientId: string, prompt = 'select_account'): Promise<GoogleDriveAccount> {
  const tokenClientFactory = window.google?.accounts?.oauth2?.initTokenClient;
  if (!tokenClientFactory) throw new Error('Google sign-in is not ready yet. Refresh the page and try again.');

  const tokenResponse = await new Promise<GoogleTokenResponse>((resolve, reject) => {
    const tokenClient = tokenClientFactory({
      client_id: clientId,
      scope: `openid email profile ${DRIVE_FILE_SCOPE} ${LEGACY_DRIVE_APPDATA_SCOPE}`,
      callback: resolve,
      error_callback: (error) => reject(new Error(error.message || 'Google sign-in was cancelled or failed.')),
    });
    tokenClient.requestAccessToken(prompt ? { prompt } : {});
  });

  if (!tokenResponse.access_token) {
    throw new Error(tokenResponse.error_description || tokenResponse.error || 'Google did not provide an access token.');
  }

  const profileResponse = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
    headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
  });
  if (!profileResponse.ok) throw await getGoogleApiError(profileResponse, 'Could not read the Google account profile.');
  const profile = await profileResponse.json() as { email?: string };
  if (!profile.email) throw new Error('Google did not return an email address for this account.');

  return {
    accessToken: tokenResponse.access_token,
    email: profile.email,
    expiresAt: Date.now() + Math.max(0, tokenResponse.expires_in ?? 3600) * 1000,
  };
}

export async function saveGoogleDriveBackup(accessToken: string, serializedBackup: string): Promise<void> {
  validateBackup(serializedBackup);
  const existingFile = await findSharedGoogleDriveBackup(accessToken);
  const response = existingFile
    ? await fetch(`${DRIVE_UPLOAD_URL}/${encodeURIComponent(existingFile.id)}?uploadType=media`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: serializedBackup,
    })
    : await fetch(`${DRIVE_UPLOAD_URL}?uploadType=multipart&fields=id`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'multipart/related; boundary=revisionBackupBoundary',
      },
      body: [
        '--revisionBackupBoundary',
        'Content-Type: application/json; charset=UTF-8',
        '',
        JSON.stringify({
          name: BACKUP_FILE_NAME,
          mimeType: 'application/json',
          appProperties: { [BACKUP_MARKER_KEY]: BACKUP_MARKER_VALUE },
        }),
        '--revisionBackupBoundary',
        'Content-Type: application/json',
        '',
        serializedBackup,
        '--revisionBackupBoundary--',
        '',
      ].join('\r\n'),
    });

  if (!response.ok) throw await getGoogleApiError(response, 'Could not save the backup to Google Drive.');
}

export async function checkGoogleDriveBackup(accessToken: string): Promise<GoogleDriveBackupDetails | undefined> {
  const file = await findGoogleDriveBackup(accessToken);
  if (!file) return undefined;
  return {
    fileName: file.name,
    ...(file.modifiedTime ? { modifiedTime: file.modifiedTime } : {}),
    ...(file.size && Number.isFinite(Number(file.size)) ? { sizeBytes: Number(file.size) } : {}),
    ...(file.isLegacyAppData ? { isLegacyAppData: true } : {}),
  };
}

export async function restoreGoogleDriveBackup(accessToken: string): Promise<{ fileName: string; serializedBackup: string }> {
  const backupFile = await findGoogleDriveBackup(accessToken);
  if (!backupFile) throw new Error('No Google Drive backup was found for this app and account.');

  const response = await fetch(`${DRIVE_FILES_URL}/${encodeURIComponent(backupFile.id)}?alt=media`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!response.ok) throw await getGoogleApiError(response, 'Could not download the backup from Google Drive.');

  const serializedBackup = await response.text();
  validateBackup(serializedBackup);
  return { fileName: backupFile.name, serializedBackup };
}

async function findGoogleDriveBackup(accessToken: string): Promise<GoogleDriveFile | undefined> {
  const sharedBackup = await findSharedGoogleDriveBackup(accessToken);
  if (sharedBackup) return sharedBackup;

  const legacyBackup = await findBackupByQuery(
    accessToken,
    'appDataFolder',
    `name = '${LEGACY_BACKUP_FILE_NAME}' and trashed = false`,
  );
  return legacyBackup ? { ...legacyBackup, isLegacyAppData: true } : undefined;
}

async function findSharedGoogleDriveBackup(accessToken: string): Promise<GoogleDriveFile | undefined> {
  return findBackupByQuery(
    accessToken,
    'drive',
    `appProperties has { key='${BACKUP_MARKER_KEY}' and value='${BACKUP_MARKER_VALUE}' } and trashed=false`,
  );
}

async function findBackupByQuery(
  accessToken: string,
  spaces: string,
  query: string,
): Promise<GoogleDriveFile | undefined> {
  const parameters = new URLSearchParams({
    spaces,
    q: query,
    fields: 'files(id,name,modifiedTime,size)',
    orderBy: 'modifiedTime desc',
    pageSize: '10',
  });
  const response = await fetch(`${DRIVE_FILES_URL}?${parameters}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!response.ok) throw await getGoogleApiError(response, 'Could not check Google Drive for an existing backup.');

  const result = await response.json() as { files?: GoogleDriveFile[] };
  return result.files?.[0];
}

function validateBackup(serializedBackup: string): void {
  if (new TextEncoder().encode(serializedBackup).length > MAX_BACKUP_SIZE_BYTES) {
    throw new Error('The Google Drive backup exceeds the supported size limit.');
  }

  let backup: unknown;
  try {
    backup = JSON.parse(serializedBackup);
  } catch {
    throw new Error('The Google Drive backup is not valid JSON.');
  }
  if (!isRecord(backup) || typeof backup.version !== 'number' || !Number.isInteger(backup.version) || backup.version < 1 || backup.version > 3) {
    throw new Error('This Google Drive backup version is not supported.');
  }
}

async function getGoogleApiError(response: Response, fallback: string): Promise<Error> {
  let detail = '';
  try {
    const body = await response.json() as { error?: { message?: string } };
    detail = body.error?.message ?? '';
  } catch {
    detail = '';
  }
  return new Error(detail ? `${fallback} ${detail}` : `${fallback} (HTTP ${response.status})`);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
