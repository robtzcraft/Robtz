
'use client';

import Link from "next/link";
import RobtzLogo from '@assets/images/robtz_logo.svg';
import ExternalLink from '@assets/images/external-link.svg'
import { SingleIconButton } from "@/_components/Buttons";

import '@sections/homeHeader/HomeHeader.css';

export default function HomeHeader( { } ) {
    return(
        <header className='homeHeader'>
            <div className='homeHeaderContainer'>
                <Link href='/' className='homeHeaderLogo'>
                    <RobtzLogo className='homeHeaderLogoImage' />
                    <p className='homeHeaderLogoText'>robtz</p>
                </Link>
                <nav className='homeHeaderNavigatorMobile'>
                    <SingleIconButton
                        icon={
                            <ExternalLink width={ 30 } height={ 30 } />
                        }
                        onClickFunction={ ( ) => alert( 'Something' ) }
                    />
                </nav>
                <nav className='homeHeaderNavigatorWeb'>
                    
                </nav>
            </div>
        </header>
    );
};

