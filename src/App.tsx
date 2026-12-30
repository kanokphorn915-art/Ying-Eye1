import { useEffect, useMemo, useState } from 'react';
import { Search, ShoppingBag, Code2, ChevronRight } from 'lucide-react';
import {
  PRODUCTS,
  SIDEBAR_CATEGORIES,
  GROUP_TABS,
  HERO_IMAGE,
  ABOUT_IMAGE,
  ServiceCategory,
  ServiceGroup,
  ProductItem,
  CartEntry,
  formatThb,
} from './data/products';
import { SafeImage } from './components/SafeImage';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { SourceCodeModal } from './components/SourceCodeModal';

const CART_STORAGE_KEY = 'ying_lash_cart';

function readStoredCart(): CartEntry[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartEntry[]) : [];
  } catch {
    return [];
  }
}

type SortMode = 'featured' | 'price-asc' | 'price-desc' | 'popular';

export default function App() {
  const [category, setCategory] = useState<ServiceCategory>('all');
  const [group, setGroup] = useState<ServiceGroup>('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortMode>('featured');
  const [cart, setCart] = useState<CartEntry[]>(() => readStoredCart());
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [sourceModalOpen, setSourceModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write errors in restricted browsing contexts
    }
  }, [cart]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const totalCartItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart],
  );

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = PRODUCTS.filter((item) => {
      const matchCat = category === 'all' || item.id === category;
      const matchGroup = group === 'all' || item.group === group;
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q);
      return matchCat && matchGroup && matchSearch;
    });

    if (sort === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sort === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sort === 'popular') {
      return [...list].sort((a, b) => b.sold - a.sold);
    }
    return list;
  }, [category, group, search, sort]);

  const handleAddToCart = (product: ProductItem, variant?: string, qty = 1) => {
    const activeVariant = variant || product.options[0];
    setCart((prev) => {
      const idx = prev.findIndex(
        (entry) => entry.id === product.id && entry.variant === activeVariant,
      );
      if (idx >= 0) {
        return prev.map((entry, i) =>
          i === idx ? { ...entry, qty: entry.qty + qty } : entry,
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          variant: activeVariant,
          qty,
        },
      ];
    });
    setToast(`เพิ่ม "${product.name}" ลงตะกร้าแล้ว`);
  };

  const handleUpdateQty = (index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry, i) =>
          i === index ? { ...entry, qty: entry.qty + delta } : entry,
        )
        .filter((entry) => entry.qty > 0),
    );
  };

  const handleRemoveItem = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const jumpToCatalog = (nextCategory: ServiceCategory, nextGroup: ServiceGroup) => {
    setCategory(nextCategory);
    setGroup(nextGroup);
    const el = document.getElementById('catalog');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen bg-canvas text-ink">
      {/* Top Bar — 3-Zone Contract */}
      <header className="sticky top-0 z-40 border-b border-line bg-surface">
        <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-8 px-5">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-ink whitespace-nowrap shrink-0"
          >
            Ying Eyelash Extension
          </a>

          <nav
            aria-label="เมนูหลัก"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-muted"
          >
            <button
              type="button"
              onClick={() => jumpToCatalog('all', 'all')}
              className="py-1.5 hover:text-accent transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              ทั้งหมด
            </button>
            <button
              type="button"
              onClick={() => jumpToCatalog('all', 'extension')}
              className="py-1.5 hover:text-accent transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              ต่อขนตา
            </button>
            <button
              type="button"
              onClick={() => jumpToCatalog('all', 'maintenance')}
              className="py-1.5 hover:text-accent transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              เติมและถอด
            </button>
            <button
              type="button"
              onClick={() => jumpToCatalog('all', 'care')}
              className="py-1.5 hover:text-accent transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              อุปกรณ์ดูแล
            </button>
            <a
              href="#about"
              className="py-1.5 hover:text-accent transition-colors whitespace-nowrap shrink-0"
            >
              เกี่ยวกับเรา
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="inline-flex h-10 items-center gap-2 rounded-[6px] bg-accent px-4 text-sm font-semibold text-white hover:bg-accent-hover transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" />
            <span>ตะกร้า ({totalCartItems})</span>
          </button>
        </div>
      </header>

      <main>
        {/* Hero Split — Lazada-style Category Sidebar + Editorial Campaign Banner */}
        <section className="pt-6 pb-3">
          <div className="mx-auto max-w-[1200px] px-5">
            <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-5 items-stretch">
              <aside
                aria-label="หมวดหมู่บริการและสินค้า"
                className="hidden lg:flex flex-col rounded-[10px] border border-line bg-surface p-4"
              >
                <h2 className="font-display text-sm font-semibold text-ink border-b border-line px-2 pb-3 mb-2">
                  หมวดหมู่บริการและสินค้า
                </h2>
                <ul className="flex flex-col gap-1">
                  {SIDEBAR_CATEGORIES.map((item) => {
                    const active = category === item.id && group === 'all';
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => jumpToCatalog(item.id, 'all')}
                          className={`flex w-full items-center justify-between rounded-[6px] px-3 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                            active
                              ? 'bg-accent-soft font-semibold text-accent'
                              : 'text-muted hover:bg-canvas hover:text-ink'
                          }`}
                        >
                          <span className="truncate">{item.label}</span>
                          <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </aside>

              <div className="relative flex min-h-[360px] items-center overflow-hidden rounded-[10px] bg-navy">
                <SafeImage
                  src={HERO_IMAGE}
                  alt="บริการต่อขนตา Ying Eyelash Extension สวยเป็นธรรมชาติ"
                  className="absolute inset-0 h-full w-full object-cover object-[center_32%]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-[#141726]/90 via-[#141726]/65 to-[#141726]/20"
                />
                <div className="relative z-10 max-w-xl p-7 sm:p-10 lg:p-11 text-white">
                  <p className="text-xs sm:text-sm text-white/85 mb-3">
                    บริการต่อขนตาและอุปกรณ์ดูแลครบวงจร
                  </p>
                  <h1 className="font-display text-[clamp(1.75rem,3.3vw,2.5rem)] font-bold leading-tight text-balance mb-3.5">
                    เผยเสน่ห์ดวงตาคู่สวย สบายตา มั่นใจได้ในทุกวัน
                  </h1>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-white/90 mb-6">
                    ร้านต่อขนตาของเราพร้อมมอบความสวยงามให้ดวงตาของคุณดูโดดเด่นและมีเสน่ห์มากยิ่งขึ้น
                    ด้วยบริการต่อขนตาหลายรูปแบบ ใช้วัสดุคุณภาพ ใส่ใจในทุกรายละเอียด และให้บริการอย่างพิถีพิถัน
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => jumpToCatalog('all', 'all')}
                      className="inline-flex h-11 items-center rounded-[6px] bg-accent px-5 text-sm font-semibold text-white hover:bg-accent-hover transition-colors whitespace-nowrap cursor-pointer"
                    >
                      เลือกดูบริการและสินค้า
                    </button>
                    <button
                      type="button"
                      onClick={() => setSourceModalOpen(true)}
                      className="inline-flex h-11 items-center gap-2 rounded-[6px] border border-white/55 px-4 text-sm font-medium text-white hover:bg-white/15 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Code2 className="h-4 w-4" />
                      <span>ดูโค้ด 3 ไฟล์แยก</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Trust Strip */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 rounded-[10px] border border-line bg-surface divide-y sm:divide-y-0 sm:divide-x divide-line">
              {[
                {
                  num: '01',
                  title: 'วัสดุคุณภาพ สบายตา',
                  desc: 'คัดสรรขนตาน้ำหนักเบา ไม่ระคายเคืองตา',
                },
                {
                  num: '02',
                  title: 'ใส่ใจทุกรายละเอียด',
                  desc: 'ออกแบบทรงขนตาให้เข้ากับรูปตาแต่ละบุคคล',
                },
                {
                  num: '03',
                  title: 'ราคาเป็นมิตร',
                  desc: 'เหมาะสำหรับนักเรียน นักศึกษา และวัยทำงาน',
                },
                {
                  num: '04',
                  title: 'ประหยัดเวลาแต่งหน้า',
                  desc: 'ตื่นมาก็สวยละมุน มั่นใจพร้อมออกจากบ้าน',
                },
              ].map((item) => (
                <div key={item.num} className="flex items-start gap-3 px-5 py-4">
                  <span className="font-display text-sm font-bold text-accent tabular-nums pt-0.5">
                    {item.num}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{item.title}</p>
                    <p className="text-xs text-muted mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Catalog Section */}
        <section id="catalog" className="py-10 lg:py-12">
          <div className="mx-auto max-w-[1200px] px-5">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-5">
              <div>
                <h2 className="font-display text-2xl font-bold text-ink">
                  บริการและสินค้าของเรา
                </h2>
                <p className="text-sm text-muted mt-1">
                  เลือกดูรูปแบบการต่อขนตา บริการเติม/ถอด และอุปกรณ์ดูแลขนตา
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="ค้นหาต่อขนตา วอลลุ่ม เติมขนตา..."
                    aria-label="ค้นหาบริการหรือสินค้า"
                    className="h-10 w-full sm:w-64 rounded-[6px] border border-line bg-surface pl-9 pr-3 text-sm text-ink placeholder:text-muted/80"
                  />
                </div>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortMode)}
                  aria-label="เรียงลำดับ"
                  className="h-10 rounded-[6px] border border-line bg-surface px-3 text-sm text-ink"
                >
                  <option value="featured">เรียงตาม: แนะนำ</option>
                  <option value="price-asc">ราคา: ต่ำไปสูง</option>
                  <option value="price-desc">ราคา: สูงไปต่ำ</option>
                  <option value="popular">ยอดจอง/ยอดขายสูงสุด</option>
                </select>
              </div>
            </div>

            {/* Interactive Group Filter Tabs */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="ตัวกรองหมวดหมู่"
                className="inline-flex flex-wrap items-center gap-1 rounded-[6px] bg-[#ECEEF3] p-1"
              >
                {GROUP_TABS.map((tab) => {
                  const active = group === tab.id && category === 'all';
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setGroup(tab.id);
                        setCategory('all');
                      }}
                      className={`rounded-[4px] px-3.5 py-1.5 text-sm whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? 'bg-surface font-semibold text-ink shadow-xs'
                          : 'font-medium text-muted hover:text-ink'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-muted tabular-nums">
                แสดง {filteredProducts.length} รายการ
                {category !== 'all' && (
                  <>
                    <span aria-hidden="true"> · </span>
                    <button
                      type="button"
                      onClick={() => setCategory('all')}
                      className="text-accent hover:underline cursor-pointer"
                    >
                      แสดงทั้งหมด
                    </button>
                  </>
                )}
              </p>
            </div>

            {/* 3-Column Uniform Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="rounded-[10px] border border-line bg-surface px-6 py-14 text-center">
                <p className="text-sm text-muted mb-4">
                  ไม่พบบริการหรือสินค้าที่ตรงกับคำค้นหา
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCategory('all');
                    setGroup('all');
                    setSearch('');
                  }}
                  className="rounded-[6px] border border-line bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors cursor-pointer"
                >
                  ล้างตัวกรองทั้งหมด
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((item) => (
                  <article
                    key={item.id}
                    className="group flex flex-col overflow-hidden rounded-[10px] border border-line bg-surface transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(item)}
                      className="aspect-[4/3] w-full overflow-hidden bg-[#ECEEF3] cursor-pointer text-left"
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>

                    <div className="flex flex-1 flex-col p-4 sm:p-5">
                      <p className="text-xs text-muted mb-1.5">
                        {item.categoryLabel}
                        <span aria-hidden="true"> · </span>
                        {item.duration}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(item)}
                        className="text-left font-display text-base font-semibold text-ink hover:text-accent transition-colors mb-1.5 cursor-pointer"
                      >
                        {item.name}
                      </button>
                      <p className="text-sm text-muted leading-relaxed flex-1 mb-4">
                        {item.description}
                      </p>

                      <div className="flex items-baseline justify-between gap-2 mb-3.5 tabular-nums">
                        <span className="font-display text-xl font-bold text-accent">
                          {formatThb(item.price)}
                        </span>
                        <span className="text-xs text-muted">
                          คะแนน {item.rating} · {item.sold} รายการ
                        </span>
                      </div>

                      <div className="grid grid-cols-[1fr_auto] gap-2">
                        <button
                          type="button"
                          onClick={() => handleAddToCart(item)}
                          className="h-10 rounded-[6px] bg-accent px-3 text-sm font-semibold text-white hover:bg-accent-hover transition-colors whitespace-nowrap cursor-pointer"
                        >
                          เพิ่มลงตะกร้า
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(item)}
                          className="h-10 rounded-[6px] border border-line bg-surface px-3 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors whitespace-nowrap cursor-pointer"
                        >
                          รายละเอียด
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* About & Target Audience Section */}
        <section id="about" className="pb-16">
          <div className="mx-auto max-w-[1200px] px-5">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] items-stretch overflow-hidden rounded-[10px] border border-line bg-surface">
              <div className="bg-[#ECEEF3] aspect-[4/3] lg:aspect-auto">
                <SafeImage
                  src={ABOUT_IMAGE}
                  alt="ชุดอุปกรณ์ดูแลขนตา Ying Eyelash Extension"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-11">
                <p className="text-xs font-semibold text-accent mb-2">
                  เกี่ยวกับ Ying Eyelash Extension
                </p>
                <h2 className="font-display text-2xl font-bold text-ink text-balance mb-3.5">
                  ออกแบบความสวยที่พอดีกับคุณ เป็นกันเองในราคาสบายกระเป๋า
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-muted mb-6">
                  ร้านต่อขนตาของเราพร้อมมอบความสวยงามให้ดวงตาของคุณดูโดดเด่นและมีเสน่ห์มากยิ่งขึ้น
                  ด้วยบริการต่อขนตาที่มีให้เลือกหลายรูปแบบ ใช้วัสดุที่มีคุณภาพ ใส่ใจในทุกรายละเอียด
                  และให้บริการอย่างพิถีพิถัน เพื่อให้ลูกค้าได้รับความสวยงามอย่างเป็นธรรมชาติ
                  สบายตา และมั่นใจในทุกวัน
                </p>

                <div className="mb-6">
                  <h3 className="font-display text-sm font-semibold text-ink mb-2.5">
                    เหมาะสำหรับใคร
                  </h3>
                  <ul className="space-y-2 text-sm text-muted list-disc pl-5">
                    <li>
                      <strong className="font-semibold text-ink">นักเรียนและนักศึกษา</strong>{' '}
                      เพิ่มความสดใสละมุนไปเรียนได้ทุกวัน ในราคาที่เข้าถึงได้
                    </li>
                    <li>
                      <strong className="font-semibold text-ink">วัยทำงาน</strong>{' '}
                      ช่วยประหยัดเวลาแต่งหน้ายามเช้า พร้อมลุคที่ดูเรียบร้อยและมั่นใจ
                    </li>
                    <li>
                      <strong className="font-semibold text-ink">ผู้หญิงทุกวัยที่รักความสวยงาม</strong>{' '}
                      ชื่นชอบการดูแลตัวเองและอยากเพิ่มเสน่ห์ให้ดวงตาอย่างเป็นธรรมชาติ
                    </li>
                  </ul>
                </div>

                <div className="border-t border-line pt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
                  <span>เปิดให้บริการทุกวัน 10:00 – 20:00 น.</span>
                  <span aria-hidden="true">·</span>
                  <span>ยินดีให้คำปรึกษาเรื่องทรงขนตาฟรีก่อนเริ่มทำ</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-navy text-white/85 py-12">
        <div className="mx-auto max-w-[1200px] px-5 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-display text-lg font-bold text-white mb-2.5">
              Ying Eyelash Extension
            </h3>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              ร้านต่อขนตาและจำหน่ายอุปกรณ์ดูแลขนตา บริการเป็นกันเอง ราคาเหมาะสม
              ใส่ใจความพึงพอใจของลูกค้าทุกคน
            </p>
            <button
              type="button"
              onClick={() => setSourceModalOpen(true)}
              className="mt-4 inline-flex items-center gap-2 rounded-[6px] border border-white/25 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>ดาวน์โหลดโค้ดแยก 3 ไฟล์ (HTML / CSS / JS)</span>
            </button>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-white mb-3">
              ประเภทบริการและสินค้า
            </h4>
            <ul className="space-y-2 text-sm text-white/75">
              {SIDEBAR_CATEGORIES.filter((c) => c.id !== 'all').map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => jumpToCatalog(item.id, 'all')}
                    className="hover:text-white hover:underline transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-white mb-3">
              ข้อมูลติดต่อและการจอง
            </h4>
            <p className="text-sm text-white/75 mb-2">
              เปิดบริการทุกวัน: 10:00 – 20:00 น.
            </p>
            <p className="text-sm text-white/75 mb-4">
              ชำระที่ร้าน · โอนพร้อมเพย์ · เก็บเงินปลายทาง (อุปกรณ์)
            </p>
            <p className="text-xs text-white/55">
              &copy; 2026 Ying Eyelash Extension. สงวนลิขสิทธิ์
            </p>
          </div>
        </div>
      </footer>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      <SourceCodeModal
        open={sourceModalOpen}
        onClose={() => setSourceModalOpen(false)}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-[6px] bg-ink px-4 py-2.5 text-sm font-medium text-white shadow-lg whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
