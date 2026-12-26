import vendorsJson from "../../content/vendors.json";

export interface VendorCategory {
  id: string;
  name: string;
  description: string;
  order: number;
}

export interface VendorLocation {
  id: string;
  name: string;
}

export interface Vendor {
  slug: string;
  businessName: string;
  logo: string | null;
  description: string;
  categoryId: string;
  locationId: string;
  photos: string[];
  website: string | null;
  social: Record<string, string | null>;
  publicPhone: string | null;
  publicEmail: string | null;
  featured: boolean;
  published: boolean;
}

export const vendorCategories: VendorCategory[] = (
  vendorsJson.categories as VendorCategory[]
).sort((a, b) => a.order - b.order);

export const vendorLocations: VendorLocation[] =
  vendorsJson.locations as VendorLocation[];

/** Published vendors only. Empty until the client supplies records. */
export const vendors: Vendor[] = (
  vendorsJson.vendors as unknown as Vendor[]
).filter((v) => v.published);

export const featuredVendors: Vendor[] = vendors.filter((v) => v.featured);

export function getVendor(slug: string): Vendor | undefined {
  return vendors.find((v) => v.slug === slug);
}

export function categoryName(id: string): string {
  return vendorCategories.find((c) => c.id === id)?.name ?? "Uncategorised";
}

export function locationName(id: string): string {
  return vendorLocations.find((l) => l.id === id)?.name ?? "Abia State";
}
