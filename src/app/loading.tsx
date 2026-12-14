import { SkeletonBlock, SkeletonContainer } from "@/components/Skeleton";

export default function HomeLoading() {
  return (
    <SkeletonContainer label="Loading home page">
      {/* Hero Banner Skeleton */}
      <section className="border-b border-border-dark bg-bg-dark">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:flex md:min-h-[360px] md:items-center md:justify-between md:gap-12 lg:min-h-[400px]">
          <SkeletonBlock dark className="h-[260px] w-full md:h-[300px] md:w-[40%]" />
          <div className="mt-8 space-y-4 md:mt-0 md:w-[56%]">
            <SkeletonBlock dark className="h-4 w-56" />
            <SkeletonBlock dark className="h-12 w-4/5" />
            <SkeletonBlock dark className="h-6 w-full max-w-md" />
            <SkeletonBlock dark className="h-4 w-3/4" />
            <div className="flex gap-4 pt-3">
              <SkeletonBlock dark className="h-12 w-40" />
              <SkeletonBlock dark className="h-12 w-32" />
            </div>
          </div>
        </div>
      </section>

      {/* Role Strip Skeleton */}
      <div className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 sm:px-8">
          <SkeletonBlock className="h-5 w-80" />
          <SkeletonBlock className="h-4 w-28" />
        </div>
      </div>

      {/* Proof Figures Skeleton */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto grid max-w-6xl divide-y divide-border px-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0">
          {[0, 1, 2].map((i) => (
            <div key={i} className="space-y-3 py-12 md:px-8 md:first:pl-0">
              <SkeletonBlock className="h-12 w-32" />
              <SkeletonBlock className="h-4 w-44" />
              <SkeletonBlock className="h-4 w-52" />
            </div>
          ))}
        </div>
      </section>

      {/* Contact Skeleton */}
      <section className="bg-bg">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <SkeletonBlock className="h-4 w-20" />
            <SkeletonBlock className="h-10 w-64" />
            <SkeletonBlock className="h-16 w-full" />
          </div>
          <div className="border border-border bg-surface p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <SkeletonBlock className="h-12 w-full" />
                <SkeletonBlock className="h-12 w-full" />
              </div>
              <SkeletonBlock className="h-28 w-full" />
              <SkeletonBlock className="h-12 w-36" />
            </div>
          </div>
        </div>
      </section>
    </SkeletonContainer>
  );
}
