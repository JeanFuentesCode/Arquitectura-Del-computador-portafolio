'use server';
/**
 * @fileOverview A Genkit flow for looking up product information based on a barcode.
 *
 * - productInformationLookup - A function that handles the product information lookup process.
 * - ProductInformationLookupInput - The input type for the productInformationLookup function.
 * - ProductInformationLookupOutput - The return type for the productInformationLookup function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ProductInformationLookupInputSchema = z.object({
  barcode: z.string().describe('The barcode of the product to look up.'),
});
export type ProductInformationLookupInput = z.infer<typeof ProductInformationLookupInputSchema>;

const ProductInformationLookupOutputSchema = z.object({
  productName: z.string().optional().describe('The name of the product.'),
  description: z.string().optional().describe('An enriched description of the product.'),
  onlinePricesSummary: z.string().optional().describe('A summary of online prices for the product.'),
  reviewSummary: z.string().optional().describe('A summary of reviews for the product.'),
  errorMessage: z.string().optional().describe('An error message if product information could not be retrieved.'),
});
export type ProductInformationLookupOutput = z.infer<typeof ProductInformationLookupOutputSchema>;

// Simulated external tool to fetch product details based on a barcode.
// In a real application, this would call an external API or database.
const fetchProductDetailsFromBarcode = ai.defineTool(
  {
    name: 'fetchProductDetailsFromBarcode',
    description: 'Fetches detailed product information (name, description, prices, reviews) for a given barcode.',
    inputSchema: z.object({
      barcode: z.string().describe('The barcode of the product.'),
    }),
    outputSchema: z.object({
      productName: z.string().optional(),
      description: z.string().optional(),
      onlinePrices: z.array(z.object({
        store: z.string(),
        price: z.number(),
        url: z.string().url(),
      })).optional(),
      reviews: z.array(z.string()).optional(),
      found: z.boolean().describe('Whether product information was found for the barcode.'),
    }),
  },
  async (input) => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const mockData: { [key: string]: z.infer<typeof fetchProductDetailsFromBarcode.outputSchema> } = {
      '1234567890123': {
        productName: 'SmartPhone X Pro',
        description: 'El SmartPhone X Pro es un dispositivo de vanguardia con una pantalla OLED de 6.7 pulgadas, cámara triple de 108MP, procesador ultrarrápido y batería de larga duración. Ideal para fotografía y gaming.',
        onlinePrices: [
          { store: 'TechGadget.com', price: 999.99, url: 'https://www.techgadget.com/smartphone-x-pro' },
          { store: 'ElectroMarket', price: 979.00, url: 'https://www.electromarket.com/smartphone-x-pro' },
        ],
        reviews: [
          'La cámara es increíble, las fotos nocturnas son espectaculares.',
          'La batería dura todo el día con uso intensivo, muy contento.',
          'Un poco caro, pero vale la pena por el rendimiento.',
          'El diseño es elegante y se siente premium en la mano.',
        ],
        found: true,
      },
      '9876543210987': {
        productName: 'Wireless Earbuds Z',
        description: 'Los Wireless Earbuds Z ofrecen una calidad de sonido excepcional, cancelación activa de ruido y una autonomía de hasta 30 horas con el estuche de carga. Perfectos para el día a día y viajes.',
        onlinePrices: [
          { store: 'AudioWorld.net', price: 149.99, url: 'https://www.audioworld.net/earbuds-z' },
          { store: 'BestSound Deals', price: 139.50, url: 'https://www.bestsounddeals.com/earbuds-z' },
        ],
        reviews: [
          'El sonido es nítido y la cancelación de ruido funciona de maravilla.',
          'Muy cómodos, los uso por horas sin molestias.',
          'La conexión Bluetooth es muy estable, sin interrupciones.',
        ],
        found: true,
      },
    };

    const productData = mockData[input.barcode];

    if (productData) {
      return productData;
    } else {
      return {
        found: false,
        productName: undefined,
        description: undefined,
        onlinePrices: undefined,
        reviews: undefined,
      };
    }
  }
);

const productInformationLookupPrompt = ai.definePrompt({
  name: 'productInformationLookupPrompt',
  input: { schema: ProductInformationLookupInputSchema },
  output: { schema: ProductInformationLookupOutputSchema },
  tools: [fetchProductDetailsFromBarcode],
  prompt: `Eres un asistente inteligente especializado en búsqueda de información de productos. Tu tarea es proporcionar detalles completos sobre un producto utilizando su código de barras.

Instrucciones:
1. Utiliza la herramienta 'fetchProductDetailsFromBarcode' para obtener la información detallada del producto con el código de barras proporcionado.
2. Si la herramienta no encuentra el producto, establece 'errorMessage' y no proporciones otros campos.
3. Si se encuentra el producto, genera una descripción enriquecida, un resumen de los precios en línea y un resumen de las reseñas. Sé conciso pero informativo.
4. La descripción debe ser atractiva y resaltar las características clave.
5. El resumen de precios debe mencionar el rango de precios o ejemplos de tiendas.
6. El resumen de reseñas debe capturar la opinión general de los usuarios.

Código de Barras: {{{barcode}}}

{{call fetchProductDetailsFromBarcode barcode=barcode allowError=true}}

{{#if call.error}}
  { "errorMessage": "No se pudo buscar la información del producto debido a un error del sistema." }
{{else ifeq call.output.found false}}
  { "errorMessage": "No se encontró información para el código de barras proporcionado: {{{barcode}}}." }
{{else}}
  { 
    "productName": "{{{call.output.productName}}}",
    "description": "El producto '{{{call.output.productName}}}' se describe como {{{call.output.description}}}.",
    "onlinePricesSummary": "Puedes encontrar el '{{{call.output.productName}}}' en línea con precios que varían. Por ejemplo, en {{call.output.onlinePrices.0.store}} se ofrece a {{call.output.onlinePrices.0.price}} € y en {{call.output.onlinePrices.1.store}} a {{call.output.onlinePrices.1.price}} €.",
    "reviewSummary": "Las reseñas generales para el '{{{call.output.productName}}}' son muy positivas, destacando aspectos como: {{#each call.output.reviews}}- {{{this}}}. {{/each}} ",
    "errorMessage": null
  }
{{/if}}`,
});

const productInformationLookupFlow = ai.defineFlow(
  {
    name: 'productInformationLookupFlow',
    inputSchema: ProductInformationLookupInputSchema,
    outputSchema: ProductInformationLookupOutputSchema,
  },
  async (input) => {
    const { output } = await productInformationLookupPrompt(input);
    return output!;
  }
);

export async function productInformationLookup(input: ProductInformationLookupInput): Promise<ProductInformationLookupOutput> {
  return productInformationLookupFlow(input);
}
