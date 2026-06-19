export type Camp = {
  id: string;
  name: string;
  location: string;
  description: string;
  needs: { item: string; qty: number }[];
  image?: string;
};

export const CAMPS: Camp[] = [
  {
    id: "camp-a",
    name: "مخيم أ - الشمال",
    location: "الشمال",
    description: "مخيم يضم أسر نازحة بحاجة للمأوى والمواد الغذائية.",
    needs: [
      { item: "ماء", qty: 1200 },
      { item: "وجبات جاهزة", qty: 800 },
      { item: "أغطية", qty: 400 },
    ],
    image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "camp-b",
    name: "مخيم ب - الجنوب",
    location: "الجنوب",
    description: "مخيم صغير يركز على الدعم الطبي والأسري.",
    needs: [
      { item: "أدوية", qty: 300 },
      { item: "حمالات", qty: 50 },
    ],
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "camp-c",
    name: "مخيم ج - الشرق",
    location: "الشرق",
    description: "مخيم مختلط لعائلات متعددة مع حاجة لصيانة المرافق.",
    needs: [
      { item: "مواد بناء", qty: 200 },
      { item: "خيام", qty: 150 },
    ],
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
  },
];
