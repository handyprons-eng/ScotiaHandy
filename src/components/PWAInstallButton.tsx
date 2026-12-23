import { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'dark' | 'drawer';
}

export function PWAInstallButton({ variant = 'dark' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, isAndroid, install } =
    usePWAInstall();
  const [showGuide, setShowGuide] = useState<'ios' | 'android' | null>(null);

  if (isInstalled) {
    return null;
  }

  const buttonClasses =
    variant === 'drawer'
      ? 'flex items-center justify-center gap-2 w-full px-5 py-3 text-sm font-semibold text-[#141517] bg-transparent border border-[#141517]/25 hover:border-[#141517] hover:bg-[#E7E2D9]/60 transition-colors cursor-pointer'
      : 'inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-wide text-[#F4F1EC] bg-[#1C1E22] hover:bg-[#292C32] border border-[#B89364]/50 hover:border-[#B89364] transition-colors cursor-pointer';

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className={buttonClasses}
      >
        <Download className="w-4 h-4 text-[#B89364]" aria-hidden="true" />
        Install App
      </button>
    );
  }

  if (isIOS || isAndroid) {
    const platform = isIOS ? 'ios' : 'android';
    return (
      <>
        <button
          type="button"
          onClick={() => setShowGuide(platform)}
          className={buttonClasses}
        >
          <Smartphone className="w-4 h-4 text-[#B89364]" aria-hidden="true" />
          Install App
        </button>

        {showGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-install-guide-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#141517]/80 p-4 backdrop-blur-sm"
            onClick={() => setShowGuide(null)}
          >
            <div
              className="w-full max-w-sm bg-[#F4F1EC] text-[#141518] border border-[#141517]/15 p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#141517]/10 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7C5C34]">
                    Mobile App
                  </p>
                  <h3
                    id="pwa-install-guide-title"
                    className="mt-1 font-display text-lg font-bold text-[#141517]"
                  >
                    {showGuide === 'ios'
                      ? 'Install on iPhone or iPad'
                      : 'Install on Android'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGuide(null)}
                  aria-label="Close install instructions"
                  className="w-9 h-9 inline-flex items-center justify-center border border-[#141517]/15 text-[#141517] hover:bg-[#141517] hover:text-[#F4F1EC] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {showGuide === 'ios' ? (
                <ol className="mt-4 space-y-2.5 text-sm text-[#1C1E22]/85 list-decimal list-inside leading-relaxed">
                  <li>
                    Open this site in <strong>Safari</strong> and tap the{' '}
                    <strong>Share</strong> button.
                  </li>
                  <li>
                    Scroll down and choose{' '}
                    <strong>Add to Home Screen</strong>.
                  </li>
                  <li>
                    Tap <strong>Add</strong> to launch ScotiaHandy full-screen.
                  </li>
                </ol>
              ) : (
                <ol className="mt-4 space-y-2.5 text-sm text-[#1C1E22]/85 list-decimal list-inside leading-relaxed">
                  <li>
                    Open this site in <strong>Chrome</strong> on your Android
                    phone.
                  </li>
                  <li>
                    Tap the <strong>three-dot menu</strong> in the top-right
                    corner.
                  </li>
                  <li>
                    Tap <strong>Install app</strong> or{' '}
                    <strong>Add to Home screen</strong>.
                  </li>
                </ol>
              )}

              <button
                type="button"
                onClick={() => setShowGuide(null)}
                className="mt-6 w-full py-3 text-xs font-semibold tracking-wide text-[#F4F1EC] bg-[#141517] hover:bg-[#292C32] transition-colors cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
