
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

import { supabase } from '@/helpers/supabase';

import github_logo from '@assets/images/github_logo.png';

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
                                Object.assign( item, {
                                    title: data.name,
                                    description: data.description,
                                    tags: data.topics,
                                    repo: data.svn_url
                                } )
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
                            <div className={ `${ styles.card_left }` }>
                                <Image
                                    src={ github_logo }
                                    alt={ `image` }
                                    width={ 0 }
                                    height={ 0 }
                                    className={ styles.image }
                                />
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
                        loading...
                    </p>
            }
        </div>
    );
};


export {
    HomePosts
}
