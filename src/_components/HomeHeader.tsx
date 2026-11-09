
import '@styles/components/HomeHeader.css';
import RobtzLogo from '@assets/images/robtz_logo.svg';
import Link from 'next/link';

export default function HomeHeader(  ) {
    return(
        <header className='homeHeader'>
            <div className='homeHeaderContainer'>
                <Link href={ '/' } className='homeHeaderLogo'>
                    <RobtzLogo className='homeHeaderLogoImage'/>
                    <p className='homeHeaderLogoText'>robtz</p>
                </Link>
                <nav className='homeHeaderNav'>
                    
                </nav>
            </div>
        </header>
    );
}
