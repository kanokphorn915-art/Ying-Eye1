import { useState } from 'react';
import { X, Copy, Check, Download } from 'lucide-react';
import htmlSource from '../../Ying Eyelash Extension.html?raw';
import cssSource from '../../style.css?raw';
import jsSource from '../../script.js?raw';

interface SourceCodeModalProps {
  open: boolean;
  onClose: () => void;
}

type FileKey = 'html' | 'css' | 'js';

const FILES: Record<
  FileKey,
  { filename: string; mime: string; content: string; note: string }
> = {
  html: {
    filename: 'Ying Eyelash Extension.html',
    mime: 'text/html;charset=utf-8',
    content: htmlSource,
    note: 'ไฟล์โครงสร้าง HTML อย่างเดียว เชื่อมต่อกับ style.css และ script.js',
  },
  css: {
    filename: 'style.css',
    mime: 'text/css;charset=utf-8',
    content: cssSource,
    note: 'ไฟล์ตกแต่งหน้าตาเว็บไซต์แยกต่างหาก รองรับหน้าจอมือถือและคอมพิวเตอร์',
  },
  js: {
    filename: 'script.js',
    mime: 'text/javascript;charset=utf-8',
    content: jsSource,
    note: 'ไฟล์ JavaScript จัดการค้นหา กรองหมวดหมู่ เรียงราคา และระบบตะกร้าสินค้า',
  },
};

function triggerDownload(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function SourceCodeModal({ open, onClose }: SourceCodeModalProps) {
  const [activeTab, setActiveTab] = useState<FileKey>('html');
  const [copiedKey, setCopiedKey] = useState<FileKey | null>(null);

  if (!open) return null;

  const currentFile = FILES[activeTab];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentFile.content);
      setCopiedKey(activeTab);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleDownloadAll = () => {
    triggerDownload(FILES.html.filename, FILES.html.content, FILES.html.mime);
    setTimeout(() => {
      triggerDownload(FILES.css.filename, FILES.css.content, FILES.css.mime);
    }, 220);
    setTimeout(() => {
      triggerDownload(FILES.js.filename, FILES.js.content, FILES.js.mime);
    }, 440);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="source-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-[14px] bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-4">
          <div>
            <h2
              id="source-modal-title"
              className="font-display text-lg font-bold text-ink"
            >
              ดาวน์โหลดโค้ดแยก 3 ไฟล์ (HTML / CSS / JS)
            </h2>
            <p className="text-xs text-muted mt-0.5">
              วางทั้ง 3 ไฟล์ไว้ในโฟลเดอร์เดียวกัน แล้วเปิดไฟล์ Ying Eyelash Extension.html ได้ทันที
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่าง"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-ink hover:bg-canvas transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-canvas px-6 py-3">
          <div className="inline-flex items-center gap-1 rounded-[6px] bg-[#E5E7EE] p-1">
            {(Object.keys(FILES) as FileKey[]).map((key) => {
              const active = key === activeTab;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveTab(key)}
                  className={`rounded-[4px] px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-surface text-ink shadow-xs font-semibold'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {FILES[key].filename}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-[6px] border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:border-accent hover:text-accent transition-colors whitespace-nowrap cursor-pointer"
            >
              {copiedKey === activeTab ? (
                <>
                  <Check className="h-3.5 w-3.5 text-accent" />
                  <span>คัดลอกแล้ว</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>คัดลอกไฟล์นี้</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() =>
                triggerDownload(currentFile.filename, currentFile.content, currentFile.mime)
              }
              className="inline-flex items-center gap-1.5 rounded-[6px] border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:border-accent hover:text-accent transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>โหลด {currentFile.filename}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadAll}
              className="inline-flex items-center gap-1.5 rounded-[6px] bg-accent px-3 py-1.5 text-xs font-semibold text-white hover:bg-accent-hover transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>โหลดครบ 3 ไฟล์</span>
            </button>
          </div>
        </div>

        <p className="border-b border-line px-6 py-2 text-xs text-muted bg-surface">
          {currentFile.note}
        </p>

        <div className="flex-1 overflow-auto bg-[#161925] p-5">
          <pre className="text-xs leading-relaxed text-[#E6E9F2] font-mono whitespace-pre">
            <code>{currentFile.content}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
