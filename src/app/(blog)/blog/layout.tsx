
import { Inter } from 'next/font/google';

const inter = Inter( { subsets: [ 'latin' ] } );
import '@styles/reset.css';
import '@styles/globals.css';
import { Metadata } from 'next';
import { ThemeProvider } from '@providers/ThemeProvider';

export const metadata: Metadata = {
    title: 'Blog | Robtz',
    description: '',
    keywords: ''
}

export default function BlogLayout( { children }: LayoutProps < "/" > ) {
    return(
        <ThemeProvider>
            <html lang='en' className={ `${ inter.className }` } >
                <body className={ `blogPageBody` }>
                    { children }
                </body>
            </html>
        </ThemeProvider>
    );
}
