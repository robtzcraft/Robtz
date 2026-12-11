
import { Blog } from '@/sections/Blog';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Robtz | Blog',
    description: 'Here I talk about everything that I consider interesting or relevant'
}

export default function Page( ) {
    return(
        <div>
            <Blog />
        </div>
    );
}
