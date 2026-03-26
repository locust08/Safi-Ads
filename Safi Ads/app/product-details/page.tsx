import type { Metadata } from "next";

import { ProductDetailsView } from "@/components/microsite/product-details-view";

export const metadata: Metadata = {
  title: "Safi | Product Details",
  description:
    "Product details for the Safi Acne Solutions Soothing Gel Moisturiser.",
};

export default function ProductDetailsPage() {
  return <ProductDetailsView />;
}
