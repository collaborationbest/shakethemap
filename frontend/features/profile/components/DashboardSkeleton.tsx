import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function DashboardSkeleton() {
  return (
    <div className="box-border p-4 md:p-6">
      <div className="mx-auto max-w-7xl">
        {/* Header Skeleton */}
        <div className="mb-8 flex items-start justify-between">
          <div className="flex-1">
            <Skeleton className="mb-3 h-4 w-32" />
            <Skeleton className="mb-3 h-14 w-96" />
            <Skeleton className="h-5 w-64" />
          </div>
          <div className="ml-8">
            <Skeleton className="h-32 w-64" />
          </div>
        </div>

        {/* Widgets Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Colonne 1 : Mes candidatures + Ma recherche */}
          <div className="space-y-6 lg:col-span-2">
            {/* Applications Widget Skeleton */}
            <Card>
              <CardContent className="p-6">
                <Skeleton className="mb-4 h-8 w-48" />
                <div className="space-y-3">
                  <Skeleton className="h-20 w-full" />
                  <Skeleton className="h-20 w-full" />
                  <Skeleton className="h-20 w-full" />
                </div>
              </CardContent>
            </Card>

            {/* Search Widget Skeleton */}
            <Card>
              <CardContent className="p-6">
                <Skeleton className="mb-4 h-8 w-48" />
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                  <Skeleton className="h-10 w-full" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Colonne 2 : Profil + Mes accès */}
          <div className="space-y-6 lg:col-span-1">
            {/* Profile Widget Skeleton */}
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col items-center space-y-4 text-center">
                  <Skeleton className="h-24 w-24 rounded-full" />
                  <Skeleton className="h-6 w-32" />
                  <Skeleton className="h-4 w-48" />
                  <Skeleton className="h-10 w-full" />
                </div>
              </CardContent>
            </Card>

            {/* Navigation Widget Skeleton */}
            <Card>
              <CardContent className="p-6">
                <Skeleton className="mb-4 h-8 w-32" />
                <div className="space-y-3">
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="h-12 w-full" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
