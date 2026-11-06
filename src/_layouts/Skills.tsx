
'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/helpers/supabase';

interface dbResponseItem {
    technology: string,
    dominance: string
}

export default function Skills( ) {
    
    const [ skills, setSkills ] = useState<dbResponseItem[ ]>( [ ] );

    useEffect( ( ) => {
        const getSkills: Function = async( ): Promise<any> => {
            try {
                const { data, error } = await supabase
                    .from( 'tech stack' )
                    .select( '*' )
                if( error ) throw new Error( `Supabase: ${ error }` );
                else setSkills( data );
            } catch( e:any ) {
                throw new Error( `Error: ${ e }` );
            }
        };
        getSkills( );
    }, [ ] );

    return (
        <div className='skills'>
            {
                skills.map( ( skill, index ) => (
                    <p key={ index }>{ skill.technology }</p>
                ) )
            }
        </div>
    );
}

