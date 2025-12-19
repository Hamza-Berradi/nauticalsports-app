import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLoading() {
    return (
        <div className="p-6 md:p-10 space-y-8">
            {/* Header Skeleton */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-4">
                    <Skeleton className="h-4 w-32 bg-slate-200 dark:bg-slate-800" />
                    <Skeleton className="h-10 w-64 bg-slate-200 dark:bg-slate-800" />
                </div>
                <Skeleton className="h-8 w-40 rounded-full bg-slate-200 dark:bg-slate-800" />
            </div>

            {/* Stats Grid Skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[...Array(4)].map((_, i) => (
                    <Skeleton key={i} className="h-40 rounded-3xl bg-slate-200 dark:bg-slate-800" />
                ))}
            </div>

            {/* Content Skeleton */}
            <div className="rounded-3xl border border-slate-200 dark:border-white/5 overflow-hidden">
                <div className="p-8 border-b border-slate-200 dark:border-white/5">
                    <Skeleton className="h-8 w-48 bg-slate-200 dark:bg-slate-800" />
                </div>
                <div className="p-8 space-y-4">
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className="flex justify-between items-center">
                            <Skeleton className="h-12 w-full bg-slate-200 dark:bg-slate-800 rounded-xl" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
