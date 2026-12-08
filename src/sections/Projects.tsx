'use client';

import { convert_to_HTML } from '@/helpers/marked';
import { supabase } from '@/helpers/supabase';
import { useState, useEffect } from 'react';

interface ProjectCardProps {
    title: string,
    description: string,
    date: string,
    repository_url: string
}

export default function ProjectsCard( ) {
    
    const [ projects, setProjects ] = useState<ProjectCardProps[ ]>( [ ] );
    const [ file, setFile ] = useState<any>( null );

    useEffect( ( ) => {
        const getProjects: Function = async( ): Promise<any> => {
            try {
                const { data, error } = await supabase
                    .from( 'robtz_projects' )
                    .select( '*' )
                    .limit( 2 )
                if( error ) console.error( `[Supabase]: ${ error }` );
                else setProjects( data );
            } catch( e: any ) {
                console.error( `Error ${ e }` );
            }
        };
        const getFile: Function = async( ): Promise<any> => {
            try {
                const { data, error } = await supabase.storage.from( 'robtz_docs' ).download( 'blog/whoami.m' );
                if( error ) console.error( `[Supabase]: ${ error }` );
                else setFile( convert_to_HTML( data ) );
            } catch( e: any ) {
                console.log( `[Supabase]: ${ e }` );
            }
        };
        getProjects( );
        getFile( );
    }, [ ] );

    return(
        <div className=''>
            {
                projects.map( ( project, index ) => (
                    <div key={ index }>
                        <p>{ project.title }</p>
                        <p>{ project.description }</p>
                        <p>{ project.date }</p>
                        <p>{ project.repository_url }</p>
                    </div>
                ) )
            }
            {
                <p>
                    something extra
                </p>
            }
        </div>
    );
}
