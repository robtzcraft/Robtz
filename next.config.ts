
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    reactCompiler: true,
    turbopack: {
        rules: {
            "*.svg": {
                loaders: [ "@svgr/webpack" ],
                as: "*.js",
            },
        },
    },
    images: {
        remotePatterns: [ new URL( `${ process.env.NEXT_PUBLIC_SUPABASE_URL }/storage/v1/**` ) ],
    },
    distDir: 'dist'
};

export default nextConfig;

