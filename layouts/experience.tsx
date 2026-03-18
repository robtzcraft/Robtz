
'use client'

interface ExperienceData {
    experienceData: Object[]
}

export default function Experience({experienceData}:ExperienceData) {

    return (
        <>
            <div>
                <h2>Experience</h2>
                {
                    experienceData.map((item: any, index: any) => (
                        <div key={index} className="app__body--experienceItem">
                            <p className="app__body--experienceItemTitle">{item.position}</p>
                            <p className="app__body--experienceItemCompany">{item.place}</p>
                            <p className="app__body--experienceItemDate">{`${item.from} - ${item.to}`}</p>
                        </div>
                    ))
                }
            </div>
        </>
    );
}
