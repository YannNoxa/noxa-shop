export const siteConfig = {
    name: "Noxa Shop",
    description: "Modern ecommerce platform built with Next.js",
    url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
    ogImage: "/images/og-image.jpg",
    links: {
        twitter: "",
        github: "",
    }
};

export type SiteConfig = typeof siteConfig;