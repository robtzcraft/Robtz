
'use client';

import ProjectsCard from '@/components/Projects';
import Badges from '@/_layouts/Badges';

import { HomePosts } from '@sections/Posts';

import Experience from '@/_layouts/Experience';
import Skills from '@/_layouts/Skills';
import HomeMain from '@/_sections/homeMain/HomeMain';

export default function Home( ) {
    
    return (
        <div className='containerBody home'>
            <main className='appBody'>
                <div className='appBodyTag'>
                    <h1 className='fw-400'>Hi!, I'm 'robtz' a software developer, pseudo-climber and musician based in México</h1>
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
            <HomePosts />
            <ProjectsCard />
            <HomeMain />
            <Badges />
        </div>
    );
}

