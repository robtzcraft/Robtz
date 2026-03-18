import IconExternalLink from "@images/external-link.svg";
import Image from "next/image";

interface Badges {
    badge: string;
    issue: string;
    url: string;
    icon: string;
}

interface CertificationsContent{
    certifications: any
}

interface BadgesContent {
    badgeData: any
}

function CertificationItem({ badge, issue, url, icon }: Badges) {
  return (
    <div className="CertificationItem">
      <div>
        <Image src={icon} width={30} height={30} alt="icon" />
        <div>
          <p className="CertificationName">{badge}</p>
          <p className="CertificationIssueDate">Issued: {issue}</p>
        </div>
      </div>
      <a className="CertificationURL" href={url}>
        <Image src={IconExternalLink} alt="error" />
      </a>
    </div>
  );
}

export default function Badges({certifications}:CertificationsContent) {

    const badges = [
        {
            name: "The eye that sees all",
            description: "Network Enumerations with Nmap",
            date: "Jul 25",
            icon: "https://mrzhlbvbuwadffyfzosj.supabase.co/storage/v1/object/public/GeneralRobtz%20Environment/images/badges/HTB_TheEyeThatSeesAll.png",
            url: "https://academy.hackthebox.com/achievement/badge/b9c341b0-6c0e-11f0-bcfd-bea50ffe6cb4",
        },
        {
            name: "ML: Logistic regression",
            description: "Logistic regressions theory",
            date: "June 25",
            icon: "https://mrzhlbvbuwadffyfzosj.supabase.co/storage/v1/object/public/GeneralRobtz%20Environment/images/badges/FreeCodeCamp.jpg",
            url: "https://g.dev/robtzcraft",
        },
    ];

    return (
        <div className="__container__body">
            <h2>Certifications</h2>
            {
                certifications.map((certifications: any, index: any) => (
                    <CertificationItem key={index} badge={certifications.title} issue={certifications.date} url={certifications.source} icon={certifications.image} />
                ))
            }
            <h2>Recent Badges</h2>
            <p>Also, here are some of my recent badges and <span>active learning paths</span>, I don't put all of them but the most relevant to me.</p>
            {
                badges.map((badge, index) => (
                    <CertificationItem key={index} badge={badge.name} issue={badge.date} url={badge.url} icon={badge.icon} />
                ))
            }
        </div>
    );
}
