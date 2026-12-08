
'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { supabase } from '@/helpers/supabase';
import PostLinker from '@components/PostLinker';
import MDViewer from '@/components/MDViewer';

interface postsProps {
    title: string,
    description: string,
    date: string,
    thumbnail: any
}

export default function Posts( ) {

    const searchParams = useSearchParams( );

    const [ posts, setPosts ] = useState<postsProps[ ]>( [ ] );
    const [ currentPost, setCurrentPost ] = useState<string | null>( null );

    useEffect( ( ) => {

        const postId = searchParams.get( "id" );
        setCurrentPost( postId );

        const getPosts: Function = async( ): Promise<any> => {
            try {
                const { data, error } = await supabase
                    .from( 'posts' )
                    .select( 'title, description, date, thumbnail' )
                    .order( 'date', { ascending: true } )
                    .limit( 8 )
                if( error ) throw new Error( `Supabase: ${ error.message }` )
                else setPosts( data );
            } catch( e: any ) {
                throw new Error( `${ e }` );
            }
        }
        getPosts( );
    }, [ ] );

    return (
        <div className='containerBody'>
            {
                currentPost == null ?
                    posts.map( ( post: postsProps, index: number ) => (
                        <PostLinker key={ index } image={ post.thumbnail } title={ post.title } description={ post.description } date={ post.date } />
                    ) )
                :
                    <MDViewer />
            }
        </div>
    );
}
