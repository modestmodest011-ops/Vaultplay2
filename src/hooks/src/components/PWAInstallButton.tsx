import React, {useState} from 'react';
import {Download, Share, Smartphone, X} from 'lucide-react';
import {usePWAInstall} from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'sidebar' | 'card';
  className?: string;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'compact',
  className = '',
}) => {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  // Suppress when already running in standalone installed mode
  if (isInstalled) {
    return null;
  }

  if (!isInstallable && !isIOS) {
    return null;
  }

  const iosGuideModal = showIOSGuide ? (
    <div
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-[#040604]/85 backdrop-blur-md p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pwa-ios-install-title"
      onClick={() => setShowIOSGuide(false)}
    >
      <div
        className="w-full max-w-sm rounded-t-3xl sm:rounded-3xl border border-[#10B981]/35 bg-[#080D0A]/98 p-6 shadow-2xl pb-safe"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-[#10B981]/30 sm:hidden" />

        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#00FF66]/40 bg-[#040604] text-[#00FF66]">
              <Smartphone className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#00FF66]">Standalone Offline App</p>
              <h3 id="pwa-ios-install-title" className="text-base font-bold text-[#F4F7F5]">
                Install VaultPlay on iOS
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowIOSGuide(false)}
            aria-label="Close iOS install instructions"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#9CA8A0] hover:bg-[#10B981]/15 hover:text-[#F4F7F5]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ol className="mt-4 space-y-2.5 text-xs sm:text-sm text-[#9CA8A0]">
          <li className="flex items-center gap-2.5 rounded-2xl border border-[#10B981]/20 bg-[#040604]/80 px-3.5 py-2.5">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#00FF66]/15 font-mono-tabular text-xs font-bold text-[#00FF66]">
              1
            </span>
            <span>
              Tap the <strong className="text-[#F4F7F5]">Share</strong>{' '}
              <Share className="inline h-3.5 w-3.5 text-[#00FF66]" aria-hidden="true" /> button in
              Safari&apos;s toolbar.
            </span>
          </li>
          <li className="flex items-center gap-2.5 rounded-2xl border border-[#10B981]/20 bg-[#040604]/80 px-3.5 py-2.5">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#00FF66]/15 font-mono-tabular text-xs font-bold text-[#00FF66]">
              2
            </span>
            <span>
              Scroll down and tap <strong className="text-[#F4F7F5]">Add to Home Screen</strong>.
            </span>
          </li>
        </ol>

        <button
          type="button"
          onClick={() => setShowIOSGuide(false)}
          className="mt-5 min-h-[44px] w-full rounded-full bg-[#00FF66] px-4 text-sm font-semibold text-[#040604] hover:opacity-90"
        >
          Got It
        </button>
      </div>
    </div>
  ) : null;

  if (variant === 'card') {
    return (
      <>
        <div
          className={`flex items-center justify-between gap-3 rounded-3xl border border-[#00FF66]/35 bg-[#040604]/90 p-4 ${className}`}
        >
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-bold text-[#F4F7F5]">Install VaultPlay App</p>
            <p className="text-[11px] sm:text-xs text-[#9CA8A0]">
              {isInstallable
                ? 'Run full-screen offline with instant home-screen launch'
                : 'Add VaultPlay to your Home Screen for standalone offline playback'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => (isInstallable ? void install() : setShowIOSGuide(true))}
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-full bg-[#00FF66] px-4 text-xs sm:text-sm font-semibold text-[#040604] transition-opacity hover:opacity-90 whitespace-nowrap"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{isInstallable ? 'Install App' : 'Install on iOS'}</span>
          </button>
        </div>
        {iosGuideModal}
      </>
    );
  }

  if (variant === 'sidebar') {
    return (
      <>
        <button
          type="button"
          onClick={() => (isInstallable ? void install() : setShowIOSGuide(true))}
          className={`mt-2.5 flex w-full min-h-[42px] items-center justify-center gap-2 rounded-full border border-[#00FF66]/45 bg-[#040604]/85 px-4 py-2 text-xs sm:text-sm font-semibold text-[#00FF66] transition-colors hover:bg-[#00FF66]/12 whitespace-nowrap ${className}`}
        >
          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{isInstallable ? 'Install App' : 'Install on iOS'}</span>
        </button>
        {iosGuideModal}
      </>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => (isInstallable ? void install() : setShowIOSGuide(true))}
        className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#00FF66]/45 bg-[#080D0A]/90 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#00FF66] transition-colors hover:bg-[#00FF66]/12 whitespace-nowrap ${className}`}
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{isInstallable ? 'Install App' : 'Install iOS'}</span>
      </button>
      {iosGuideModal}
    </>
  );
};
