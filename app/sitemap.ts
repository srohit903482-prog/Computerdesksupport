import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://www.computertechnical.com';

    const staticRoutes = [
        '',
        '/contact',
        '/driver-downloads',
        '/troubleshooting',
        '/other-brands',
        '/onsite',
        '/repair',
        '/privacy-policy',
        '/terms',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: route === '' ? 1 : 0.8,
    }));

    const brands = ['hp', 'dell', 'lenovo'];
    const brandRoutes = brands.map((brand) => ({
        url: `${baseUrl}/support/${brand}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.9,
    }));

    return [...staticRoutes, ...brandRoutes];
}
