'use client';

import * as React from 'react';
import { QrCode, ScanLine } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import ScannerAnimation from '@/components/scanner-animation';

const FormSchema = z.object({
  barcode: z.string().min(1, {
    message: 'Por favor, ingresa un código de barras.',
  }),
});

export default function Home() {
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const router = useRouter();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      barcode: '',
    },
  });

  function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsDialogOpen(false);
    router.push(`/scan/${data.barcode}`);
  }

  // Pre-fill with example barcodes
  function onExampleSubmit(barcode: string) {
    setIsDialogOpen(false);
    router.push(`/scan/${barcode}`);
  }


  return (
    <>
      <div className="flex h-[calc(100vh-5rem)] flex-col items-center justify-center p-4 text-center md:h-screen">
        <h1 className="mb-2 text-4xl font-bold tracking-tight text-primary">
          ScanPro
        </h1>
        <p className="mb-8 max-w-md text-muted-foreground">
          Toca para escanear un código de barras o QR y obtener información detallada al instante.
        </p>

        <div
          onClick={() => setIsDialogOpen(true)}
          className="relative flex aspect-square w-full max-w-[300px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-primary/20 bg-card p-8 shadow-sm transition-all hover:border-primary/50 hover:bg-accent/50"
          aria-label="Iniciar escaneo"
          role="button"
        >
          <ScannerAnimation />
          <div className="z-10 flex flex-col items-center">
            <ScanLine className="mb-4 h-20 w-20 text-primary" />
            <span className="text-lg font-medium text-primary">
              Toca para escanear
            </span>
          </div>
        </div>
      </div>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Ingresar Código de Barras</DialogTitle>
            <DialogDescription>
              Como no podemos usar la cámara, ingresa un código de barras manualmente para buscar un producto.
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="barcode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Código de Barras</FormLabel>
                    <FormControl>
                      <Input placeholder="Ej: 1234567890123" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full">
                <QrCode className="mr-2 h-4 w-4" />
                Buscar Producto
              </Button>
            </form>
          </Form>
          <div className="mt-4 space-y-2 text-sm">
            <p className="font-semibold text-muted-foreground">O prueba con un ejemplo:</p>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" onClick={() => onExampleSubmit('1234567890123')}>Smartphone X Pro</Button>
              <Button variant="outline" size="sm" onClick={() => onExampleSubmit('9876543210987')}>Earbuds Z</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
