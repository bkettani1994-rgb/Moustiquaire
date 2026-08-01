export type FrameColor = "blanc" | "noir" | "gris" | "marron";
export type MeshType = "fibre" | "aluminium" | "anti-pollen";
export type SystemType = "fixe" | "enroulable";
export type OpeningType = "fenetre" | "porte";

export interface NetConfig {
  widthCm: number;
  heightCm: number;
  color: FrameColor;
  mesh: MeshType;
  system: SystemType;
  opening: OpeningType;
  quantity: number;
}

export const CONFIG_LIMITS = {
  width: { min: 40, max: 300 },
  height: { min: 40, max: 300 },
  quantity: { min: 1, max: 20 },
};

export const PRICE_PER_M2 = 420;
export const MIN_BILLABLE_M2 = 0.6;

export const COLOR_OPTIONS: { value: FrameColor; label: string; hex: string; feePercent: number }[] = [
  { value: "blanc", label: "Blanc", hex: "#F5F5F0", feePercent: 0 },
  { value: "gris", label: "Gris anthracite", hex: "#4B4E47", feePercent: 0 },
  { value: "noir", label: "Noir", hex: "#161616", feePercent: 0.04 },
  { value: "marron", label: "Marron", hex: "#5A3A24", feePercent: 0.06 },
];

export const MESH_OPTIONS: { value: MeshType; label: string; description: string; pricePerM2: number }[] = [
  {
    value: "fibre",
    label: "Fibre de verre",
    description: "Le classique, résistant et économique",
    pricePerM2: 0,
  },
  {
    value: "aluminium",
    label: "Aluminium",
    description: "Anti-déchirure, très haute résistance",
    pricePerM2: 90,
  },
  {
    value: "anti-pollen",
    label: "Anti-pollen",
    description: "Maille ultra-fine, idéale allergies",
    pricePerM2: 140,
  },
];

export const SYSTEM_OPTIONS: { value: SystemType; label: string; description: string; flatFee: number }[] = [
  { value: "fixe", label: "Fixe", description: "Cadre fixe, installation simple", flatFee: 0 },
  {
    value: "enroulable",
    label: "Enroulable",
    description: "S'escamote en hauteur, invisible au repos",
    flatFee: 280,
  },
];

export const OPENING_OPTIONS: { value: OpeningType; label: string; flatFee: number }[] = [
  { value: "fenetre", label: "Fenêtre", flatFee: 0 },
  { value: "porte", label: "Porte", flatFee: 180 },
];

export interface PriceBreakdown {
  surfaceM2: number;
  billableM2: number;
  basePrice: number;
  meshFee: number;
  colorFee: number;
  systemFee: number;
  openingFee: number;
  unitPrice: number;
  quantity: number;
  subtotal: number;
}

export function calculatePrice(config: NetConfig): PriceBreakdown {
  const surfaceM2 = (config.widthCm / 100) * (config.heightCm / 100);
  const billableM2 = Math.max(surfaceM2, MIN_BILLABLE_M2);

  const mesh = MESH_OPTIONS.find((m) => m.value === config.mesh)!;
  const color = COLOR_OPTIONS.find((c) => c.value === config.color)!;
  const system = SYSTEM_OPTIONS.find((s) => s.value === config.system)!;
  const opening = OPENING_OPTIONS.find((o) => o.value === config.opening)!;

  const basePrice = billableM2 * PRICE_PER_M2;
  const meshFee = billableM2 * mesh.pricePerM2;
  const preColorSubtotal = basePrice + meshFee;
  const colorFee = preColorSubtotal * color.feePercent;
  const systemFee = system.flatFee;
  const openingFee = opening.flatFee;

  const unitPrice = basePrice + meshFee + colorFee + systemFee + openingFee;
  const quantity = Math.max(1, config.quantity);
  const subtotal = unitPrice * quantity;

  return {
    surfaceM2,
    billableM2,
    basePrice,
    meshFee,
    colorFee,
    systemFee,
    openingFee,
    unitPrice,
    quantity,
    subtotal,
  };
}

export const DEFAULT_CONFIG: NetConfig = {
  widthCm: 100,
  heightCm: 120,
  color: "blanc",
  mesh: "fibre",
  system: "fixe",
  opening: "fenetre",
  quantity: 1,
};

export const FREE_SHIPPING_THRESHOLD = 800;
export const STANDARD_SHIPPING_FEE = 49;

export function describeConfig(config: NetConfig) {
  return {
    dimensions: `${config.widthCm} × ${config.heightCm} cm`,
    color: COLOR_OPTIONS.find((c) => c.value === config.color)!.label,
    mesh: MESH_OPTIONS.find((m) => m.value === config.mesh)!.label,
    system: SYSTEM_OPTIONS.find((s) => s.value === config.system)!.label,
    opening: OPENING_OPTIONS.find((o) => o.value === config.opening)!.label,
  };
}
