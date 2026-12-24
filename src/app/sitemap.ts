import { Metadata } from 'next';
import { historyRegistry } from '@/content/history.registry';
import { libraryRegistry } from '@/content/library.registry';

export default function sitemap(): Metadata['archives'] {
    const baseUrl = 'https://proyectos.erickddp.com';

    // Base routes
    const routes = [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'daily' as const,
            priority: 1,
        },
        {
            url: `${baseUrl}/library`,
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: 0.8,
        },
    ];

    // Historial
    const historyRoutes = historyRegistry.map((item) => ({
        url: `${baseUrl}/historial/${item.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.9,
    }));

    // Library routes
    const libraryRoutes = libraryRegistry.map((item) => ({
        url: `${baseUrl}/library/${item.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }));

    // Explicitly cast the array to any to bypass the complex Metadata mapping issues in strict mode if needed, 
    // or return the correct Sitemap type structure.
    return [...routes, ...historyRoutes, ...libraryRoutes] as any;
}
