
'use server';

import { productInformationLookup, type ProductInformationLookupOutput } from "@/ai/flows/product-information-lookup-flow";

export async function getProductInfo(barcode: string): Promise<ProductInformationLookupOutput> {
  try {
    const result = await productInformationLookup({ barcode });
    return result;
  } catch (error) {
    console.error("Error looking up product information:", error);
    return {
      errorMessage: "Ocurrió un error inesperado al buscar la información del producto.",
    };
  }
}
