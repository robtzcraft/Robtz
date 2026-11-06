
'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/helpers/supabase';

import Badge from '@components/Badge';

interface dbResponseItem {
    title: string,
    date: string,
    source: string,
    image: any
    type: string
}

export default function Badges( ) {

    const [ badges, setBadges ] = useState<dbResponseItem[ ]>( [ ] );

    useEffect( ( ) => {
        const getBadges: Function = async( ): Promise<any> => {
            try {
                const { data, error } = await supabase
                    .from( 'certifications_and_badges' )
                    .select( 'title, date, source, image, type' )
                if( error ) throw new Error( `Supabase: ${ error.message }` );
                else setBadges( data );
            } catch( e:any ) {
                throw new Error( e );
            }
        };
        getBadges( );
    }, [ ] );
    
    return (
        <div className='containerBody'>
            <h2>Certifications</h2>
            {
                badges.map( ( certification, index ) => {
                    
                    if( certification.type == 'certification' ) {
                        return <Badge key={ index } name={ certification.title } issue={ certification.date } url={ certification.source } icon={ certification.image } />
                    }

                } )
            }
            <h2>Recent Badges</h2>
            <p>Also, here are some of my recent badges and <span>active learning paths</span>, I don't put all of them but the most relevant to me.</p>
            {
                badges.map( ( certification, index ) => {
                    
                    if( certification.type == 'badge' ) {
                        return <Badge key={ index } name={ certification.title } issue={ certification.date } url={ certification.source } icon={ certification.image } />
                    }

                } )
            }
        </div>
    );
}

