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

          <div className="space-y-6 lg:col-span-7">
            <SkeletonBlock className="h-12 w-full" />
            <SkeletonBlock className="h-12 w-full" />
            <SkeletonBlock className="h-36 w-full" />
            <SkeletonBlock className="h-12 w-40" />
          </div>
        </div>
      </div>
    </SkeletonContainer>
  );
}
