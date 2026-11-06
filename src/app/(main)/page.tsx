
'use client';

import ProfilePhoto from '@assets/images/external-link.svg';

import Badges from '@/_layouts/Badges';

import Experience from '@/_layouts/Experience';
import Skills from '@/_layouts/Skills';

export default function Home( ) {
    
    return (
        <div className='app'>
            { /* <Header /> */ }
            <div>
                <img src={ ProfilePhoto } alt='ProfilePhoto' />
            </div>
            <main className='containerBody appBody'>
                <div className='appBodyTag'>
                    <h1>Hi!, I'm 'robtz' a software developer and musician based in México</h1>
                </div>
                <h2>About</h2>
                <p>
                    
                </p>
                <p>
                    <br /> Also... I've a blog where I write stuff about Cybersecurity, Electronics and Software Development
                </p>
                <Experience />
                <Skills /> 
            </main>
            <Badges />
        </div>
    );
}

