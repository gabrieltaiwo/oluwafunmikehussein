import { SkeletonBlock, SkeletonContainer } from "@/components/Skeleton";

export default function ContactLoading() {
  return (
    <SkeletonContainer label="Loading contact page">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <SkeletonBlock className="h-4 w-24" />
            <SkeletonBlock className="h-10 w-56" />
            <SkeletonBlock className="h-16 w-full" />
            <div className="space-y-3 border-t border-border pt-6">
              <SkeletonBlock className="h-4 w-20" />
              <SkeletonBlock className="h-6 w-32" />
            </div>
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
      </div>
    </SkeletonContainer>
  );
}
