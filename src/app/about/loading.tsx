import { SkeletonBlock, SkeletonContainer } from "@/components/Skeleton";

export default function AboutLoading() {
  return (
    <SkeletonContainer label="Loading about page">
      <section className="border-b border-border bg-bg-subtle/60">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-7">
              <SkeletonBlock className="h-4 w-20" />
              <SkeletonBlock className="h-12 w-72" />
              <SkeletonBlock className="h-16 w-full" />
              <SkeletonBlock className="h-24 w-full" />
              <SkeletonBlock className="h-24 w-full" />
            </div>
            <div className="lg:col-span-5">
              <SkeletonBlock className="mx-auto aspect-[4/5] w-full max-w-[380px] lg:max-w-none" />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-6 px-5 py-16 sm:px-8">
        <div className="space-y-3">
          <SkeletonBlock className="h-4 w-48" />
          <SkeletonBlock className="h-9 w-80" />
        </div>

        {[0, 1, 2, 3].map((i) => (
          <SkeletonBlock key={i} className="h-32 w-full" />
        ))}
      </div>
    </SkeletonContainer>
  );
}
