import { MetadataRoute } from 'next';
import api, { unwrap } from '@/lib/api';

const BASE_URL = 'https://nauticalsports.ma';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const routes = [
        '',
        '/listings',
        '/destinations',
        '/marketplace',
        '/blog',
        '/login',
        '/register',
        '/about',
        '/contact',
    ].map((route) => ({
        url: `${BASE_URL}${route}`,
        lastModified: new Date(),
        changeFrequency: 'daily' as const,
        priority: route === '' ? 1 : 0.8,
    }));

    try {
        // Fetch dynamic routes
        const listingsRes = await api.get('/listings');
        const listings = unwrap<any[]>(listingsRes.data).map((listing: any) => ({
            url: `${BASE_URL}/listings/${listing.slug || listing.id}`,
            lastModified: new Date(listing.updatedAt || new Date()),
            changeFrequency: 'weekly' as const,
            priority: 0.7,
        }));

        const destRes = await api.get('/destinations');
        const destinations = unwrap<any[]>(destRes.data).map((dest: any) => ({
            url: `${BASE_URL}/destinations/${dest.id}`, // or slug
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.6,
        }));

        return [...routes, ...listings, ...destinations];
    } catch (e) {
        console.warn('Failed to fetch dynamic sitemap routes', e);
        return routes;
    }
}
