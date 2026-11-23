import { SkeletonBlock, SkeletonContainer } from "@/components/Skeleton";

export default function PracticeLoading() {
  return (
    <SkeletonContainer label="Loading practice areas">
      <section className="border-b border-border-dark bg-bg-dark">
        <div className="mx-auto max-w-6xl space-y-5 px-5 py-16 sm:px-8 sm:py-24">
          <SkeletonBlock dark className="h-4 w-36" />
          <SkeletonBlock dark className="h-12 w-full max-w-xl" />
          <SkeletonBlock dark className="h-16 w-full max-w-2xl" />
          <div className="flex gap-4 pt-2">
            <SkeletonBlock dark className="h-12 w-44" />
            <SkeletonBlock dark className="h-12 w-44" />
          </div>
        </div>
      </section>

      <section className="bg-bg">
        <div className="mx-auto max-w-6xl space-y-10 px-5 py-16 sm:px-8 sm:py-24">
          <div className="space-y-3">
            <SkeletonBlock className="h-4 w-28" />
            <SkeletonBlock className="h-9 w-80" />
          </div>

          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="grid gap-6 border-t border-border pt-10 lg:grid-cols-12 lg:gap-10"
            >
              <SkeletonBlock className="h-44 w-full lg:col-span-5" />
              <div className="space-y-4 self-center lg:col-span-7">
                <SkeletonBlock className="h-7 w-72" />
                <SkeletonBlock className="h-16 w-full max-w-xl" />
                <SkeletonBlock className="h-5 w-36" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </SkeletonContainer>
  );
}
