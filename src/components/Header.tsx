// components/Header.tsx
'use client';

import { useRouter } from 'next/navigation';

export default function Navbar() {
    const router = useRouter();

    return (
        <nav className="bg-white shadow-sm border-b">
            <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center">
            {/* Logo - monospace/terminal style */}
            <div style={{ fontFamily: "'Courier New', Courier, monospace" }} className="text-base font-bold text-gray-800 tracking-tight">
                <button 
                onClick={() => router.push('/')}
                style={{ fontFamily: "'Courier New', Courier, monospace" }} 
                className="text-base text-xl font-bold text-gray-800 tracking-tight hover:text-green-700 transition"
            >
                <span className="text-green-600">&gt;_</span> GIS Expression Camp (BETA-Desktop only)
            </button>

            </div>
            </div>
        </nav>

    );
}