
'use client';

import Link from "next/link";
import { useTheme } from '@providers/ThemeProvider';
import { SingleIconButton, FullButton, TextButton } from "@components/Buttons";

import RobtzLogo from '@assets/images/robtz_logo.svg';
import MenuIcon from '@assets/images/menu_icon.svg';
import GithubIcon from '@assets/images/github_icon.svg';
import LinkedInIcon from '@assets/images/linkedin_icon.svg';
import MailIcon from '@assets/images/mail_icon.svg';
import DownloadIcon from '@assets/images/download_icon.svg';
import SunIcon from '@assets/images/sun_icon.svg';
import MoonIcon from '@assets/images/moon_icon.svg'

import styles from '@cssmodules/HomeHeader.module.css';

function HomeHeader( ) {
    const { theme, toggleTheme } = useTheme( );

    return(
        <header className={ `d-flex ${ styles.header }` }>
            <div className={ `d-flex ai-center jc-spacebetween ${ styles.container }` }>
                <div className={ `d-flex ai-center` }>
                    <Link href='/' className={ `d-flex ai-center fw-700 ${ styles.logo }` }>
                        <RobtzLogo className={ `${ styles.logoImage }` } />
                        <p className={ `${ styles.logoText }` }>robtz</p>
                    </Link>
                    <div className={ `${ styles.logoNav }` }>
                        <TextButton
                            text={ `Blog` }
                            contrast="not-contrasted"
                            onClickFunction={ ( ) => window.location.href="/blog" }
                        />
                        <TextButton
                            text={ `Projects` }
                            contrast='not-contrasted'
                            onClickFunction={ ( ) => window.location.href='/projects' }
                        />
                    </div>
                </div>
                { /* Navigator: Mobile */ }
                <nav className={ `${ styles.navMobile }` }>
                    <SingleIconButton
                        Icon={ ( theme === 'light' ) ? MoonIcon : SunIcon }
                        onClickFunction={ toggleTheme }
                        contrast='contrasted'
                    />
                    <SingleIconButton
                        Icon={ MenuIcon }
                        onClickFunction={ ( ) => { } }
                        contrast='not-contrasted'
                    />
                </nav>
                { /* Navigator: Web */ }
                <nav className={ `${ styles.navWeb }` }>
                    <div className={ `d-flex ${ styles.leftSide }` }>
                         <SingleIconButton
                            Icon={ GithubIcon }
                            onClickFunction={ ( ) => { window.open( process.env.NEXT_PUBLIC_GITHUB ) } }
                            contrast='not-contrasted'
                        />
                        <SingleIconButton
                            Icon={ LinkedInIcon }
                            onClickFunction={ ( ) => { window.open( process.env.NEXT_PUBLIC_LINKEDIN ) } }
                            contrast='not-contrasted'
                        />
                        <SingleIconButton
                            Icon={ MailIcon }
                            contrast='not-contrasted'
                        />   
                    </div>
                    <div className={ `d-flex ${ styles.rightSide }` }>
                        <SingleIconButton
                            Icon={ ( theme === 'light' ) ? MoonIcon : SunIcon }
                            onClickFunction={ toggleTheme }
                            contrast='contrasted'
                        />
                        <FullButton
                            Icon={ DownloadIcon }
                            text={ 'Download CV' }
                            onClickFunction={ ( ) => { window.open( process.env.NEXT_PUBLIC_SUPABASE_STORAGE_CV, '_blank' ) } }
                            contrast='contrasted'
                        />    
                    </div>
                </nav>
            </div>
        </header>
    );
}

export {
    HomeHeader
}
