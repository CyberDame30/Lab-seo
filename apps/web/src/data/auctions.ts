export type AuctionItem = {
  id: number;
  title: string;
  date: string;
  time: string;
  lots: number;
  seller: string;
  sellerCode: string;
  category: string;
  image: string;
};

export const auctions: AuctionItem[] = [
  {
    id: 1,
    title: "Колекційні значки та нагороди",
    date: "26.02",
    time: "5 березня, Чт, 19:30",
    lots: 63,
    seller: "TryHub",
    sellerCode: "83655",
    category: "Нагороди",
    image: "https://images.unsplash.com/photo-1610375461369-d613b5646c61?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    title: "Монети та медалі",
    date: "27.02",
    time: "6 березня, Пт, 19:30",
    lots: 67,
    seller: "TryHub",
    sellerCode: "83655",
    category: "Монети",
    image: "https://images.unsplash.com/photo-1610375577928-3a12bcfbbd3b?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    title: "Банкноти Європи 07.03.2026",
    date: "07.03",
    time: "7 березня, Сб, 18:00",
    lots: 173,
    seller: "bbogun",
    sellerCode: "63850",
    category: "Банкноти",
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 4,
    title: "Історичні прапори та символіка",
    date: "28.02",
    time: "7 березня, Сб, 19:30",
    lots: 69,
    seller: "TryHub",
    sellerCode: "83655",
    category: "Символіка",
    image: "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 5,
    title: "Спортивні значки та емблеми",
    date: "01.03",
    time: "8 березня, Нд, 19:30",
    lots: 81,
    seller: "TryHub",
    sellerCode: "83655",
    category: "Значки",
    image: "https://images.unsplash.com/photo-1511884642898-4c92249e20b6?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 6,
    title: "Нагородні медалі XX століття",
    date: "02.03",
    time: "9 березня, Пн, 19:30",
    lots: 63,
    seller: "TryHub",
    sellerCode: "83655",
    category: "Нагороди",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 7,
    title: "Марки, жетони, печатки",
    date: "03.03",
    time: "10 березня, Вт, 19:30",
    lots: 61,
    seller: "TryHub",
    sellerCode: "83655",
    category: "Колекції",
    image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 8,
    title: "Олімпійська колекція",
    date: "04.03",
    time: "11 березня, Ср, 19:30",
    lots: 64,
    seller: "TryHub",
    sellerCode: "83655",
    category: "Колекції",
    image: "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=900&q=80"
  }
];

export const categories = [
  "Усі категорії",
  "Монети",
  "Банкноти",
  "Нагороди",
  "Значки",
  "Символіка",
  "Колекції"
];