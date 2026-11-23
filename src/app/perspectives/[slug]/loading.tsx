import { SkeletonBlock, SkeletonContainer } from "@/components/Skeleton";

export default function PerspectiveDetailLoading() {
  return (
    <SkeletonContainer label="Loading article">
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-20">
        <div className="max-w-[65ch] space-y-6">
          <SkeletonBlock className="h-5 w-40" />
          <div className="space-y-4 border-b border-border pb-8">
            <SkeletonBlock className="h-4 w-48" />
            <SkeletonBlock className="h-11 w-full" />
            <SkeletonBlock className="h-14 w-5/6" />
          </div>
          <div className="space-y-4 py-4">
            <SkeletonBlock className="h-5 w-full" />
            <SkeletonBlock className="h-5 w-full" />
            <SkeletonBlock className="h-5 w-11/12" />
            <SkeletonBlock className="h-5 w-full" />
            <SkeletonBlock className="h-5 w-4/5" />
          </div>
        </div>
      </div>
    </SkeletonContainer>
  );
}
