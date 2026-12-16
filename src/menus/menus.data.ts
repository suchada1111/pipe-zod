export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: 'rice' | 'noodle' | 'drink' | 'dessert';
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวกะเพราหมูสับไข่ดาว', shop: 'ครัวป้าแจ๋ว', category: 'rice', price: 45, spicyLevel: 3 },
  { id: 2, name: 'ข้าวผัดหมู', shop: 'ครัวป้าแจ๋ว', category: 'rice', price: 40, spicyLevel: 0 },
  { id: 3, name: 'ก๋วยเตี๋ยวเรือหมูน้ำตก', shop: 'เจ๊นกเตี๋ยวเรือ', category: 'noodle', price: 50, spicyLevel: 4 },
  { id: 4, name: 'บะหมี่เกี๊ยวหมูแดง', shop: 'เจ๊นกเตี๋ยวเรือ', category: 'noodle', price: 45, spicyLevel: 1 },
  { id: 5, name: 'ชาไทยเย็น', shop: 'คาเฟ่หน้ามอ', category: 'drink', price: 30, spicyLevel: 0 },
  { id: 6, name: 'อเมริกาโน่เย็น', shop: 'คาเฟ่หน้ามอ', category: 'drink', price: 35, spicyLevel: 0 },
  { id: 7, name: 'บัวลอยไข่หวาน', shop: 'หวานใจขนมไทย', category: 'dessert', price: 25, spicyLevel: 0 },
  { id: 8, name: 'ข้าวเหนียวมะม่วง', shop: 'หวานใจขนมไทย', category: 'dessert', price: 60, spicyLevel: 0 },
  { id: 9, name: 'ข้าวหมูทอดกระเทียม', shop: 'ครัวลุงพล', category: 'rice', price: 40, spicyLevel: 0 },
  { id: 10, name: 'ต้มยำกุ้งน้ำข้นราดข้าว', shop: 'ครัวลุงพล', category: 'rice', price: 65, spicyLevel: 5 },
];