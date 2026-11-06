
export default function BlogLayout( { children }: LayoutProps < "/" > ) {
    return (
        <html lang='en' className='blogPage' >
            <body className='blogPageBody'>
                { children }
            </body>
        </html>
    );
}
