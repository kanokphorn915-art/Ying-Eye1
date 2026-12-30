import { useState } from 'react';
import { X, ShoppingBag, Check } from 'lucide-react';
import { ProductItem, formatThb } from '../data/products';
import { SafeImage } from './SafeImage';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onAddToCart: (product: ProductItem, variant: string, qty: number) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<string>('');
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const activeVariant =
    selectedVariant && product.options.includes(selectedVariant)
      ? selectedVariant
      : product.options[0];

  const handleConfirm = () => {
    onAddToCart(product, activeVariant, qty);
    setQty(1);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl overflow-hidden rounded-[14px] bg-surface shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="ปิดหน้าต่าง"
          className="absolute top-3.5 right-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink hover:bg-canvas transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
          <div className="bg-[#ECEEF3] aspect-[4/3] md:aspect-auto">
            <SafeImage
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-4 p-6 md:p-8">
            <div>
              <p className="text-xs text-muted mb-1.5">
                {product.categoryLabel}
                <span aria-hidden="true"> · </span>
                {product.duration}
              </p>
              <h2
                id="pdp-modal-title"
                className="font-display text-xl md:text-2xl font-bold text-ink"
              >
                {product.name}
              </h2>
            </div>

            <div className="flex items-baseline gap-3 tabular-nums">
              <span className="font-display text-2xl font-bold text-accent">
                {formatThb(product.price)}
              </span>
              <span className="text-xs text-muted">
                คะแนน {product.rating} · {product.sold} รายการ
              </span>
            </div>

            <p className="text-sm leading-relaxed text-muted">{product.details}</p>

            <div>
              <p className="text-xs font-semibold text-ink mb-2">เลือกรูปแบบที่ต้องการ</p>
              <div className="flex flex-wrap gap-2">
                {product.options.map((opt) => {
                  const active = opt === activeVariant;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelectedVariant(opt)}
                      className={`inline-flex items-center gap-1.5 rounded-[6px] border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'border-accent bg-accent-soft text-accent'
                          : 'border-line bg-surface text-ink hover:border-ink/30'
                      }`}
                    >
                      {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-auto pt-2 flex items-center gap-3">
              <div className="inline-flex h-11 items-center rounded-[6px] border border-line bg-surface tabular-nums">
                <button
                  type="button"
                  onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                  aria-label="ลดจำนวน"
                  className="h-full w-9 text-ink hover:bg-canvas transition-colors cursor-pointer"
                >
                  −
                </button>
                <span className="w-8 text-center text-sm font-semibold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((prev) => prev + 1)}
                  aria-label="เพิ่มจำนวน"
                  className="h-full w-9 text-ink hover:bg-canvas transition-colors cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleConfirm}
                className="flex-1 inline-flex h-11 items-center justify-center gap-2 rounded-[6px] bg-accent px-5 text-sm font-semibold text-white hover:bg-accent-hover transition-colors whitespace-nowrap cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>เพิ่มลงตะกร้า</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
