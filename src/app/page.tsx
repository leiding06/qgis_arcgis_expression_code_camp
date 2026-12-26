'use client';
//src/app/page.tsx

import { ChevronRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useProgress } from '@/components/Progress/ProgressProvider';
import { UserProgress } from '@/types';
import { useEffect, useState } from 'react';

export default function HomePage() {
  const router = useRouter();
  const [displayLevel, setDisplayLevel] = useState('Level 1'); //initial level

  //Use ProgressProvider to get progress info
  const { progress } = useProgress();



  // displayLevel, should be lebel 1 by default, so, this code is safe to use
  useEffect(() => {
      setDisplayLevel(computeDisplayLevel(progress));
  }, [progress]);


  const handlePathSelect = async (path: 'QGIS' | 'ArcGIS') => {
      if (path === 'ArcGIS') {
          alert('Coming Soon!');
          return;
      }
      
      router.push(`/${path.toLowerCase()}/basic`);
  };

  // Get display level from progress
const computeDisplayLevel = (p: UserProgress | null): string => {
    if (!p || !p.currentPath || !p.currentLevel) return 'Level 1';
    return `Level ${p.currentLevel}`;
};
  
  const text = {
      title: 'GIS Expression Learning Platform',
      subtitle: 'Learn QGIS & ArcGIS expressions step by step',
      selectPath: 'Select Your Learning Path',
      qgisTitle: 'QGIS Expression Basic Editor',
      qgisDesc: 'Learn QGIS field calculator expressions',
      arcgisTitle: 'ArcGIS Expression Basic Editor',
      arcgisDesc: 'Learn ArcGIS Pro Arcade expressions',

      comingSoon: 'Coming Soon',

      storageTitle: 'Update: no sign-in needed any more',
      storageDesc: "Your progress is now saved in this browser only. It won't appear in other browsers or on other devices, and clearing your browser data will remove it. Progress saved to an account before this change is not carried over."

  };
    


  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">



      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-8">
        
          <p className="text-xl text-gray-600">{text.subtitle}</p>
        </div>

        {/* Notice: progress is stored in the browser, no account */}
        <div className="max-w-3xl mx-auto mb-12 bg-white border border-green-200 rounded-xl p-5">
          <div>
            <p className="font-semibold text-gray-800">{text.storageTitle}</p>
            <p className="text-sm text-gray-600 mt-1">{text.storageDesc}</p>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          {text.selectPath}
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* QGIS Card */}
          <button
            onClick={() => handlePathSelect('QGIS')}
            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition p-8 text-left border-2 border-transparent hover:border-green-500"
          >
            
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              {text.qgisTitle}
            </h3>
            <p className="text-gray-600 mb-6">{text.qgisDesc}</p>
            <div className="flex items-center text-green-600 font-medium">
              {displayLevel} <ChevronRight className="w-5 h-5 ml-1" />
            </div>
          </button>

          {/* ArcGIS Card */}
          <button
            onClick={() => handlePathSelect('ArcGIS')}
            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition p-8 text-left border-2 border-transparent hover:border-blue-500 opacity-60"
          >
            
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              {text.arcgisTitle}
            </h3>
            <p className="text-gray-600 mb-6">{text.arcgisDesc}</p>
            <div className="flex items-center text-blue-600 font-medium">
              {text.comingSoon}
            </div>
          </button>
        </div>

      </div>
    </div>
  );
};