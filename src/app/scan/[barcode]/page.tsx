import { getProductInfo } from '@/lib/actions';
import { MainHeader } from '@/components/layout/main-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, Info, Package, Star, Tag } from 'lucide-react';
import { AddToHistory } from '@/components/add-to-history';
import { ShareButton } from '@/components/share-button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

export const revalidate = 3600; // Revalidate every hour

type ScanResultPageProps = {
  params: {
    barcode: string;
  };
};

export default async function ScanResultPage({ params }: ScanResultPageProps) {
  const { barcode } = params;
  const productInfo = await getProductInfo(barcode);
  
  const pageTitle = productInfo.productName || `Código: ${barcode}`;
  const shareText = productInfo.productName
    ? `Mira este producto que encontré con ScanPro: ${productInfo.productName}!`
    : `Resultado de escaneo: ${barcode}`;

  if (productInfo.errorMessage) {
    return (
      <>
        <MainHeader title="Error" />
        <div className="container mx-auto flex h-[calc(100vh-8rem)] max-w-2xl items-center justify-center p-4">
          <Card className="w-full text-center">
            <CardHeader>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
                <AlertTriangle className="h-8 w-8 text-destructive" />
              </div>
              <CardTitle className="pt-4">No se encontró el producto</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{productInfo.errorMessage}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                <Badge variant="secondary">{barcode}</Badge>
              </p>
            </CardContent>
          </Card>
        </div>
      </>
    );
  }

  return (
    <>
      {productInfo.productName && (
        <AddToHistory
          barcode={barcode}
          productName={productInfo.productName}
        />
      )}
      <MainHeader title={pageTitle}>
        <ShareButton textToShare={shareText} />
      </MainHeader>

      <div className="container mx-auto max-w-2xl space-y-6 p-4 pb-8">
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-2xl text-primary">{productInfo.productName}</CardTitle>
                <p className="text-sm text-muted-foreground">{barcode}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Package className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardHeader>
        </Card>

        {productInfo.description && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Info className="h-5 w-5 text-accent" />
                Descripción
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{productInfo.description}</p>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-6 md:grid-cols-2">
            {productInfo.onlinePricesSummary && (
            <Card>
                <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                    <Tag className="h-5 w-5 text-accent" />
                    Precios en Línea
                </CardTitle>
                </CardHeader>
                <CardContent>
                <p className="text-muted-foreground">{productInfo.onlinePricesSummary}</p>
                </CardContent>
            </Card>
            )}

            {productInfo.reviewSummary && (
            <Card>
                <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                    <Star className="h-5 w-5 text-accent" />
                    Resumen de Reseñas
                </CardTitle>
                </CardHeader>
                <CardContent>
                <p className="text-muted-foreground">{productInfo.reviewSummary}</p>
                </CardContent>
            </Card>
            )}
        </div>
      </div>
    </>
  );
}
