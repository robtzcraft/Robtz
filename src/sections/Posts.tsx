
'use client';

import { useState, useEffect } from 'react';

import { supabase } from '@/helpers/supabase';

import styles from '@assets/styles/css_modules/Posts.module.css'

interface ProjectProps {
    title: string,
    description: string,
    tags: Array<string>,
    repo: string
}

/* HOME */
function HomePosts( ) {

    const [ posts, setPosts ] = useState<ProjectProps[ ]>( [ ] );

    useEffect( ( ) => {
        const getPosts: Function = async( ): Promise<any> => {
            try {
                const { data, error } = await supabase
                    .from( 'robtz_projects' )
                    .select( 'id, repository' )
                    .limit( 2 )
                if( error ) {
                    console.error( `[Supabase]: ${ error }` );
                    return;
                }
                for( const post of data ) {
                    let item: ProjectProps = {
                        title: '',
                        description: '',
                        tags: [ ],
                        repo: ''
                    };
                    fetch( `https://api.github.com/repos/${ post.repository }` )
                        .then( response => response.json( ) )
                        .then( data => {
                            if( !data.message ) {
                                item.title = data.name;
                                item.description = data.description;
                                item.tags = data.topics;
                                item.repo = data.svn_url;
                                setPosts( prev => [ ...prev, item ] )
                            }
                        } )
                }
            } catch( e: any ) {
                console.log( `[Core]: ${ e }` );
            }
        }
        getPosts( );
    }, [ ] )

    return(
        <div className={ `` }>
            <h2>Projects</h2>
            {
                posts.length > 0 ?
                    posts.map( ( post, index ) => (
                        <a key={ index } className={ `d-flex ${ styles.projectCard }` } href={ post.repo } target='_blank'>
                            <div className={ `${ styles.cardLeft }` }>
                                
                            </div>
                            <div className={ `${ styles.content }` }>
                                <p className={ `${ styles.card_type }` }>REPOSITORY</p>
                                <p className={ `${ styles.card_title }` }>{ post.title }</p>
                                <p className={ `${ styles.card_description }` }>{ post.description }</p>
                                <div className={ `d-flex` }>
                                    {
                                        post.tags.map( ( tag, index ) => (
                                            <p key={ index } className={ `${ styles.tag }` }>
                                                { tag }
                                            </p>
                                        ) )
                                    }
                                </div>
                            </div>
                        </a>
                    ) )
                :
                    <p>
                        0 posts
                    </p>
            }
        </div>
    );
};


export {
    HomePosts
}
