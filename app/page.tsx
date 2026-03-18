"use client";

/* Next.js stuff */
import { useEffect, useState } from "react";
import { supabaseClient } from "@/utils/supabase/client";

/*  */
import Experience from "@/layouts/experience";
import Header from "@/layouts/header";
import Skills from "@/layouts/skills";
import Badges from "@/layouts/badges";
import Portfolio from "@/layouts/portfolio";
import Footer from "@/layouts/footer";

export default function Home() {

    const [content, setContent] = useState(false);
    const [experienceData, setExperienceData] = useState<any[]>([]);
    const [habilities, setHabilities] = useState<any[]>([]);
    const [certifications, setCertifications] = useState<any[]>([]);

    async function getData() {
        const { data: experience, error: experienceError } = await supabaseClient.from('experience').select();
        if (experienceError) console.error(experienceError);
        setExperienceData(experience ?? []);

        const { data: techStack, error: techStackError } = await supabaseClient.from('tech stack').select();
        if (techStackError) console.error(techStackError);
        setHabilities(techStack ?? []);

        const { data: certifications, error: certificationsError } = await supabaseClient.from('certifications_and_badges').select('*').eq('type','certification');
        if (certificationsError) console.error(certificationsError);
        setCertifications(certifications ?? []);
    }

    useEffect(()=>{
        const fetchData = async () => {
            await getData();
            setContent(true);
        }
        fetchData();
    }, [])
    
    if(content){
        return (
            <>
                <div>
                    <Header />
                    <div className="app_profilePhoto"></div>
                        <main className="__container__body app__body">
                            <div className="app__body--prebody">
                                <h1>✋ Hi! I'm 'robtz' a software developer based in Mexico!</h1>
                            </div>
                            <h2>About</h2>
                            <p>
                                Hi!... I'm Jorge (robtz) a passionate software developer with over{" "}
                                <span>+2 years</span> developing tools to automate tasks in different
                                areas and process improvement. Experienced in working with different
                                teams in different areas such as <span>IT Support and IoT teams</span>
                                , and sometimes working with robotics and electronics tools.
                            </p>
                            <p>
                                <br />
                                Also, a few months ago I started to learn <span>
                                Networks
                                </span> and <span>CyberSecurity</span>. It is my main learning path
                                right now.
                            </p>
                            <Experience experienceData={experienceData} />
                            <Skills habilitiesData={habilities} />
                        </main>
                        <Badges certifications={certifications}/>
                        <Portfolio />
                        <Footer />
                    </div>
            </>
        );
    } else {
        return(
            <>
                <div className="loadingPage">
                    <div className="external__loader"></div>
                    <p className="loadingPageText">Just a second please... We're loading</p>
                </div>
            </>
        )
    }
}
