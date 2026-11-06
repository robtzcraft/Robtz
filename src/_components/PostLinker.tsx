
'use client';

import Image from 'next/image';
import '@styles/components/PostLinker.css';

import GenericThumbnail from '@assets/images/generic_thumbnail_for_posts.jpg';

interface PostsLinkerProps {
    image: any;
    title: string;
    description: string;
    date: string;
}

export default function PostLinker( { image, title, description, date }: PostsLinkerProps ) {
    return(
        <div className="postLinker">
            {
                ( image ) ? 
                <Image src={ image } alt='image' width={ '50' } height={ '50' } className='postLinkerImage' /> : 
                <Image src={ GenericThumbnail } alt='image' width={ '50' } height={ '50' } className='postLinkerImage' />
            }
            <div className='postLinkerData'>
                <p className='postLinkerTitle'>{ title }</p>
                <p className='postLinkerDescription'>{ description }</p>
                <p className='postLinkerDate'>{ date }</p>
            </div>
        </div>
    );
}
