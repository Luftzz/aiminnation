export const products = [
  {
    id: "scout",
    name: "Scout",
    subtitle: "Mulai petualanganmu",
    price: 15000,
    color: "mint",
    badge: "STARTER",
    features: ["Prefix [Scout]", "2 home tambahan", "Kit Scout setiap hari"],
  },
  {
    id: "knight",
    name: "Knight",
    subtitle: "Untuk petualang sejati",
    price: 35000,
    color: "violet",
    badge: "PALING FAVORIT",
    features: ["Prefix [Knight]", "5 home tambahan", "Kit Knight setiap hari"],
  },
  {
    id: "legend",
    name: "Legend",
    subtitle: "Jadilah legenda server",
    price: 75000,
    color: "gold",
    badge: "ELITE",
    features: ["Prefix [Legend]", "10 home tambahan", "Kit Legend setiap hari"],
  },
] as const;

export type Product = (typeof products)[number];

export function getProduct(productId: string) {
  return products.find((product) => product.id === productId);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}
