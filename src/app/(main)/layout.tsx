
import type { Metadata } from "next";

import '@styles/reset.css'
import '@styles/globals.css';

import HomeHeader from '@sections/homeHeader/HomeHeader';
import HomeFooter from '@/_sections/homeFooter/HomeFooter';

import { Inter } from "next/font/google";

const inter = Inter( { subsets: [ "latin" ] } );

export const metadata: Metadata = {
    title: 'Robtz | Homepage',
    description: '\'Robtz\' is a web and mobile developer based on Mexico with a really big passion for Music, Art and Programming',
    keywords: [ 'Next.js', 'Supabase', 'Blog' ],
    creator: 'Jorge Luis Azuara',
};

export default function RootLayout( { children } : LayoutProps< "/" > ) {
    return (
        <html lang="en" className={ `${ inter }` }>
            <body className='homeBody'>
                <HomeHeader />
                { children }
                <HomeFooter />
            </body>
        </html>
    );
}

