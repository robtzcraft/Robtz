
'use client';

import { useState } from 'react';
import { MobileSidebar } from "@/_components/Sidebar";
import BlogHeader from '@/_components/BlogHeader';

export default function Home( ) {

    const [ isSidebarOpen, setIsSidebarOpen ] = useState<boolean>( true );

    return (
        <div>
            <BlogHeader
                sidebarActivator={ ( ) => setIsSidebarOpen( true ) }
            />
            <MobileSidebar
                isOpen={ isSidebarOpen }
                onClose={ ( ) => { setIsSidebarOpen( false ) } }
            >
                <h2>Sidebar</h2>
                <button>something</button>
            </MobileSidebar>
        </div>
    );
}
