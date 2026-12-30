import { useState, FormEvent } from 'react';
import { X, Trash2, CheckCircle2 } from 'lucide-react';
import { CartEntry, formatThb } from '../data/products';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  open: boolean;
  items: CartEntry[];
  onClose: () => void;
  onUpdateQty: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [payment, setPayment] = useState('ชำระที่ร้านหลังรับบริการ');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    id: string;
    total: number;
    customerName: string;
  } | null>(null);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const orderId = `YE${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrder({
      id: orderId,
      total: subtotal,
      customerName: name.trim(),
    });
    onClearCart();
    setName('');
    setPhone('');
    setNote('');
  };

  const handleClose = () => {
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-ink/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={handleClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <h2
            id="cart-drawer-title"
            className="font-display text-lg font-semibold text-ink"
          >
            ตะกร้าบริการและสินค้า
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="ปิดตะกร้า"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink hover:bg-canvas transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {confirmedOrder ? (
            <div className="rounded-[10px] border border-[#f2c8d3] bg-accent-soft p-6 text-center">
              <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-accent" strokeWidth={1.6} />
              <h3 className="font-display text-lg font-bold text-accent mb-1">
                ยืนยันคำสั่งซื้อและนัดหมายสำเร็จ
              </h3>
              <p className="text-sm text-ink font-medium tabular-nums mb-2">
                หมายเลขรายการ #{confirmedOrder.id} · {formatThb(confirmedOrder.total)}
              </p>
              <p className="text-sm text-muted leading-relaxed mb-5">
                ขอบคุณคุณ {confirmedOrder.customerName} ทางร้านได้รับข้อมูลแล้ว
                และจะติดต่อกลับเพื่อยืนยันคิวหรือแจ้งรายละเอียดการจัดส่งโดยเร็วที่สุด
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="w-full rounded-[6px] bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover transition-colors cursor-pointer"
              >
                เลือกดูบริการและสินค้าต่อ
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <p className="text-sm text-muted mb-4">
                ยังไม่มีบริการหรือสินค้าในตะกร้าของคุณ
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-[6px] bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover transition-colors cursor-pointer"
              >
                เลือกดูบริการและสินค้า
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              <ul className="divide-y divide-line">
                {items.map((item, idx) => (
                  <li key={`${item.id}-${item.variant}`} className="flex gap-3 py-4 first:pt-0">
                    <div className="h-16 w-20 shrink-0 overflow-hidden rounded-[6px] bg-[#ECEEF3]">
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-ink truncate">{item.name}</p>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(idx)}
                          aria-label={`ลบ ${item.name}`}
                          className="text-muted hover:text-accent transition-colors p-0.5 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="text-xs text-muted truncate mt-0.5">{item.variant}</p>
                      <div className="mt-2.5 flex items-center justify-between tabular-nums">
                        <div className="inline-flex h-8 items-center rounded-[6px] border border-line">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(idx, -1)}
                            aria-label="ลดจำนวน"
                            className="h-full w-7 text-xs font-semibold hover:bg-canvas cursor-pointer"
                          >
                            −
                          </button>
                          <span className="w-7 text-center text-xs font-medium">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(idx, 1)}
                            aria-label="เพิ่มจำนวน"
                            className="h-full w-7 text-xs font-semibold hover:bg-canvas cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                        <span className="text-sm font-semibold text-ink">
                          {formatThb(item.price * item.qty)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between border-t border-line pt-4 tabular-nums">
                <span className="text-sm font-medium text-muted">ยอดรวมทั้งหมด</span>
                <span className="font-display text-xl font-bold text-accent">
                  {formatThb(subtotal)}
                </span>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-3 border-t border-line pt-4">
                <h3 className="font-display text-sm font-semibold text-ink">
                  ข้อมูลสำหรับการจองคิว / จัดส่งสินค้า
                </h3>
                <div>
                  <label htmlFor="checkout-name" className="block text-xs font-medium text-ink mb-1">
                    ชื่อ-นามสกุล
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="กรอกชื่อผู้จองหรือผู้รับสินค้า"
                    className="w-full rounded-[6px] border border-line bg-surface px-3 py-2 text-sm text-ink"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-phone" className="block text-xs font-medium text-ink mb-1">
                    เบอร์โทรศัพท์
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="08X-XXX-XXXX"
                    className="w-full rounded-[6px] border border-line bg-surface px-3 py-2 text-sm text-ink"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-note" className="block text-xs font-medium text-ink mb-1">
                    วันเวลาที่สะดวกจองคิว / ที่อยู่จัดส่งอุปกรณ์
                  </label>
                  <textarea
                    id="checkout-note"
                    rows={2}
                    required
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="ระบุวันและเวลาที่สะดวก หรือที่อยู่จัดส่ง"
                    className="w-full rounded-[6px] border border-line bg-surface px-3 py-2 text-sm text-ink"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-payment" className="block text-xs font-medium text-ink mb-1">
                    ช่องทางชำระเงิน
                  </label>
                  <select
                    id="checkout-payment"
                    value={payment}
                    onChange={(e) => setPayment(e.target.value)}
                    className="w-full rounded-[6px] border border-line bg-surface px-3 py-2 text-sm text-ink"
                  >
                    <option>ชำระที่ร้านหลังรับบริการ</option>
                    <option>โอนเงินผ่านพร้อมเพย์</option>
                    <option>เก็บเงินปลายทาง (เฉพาะอุปกรณ์)</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="mt-1 h-11 w-full rounded-[6px] bg-accent text-sm font-semibold text-white hover:bg-accent-hover transition-colors cursor-pointer"
                >
                  ยืนยันการจอง / สั่งซื้อ ({formatThb(subtotal)})
                </button>
              </form>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
