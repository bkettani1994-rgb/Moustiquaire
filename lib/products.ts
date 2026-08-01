import { IMAGES } from "./images";

export interface RelatedProduct {
  id: string;
  name: string;
  price: number;
  image: string;
  rating: number;
}

export const MAIN_PRODUCT = {
  id: "moustiquaire-sur-mesure",
  name: "Moustiquaire sur mesure",
  tagline: "Fabriquée spécialement pour vos fenêtres et portes",
  rating: 4.9,
  reviewCount: 1247,
  description:
    "Notre moustiquaire sur mesure est conçue et découpée selon vos dimensions exactes, pour une protection totale contre les insectes sans jamais bloquer la lumière ni l'air. Cadre rigide, toile technique et finitions premium : une solution durable pensée pour durer des années.",
  images: [
    IMAGES.productMain,
    IMAGES.productZoom,
    IMAGES.productWindowClosed,
    IMAGES.productInstalled,
    IMAGES.productDetail,
  ],
};

export const RELATED_PRODUCTS: RelatedProduct[] = [
  {
    id: "moustiquaire-porte-battante",
    name: "Moustiquaire porte battante",
    price: 690,
    image: IMAGES.galleryHouse,
    rating: 4.8,
  },
  {
    id: "moustiquaire-enroulable-verticale",
    name: "Moustiquaire enroulable verticale",
    price: 890,
    image: IMAGES.galleryLiving,
    rating: 4.9,
  },
  {
    id: "kit-installation-premium",
    name: "Kit d'installation premium",
    price: 149,
    image: IMAGES.galleryKitchen,
    rating: 4.7,
  },
  {
    id: "toile-anti-pollen-rechange",
    name: "Toile anti-pollen de rechange",
    price: 220,
    image: IMAGES.galleryBedroom,
    rating: 4.8,
  },
];
