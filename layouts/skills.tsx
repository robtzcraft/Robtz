
"use client"

import Image from "next/image";
import python from '@images/skills/python.png';

interface SkillCardData {
    logo: any,
    text: string,
    percentage: string
}

interface Habilities {
    habilitiesData: any
}

function SkillsCard({logo, text, percentage}:SkillCardData){
    return(
        <>
            <div className="__skills__recordItem">
                <Image 
                    width={40}
                    src={logo}
                    alt=""
                />
                <p>{text}</p>
                <p>{percentage}</p>
            </div>
        </>
    )
}

export default function Skills({habilitiesData}:Habilities){
    return(
        <>
            <div className="__skills">
                <h2>Some of my Skills</h2>
                <div className="__skills__record">
                    {
                        habilitiesData.map((skill: any, index: any) => ( 
                            <SkillsCard key={index} logo={python} text={skill.technology} percentage={skill.dominance} />
                        ))
                    }
                </div>
            </div>
        </>
    )
}
