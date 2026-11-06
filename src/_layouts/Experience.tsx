
'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/helpers/supabase';

import './styles/experiences.css';

interface dbResponseItem {
    position: string,
    from: string,
    to: string,
    place: string
}

export default function Experience( ) {

    const [ experiences, setExperiences ] = useState<dbResponseItem[ ]>( [ ] );

    useEffect( ( ) => {
        const getExperiences: Function = async( ): Promise<any> => {
            try {
                const { data, error } = await supabase
                    .from( 'experience' )
                    .select( 'position, from, to, place' )
                if( error ) console.error( `Supabase: ${ error }` )
                else setExperiences( data );
            } catch( e: any ) {
                console.error( `Error: ${ e }` );
            }
        };
        getExperiences( );
    }, [ ] );

    return (
        <div>
            <h2>Experience</h2>
            {
                experiences.map( ( experience, index ) => (
                    <div key={ index } className='experienceItem'>
                        <p className='experienceItemPosition'>{ experience.position }</p>
                        <p className='experienceItemCompany'>{ experience.place }</p>
                        <p className='experienceItemDate'>{ `${ experience.from } - ${ experience.to }` }</p>
                    </div>
                ) )
            }
        </div>
    );
}
