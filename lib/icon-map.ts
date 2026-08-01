import {
  DoorOpen,
  Grid3x3,
  LayoutGrid,
  CheckCircle2,
  ZoomIn,
  Magnet,
  Home,
  AppWindow,
  type LucideIcon,
} from "lucide-react";

export const ICON_MAP = {
  layoutGrid: LayoutGrid,
  zoomIn: ZoomIn,
  doorOpen: DoorOpen,
  checkCircle: CheckCircle2,
  grid: Grid3x3,
  magnet: Magnet,
  home: Home,
  window: AppWindow,
} satisfies Record<string, LucideIcon>;

export type IconKey = keyof typeof ICON_MAP;
