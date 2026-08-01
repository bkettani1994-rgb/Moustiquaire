import type { IconKey } from "./icon-map";

export interface ProductVisual {
  iconKey: IconKey;
  label: string;
  variant: "brand" | "sage" | "ink" | "sand" | "dusk";
}

export const MAIN_PRODUCT = {
  id: "moustiquaire-magnetique-sur-mesure",
  name: "Moustiquaire magnétique sur mesure",
  tagline: "Se referme automatiquement grâce aux aimants, sans jamais bloquer l'air",
  rating: 4.9,
  reviewCount: 1247,
  description:
    "Notre moustiquaire magnétique est découpée sur mesure selon vos dimensions exactes. Une bande d'aimants cousue au centre referme le rideau automatiquement dès que vous passez, pour une protection continue contre les insectes. Pose adhésive incluse, sans perçage ni outillage.",
  visuals: [
    { iconKey: "layoutGrid", label: "Vue d'ensemble", variant: "brand" },
    { iconKey: "magnet", label: "Détail de la fermeture aimantée", variant: "sage" },
    { iconKey: "doorOpen", label: "Sur une porte", variant: "sand" },
    { iconKey: "checkCircle", label: "Une fois installée", variant: "dusk" },
    { iconKey: "grid", label: "Texture de la toile", variant: "ink" },
  ] as ProductVisual[],
};
