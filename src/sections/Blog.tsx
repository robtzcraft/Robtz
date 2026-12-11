
'use client';

import { supabase } from "@/helpers/supabase";
import { useEffect, useState } from "react";

import styles from '@styles/css_modules/Blog.module.css';

function HomeBlog( ) {
    useEffect( ( ) => {
        const getPosts: Function = async( ): Promise<any> => {

        }
    }, [ ] );
    return(
        <div>
        </div>
    );
}

interface PostProps {
    id: string
    title: string,
    description: string,
    thumbnail: string
}

function Blog( ) {
    const [ posts, setPosts ] = useState<any[ ]>( [ ] );
    useEffect( ( ) => {
        const getPosts: Function = async( ): Promise<any> => {
            try {
                const { data, error } = await supabase
                    .from( 'robtz_posts' )
                    .select( 'id, title, description, thumbnail' )
                    .eq( 'type', 'article' )
                if( error ) {
                    console.error( `[Supabase]: ${ error.message }` );
                    return;
                } else {
                    setPosts( data );
                }
            } catch( e: any ) {
                console.error( `[Core]: ${ e }` );
            }
        }
        getPosts( );
    }, [ ] )
    return(
        <div className={ `${ styles.blog }` }>
            <h2>Blog</h2>
            {
                posts.map( ( post, index ) => (
                    <div key={ index }>
                        <p>{ post.title }</p>
                    </div>
                ) )
            }
        </div>
    );
}

export {
    HomeBlog,
    Blog
}
