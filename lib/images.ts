// Curated Unsplash imagery (royalty-free) used across the storefront.
// Centralised here so it's trivial to swap for real product photography later.

function unsplash(id: string, params = "q=80&w=1600&auto=format&fit=crop") {
  return `https://images.unsplash.com/${id}?${params}`;
}

export const IMAGES = {
  heroLifestyle: unsplash("photo-1600607687939-ce8a6c25118c"),
  heroWindow: unsplash("photo-1615874959474-d609969a20ed"),
  productMain: unsplash("photo-1600566753190-17f0baa2a6c3"),
  productZoom: unsplash("photo-1615529162924-f8605388461d"),
  productWindowClosed: unsplash("photo-1493809842364-78817add7ffb"),
  productInstalled: unsplash("photo-1560448204-e02f11c3d0e2"),
  productDetail: unsplash("photo-1524758631624-e2822e304c36"),
  galleryHouse: unsplash("photo-1568605114967-8130f3a36994"),
  galleryKitchen: unsplash("photo-1560184611-ff3e53f00e8f"),
  galleryLiving: unsplash("photo-1600210492493-0946911123ea"),
  galleryBedroom: unsplash("photo-1554995207-c18c203602cb"),
  aboutTeam: unsplash("photo-1600880292203-757bb62b4baf"),
  aboutWorkshop: unsplash("photo-1581092160607-ee22731c9c30"),
  beforeMessy: unsplash("photo-1509644851169-2acc08aa25b5"),
  afterClean: unsplash("photo-1615873968403-89e068629265"),
} as const;

export function avatar(seed: number) {
  return `https://i.pravatar.cc/150?img=${seed}`;
}
