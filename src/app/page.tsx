'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-8 text-center">
      <h1 className="mb-4 text-5xl font-extrabold tracking-tight">
        Bienvenido a tu nuevo proyecto Web
      </h1>
      <p className="mb-8 max-w-2xl text-xl text-muted-foreground">
        He limpiado el stack de ScanPro. Ahora tienes una base limpia con Next.js, React y Tailwind CSS para construir lo que quieras.
      </p>
      <div className="flex gap-4">
        <Button size="lg">Comenzar</Button>
        <Button variant="outline" size="lg">Documentación</Button>
      </div>
    </div>
  );
}
