
'use client';

import { FullButton, TextButton } from '@/_components/Buttons';

import PostsIcon from '@assets/images/post_icon.svg';

import styles from '@cssmodules/HomePosts.module.css'

export default function HomePosts( { } ) {
    return(
        <section className={ `${ styles.posts }` }>
            <h2>Recent Posts</h2>
            <p>
                OFTEN... I write about random stuff related mainly to <span>Cybersecurity</span>,
                <span> Electronics</span>, <span>Programming</span> and other stuff that I like. Here
                you can check some of my recents posts.
            </p>
            <div className={ `` }>
                
            </div>
            <div className={ `${ styles.buttonContainer } button d-flex ai-center` }>
                 <TextButton
                    text='Check other posts'
                    onClickFunction={ ( ) => window.location.href = '/posts' }
                />
            </div>
        </section>
    );
}
