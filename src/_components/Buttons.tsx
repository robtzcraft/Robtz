
'use client';

import { useState } from 'react';
import Image from 'next/image';
import '@styles/components/Buttons.css';

interface ButtonProps {
    type?: 'contrasted' | 'not-contrasted';
    icon?: React.ReactNode;
    text: string;
    onClickFunction: () => void;
}

interface SingleIconButtonProps {
    icon: any;
    onClickFunction: ( ) => void;
}

function SingleIconButton( { icon, onClickFunction }: SingleIconButtonProps ) {
    return(
        <button onClick={ onClickFunction } className='singleIconButton'>
            <Image src={ icon } alt='icon' width={ 24 } height={ 24 }/>
        </button>
    );
}

function Button( { type, icon, text, onClickFunction }:ButtonProps ) {
    
    /* Color selection: class modifier */
    const [ contrastClass, setContrastClass ] = useState<string | undefined>( '' );

    if( type ) {
        ( type == 'contrasted' ) ? setContrastClass( 'buttonContrased' ) : { };
        ( type == 'not-contrasted' ) ? setContrastClass( 'buttonNotContrased' ) : { };
    }

    return(
        <a className={ `buttton ${ contrastClass }` } onClick={ ( e ) => { e.preventDefault(); onClickFunction } } >
            <p className='buttonText'>{ text }</p>
        </a>
    );

}

export {
    Button,
    SingleIconButton
}
