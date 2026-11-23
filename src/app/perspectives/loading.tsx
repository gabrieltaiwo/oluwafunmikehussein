import { SkeletonBlock, SkeletonContainer } from "@/components/Skeleton";

export default function PerspectivesLoading() {
  return (
    <SkeletonContainer label="Loading perspectives">
      <section className="border-b border-border-dark bg-bg-dark">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SkeletonBlock dark className="h-4 w-28" />
          </div>
          <div className="space-y-5 lg:col-span-9">
            <SkeletonBlock dark className="h-28 w-full" />
            <SkeletonBlock dark className="h-5 w-48" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="space-y-3">
          <SkeletonBlock className="h-4 w-28" />
          <SkeletonBlock className="h-10 w-80" />
          <SkeletonBlock className="h-5 w-full max-w-xl" />
        </div>

        <div className="mt-12 divide-y divide-border border-y border-border">
          {[0, 1, 2].map((i) => (
            <div key={i} className="grid gap-4 py-8 md:grid-cols-12 md:gap-8">
              <div className="space-y-2 md:col-span-3">
                <SkeletonBlock className="h-4 w-28" />
                <SkeletonBlock className="h-3 w-20" />
              </div>
              <div className="space-y-3 md:col-span-9">
                <SkeletonBlock className="h-7 w-3/4" />
                <SkeletonBlock className="h-12 w-full" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </SkeletonContainer>
  );
}
