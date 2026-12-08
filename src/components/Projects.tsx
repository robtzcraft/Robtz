
'use client';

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
        getProjects( );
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
        </div>
    );
}
