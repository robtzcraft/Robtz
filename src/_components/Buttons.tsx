
'use client';

import { ComponentType, SVGProps } from 'react';
import '@styles/components/Buttons.css';

interface SingleIconButtonProps {
    Icon: ComponentType<SVGProps<SVGSVGElement>>;
    onClickFunction?: ( ) => void;
    contrast?: 'normal' | 'contrasted' | 'not-contrasted';
}

interface FullButtonProps {
    Icon: ComponentType<SVGProps<SVGSVGElement>>;
    text: string;
    onClickFunction?: ( ) => void;
    contrast?: 'normal' | 'contrasted' | 'not-contrasted';
}

interface TextButtonProps {
    text: string;
    onClickFunction?: ( ) => void;
    contrast?: 'normal' | 'contrasted' | 'not-contrasted';
}

function SingleIconButton( { Icon, onClickFunction = ( ) => { }, contrast = 'normal' }: SingleIconButtonProps ) {
    return(
        <button className={ `button singleIconButton ${ contrast }` } onClick={ ( ) => onClickFunction( ) }>
            <Icon width={ 24 } height={ 24 } />
        </button>
    );
}

function FullButton( { Icon, text, onClickFunction = ( ) => { }, contrast = 'normal' }: FullButtonProps ) {
    return(
        <button className={ `button fullFormatButton ${ contrast }` } onClick={ ( ) => onClickFunction( ) }>
            <Icon width={ 24 } height={ 24 } />
            <p>{ text }</p>
        </button>
    );
}

function TextButton( { text, onClickFunction = ( ) => { }, contrast = 'normal' }: TextButtonProps ) {
    return(
        <button className={ `button ${ contrast }` } onClick={ ( ) => onClickFunction( ) }>
            <p>{ text }</p>
        </button>
    );
}

export { SingleIconButton, TextButton, FullButton };
