import { supabase } from "@/helpers/supabase";
import { useEffect, useState } from "react";

export default function MDViewer( { source }: any ) {

    const [ post, setPosts ] = useState<Object | string | null>( null );

    useEffect( ( ) => {
        const getFile = async ( ): Promise<any> => {
            const { data, error } = await supabase.storage.from( 'robtz_docs' ).download( 'blog/whoami.md' );
            if( error ) {
                console.error( `[Supabase]: ${ error }` );
                setPosts( 'not-found' )
            }
            else setPosts( data );
        }
    }, [ ] );

    return(
        <div className={ `markdown-viewer` }>
            {
                ( post == '' ) ?
                    <div>
                        <p>
                            post not found...
                        </p>
                    </div>
                : <></>
            }
        </div>
    );
}
