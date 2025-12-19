"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Home, RefreshCw } from "lucide-react";
import Link from "next/link";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error);
    }, [error]);

    return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center p-4 text-center">
            <div className="rounded-full bg-red-100 p-4 dark:bg-red-900/20 mb-6">
                <AlertTriangle className="h-10 w-10 text-red-600 dark:text-red-500" />
            </div>
            <h2 className="mb-2 text-3xl font-bold tracking-tight text-navy-900 dark:text-white">
                Something went wrong!
            </h2>
            <p className="mb-8 max-w-md text-slate-500 dark:text-slate-400">
                We apologize for the inconvenience. An unexpected error has occurred.
            </p>
            <div className="flex gap-4">
                <Button onClick={reset} className="gap-2 bg-navy-900 hover:bg-navy-800">
                    <RefreshCw className="h-4 w-4" /> Try again
                </Button>
                <Button variant="outline" asChild>
                    <Link href="/">
                        <Home className="mr-2 h-4 w-4" /> Return Home
                    </Link>
                </Button>
            </div>
        </div>
    );
}
