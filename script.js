const PRODUCTS = [
  {
    id: 'natural',
    name: 'ต่อขนตาแบบธรรมชาติ',
    category: 'natural',
    group: 'extension',
    categoryLabel: 'บริการต่อขนตา',
    duration: 'ประมาณ 60 นาที',
    price: 590,
    rating: '4.9',
    sold: 342,
    description: 'เพิ่มความหวานให้ดวงตา ดูสวยละมุน น้ำหนักเบาสบายตา เหมาะสำหรับนักเรียน นักศึกษา และลุคประจำวัน',
    details: 'คัดเลือกเส้นขนตานุ่มพิเศษ เรียงตัวเป็นธรรมชาติไม่หนักเปลือกตา ช่วยให้ดวงตาดูหวานสดใสและประหยัดเวลาแต่งหน้าในทุกเช้า',
    options: ['ความงอน C · ยาว 9–11 มม.', 'ความงอน C · ยาว 10–12 มม.', 'ความงอน CC · ยาว 10–12 มม.'],
    image: 'src/assets/images/lash_natural_1798618363255.jpg'
  },
  {
    id: 'volume',
    name: 'ต่อขนตาแบบวอลลุ่ม',
    category: 'volume',
    group: 'extension',
    categoryLabel: 'บริการต่อขนตา',
    duration: 'ประมาณ 90 นาที',
    price: 890,
    rating: '4.9',
    sold: 218,
    description: 'เพิ่มความหนาและความโดดเด่น จับช่อฟูนุ่มอย่างประณีต ดวงตาดูคมชัดมีเสน่ห์ในทุกมุมมอง',
    details: 'เทคนิคจับช่อเส้นบางพิเศษหลายเส้นต่อหนึ่งขนตาจริง ให้วอลลุ่มฟูนุ่มสวยหรู ไม่บาดตาและอยู่ได้นาน',
    options: ['3D วอลลุ่ม · ฟูนุ่มกำลังดี', '5D วอลลุ่ม · หนาโดดเด่น', 'Wet Look · จับช่อมีมิติ'],
    image: 'src/assets/images/lash_volume_1798618362832.jpg'
  },
  {
    id: 'classic',
    name: 'ต่อขนตาแบบเส้นต่อเส้น',
    category: 'classic',
    group: 'extension',
    categoryLabel: 'บริการต่อขนตา',
    duration: 'ประมาณ 75 นาที',
    price: 690,
    rating: '4.8',
    sold: 295,
    description: 'สวยเรียงเส้น ดูเป็นธรรมชาติ เหมือนปัดมาสคาร่าบาง ๆ ตลอดวัน สบายตาและดูแลรักษาง่าย',
    details: 'ต่อขนตาหนึ่งเส้นต่อหนึ่งขนตาจริงอย่างพิถีพิถัน เน้นความเรียบเนียนและสะอาดตา เหมาะกับวัยทำงานและทุกโอกาส',
    options: ['ทรง Dolly · ตากลมโต', 'ทรง Cat Eye · หางตาเฉี่ยว', 'ทรง Natural · เรียงเส้นพอดี'],
    image: 'src/assets/images/lash_classic_1798618364993.jpg'
  },
  {
    id: 'refill',
    name: 'บริการเติมขนตา',
    category: 'refill',
    group: 'maintenance',
    categoryLabel: 'บริการเติมและถอด',
    duration: 'ประมาณ 40–50 นาที',
    price: 390,
    rating: '4.9',
    sold: 184,
    description: 'เพิ่มความเต็มให้ขนตาที่หลุดร่วง ช่วยคงความสวยเป๊ะและยืดอายุการใช้งานของขนตาชุดเดิม',
    details: 'ช่างจะทำความสะอาดโคนขนตาและตรวจเช็กทรงก่อนเติมในส่วนที่หลุดร่วงตามรอบธรรมชาติ แนะนำเติมทุก 2–3 สัปดาห์',
    options: ['เติมแบบธรรมชาติ / เส้นต่อเส้น', 'เติมแบบวอลลุ่ม (+฿100)'],
    image: 'src/assets/images/lash_refill_1798618363220.jpg'
  },
  {
    id: 'removal',
    name: 'บริการถอดขนตา',
    category: 'removal',
    group: 'maintenance',
    categoryLabel: 'บริการเติมและถอด',
    duration: 'ประมาณ 20 นาที',
    price: 150,
    rating: '5.0',
    sold: 162,
    description: 'ถอดอย่างถูกวิธีโดยช่างผู้เชี่ยวชาญ ใช้น้ำยาเนื้อครีมอ่อนโยน ไม่แสบตา และถนอมขนตาจริง',
    details: 'ดูแลการถอดขนตาอย่างเบามือ พร้อมเช็ดทำความสะอาดและบำรุงโคนขนตาหลังถอด เพื่อป้องกันขนตาจริงหลุดร่วง',
    options: ['ถอดขนตาอย่างเดียว', 'ถอดขนตา + เคลือบเซรั่มบำรุง'],
    image: 'src/assets/images/lash_removal_1798618364719.jpg'
  },
  {
    id: 'care',
    name: 'จำหน่ายอุปกรณ์ดูแลขนตา',
    category: 'care',
    group: 'care',
    categoryLabel: 'อุปกรณ์ดูแลขนตา',
    duration: 'จัดส่งทั่วประเทศ / รับที่ร้าน',
    price: 290,
    rating: '4.9',
    sold: 410,
    description: 'ช่วยดูแลขนตาให้สะอาดและสวยงาม เซตโฟมทำความสะอาด แปรงขนนุ่ม และแปรงหวีขนตาพกพาสะดวก',
    details: 'สูตรอ่อนโยนปราศจากน้ำมัน (Oil-Free) ไม่ทำลายกาวต่อขนตา ช่วยลดการสะสมของสิ่งสกปรกและยืดอายุขนตาต่อ',
    options: ['ชุดเริ่มต้น (โฟม + แปรงล้าง + หวี)', 'โฟมล้างขนตาขนาด 60 มล.', 'เซตแปรงหวีขนตา 10 ชิ้น'],
    image: 'src/assets/images/lash_care_kit_1798618365433.jpg'
  }
];

const STORAGE_KEY = 'ying_lash_cart';
let state = {
  category: 'all',
  group: 'all',
  search: '',
  sort: 'featured',
  cart: loadCart()
};

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
  updateCartCount();
}

function formatPrice(num) {
  return '฿' + Number(num).toLocaleString('th-TH');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 2400);
}

function updateCartCount() {
  const total = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const el = document.getElementById('cartCount');
  if (el) el.textContent = String(total);
}

function getFilteredProducts() {
  let list = PRODUCTS.filter(p => {
    const matchCategory = state.category === 'all' || p.category === state.category;
    const matchGroup = state.group === 'all' || p.group === state.group;
    const q = state.search.trim().toLowerCase();
    const matchSearch = !q ||
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q);
    return matchCategory && matchGroup && matchSearch;
  });

  if (state.sort === 'price-asc') {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === 'price-desc') {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (state.sort === 'popular') {
    list = [...list].sort((a, b) => b.sold - a.sold);
  }
  return list;
}

function renderProducts() {
  const grid = document.getElementById('productGrid');
  const meta = document.getElementById('resultsMeta');
  const empty = document.getElementById('emptyState');
  const items = getFilteredProducts();

  meta.textContent = `แสดง ${items.length} รายการ`;

  if (items.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');
  grid.innerHTML = items.map(item => `
    <article class="product-card">
      <div class="card-media" data-open-modal="${item.id}">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
      </div>
      <div class="card-body">
        <div class="card-meta">${item.categoryLabel} · ${item.duration}</div>
        <h3 class="card-title" data-open-modal="${item.id}">${item.name}</h3>
        <p class="card-desc">${item.description}</p>
        <div class="card-stats">
          <span class="card-price">${formatPrice(item.price)}</span>
          <span class="card-rating">คะแนน ${item.rating} · ${item.sold} รายการ</span>
        </div>
        <div class="card-actions">
          <button type="button" class="btn-primary" data-add-cart="${item.id}">เพิ่มลงตะกร้า</button>
          <button type="button" class="btn-secondary" data-open-modal="${item.id}">ดูรายละเอียด</button>
        </div>
      </div>
    </article>
  `).join('');
}

function syncActiveFilters() {
  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.category === state.category);
  });
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.group === state.group);
  });
}

function addToCart(productId, variant) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const selectedVariant = variant || product.options[0];
  const existing = state.cart.find(item => item.id === product.id && item.variant === selectedVariant);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      variant: selectedVariant,
      qty: 1
    });
  }
  saveCart();
  showToast(`เพิ่ม "${product.name}" ลงตะกร้าแล้ว`);
}

function openProductModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById('productModal');
  const content = document.getElementById('modalContent');
  let selectedOption = product.options[0];

  content.innerHTML = `
    <div class="pdp-grid">
      <div class="pdp-media">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="pdp-info">
        <div class="card-meta">${product.categoryLabel} · ${product.duration}</div>
        <h2 id="modalTitle">${product.name}</h2>
        <div class="pdp-price">${formatPrice(product.price)}</div>
        <p>${product.details}</p>
        <div>
          <span class="option-label">เลือกรูปแบบ</span>
          <div class="option-grid" id="modalOptions">
            ${product.options.map((opt, idx) => `
              <button type="button" class="opt-btn ${idx === 0 ? 'selected' : ''}" data-opt="${opt}">${opt}</button>
            `).join('')}
          </div>
        </div>
        <button type="button" class="btn-primary" id="modalAddBtn">เพิ่มลงตะกร้า</button>
      </div>
    </div>
  `;

  content.querySelectorAll('.opt-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedOption = btn.dataset.opt;
      content.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
  });

  content.querySelector('#modalAddBtn').addEventListener('click', () => {
    addToCart(product.id, selectedOption);
    modal.classList.add('hidden');
  });

  modal.classList.remove('hidden');
}

function renderCartDrawer(confirmedOrderId = null) {
  const body = document.getElementById('cartBody');

  if (confirmedOrderId) {
    body.innerHTML = `
      <div class="order-confirm">
        <h3>ยืนยันคำสั่งซื้อและนัดหมายสำเร็จ</h3>
        <p>หมายเลขรายการ <strong>#${confirmedOrderId}</strong></p>
        <p>ทางร้านได้รับข้อมูลของคุณเรียบร้อยแล้ว และจะติดต่อกลับเพื่อยืนยันคิวหรือแจ้งเลขพัสดุโดยเร็วที่สุด</p>
        <button type="button" class="btn-primary" id="doneOrderBtn">เลือกดูบริการต่อ</button>
      </div>
    `;
    body.querySelector('#doneOrderBtn').addEventListener('click', () => {
      document.getElementById('cartDrawer').classList.add('hidden');
    });
    return;
  }

  if (state.cart.length === 0) {
    body.innerHTML = `
      <div class="empty-state">
        <p>ยังไม่มีบริการหรือสินค้าในตะกร้า</p>
        <button type="button" class="btn-primary" id="browseMoreBtn">เลือกดูบริการและสินค้า</button>
      </div>
    `;
    body.querySelector('#browseMoreBtn').addEventListener('click', () => {
      document.getElementById('cartDrawer').classList.add('hidden');
    });
    return;
  }

  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  body.innerHTML = `
    <div>
      ${state.cart.map((item, idx) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}">
          <div>
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-variant">${item.variant}</div>
            <div class="cart-item-row">
              <div class="qty-control">
                <button type="button" data-dec="${idx}" aria-label="ลดจำนวน">−</button>
                <span>${item.qty}</span>
                <button type="button" data-inc="${idx}" aria-label="เพิ่มจำนวน">+</button>
              </div>
              <strong>${formatPrice(item.price * item.qty)}</strong>
            </div>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="cart-summary">
      <span>ยอดรวมทั้งหมด</span>
      <span>${formatPrice(subtotal)}</span>
    </div>

    <form class="checkout-form" id="checkoutForm">
      <div class="form-field">
        <label for="custName">ชื่อ-นามสกุล</label>
        <input type="text" id="custName" required placeholder="กรอกชื่อผู้จองหรือผู้รับสินค้า">
      </div>
      <div class="form-field">
        <label for="custPhone">เบอร์โทรศัพท์</label>
        <input type="tel" id="custPhone" required placeholder="08X-XXX-XXXX">
      </div>
      <div class="form-field">
        <label for="custNote">วันที่สะดวกจองคิว / ที่อยู่จัดส่งอุปกรณ์</label>
        <textarea id="custNote" rows="2" required placeholder="ระบุวันเวลาที่สะดวก หรือที่อยู่จัดส่ง"></textarea>
      </div>
      <div class="form-field">
        <label for="custPayment">วิธีชำระเงิน</label>
        <select id="custPayment">
          <option>ชำระที่ร้านหลังรับบริการ</option>
          <option>โอนเงินผ่านพร้อมเพย์</option>
          <option>เก็บเงินปลายทาง (เฉพาะอุปกรณ์)</option>
        </select>
      </div>
      <button type="submit" class="btn-primary">ยืนยันการจอง / สั่งซื้อ</button>
    </form>
  `;

  body.querySelectorAll('[data-inc]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.cart[Number(btn.dataset.inc)].qty += 1;
      saveCart();
      renderCartDrawer();
    });
  });

  body.querySelectorAll('[data-dec]').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.dec);
      if (state.cart[i].qty > 1) {
        state.cart[i].qty -= 1;
      } else {
        state.cart.splice(i, 1);
      }
      saveCart();
      renderCartDrawer();
    });
  });

  body.querySelector('#checkoutForm').addEventListener('submit', e => {
    e.preventDefault();
    const orderId = 'YE' + Math.floor(1000 + Math.random() * 9000);
    state.cart = [];
    saveCart();
    renderCartDrawer(orderId);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  renderProducts();

  // Sidebar categories
  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.category;
      state.group = 'all';
      syncActiveFilters();
      renderProducts();
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Group tabs
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      state.group = tab.dataset.group;
      state.category = 'all';
      syncActiveFilters();
      renderProducts();
    });
  });

  // Header & footer links
  document.querySelectorAll('[data-filter-link]').forEach(link => {
    link.addEventListener('click', () => {
      const target = link.dataset.filterLink;
      if (['all', 'extension', 'maintenance', 'care'].includes(target)) {
        state.group = target;
        state.category = 'all';
      } else {
        state.category = target;
        state.group = 'all';
      }
      syncActiveFilters();
      renderProducts();
    });
  });

  // Search & Sort
  document.getElementById('searchInput').addEventListener('input', e => {
    state.search = e.target.value;
    renderProducts();
  });

  document.getElementById('sortSelect').addEventListener('change', e => {
    state.sort = e.target.value;
    renderProducts();
  });

  document.getElementById('resetFilterBtn').addEventListener('click', () => {
    state.category = 'all';
    state.group = 'all';
    state.search = '';
    document.getElementById('searchInput').value = '';
    syncActiveFilters();
    renderProducts();
  });

  // Delegate product grid actions
  document.getElementById('productGrid').addEventListener('click', e => {
    const addBtn = e.target.closest('[data-add-cart]');
    if (addBtn) {
      addToCart(addBtn.dataset.addCart);
      return;
    }
    const openEl = e.target.closest('[data-open-modal]');
    if (openEl) {
      openProductModal(openEl.dataset.openModal);
    }
  });

  // Modal close
  document.getElementById('closeModalBtn').addEventListener('click', () => {
    document.getElementById('productModal').classList.add('hidden');
  });
  document.getElementById('productModal').addEventListener('click', e => {
    if (e.target.id === 'productModal') {
      e.currentTarget.classList.add('hidden');
    }
  });

  // Cart drawer toggle
  document.getElementById('openCartBtn').addEventListener('click', () => {
    renderCartDrawer();
    document.getElementById('cartDrawer').classList.remove('hidden');
  });
  document.getElementById('closeCartBtn').addEventListener('click', () => {
    document.getElementById('cartDrawer').classList.add('hidden');
  });
  document.getElementById('cartDrawer').addEventListener('click', e => {
    if (e.target.id === 'cartDrawer') {
      e.currentTarget.classList.add('hidden');
    }
  });
});
