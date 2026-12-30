export type ServiceGroup = 'all' | 'extension' | 'maintenance' | 'care';

export type ServiceCategory =
  | 'all'
  | 'natural'
  | 'volume'
  | 'classic'
  | 'refill'
  | 'removal'
  | 'care';

export interface ProductItem {
  id: Exclude<ServiceCategory, 'all'>;
  name: string;
  group: Exclude<ServiceGroup, 'all'>;
  categoryLabel: string;
  duration: string;
  price: number;
  rating: string;
  sold: number;
  description: string;
  details: string;
  options: string[];
  image: string;
  isPhysicalProduct?: boolean;
}

export interface CartEntry {
  id: ProductItem['id'];
  name: string;
  price: number;
  image: string;
  variant: string;
  qty: number;
}

export const SIDEBAR_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'บริการและสินค้าทั้งหมด' },
  { id: 'natural', label: 'ต่อขนตาแบบธรรมชาติ' },
  { id: 'volume', label: 'ต่อขนตาแบบวอลลุ่ม' },
  { id: 'classic', label: 'ต่อขนตาแบบเส้นต่อเส้น' },
  { id: 'refill', label: 'บริการเติมขนตา' },
  { id: 'removal', label: 'บริการถอดขนตา' },
  { id: 'care', label: 'อุปกรณ์ดูแลขนตา' },
];

export const GROUP_TABS: { id: ServiceGroup; label: string }[] = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'extension', label: 'บริการต่อขนตา' },
  { id: 'maintenance', label: 'บริการเติมและถอด' },
  { id: 'care', label: 'อุปกรณ์ดูแลขนตา' },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'natural',
    name: 'ต่อขนตาแบบธรรมชาติ',
    group: 'extension',
    categoryLabel: 'บริการต่อขนตา',
    duration: 'ประมาณ 60 นาที',
    price: 590,
    rating: '4.9',
    sold: 342,
    description:
      'เพิ่มความหวานให้ดวงตา ดูสวยละมุน น้ำหนักเบาสบายตา เหมาะสำหรับนักเรียน นักศึกษา และลุคประจำวัน',
    details:
      'คัดเลือกเส้นขนตานุ่มพิเศษ เรียงตัวเป็นธรรมชาติไม่หนักเปลือกตา ช่วยให้ดวงตาดูหวานสดใสและประหยัดเวลาแต่งหน้าในทุกเช้า',
    options: [
      'ความงอน C · ยาว 9–11 มม.',
      'ความงอน C · ยาว 10–12 มม.',
      'ความงอน CC · ยาว 10–12 มม.',
    ],
    image: '/src/assets/images/lash_natural_1798618363255.jpg',
  },
  {
    id: 'volume',
    name: 'ต่อขนตาแบบวอลลุ่ม',
    group: 'extension',
    categoryLabel: 'บริการต่อขนตา',
    duration: 'ประมาณ 90 นาที',
    price: 890,
    rating: '4.9',
    sold: 218,
    description:
      'เพิ่มความหนาและความโดดเด่น จับช่อฟูนุ่มอย่างประณีต ดวงตาดูคมชัดมีเสน่ห์ในทุกมุมมอง',
    details:
      'เทคนิคจับช่อเส้นบางพิเศษหลายเส้นต่อหนึ่งขนตาจริง ให้วอลลุ่มฟูนุ่มสวยหรู ไม่บาดตาและอยู่ได้นาน',
    options: [
      '3D วอลลุ่ม · ฟูนุ่มกำลังดี',
      '5D วอลลุ่ม · หนาโดดเด่น',
      'Wet Look · จับช่อมีมิติ',
    ],
    image: '/src/assets/images/lash_volume_1798618362832.jpg',
  },
  {
    id: 'classic',
    name: 'ต่อขนตาแบบเส้นต่อเส้น',
    group: 'extension',
    categoryLabel: 'บริการต่อขนตา',
    duration: 'ประมาณ 75 นาที',
    price: 690,
    rating: '4.8',
    sold: 295,
    description:
      'สวยเรียงเส้น ดูเป็นธรรมชาติ เหมือนปัดมาสคาร่าบาง ๆ ตลอดวัน สบายตาและดูแลรักษาง่าย',
    details:
      'ต่อขนตาหนึ่งเส้นต่อหนึ่งขนตาจริงอย่างพิถีพิถัน เน้นความเรียบเนียนและสะอาดตา เหมาะกับวัยทำงานและทุกโอกาส',
    options: [
      'ทรง Dolly · ตากลมโต',
      'ทรง Cat Eye · หางตาเฉี่ยว',
      'ทรง Natural · เรียงเส้นพอดี',
    ],
    image: '/src/assets/images/lash_classic_1798618364993.jpg',
  },
  {
    id: 'refill',
    name: 'บริการเติมขนตา',
    group: 'maintenance',
    categoryLabel: 'บริการเติมและถอด',
    duration: 'ประมาณ 40–50 นาที',
    price: 390,
    rating: '4.9',
    sold: 184,
    description:
      'เพิ่มความเต็มให้ขนตาที่หลุดร่วง ช่วยคงความสวยเป๊ะและยืดอายุการใช้งานของขนตาชุดเดิม',
    details:
      'ช่างจะทำความสะอาดโคนขนตาและตรวจเช็กทรงก่อนเติมในส่วนที่หลุดร่วงตามรอบธรรมชาติ แนะนำเติมทุก 2–3 สัปดาห์',
    options: ['เติมแบบธรรมชาติ / เส้นต่อเส้น', 'เติมแบบวอลลุ่ม (+฿100)'],
    image: '/src/assets/images/lash_refill_1798618363220.jpg',
  },
  {
    id: 'removal',
    name: 'บริการถอดขนตา',
    group: 'maintenance',
    categoryLabel: 'บริการเติมและถอด',
    duration: 'ประมาณ 20 นาที',
    price: 150,
    rating: '5.0',
    sold: 162,
    description:
      'ถอดอย่างถูกวิธีโดยช่างผู้เชี่ยวชาญ ใช้น้ำยาเนื้อครีมอ่อนโยน ไม่แสบตา และถนอมขนตาจริง',
    details:
      'ดูแลการถอดขนตาอย่างเบามือ พร้อมเช็ดทำความสะอาดและบำรุงโคนขนตาหลังถอด เพื่อป้องกันขนตาจริงหลุดร่วง',
    options: ['ถอดขนตาอย่างเดียว', 'ถอดขนตา + เคลือบเซรั่มบำรุง'],
    image: '/src/assets/images/lash_removal_1798618364719.jpg',
  },
  {
    id: 'care',
    name: 'จำหน่ายอุปกรณ์ดูแลขนตา',
    group: 'care',
    categoryLabel: 'อุปกรณ์ดูแลขนตา',
    duration: 'จัดส่งทั่วประเทศ / รับที่ร้าน',
    price: 290,
    rating: '4.9',
    sold: 410,
    description:
      'ช่วยดูแลขนตาให้สะอาดและสวยงาม เซตโฟมทำความสะอาด แปรงขนนุ่ม และแปรงหวีขนตาพกพาสะดวก',
    details:
      'สูตรอ่อนโยนปราศจากน้ำมัน (Oil-Free) ไม่ทำลายกาวต่อขนตา ช่วยลดการสะสมของสิ่งสกปรกและยืดอายุขนตาต่อ',
    options: [
      'ชุดเริ่มต้น (โฟม + แปรงล้าง + หวี)',
      'โฟมล้างขนตาขนาด 60 มล.',
      'เซตแปรงหวีขนตา 10 ชิ้น',
    ],
    image: '/src/assets/images/lash_care_kit_1798618365433.jpg',
    isPhysicalProduct: true,
  },
];

export const HERO_IMAGE = '/src/assets/images/lash_classic_1798618364993.jpg';
export const ABOUT_IMAGE = '/src/assets/images/lash_care_kit_1798618365433.jpg';

export function formatThb(value: number): string {
  return `฿${value.toLocaleString('th-TH')}`;
}
