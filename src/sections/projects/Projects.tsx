
'use client';

import { supabase } from '@/helpers/supabase';
import { useState, useEffect } from 'react';

import styles from '@styles/css_modules/Projects.module.css';
import { convert_to_HTML } from '@/helpers/marked';

interface Projects {
    title: string,
    description: string,
    date: string,
    repository: string
}

export function Projects( ) {
    const [ projects, setProjects ] = useState<Projects[ ]>( [ ] );
    const [ file, setFile ] = useState<any>( null );

    useEffect( ( ) => {
        const getProjects = async ( ): Promise<any> => {
            try {
                const { data, error } = await supabase
                    .from( 'robtz_projects' )
                    .select( '*' )
                if( error ) {
                    console.error( `[SUPABASE]: ${ error }` );
                    setProjects( [ ] );
                } else setProjects( data );
            } catch( e: any ) {
                console.error( `[CORE]: ${ e }` );
            }
        }
        getProjects( );
    }, [ ] );

    return(
        <div className={ `${ styles.projectSection }` }>
            {
                projects.length > 0 ?
                    projects.map( ( project, index ) => (
                        <div key={ index } className={ `${ styles.project }` } >
                            <div className={ `d-flex ai-center jc-spacebetween` }>
                                <p className={ `fw-700 ${ styles.title }` }>{ project.title }</p>
                                <p className=''>{ project.date }</p>
                            </div>
                            <p className={ `fw-400 ${ styles.description }` }>{ project.description }</p>
                            <a href={ project.repository } className=''>View project repository</a>
                        </div>
                    ) )
                :
                    <div>
                        <p>Loading...</p>
                    </div>
            }
        </div>
    );
};

