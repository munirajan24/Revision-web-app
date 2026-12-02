import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

export interface AppDialogOptions {
  title?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
}

interface DialogRequest {
  id: number;
  kind: 'confirm' | 'alert';
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  destructive: boolean;
  resolve: (confirmed: boolean) => void;
}

interface AppDialogContextValue {
  confirm: (message: string, options?: AppDialogOptions) => Promise<boolean>;
  alert: (message: string, options?: Pick<AppDialogOptions, 'title' | 'confirmLabel'>) => Promise<void>;
}

const AppDialogContext = createContext<AppDialogContextValue | null>(null);

export function AppDialogProvider({ children }: { children: ReactNode }) {
  const [dialog, setDialog] = useState<DialogRequest | null>(null);
  const activeDialogRef = useRef<DialogRequest | null>(null);
  const queuedDialogsRef = useRef<DialogRequest[]>([]);
  const nextIdRef = useRef(0);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const enqueueDialog = useCallback((request: DialogRequest) => {
    if (activeDialogRef.current) {
      queuedDialogsRef.current.push(request);
      return;
    }
    activeDialogRef.current = request;
    setDialog(request);
  }, []);

  const finishDialog = useCallback((confirmed: boolean) => {
    const activeDialog = activeDialogRef.current;
    if (!activeDialog) return;
    activeDialogRef.current = null;
    activeDialog.resolve(confirmed);
    const nextDialog = queuedDialogsRef.current.shift() ?? null;
    activeDialogRef.current = nextDialog;
    setDialog(nextDialog);
  }, []);

  const confirm = useCallback((message: string, options: AppDialogOptions = {}) => new Promise<boolean>((resolve) => {
    enqueueDialog({
      id: ++nextIdRef.current,
      kind: 'confirm',
      title: options.title ?? 'Confirm action',
      message,
      confirmLabel: options.confirmLabel ?? 'Confirm',
      cancelLabel: options.cancelLabel ?? 'Cancel',
      destructive: options.destructive ?? false,
      resolve,
    });
  }), [enqueueDialog]);

  const alert = useCallback((message: string, options: Pick<AppDialogOptions, 'title' | 'confirmLabel'> = {}) => new Promise<void>((resolve) => {
    enqueueDialog({
      id: ++nextIdRef.current,
      kind: 'alert',
      title: options.title ?? 'Notice',
      message,
      confirmLabel: options.confirmLabel ?? 'OK',
      cancelLabel: '',
      destructive: false,
      resolve: () => resolve(),
    });
  }), [enqueueDialog]);

  useEffect(() => {
    if (!dialog) return undefined;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeButtonRef.current?.focus({ preventScroll: true });
    return () => previousFocus?.focus();
  }, [dialog?.id]);

  return (
    <AppDialogContext.Provider value={{ confirm, alert }}>
      {children}
      {dialog && createPortal(
        <div
          className="app-dialog-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) finishDialog(dialog.kind === 'alert');
          }}
        >
          <section
            className={`app-dialog${dialog.destructive ? ' is-destructive' : ''}`}
            role={dialog.kind === 'alert' ? 'alertdialog' : 'dialog'}
            aria-modal="true"
            aria-labelledby="app-dialog-title"
            aria-describedby="app-dialog-message"
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.preventDefault();
                finishDialog(dialog.kind === 'alert');
                return;
              }
              if (event.key !== 'Tab') return;
              const buttons = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')];
              const first = buttons[0];
              const last = buttons[buttons.length - 1];
              if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last?.focus();
              } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first?.focus();
              }
            }}
          >
            <header>
              <div>
                <span className="app-dialog-eyebrow">{dialog.kind === 'alert' ? 'Notice' : 'Confirmation'}</span>
                <h2 id="app-dialog-title">{dialog.title}</h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                className="app-dialog-close"
                aria-label="Close dialog"
                onClick={() => finishDialog(dialog.kind === 'alert')}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
              </button>
            </header>
            <p id="app-dialog-message">{dialog.message}</p>
            <footer>
              {dialog.kind === 'confirm' && (
                <button type="button" className="secondary-button" onClick={() => finishDialog(false)}>
                  {dialog.cancelLabel}
                </button>
              )}
              <button
                type="button"
                className={dialog.destructive ? 'danger-button' : 'primary-button'}
                onClick={() => finishDialog(true)}
              >
                {dialog.confirmLabel}
              </button>
            </footer>
          </section>
        </div>,
        document.body,
      )}
    </AppDialogContext.Provider>
  );
}

export function useAppDialog(): AppDialogContextValue {
  const context = useContext(AppDialogContext);
  if (!context) throw new Error('useAppDialog must be used within AppDialogProvider.');
  return context;
}
