import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { checkGoogleDriveBackup, restoreGoogleDriveBackup, saveGoogleDriveBackup, signInToGoogleDrive } from './google-drive-backup';

describe('Google Drive backup', () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('requests a private Drive scope and returns the signed-in account', async () => {
    let requestedScopes = '';
    let requestedPrompt: string | undefined;
    vi.stubGlobal('window', {
      google: {
        accounts: {
          oauth2: {
            initTokenClient: (options: {
              scope: string;
              callback: (response: { access_token: string; expires_in: number }) => void;
            }) => {
              requestedScopes = options.scope;
              return { requestAccessToken: (request: { prompt?: string }) => {
                requestedPrompt = request.prompt;
                options.callback({ access_token: 'token', expires_in: 3600 });
              } };
            },
          },
        },
      },
    });
    fetchMock.mockResolvedValue({ ok: true, json: async () => ({ email: 'user@example.com' }) });

    const account = await signInToGoogleDrive('client-id');

    expect(requestedScopes).toContain('https://www.googleapis.com/auth/drive.file');
    expect(requestedScopes).toContain('https://www.googleapis.com/auth/drive.appdata');
    expect(requestedScopes).not.toContain('https://www.googleapis.com/auth/drive ');
    expect(requestedPrompt).toBe('select_account');
    expect(account.email).toBe('user@example.com');
    expect(account.accessToken).toBe('token');
  });

  it('can request a new access token without asking the user to select an account', async () => {
    let requestedPrompt: string | undefined;
    vi.stubGlobal('window', {
      google: {
        accounts: {
          oauth2: {
            initTokenClient: (options: {
              callback: (response: { access_token: string; expires_in: number }) => void;
            }) => {
              return { requestAccessToken: (request: { prompt?: string }) => {
                requestedPrompt = request.prompt;
                options.callback({ access_token: 'token', expires_in: 3600 });
              } };
            },
          },
        },
      },
    });
    fetchMock.mockResolvedValue({ ok: true, json: async () => ({ email: 'user@example.com' }) });

    const account = await signInToGoogleDrive('client-id', '');

    expect(requestedPrompt).toBeUndefined();
    expect(account.email).toBe('user@example.com');
  });

  it('creates the same marked Drive backup used by Android when none exists', async () => {
    fetchMock
      .mockResolvedValueOnce({ ok: true, json: async () => ({ files: [] }) })
      .mockResolvedValueOnce({ ok: true });

    await saveGoogleDriveBackup('token', '{"version":3}');

    const queryUrl = new URL(String(fetchMock.mock.calls[0][0]));
    expect(queryUrl.searchParams.get('spaces')).toBe('drive');
    expect(queryUrl.searchParams.get('q')).toBe(
      "appProperties has { key='revisionAppBackup' and value='v1' } and trashed=false",
    );
    const uploadCall = fetchMock.mock.calls[1];
    expect(String(uploadCall[0])).toContain('uploadType=multipart');
    expect(uploadCall[1].body).toContain('"name":"RevisionAppBackup.json"');
    expect(uploadCall[1].body).toContain('"appProperties":{"revisionAppBackup":"v1"}');
    expect(uploadCall[1].body).toContain('{"version":3}');
  });

  it('reports the existing backup name, modified time, and size', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({
        files: [{
          id: 'backup-id',
          name: 'RevisionAppBackup.json',
          modifiedTime: '2026-11-25T00:00:00.000Z',
          size: '2048',
        }],
      }),
    });

    await expect(checkGoogleDriveBackup('token')).resolves.toEqual({
      fileName: 'RevisionAppBackup.json',
      modifiedTime: '2026-11-25T00:00:00.000Z',
      sizeBytes: 2048,
    });
    expect(String(fetchMock.mock.calls[0][0])).toContain('fields=files%28id%2Cname%2CmodifiedTime%2Csize%29');
  });

  it('reports when no backup exists', async () => {
    fetchMock
      .mockResolvedValueOnce({ ok: true, json: async () => ({ files: [] }) })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ files: [] }) });

    await expect(checkGoogleDriveBackup('token')).resolves.toBeUndefined();
  });

  it('restores the shared marked backup before checking the legacy app-data folder', async () => {
    fetchMock
      .mockResolvedValueOnce({ ok: true, json: async () => ({ files: [{ id: 'backup-id', name: 'RevisionAppBackup.json' }] }) })
      .mockResolvedValueOnce({ ok: true, text: async () => '{"version":3}' });

    const backup = await restoreGoogleDriveBackup('token');

    expect(backup).toEqual({ fileName: 'RevisionAppBackup.json', serializedBackup: '{"version":3}' });
    expect(new URL(String(fetchMock.mock.calls[0][0])).searchParams.get('spaces')).toBe('drive');
    expect(String(fetchMock.mock.calls[1][0])).toContain('/backup-id?alt=media');
  });

  it('can still restore an older web-only app-data backup', async () => {
    fetchMock
      .mockResolvedValueOnce({ ok: true, json: async () => ({ files: [] }) })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ files: [{ id: 'legacy-id', name: 'kotlin-interview-trainer-backup.json' }] }) })
      .mockResolvedValueOnce({ ok: true, text: async () => '{"version":3}' });

    await expect(restoreGoogleDriveBackup('token')).resolves.toEqual({
      fileName: 'kotlin-interview-trainer-backup.json',
      serializedBackup: '{"version":3}',
    });
    expect(new URL(String(fetchMock.mock.calls[1][0])).searchParams.get('spaces')).toBe('appDataFolder');
  });

  it('reports legacy app-data backups so they can be moved to the shared file', async () => {
    fetchMock
      .mockResolvedValueOnce({ ok: true, json: async () => ({ files: [] }) })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ files: [{ id: 'legacy-id', name: 'kotlin-interview-trainer-backup.json' }] }),
      });

    await expect(checkGoogleDriveBackup('token')).resolves.toMatchObject({
      fileName: 'kotlin-interview-trainer-backup.json',
      isLegacyAppData: true,
    });
  });

  it('rejects invalid or oversized backups before upload', async () => {
    await expect(saveGoogleDriveBackup('token', '{"version":99}')).rejects.toThrow('version is not supported');
    await expect(saveGoogleDriveBackup('token', `{"version":3,"data":"${'x'.repeat(25 * 1024 * 1024)}"}`))
      .rejects.toThrow('exceeds the supported size limit');
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
