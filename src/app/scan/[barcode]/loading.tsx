import { MainHeader } from '@/components/layout/main-header';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <>
      <MainHeader title="Buscando..." />
      <div className="container mx-auto max-w-2xl animate-pulse space-y-6 p-4 pb-8">
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <Skeleton className="h-8 w-64 rounded-md" />
                <Skeleton className="mt-2 h-4 w-40 rounded-md" />
              </div>
              <Skeleton className="h-12 w-12 rounded-lg" />
            </div>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-32 rounded-md" />
          </CardHeader>
          <CardContent className="space-y-2">
            <Skeleton className="h-4 w-full rounded-md" />
            <Skeleton className="h-4 w-5/6 rounded-md" />
          </CardContent>
        </Card>
        
        <div className="grid gap-6 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-32 rounded-md" />
                </CardHeader>
                <CardContent className="space-y-2">
                    <Skeleton className="h-4 w-full rounded-md" />
                    <Skeleton className="h-4 w-full rounded-md" />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-32 rounded-md" />
                </CardHeader>
                <CardContent className="space-y-2">
                    <Skeleton className="h-4 w-full rounded-md" />
                    <Skeleton className="h-4 w-4/5 rounded-md" />
                </CardContent>
            </Card>
        </div>
      </div>
    </>
  );
}
