export type FrameColor = "blanc" | "noir" | "gris" | "marron";
export type OpeningType = "fenetre" | "porte";

export interface NetConfig {
  widthCm: number;
  heightCm: number;
  color: FrameColor;
  opening: OpeningType;
  quantity: number;
}

export const CONFIG_LIMITS = {
  width: { min: 40, max: 300 },
  height: { min: 40, max: 300 },
  quantity: { min: 1, max: 20 },
};

export const PRICE_PER_M2 = 380;
export const MIN_BILLABLE_M2 = 0.6;

export const COLOR_OPTIONS: { value: FrameColor; label: string; hex: string; feePercent: number }[] = [
  { value: "blanc", label: "Blanc", hex: "#F5F5F0", feePercent: 0 },
  { value: "gris", label: "Gris anthracite", hex: "#4B4E47", feePercent: 0 },
  { value: "noir", label: "Noir", hex: "#161616", feePercent: 0.04 },
  { value: "marron", label: "Marron", hex: "#5A3A24", feePercent: 0.06 },
];

export const OPENING_OPTIONS: { value: OpeningType; label: string; flatFee: number }[] = [
  { value: "porte", label: "Porte", flatFee: 60 },
  { value: "fenetre", label: "Fenêtre", flatFee: 0 },
];

export interface PriceBreakdown {
  surfaceM2: number;
  billableM2: number;
  basePrice: number;
  colorFee: number;
  openingFee: number;
  unitPrice: number;
  quantity: number;
  subtotal: number;
}

export function calculatePrice(config: NetConfig): PriceBreakdown {
  const surfaceM2 = (config.widthCm / 100) * (config.heightCm / 100);
  const billableM2 = Math.max(surfaceM2, MIN_BILLABLE_M2);

  const color = COLOR_OPTIONS.find((c) => c.value === config.color)!;
  const opening = OPENING_OPTIONS.find((o) => o.value === config.opening)!;

  const basePrice = billableM2 * PRICE_PER_M2;
  const colorFee = basePrice * color.feePercent;
  const openingFee = opening.flatFee;

  const unitPrice = basePrice + colorFee + openingFee;
  const quantity = Math.max(1, config.quantity);
  const subtotal = unitPrice * quantity;

  return {
    surfaceM2,
    billableM2,
    basePrice,
    colorFee,
    openingFee,
    unitPrice,
    quantity,
    subtotal,
  };
}

export const DEFAULT_CONFIG: NetConfig = {
  widthCm: 90,
  heightCm: 210,
  color: "blanc",
  opening: "porte",
  quantity: 1,
};

export const FREE_SHIPPING_THRESHOLD = 800;
export const STANDARD_SHIPPING_FEE = 49;

export function describeConfig(config: NetConfig) {
  return {
    dimensions: `${config.widthCm} × ${config.heightCm} cm`,
    color: COLOR_OPTIONS.find((c) => c.value === config.color)!.label,
    opening: OPENING_OPTIONS.find((o) => o.value === config.opening)!.label,
  };
}
