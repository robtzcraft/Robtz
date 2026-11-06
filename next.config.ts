import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    /* config options here */
    reactCompiler: true,
};

module.exports = {
    images: {
        /* Allows next.js to import Supabase images on the public vault */
        remotePatterns: [ new URL( `${ process.env.NEXT_PUBLIC_SUPABASE_URL }/storage/v1/**` ) ],
    },
}

export default nextConfig;
