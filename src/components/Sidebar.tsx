
'use client';

import { useEffect, useState } from 'react';
import Styles from '@cssmodules/Sidebar.module.css';
import { supabase } from '@/helpers/supabase';

interface PostsProps {
    id: string;
    title: string;
}

interface MobileSidebarProps {
    children?: React.ReactNode;
    isOpen: boolean;
    onClose: ( ) => void;
}

function SidebarContent( { } ) {

    const [ posts, setPosts ] = useState<PostsProps[ ]>( [ ] )

    useEffect( ( ) => {
        const getPosts: Function = async( ): Promise<any> => {
            try {
                const { data, error } = await supabase
                    .from( 'posts' )
                    .select( 'id, title' )
                if( error ) throw new Error( `Supabase: ${ error.message }` )
                else setPosts( data );
            } catch( e: any ) {
                throw new Error( `${ e }` );
            }
        }
        getPosts( );
    }, [ ] )

    return(
        <div>
            <p>write ups:</p>
            {
                posts
                    .filter( post => post.title == 'whoami' )
                    .map( ( post: PostsProps, index: number ) => (
                        <button key={ index } onClick={ ( ) => { window.location.href= `/blog?post=${ post.id }` } }>{ post.title }</button>
                    ) )
            }
        </div>
    );
}

function MobileSidebar( { children, isOpen, onClose }: MobileSidebarProps ) {
    useEffect( ( ) => {
        if( !isOpen ) return;
            
        const handleEscKey = ( event: KeyboardEvent ) => {
            if( event.key == 'Escape' ) return onClose( );
        };

        document.addEventListener( 'keydown', handleEscKey );

        document.body.style.overflow = 'hidden';

        return ( ) => {
            document.removeEventListener( 'keydown', handleEscKey );
            document.body.style.overflow = '';
        };
    }, [ isOpen, onClose ] );

    return(
        <>
            <div className={ `${ Styles.sidebarBackdrop } ${ isOpen ? Styles.active : '' }` } onClick={ onClose } aria-hidden='true' />

            <aside className={ `${ Styles.mobileSidebar } ${ isOpen ? Styles.open : '' }` } aria-hidden={ !isOpen }>
                <SidebarContent />
            </aside>
        </>
    );
}

export { MobileSidebar };
