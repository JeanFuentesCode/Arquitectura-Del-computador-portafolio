'use client'

import * as React from 'react';
import Link from 'next/link';
import { useHistory } from '@/lib/hooks/use-history';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, History as HistoryIcon, QrCode, Trash2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';
import { Skeleton } from '@/components/ui/skeleton';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"


export default function HistoryPage() {
  const { history, isLoaded, exportHistory, clearHistory } = useHistory();
  const [isClearAlertOpen, setIsClearAlertOpen] = React.useState(false);


  return (
    <div className="container mx-auto max-w-4xl p-4">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Historial de Escaneos</h1>
        {isLoaded && history.length > 0 && (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={exportHistory}>
              <Download className="mr-2 h-4 w-4" />
              Exportar
            </Button>
            <AlertDialog open={isClearAlertOpen} onOpenChange={setIsClearAlertOpen}>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" size="sm">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Limpiar
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Esta acción no se puede deshacer. Se eliminará permanentemente todo tu historial de escaneos.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancelar</AlertDialogCancel>
                  <AlertDialogAction onClick={clearHistory}>Continuar</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        )}
      </header>

      {!isLoaded ? (
        <div className="space-y-4">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      ) : history.length === 0 ? (
        <Card className="flex flex-col items-center justify-center py-20 text-center">
          <CardHeader>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <HistoryIcon className="h-8 w-8 text-primary" />
            </div>
            <CardTitle>Tu historial está vacío</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Comienza a escanear códigos para verlos aquí.
            </p>
            <Button asChild className="mt-6">
              <Link href="/">Ir a Escanear</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {history.map((item) => (
            <Link key={item.barcode} href={`/scan/${item.barcode}`} passHref>
              <Card className="cursor-pointer transition-all hover:border-primary hover:shadow-md">
                <CardContent className="flex items-center p-4">
                  <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/20">
                    <QrCode className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{item.productName}</h3>
                    <p className="text-sm text-muted-foreground">{item.barcode}</p>
                  </div>
                  <div className="text-right text-sm text-muted-foreground">
                    {formatDistanceToNow(new Date(item.date), { addSuffix: true, locale: es })}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
