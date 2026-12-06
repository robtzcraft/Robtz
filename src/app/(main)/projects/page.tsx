
'use client';

import { Projects } from "@/sections/projects/Projects";

export default function Page( ) {
    return(
        <div className='containerBody'>
            <h2>Current projects</h2>
            <p>
                These are some project that I'm currently playing with, some of them have all my 
                attention like <span>FreeDSP</span> or <span>Weasel-Shell</span>, but sometimes I 
                update the rest (every weekend or once per year).
            </p>
            <Projects />
        </div>
    );
}
