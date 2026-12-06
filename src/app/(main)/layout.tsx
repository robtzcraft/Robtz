
import type { Metadata } from "next";
import { Inter } from 'next/font/google';

import { ThemeProvider } from "@providers/ThemeProvider";

import HomeHeader from '@sections/homeHeader/HomeHeader';
import HomeFooter from '@/_sections/homeFooter/HomeFooter';

import '@styles/reset.css'
import '@styles/globals.css';

const inter = Inter( { subsets: [ "latin" ] } );

export const metadata: Metadata = {
    title: 'Robtz | Homepage',
    description: '\'Robtz\' is a web and mobile developer based on Mexico with a really big passion for Music, Art and Programming',
    keywords: [ 'Next.js', 'Supabase', 'Blog' ],
    creator: 'Jorge Luis Azuara',
};

export default function RootLayout( { children } : LayoutProps< "/" > ) {
    return (
        <html lang="en" data-scroll-behavior="smooth" className={ `${ inter }` } suppressHydrationWarning>
            <head>
                <script
                    dangerouslySetInnerHTML={ {
                        __html: `
                            try {
                                const t = localStorage.getItem( 'theme' )
                                    || ( metchMedia( '(prefers-color-scheme: dark)' ).matches ? 'dark' : 'light' );
                                document.documentElement.classList.add( t );
                            } catch( e ) { }
                        `,
                    } }
                >
                </script>
            </head>
            <body className='homeBody'>
                <ThemeProvider>
                    <HomeHeader />
                    { children }
                    <HomeFooter />
                </ThemeProvider>
            </body>
        </html>
    );
}

