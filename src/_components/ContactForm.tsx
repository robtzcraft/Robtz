
import { useRef, useState, useEffect } from 'react';
import '@styles/components/ContactForm.css';

interface ContactFormProps {
    isOpen: boolean;
    onClose: ( ) => void;
    onSubmit: ( data: unknown ) => Promise<void>;
    children: React.ReactNode
}

export default function ContactForm( { isOpen, onClose, onSubmit, children }: ContactFormProps ) {
    const modalRef = useRef<HTMLDivElement>( null );
    const [ loading, setLoading ] = useState<boolean>( false );

    useEffect( ( ) => {
        const handleClickOutside: Function = ( event: MouseEvent ) => {
            if( modalRef.current && !modalRef.current.contains( event.target as Node )) onClose( );
        }
        if( isOpen ) {
            document.addEventListener( 'mousedown', handleClickOutside( ) );
        }
        return ( ) => { document.removeEventListener( 'mousedown', handleClickOutside( ) ) };
    }, [ isOpen, onClose( ) ] );

    useEffect( ( ) => {
        if ( !isOpen ) return;
        document.body.style.overflow = "hidden";
        return ( ) => { document.body.style.overflow = "" };
    }, [ isOpen ]);

    // Send data
    
    return(
        <div className='modal-overview'>
            <div ref={ modalRef } className='modal-window'>
                <form onSubmit={ handleClickOutside( ) }>
                    <fieldset>
                        { children }
                    </fieldset>
                    <button type="submit" disabled={ loading }>{ loading ? 'Sending...' : 'Submit' }</button>
                </form>
            </div>
        </div>
    );
}
