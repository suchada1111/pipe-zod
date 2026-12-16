import { z } from 'zod';

export const MenuCategorySchema = z.enum([
  'rice',
  'noodle',
  'main',
  'snack',
  'drink',
  'dessert',
]);

const BaseMenuSchema = z.object({
  name: z.string().trim().min(1, 'ต้องระบุชื่อเมนู').max(120, 'ชื่อเมนูยาวเกิน 120 อักขระ'),
  shop: z.string().trim().min(1, 'ต้องระบุชื่อร้าน').max(60, 'ชื่อร้านยาวเกิน 60 อักขระ'),
  category: MenuCategorySchema,
  price: z.number().int('ราคาต้องเป็นจำนวนเต็ม').min(10, 'ราคาต้องตั้งแต่ 10 บาทขึ้นไป').max(500),
  spicyLevel: z.number().int('ระดับความเผ็ดต้องเป็นจำนวนเต็ม').min(0).max(5),
});

export const CreateMenuSchema = BaseMenuSchema.refine(
  (data) => !((data.category === 'drink' || data.category === 'dessert') && data.spicyLevel !== 0),
  {
    message: 'หมวด drink หรือ dessert ต้องมีระดับความเผ็ด (spicyLevel) เป็น 0 เท่านั้น',
    path: ['spicyLevel'],
  },
);

export const UpdateMenuSchema = BaseMenuSchema
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(
    (data) => !(
      (data.category === 'drink' || data.category === 'dessert') &&
      data.spicyLevel !== undefined &&
      data.spicyLevel !== 0
    ),
    {
      message: 'หมวด drink หรือ dessert ต้องมีระดับความเผ็ด (spicyLevel) เป็น 0 เท่านั้น',
      path: ['spicyLevel'],
    },
  );

export const QueryMenusSchema = z.object({
  category: MenuCategorySchema.optional(),
  maxPrice: z.preprocess(
    (v) => (v === '' ? undefined : v),
    z.coerce.number().int('maxPrice ต้องเป็นจำนวนเต็ม').min(0, 'maxPrice ต้องไม่ติดลบ').optional(),
  ),
  page: z.coerce.number().int('page ต้องเป็นจำนวนเต็ม').min(1).default(1),
  limit: z.coerce.number().int('limit ต้องเป็นจำนวนเต็ม').min(1).max(50).default(10),
});

export const SearchMenusSchema = z.object({
  q: z.string({ error: 'ต้องระบุคำค้น q ใน Query String' }).trim().min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;
export type QueryMenusDto = z.infer<typeof QueryMenusSchema>;
export type SearchMenusDto = z.infer<typeof SearchMenusSchema>;