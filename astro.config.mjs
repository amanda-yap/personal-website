// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";
import rehypeExternalLinks from 'rehype-external-links';
import path from 'path';

// https://astro.build/config
export default defineConfig({
    redirects: {
        // The site is a single page now; send links to the old pages home.
        '/work': '/',
        '/books': '/',
        '/projects': '/',
        '/projects/cli-dashboard': '/',
        '/projects/three-body': '/',
        '/posts/projects/cli-dashboard': '/',
        '/posts/projects/three-body': '/',
    },
    vite: {
        plugins: [tailwindcss()],
        resolve: {
            alias: {
                '@layouts': path.resolve('./src/layouts'),
            }
        }
    },
    markdown: {
        shikiConfig: {
            theme: 'rose-pine'
        },
        rehypePlugins: [
            [
                rehypeExternalLinks, {
                    target: '_blank',
                    rel: ['noopener', 'noreferrer'],
                },
            ]
        ]
    }
});
