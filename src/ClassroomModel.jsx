import React, { useState } from 'react';
import { Info, Users, Hammer, BookOpen, Mic, Globe } from 'lucide-react';

const App = () => {
  const [activeZone, setActiveZone] = useState(null);

  const zones = [
    {
      id: 'forum',
      title: 'The Central Forum',
      icon: <Users className="w-6 h-6" />,
      color: 'bg-blue-100 border-blue-500',
      description: 'A circular seating area for debate and conflict resolution.',
      theory: 'Chomsky: Democratic values, student voice, and self-governance. Social Control is managed here via peer accountability rather than authoritarian rule.',
      functions: ['Social Control', 'Socialization']
    },
    {
      id: 'maker',
      title: 'The Pragmatism Lab',
      icon: <Hammer className="w-6 h-6" />,
      color: 'bg-orange-100 border-orange-500',
      description: 'Workbenches with real-world tools, 3D printers, and raw materials.',
      theory: 'Dewey: Learning by doing. Knowledge is acquired through interaction with the environment and solving practical problems.',
      functions: ['Transmission of Knowledge', 'Social Mobility']
    },
    {
      id: 'archive',
      title: 'The Living Archive',
      icon: <BookOpen className="w-6 h-6" />,
      color: 'bg-green-100 border-green-500',
      description: 'A digital and physical library connecting past history with current events.',
      theory: 'Cultural Continuity: Preserving history while analyzing it critically (Chomsky) to understand the present.',
      functions: ['Cultural Continuity', 'Transmission of Knowledge']
    },
    {
      id: 'stage',
      title: 'The Speaker’s Corner',
      icon: <Mic className="w-6 h-6" />,
      color: 'bg-purple-100 border-purple-500',
      description: 'A presentation area for student-led lessons and community proposals.',
      theory: 'Social Mobility: Students practice leadership skills necessary to move up in society. Dewey: Education as life itself, not just preparation.',
      functions: ['Social Mobility', 'Democratic Values']
    },
    {
      id: 'community',
      title: 'Community Interface',
      icon: <Globe className="w-6 h-6" />,
      color: 'bg-yellow-100 border-yellow-500',
      description: 'Glass walls/digital portals connecting the class to local organizations.',
      theory: 'Dewey: The school must not be isolated from society. Real-world integration.',
      functions: ['Socialization', 'Cultural Continuity']
    }
  ];

  const handleZoneClick = (id) => {
    const zone = zones.find(z => z.id === id);
    setActiveZone(zone);
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 font-sans text-slate-800">
      {/* Header */}
      <header className="bg-slate-900 text-white p-6 shadow-md">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Globe className="w-8 h-8 text-blue-400" />
          The Agora: A Model Classroom
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Based on John Dewey’s Pragmatism & Noam Chomsky’s Democratic Education
        </p>
      </header>

      <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
        
        {/* Interactive Map Area */}
        <div className="flex-1 relative bg-white p-8 overflow-auto flex items-center justify-center">
          <div className="relative w-[600px] h-[600px] border-4 border-slate-200 rounded-xl shadow-inner bg-slate-50 p-4">
            
            {/* Floor Plan Labels */}
            <div className="absolute top-2 left-2 text-xs font-bold text-slate-300 uppercase tracking-widest">Classroom Floor Plan</div>

            {/* Zone: The Maker Lab (Top Left) */}
            <button 
              onClick={() => handleZoneClick('maker')}
              className={`absolute top-8 left-8 w-48 h-48 rounded-xl border-2 transition-all duration-300 flex flex-col items-center justify-center gap-2 hover:scale-105 shadow-sm
                ${activeZone?.id === 'maker' ? 'bg-orange-100 border-orange-500 shadow-lg scale-105' : 'bg-white border-orange-200 hover:border-orange-400'}
              `}
            >
              <Hammer className="w-8 h-8 text-orange-500" />
              <span className="font-bold text-slate-700">Pragmatism Lab</span>
            </button>

            {/* Zone: The Living Archive (Top Right) */}
            <button 
              onClick={() => handleZoneClick('archive')}
              className={`absolute top-8 right-8 w-48 h-48 rounded-xl border-2 transition-all duration-300 flex flex-col items-center justify-center gap-2 hover:scale-105 shadow-sm
                ${activeZone?.id === 'archive' ? 'bg-green-100 border-green-500 shadow-lg scale-105' : 'bg-white border-green-200 hover:border-green-400'}
              `}
            >
              <BookOpen className="w-8 h-8 text-green-600" />
              <span className="font-bold text-slate-700">Living Archive</span>
            </button>

            {/* Zone: The Central Forum (Center) */}
            <button 
              onClick={() => handleZoneClick('forum')}
              className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border-4 transition-all duration-300 flex flex-col items-center justify-center gap-1 hover:scale-110 z-10 shadow-md
                ${activeZone?.id === 'forum' ? 'bg-blue-100 border-blue-500 shadow-xl' : 'bg-white border-blue-300 hover:border-blue-500'}
              `}
            >
              <Users className="w-8 h-8 text-blue-600" />
              <span className="font-bold text-xs text-slate-700">The Forum</span>
            </button>

            {/* Zone: Community Interface (Bottom) */}
            <button 
              onClick={() => handleZoneClick('community')}
              className={`absolute bottom-4 left-1/2 transform -translate-x-1/2 w-3/4 h-24 rounded-lg border-2 border-dashed transition-all duration-300 flex flex-row items-center justify-center gap-3 hover:bg-yellow-50
                ${activeZone?.id === 'community' ? 'bg-yellow-50 border-yellow-500' : 'bg-transparent border-slate-300'}
              `}
            >
              <Globe className="w-6 h-6 text-slate-400" />
              <span className="font-bold text-slate-500">Community Interface (Walls)</span>
            </button>

            {/* Zone: Speaker's Corner (Bottom Right) */}
            <button 
              onClick={() => handleZoneClick('stage')}
              className={`absolute bottom-32 right-12 w-24 h-24 rounded-lg border-2 transition-all duration-300 flex flex-col items-center justify-center gap-1 hover:scale-105 shadow-sm rotate-12
                ${activeZone?.id === 'stage' ? 'bg-purple-100 border-purple-500 shadow-lg' : 'bg-white border-purple-200 hover:border-purple-400'}
              `}
            >
              <Mic className="w-5 h-5 text-purple-600" />
              <span className="font-bold text-xs text-slate-700 text-center">Speaker's<br/>Corner</span>
            </button>

          </div>
          <p className="absolute bottom-4 text-slate-400 text-sm italic">Click on a zone to explore its function.</p>
        </div>

        {/* Information Sidebar */}
        <div className="w-full lg:w-96 bg-white border-l border-slate-200 p-6 flex flex-col shadow-xl z-20 overflow-y-auto">
          {activeZone ? (
            <div className="animate-fade-in">
              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 ${activeZone.color.split(' ')[0]} text-slate-700`}>
                {activeZone.icon}
                Selected Zone
              </div>
              
              <h2 className="text-2xl font-bold text-slate-800 mb-4">{activeZone.title}</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">{activeZone.description}</p>
              
              <div className="mb-6">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Philosophical Basis</h3>
                <div className="p-4 bg-slate-50 rounded-lg border border-slate-100 text-sm text-slate-700 italic">
                  "{activeZone.theory}"
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Educational Functions</h3>
                <div className="flex flex-wrap gap-2">
                  {activeZone.functions.map((fn, idx) => (
                    <span key={idx} className="px-3 py-1 bg-slate-800 text-white text-xs rounded-md">
                      {fn}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center text-slate-400 p-8">
              <Info className="w-12 h-12 mb-4 opacity-50" />
              <p className="text-lg font-medium">Select a zone on the floor plan to view the analysis.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default App;