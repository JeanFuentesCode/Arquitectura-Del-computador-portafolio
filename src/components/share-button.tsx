'use client';

import { Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

type ShareButtonProps = {
  textToShare: string;
};

export function ShareButton({ textToShare }: ShareButtonProps) {
  const { toast } = useToast();

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'ScanPro',
          text: textToShare,
          url: window.location.href,
        });
      } catch (error) {
        console.error('Error al compartir:', error);
      }
    } else {
      // Fallback for browsers that don't support navigator.share
      try {
        await navigator.clipboard.writeText(`${textToShare} ${window.location.href}`);
        toast({
          title: 'Copiado al portapapeles',
          description: 'El enlace y la información del producto se han copiado.',
        });
      } catch (err) {
        console.error('Error al copiar al portapapeles:', err);
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'No se pudo copiar al portapapeles.',
        });
      }
    }
  };

  return (
    <Button variant="ghost" size="icon" onClick={handleShare}>
      <Share2 className="h-5 w-5" />
      <span className="sr-only">Compartir</span>
    </Button>
  );
}
