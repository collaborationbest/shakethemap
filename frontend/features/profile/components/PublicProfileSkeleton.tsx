import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function PublicProfileSkeleton() {
  return (
    <div className="min-h-screen space-y-6 pt-6">
      {/* Header with Profile */}
      <Card className="mx-auto max-w-5xl">
        <CardContent className="p-8">
          <div className="flex flex-col items-center gap-8 md:flex-row">
            {/* Profile Picture Skeleton */}
            <Skeleton className="h-48 w-48 flex-shrink-0 rounded-full" />

            {/* Name and Title Skeleton */}
            <div className="w-full flex-1 space-y-4">
              <Skeleton className="h-14 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-6 w-2/3" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <div className="space-y-6 px-6 pb-8">
        {/* Description and Experience Side by Side */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
          {/* Description Section Skeleton */}
          <Card>
            <CardContent className="space-y-6 p-8">
              <Skeleton className="h-8 w-1/2" />

              <div className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>

              <div className="space-y-3">
                <Skeleton className="h-6 w-1/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>

              <div className="space-y-3">
                <Skeleton className="h-6 w-1/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            </CardContent>
          </Card>

          {/* Experience Section Skeleton */}
          <Card>
            <CardContent className="space-y-6 p-8">
              <Skeleton className="h-8 w-1/2" />

              <div className="space-y-4">
                <div className="space-y-3 py-4 pl-6">
                  <Skeleton className="h-6 w-2/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-4 w-4/5" />
                </div>

                <div className="space-y-3 py-4 pl-6">
                  <Skeleton className="h-6 w-1/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Formation Section Skeleton */}
        <Card className="mx-auto max-w-5xl">
          <CardContent className="space-y-6 p-8">
            <Skeleton className="h-8 w-1/3" />

            <div className="space-y-3 py-4 pl-6">
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
