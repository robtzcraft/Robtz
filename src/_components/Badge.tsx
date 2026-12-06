
'use client';

import Image from 'next/image';

import ExternalLink from '@assets/images/external-link.svg';
import '@components/styles/badge.css';

interface BadgeProps {
    name: string;
    issue: string;
    url: string;
    icon: string;
}

export default function Badge( { name, issue, url, icon }: BadgeProps ) {
    return (
        <div className='badgeCard'>
            <div>
                <Image
                    src={ icon }
                    alt='image'
                    width={ 32 }
                    height={ 32 }
                    style={ { width: '100%', height: 'auto' } }
                />
                <div>
                    <p className='badgeCardTitle'>{ name }</p>
                    <p className='badgeCardIssue'>{ issue }</p>
                </div>
            </div>
            <a href={ url } className='badgeCardUrl' target='_blank'>
                <ExternalLink width={ 20 } />
            </a>
        </div>
    );
}

