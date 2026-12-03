import {useEffect, useRef, useState} from 'react';
import QRCode from 'qrcode';
import {Check, Copy, Download, Maximize2, X} from 'lucide-react';
import {QrSvg} from './components/QrSvg';
import {BANK_QR_CODES, type BankQrItem} from './data/bankQrCodes';

export default function App() {
  const [selectedQr, setSelectedQr] = useState<BankQrItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (selectedQr) {
      document.body.classList.add('qr-popup-open');
      closeButtonRef.current?.focus();
    } else {
      document.body.classList.remove('qr-popup-open');
    }

    return () => {
      document.body.classList.remove('qr-popup-open');
    };
  }, [selectedQr]);

  useEffect(() => {
    if (!selectedQr) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClosePopup();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedQr]);

  const handleOpenPopup = (item: BankQrItem, triggerEl: HTMLButtonElement) => {
    lastTriggerRef.current = triggerEl;
    setCopiedId(null);
    setSelectedQr(item);
  };

  const handleClosePopup = () => {
    setSelectedQr(null);
    setCopiedId(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  const handleCopyAccount = async (item: BankQrItem) => {
    const cleanDigits = item.accountNumber.replace(/\s+/g, '');
    try {
      await navigator.clipboard.writeText(cleanDigits);
      setCopiedId(item.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === item.id ? null : current));
      }, 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const handleDownloadQr = async (item: BankQrItem) => {
    const dataUrl = await QRCode.toDataURL(item.qrPayload, {
      errorCorrectionLevel: 'M',
      margin: 4,
      width: 1024,
    });
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `${item.codeLabel.replace(/\s+/g, '-').toLowerCase()}-${item.bankName.replace(/\s+/g, '-').toLowerCase()}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        selectedQr ? 'bg-white text-slate-900' : 'bg-slate-900 text-slate-50'
      }`}
    >
      <main
        aria-hidden={Boolean(selectedQr)}
        className={`mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-12 lg:py-16 ${
          selectedQr ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        <header className="mb-10 max-w-2xl">
          <p className="mb-2 text-sm font-medium tracking-wide text-sky-400">
            Chuyển khoản ngân hàng
          </p>
          <h1 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Chọn mã QR thanh toán
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Bấm vào một mã QR bên dưới để mở pop-up phóng to trên nền trắng giúp quét mã chính xác hơn.
          </p>
        </header>

        <section
          aria-label="Danh sách mã QR ngân hàng"
          className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8"
        >
          {BANK_QR_CODES.map((item) => (
            <article
              key={item.id}
              className="group flex w-full flex-col rounded-2xl border border-slate-700/80 bg-slate-800/90 p-6 text-left transition-[transform,border-color,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-sky-400/70 hover:bg-slate-800"
            >
              <button
                type="button"
                onClick={(event) => handleOpenPopup(item, event.currentTarget)}
                className="flex w-full cursor-pointer flex-col text-left focus-visible:outline-none"
                aria-label={`Mở ${item.codeLabel} của ${item.bankName}`}
              >
              <div className="mb-5 flex items-baseline justify-between gap-4">
                <div>
                  <span className="block font-mono text-xs font-medium tracking-wide text-slate-400">
                    {item.codeLabel}
                  </span>
                  <h2 className="mt-1 text-xl font-semibold tracking-tight text-white">
                    {item.bankName}
                  </h2>
                </div>
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/60 text-slate-300 transition-colors duration-200 group-hover:border-sky-400/60 group-hover:text-sky-300"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>
              </div>

              <div className="mx-auto aspect-square w-full max-w-[220px] rounded-xl bg-white p-3.5">
                <QrSvg
                  value={item.qrPayload}
                  label={`${item.codeLabel} ${item.bankName}`}
                />
              </div>

              <div className="mt-5 border-t border-slate-700/70 pt-4">
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="text-slate-400">Số tài khoản</span>
                  <span className="font-mono font-medium tabular-nums text-slate-100">
                    {item.accountNumber}
                  </span>
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-2 text-sm">
                  <span className="text-slate-400">Chủ tài khoản</span>
                  <span className="font-medium text-slate-200">
                    {item.accountHolder}
                  </span>
                </div>
              </div>

              <span className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors duration-200 group-hover:bg-sky-600 group-hover:text-white">
                Bấm để mở {item.codeLabel}
              </span>
              </button>

              <button
                type="button"
                onClick={() => handleDownloadQr(item)}
                className="mt-3 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-sky-500/50 bg-sky-500/10 px-4 py-2.5 text-sm font-medium text-sky-300 transition-colors duration-150 hover:bg-sky-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Download className="h-4 w-4" />
                Tải ảnh QR
              </button>
            </article>
          ))}
        </section>
      </main>

      {selectedQr && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-popup-title"
          onClick={handleClosePopup}
          className="fixed inset-0 z-50 flex min-h-screen w-full items-center justify-center bg-white p-6"
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={handleClosePopup}
            aria-label="Đóng cửa sổ mã QR"
            className="fixed top-5 right-5 inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            onClick={(event) => event.stopPropagation()}
            className="qr-popup-enter flex w-full max-w-md flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 text-center sm:p-8"
          >
            <p className="font-mono text-xs font-semibold tracking-wide text-slate-500">
              {selectedQr.codeLabel}
            </p>
            <h2
              id="qr-popup-title"
              className="mt-1 text-2xl font-bold tracking-tight text-slate-950"
            >
              {selectedQr.bankName}
            </h2>

            <div className="mt-6 aspect-square w-64 rounded-2xl border border-slate-200 bg-white p-4 sm:w-72">
              <QrSvg
                value={selectedQr.qrPayload}
                label={`${selectedQr.codeLabel} - ${selectedQr.bankName}`}
              />
            </div>

            <div className="mt-6 w-full border-t border-slate-200 pt-5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">Số tài khoản</span>
                <span className="font-mono text-base font-semibold tabular-nums text-slate-950">
                  {selectedQr.accountNumber}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between gap-4">
                <span className="text-slate-500">Chủ tài khoản</span>
                <span className="font-medium text-slate-800">
                  {selectedQr.accountHolder}
                </span>
              </div>
            </div>

            <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => handleDownloadQr(selectedQr)}
                className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-sky-300 bg-sky-50 px-4 py-2.5 text-sm font-medium text-sky-700 transition-colors duration-150 hover:bg-sky-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 whitespace-nowrap"
              >
                <Download className="h-4 w-4" />
                Tải ảnh QR
              </button>

              <button
                type="button"
                onClick={() => handleCopyAccount(selectedQr)}
                className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 whitespace-nowrap"
              >
                {copiedId === selectedQr.id ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    <span>Đã sao chép</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-slate-600" />
                    <span>Sao chép STK</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleClosePopup}
                className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 whitespace-nowrap"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
