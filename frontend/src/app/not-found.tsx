import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Home, Compass } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
            <h1 className="text-9xl font-black text-slate-200 dark:text-white/5 mb-4 select-none">404</h1>
            <div className="bg-cyan-100 dark:bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 p-4 rounded-full mb-6 relative -mt-16 bg-background">
                <Compass size={40} />
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-navy-900 dark:text-white mb-4">Page Not Found</h2>
            <p className="text-slate-500 max-w-md mb-8">
                The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </p>
            <Button size="lg" asChild>
                <Link href="/">
                    <Home className="mr-2 h-4 w-4" /> Back to Homepage
                </Link>
            </Button>
        </div>
    );
}
