'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

export default function Analytics() {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    useEffect(() => {
        // Placeholder for Google Analytics or similar
        // const url = pathname + (searchParams?.toString() || '');
        // console.log('Analytics Pageview:', url);
        // window.gtag('config', 'G-XXXXXXXXXX', { page_path: url });
    }, [pathname, searchParams]);

    return null;
}
