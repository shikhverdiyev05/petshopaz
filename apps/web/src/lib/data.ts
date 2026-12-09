export type CategoryIconName = "dog" | "cat" | "bird" | "fish" | "hamster";

export interface Category {
  slug: string;
  shortName: string;
  name: string;
  icon: CategoryIconName;
  productCount: number;
}

export interface ProductSize {
  label: string;
  price: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  categorySlug: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  images: string[];
  isNew?: boolean;
  inStock: boolean;
  sizes?: ProductSize[];
  description: string;
  composition: string;
  usage: string;
}

export interface Testimonial {
  name: string;
  text: string;
  rating: number;
}

export interface SortOption {
  value: string;
  label: string;
}

export const categories: Category[] = [
  { slug: "it-qidasi", shortName: "İt", name: "İt məhsulları", icon: "dog", productCount: 48 },
  { slug: "pisik-qidasi", shortName: "Pişik", name: "Pişik məhsulları", icon: "cat", productCount: 24 },
  { slug: "qus", shortName: "Quş", name: "Quş məhsulları", icon: "bird", productCount: 23 },
  { slug: "gemirici", shortName: "Gəmiricilər", name: "Gəmirici məhsulları", icon: "hamster", productCount: 17 },
  { slug: "baliq", shortName: "Balıq", name: "Balıq məhsulları", icon: "fish", productCount: 12 },
  { slug: "oyuncaqlar", shortName: "Oyuncaqlar", name: "Oyuncaqlar", icon: "cat", productCount: 31 },
  { slug: "aksesuarlar", shortName: "Aksesuarlar", name: "Aksesuarlar", icon: "dog", productCount: 19 },
];

export const featuredCategories = categories.slice(0, 4);

const catFoodDescription =
  "Yetkin pişiklər üçün tam quru yem. Sterilizasiyadan sonra çəki nəzarətini dəstəkləyir, sidik yollarının sağlamlığını qoruyur və gündəlik enerji ehtiyacını qarşılayır.";

export const products: Product[] = [
  {
    id: "p-01",
    slug: "royal-canin-sterilised-37-2kg",
    name: "Royal Canin Sterilised 37 · 2 kq",
    brand: "Royal Canin",
    categorySlug: "pisik-qidasi",
    price: 32.9,
    rating: 4.8,
    reviewCount: 12,
    image: "/images/product-cat-food.jpg",
    images: [
      "/images/product-cat-food.jpg",
      "/images/product-cat-food-side.jpg",
      "/images/product-cat-food-scoop.jpg",
      "/images/product-cat-food-top.jpg",
    ],
    inStock: true,
    sizes: [
      { label: "400 q", price: 11.9 },
      { label: "2 kq", price: 32.9 },
      { label: "4 kq", price: 52.9 },
    ],
    description: catFoodDescription,
    composition:
      "Toyuq əti, düyü, buğda, heyvani yağlar, bitki lifi, minerallar, vitaminlər (A, D3, E). Protein 37%, yağ 12%.",
    usage:
      "Pişiyin çəkisinə uyğun gündəlik normanı 2-3 hissəyə bölün. Təmiz su həmişə əlçatan olsun. Yeməyi quru, sərin yerdə saxlayın.",
  },
  {
    id: "p-02",
    slug: "adult-small-breed-3kg",
    name: "Adult Small Breed · 3 kq",
    brand: "Royal Canin",
    categorySlug: "it-qidasi",
    price: 38.5,
    rating: 4.6,
    reviewCount: 8,
    image: "/images/product-dog-food.jpg",
    images: ["/images/product-dog-food.jpg"],
    isNew: true,
    inStock: true,
    description:
      "Kiçik irk yetkin itlər üçün tam quru yem. Həzm sistemini dəstəkləyir və dərinin sağlamlığını qoruyur.",
    composition: "Toyuq əti, düyü, qarğıdalı, heyvani yağlar, minerallar, vitaminlər. Protein 25%, yağ 14%.",
    usage: "İtin çəkisinə uyğun gündəlik normanı 2 hissəyə bölün. Təmiz su həmişə əlçatan olsun.",
  },
  {
    id: "p-03",
    slug: "trixie-ip-oyuncaq",
    name: "Trixie ipi oyuncaq",
    brand: "Trixie",
    categorySlug: "oyuncaqlar",
    price: 8.9,
    rating: 4.4,
    reviewCount: 5,
    image: "/images/product-toy.jpg",
    images: ["/images/product-toy.jpg"],
    inStock: true,
    description:
      "Rəngli ipdən hazırlanmış oyuncaq. Pişik və kiçik irk itlər üçün nəzərdə tutulub, diş əti masajına kömək edir.",
    composition: "100% pambıq ip, plastik başlıq.",
    usage: "Ev heyvanını nəzarət altında oynadın. Zədələnmiş oyuncağı dərhal dəyişin.",
  },
  {
    id: "p-04",
    slug: "pisik-tualet-qutusu",
    name: "Pişik tualet qutusu · 300 mm",
    brand: "CatSan",
    categorySlug: "pisik-qidasi",
    price: 16.9,
    rating: 4.5,
    reviewCount: 9,
    image: "/images/product-litter.jpg",
    images: ["/images/product-litter.jpg"],
    inStock: true,
    description:
      "Örtüklü pişik tualet qutusu. Qoxunu saxlayır və ətrafa qum dağılmasının qarşısını alır.",
    composition: "Plastik gövdə, filtrli qapaq, çıxarıla bilən torba tutucu.",
    usage: "Qumu 3-4 sm qalınlıqda doldurun. Gündəlik təmizləyin, qumu tam dəyişərkən qutunu sabunla yuyun.",
  },
  {
    id: "p-05",
    slug: "prestige-quru-yem-1kg",
    name: "Prestige quru yem · 1 kq",
    brand: "Prestige",
    categorySlug: "pisik-qidasi",
    price: 12.5,
    rating: 4.3,
    reviewCount: 4,
    image: "/images/product-cat-food-scoop.jpg",
    images: ["/images/product-cat-food-scoop.jpg"],
    isNew: true,
    inStock: true,
    description: "Ev şəraitində bəslənən yetkin pişiklər üçün balanslı quru yem.",
    composition: "Toyuq əti, düyü, buğda, bitki lifi, minerallar, vitaminlər. Protein 30%, yağ 10%.",
    usage: "Gündəlik normanı 2 hissəyə bölün. Təmiz su həmişə əlçatan olsun.",
  },
  {
    id: "p-06",
    slug: "yumsaq-firca",
    name: "Yumşaq fırça",
    brand: "Trixie",
    categorySlug: "aksesuarlar",
    price: 11.9,
    rating: 4.7,
    reviewCount: 6,
    image: "/images/product-brush.jpg",
    images: ["/images/product-brush.jpg"],
    inStock: true,
    description:
      "Uzun tüklü ev heyvanları üçün yumşaq fırça. Tükləri asanlıqla açır və dərinin masajına kömək edir.",
    composition: "Plastik sap, metal dişlər, rezin tutucu.",
    usage: "Həftədə 2-3 dəfə, tükün istiqaməti ilə yumşaq hərəkətlərlə istifadə edin.",
  },
  {
    id: "p-07",
    slug: "royal-canin-sterilised-37-400g",
    name: "Royal Canin Sterilised 37 · 400 q",
    brand: "Royal Canin",
    categorySlug: "pisik-qidasi",
    price: 11.9,
    rating: 4.8,
    reviewCount: 12,
    image: "/images/product-cat-food-side.jpg",
    images: ["/images/product-cat-food-side.jpg", "/images/product-cat-food.jpg"],
    isNew: true,
    inStock: true,
    description: catFoodDescription,
    composition: "Toyuq əti, düyü, buğda, heyvani yağlar, minerallar, vitaminlər. Protein 37%, yağ 12%.",
    usage: "Gündəlik normanı 2-3 hissəyə bölün. Təmiz su həmişə əlçatan olsun.",
  },
  {
    id: "p-08",
    slug: "royal-canin-sterilised-37-4kg",
    name: "Royal Canin Sterilised 37 · 4 kq",
    brand: "Royal Canin",
    categorySlug: "pisik-qidasi",
    price: 52.9,
    oldPrice: 58.9,
    rating: 4.9,
    reviewCount: 21,
    image: "/images/product-cat-food-top.jpg",
    images: ["/images/product-cat-food-top.jpg", "/images/product-cat-food.jpg"],
    inStock: false,
    description: catFoodDescription,
    composition: "Toyuq əti, düyü, buğda, heyvani yağlar, minerallar, vitaminlər. Protein 37%, yağ 12%.",
    usage: "Gündəlik normanı 2-3 hissəyə bölün. Təmiz su həmişə əlçatan olsun.",
  },
];

export const bestSellers = products.filter((product) =>
  ["p-01", "p-02", "p-03", "p-04"].includes(product.id),
);

export const newArrivals = products.filter((product) =>
  ["p-05", "p-04", "p-07", "p-06"].includes(product.id),
);

export const testimonials: Testimonial[] = [
  {
    name: "Aysel M.",
    text: "Pişiyim üçün yem sifariş etdim. Çatdırılma çox sürətli oldu və məhsul təsvirə tam uyğun gəldi.",
    rating: 5,
  },
  {
    name: "Orxan Ə.",
    text: "Qiymətlər mağazalardan sərfəlidir. Sifarişi bir gündə çatdırdılar, qablaşdırma səliqəli idi.",
    rating: 5,
  },
  {
    name: "Aysel H.",
    text: "Keyfiyyətli məhsullar və nəzakətli dəstək. Sualımı WhatsApp-da dərhal cavablandırdılar.",
    rating: 4,
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(slug: string): Product[] {
  return products.filter((product) => product.categorySlug === slug);
}

export function getRelatedProducts(product: Product): Product[] {
  return products.filter((item) => item.id !== product.id && item.categorySlug === product.categorySlug).slice(0, 4);
}

export const sortOptions: SortOption[] = [
  { value: "popular", label: "Populyarlığa görə" },
  { value: "new", label: "Yenilərə görə" },
  { value: "price-asc", label: "Qiymət: əvvəl ucuz" },
  { value: "price-desc", label: "Qiymət: əvvəl baha" },
];

export const brands = ["Royal Canin", "Prestige", "Trixie", "CatSan"];
export const deliveryDays = ["1 gün", "1-2 gün", "2-3 gün", "3-5 gün", "Stokda var", "Sifarişlə"];
export const weightUnits = ["400 q", "2 kq", "4 kq"];
export const foodTypes = ["Quru yem", "Yaş yem", "Mükafat", "Vitamin"];
export const ratingFilters = ["5 ulduz", "4 ulduz və yuxarı", "3 ulduz və yuxarı"];

export const site = {
  name: "petshop.az",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "info@petshop.az",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+994 12 000 00 00",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "+994 50 000 00 00",
  address: "Bakı, Azərbaycan",
  hours: "Bazar ertəsi — şənbə · 10:00–19:00",
  deliveryThreshold: 50,
  shippingFee: 4,
};
