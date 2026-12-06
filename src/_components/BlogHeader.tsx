
import Link from 'next/link';
import Styles from '@cssmodules/BlogHeader.module.css';
import MenuIcon from '@assets/images/menu_icon.svg';
import RobtzLogo from '@assets/images/robtz_logo.svg';
import { SingleIconButton } from './Buttons';

interface BlogHeaderProps {
    sidebarActivator: ( ) => void;
}

export default function BlogHeader( { sidebarActivator }: BlogHeaderProps ) {
    return(
        <header className={ `d-flex jc-center ${ Styles.header }` }>
            <div className={ `d-flex ai-center ${ Styles.container }` }>
                <div className={ `d-flex` }>
                    <div className={ `${ Styles.sidebarButton }` }>
                        <SingleIconButton
                            Icon={ MenuIcon }
                            contrast='not-contrasted'
                            onClickFunction={ sidebarActivator }
                        />
                    </div>
                    <Link href={ '/blog' } className='homeHeaderLogo'>
                        <RobtzLogo className='homeHeaderLogoImage'/>
                        <p className='homeHeaderLogoText'>robtz</p>
                    </Link>
                    <p>eomthing</p>
                </div>
            </div>
        </header>
    );
}
