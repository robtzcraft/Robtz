
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

import { supabase } from '@/helpers/supabase';
import { FullButton } from '@/components/Buttons';

import ExternalLink from '@assets/images/external-link.svg';
import GithubLogo from '@assets/images/github_logo.png';
import styles from '@assets/styles/css_modules/Posts.module.css';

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
                    let item: ProjectProps = { title: '', description: '', tags: [ ], repo: '' };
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
            <p className={ `${ styles.sectionIntro }` }>
                These are some of the projects I'm currently playing with, some of them have all my
                attention like <span>FreeDSP</span> or <span>Weasel Shell</span>, although I try to 
                update them all (maybe once per week or year).
            </p>
            {
                posts.length > 0 ?
                    posts.map( ( post, index ) => (
                        <a key={ index } className={ `d-flex ${ styles.projectCard }` } href={ post.repo } target='_blank'>
                            <div className={ `${ styles.card_left }` }>
                                <Image
                                    src={ GithubLogo }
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

            <div className={ `${ styles.buttonToOtherPosts }` }>
                <FullButton
                    Icon= { ExternalLink }
                    text={ `Check other active projects` }
                    contrast='contrasted'
                    onClickFunction={ ( ) => { window.location.href='/projects' } }
                />
            </div>
        </div>
    );
};

export {
    HomePosts
}

