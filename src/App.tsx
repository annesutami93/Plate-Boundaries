/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import DivergentModel from './components/DivergentModel';
import TransformModel from './components/TransformModel';
import OceanicDivergentModel from './components/OceanicDivergentModel';
import ConvergentModel from './components/ConvergentModel';
import { Layers } from 'lucide-react';

export default function App() {
  const [activeModel, setActiveModel] = useState<'divergent' | 'oceanic' | 'transform' | 'convergent'>('divergent');

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-slate-800 text-white p-6 shadow-md">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Layers className="w-8 h-8 text-blue-400" />
            <h1 className="text-2xl font-bold tracking-wide">Earth's Subsurface: Plate Boundaries</h1>
          </div>
          <div className="text-sm font-medium text-slate-300 bg-slate-700 px-3 py-1 rounded-full">
            Grade 7 Geography
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center p-6 max-w-5xl mx-auto w-full">
        
        {/* Controls */}
        <div className="bg-white p-2 rounded-xl shadow-sm mb-6 flex flex-wrap gap-2 justify-center border border-slate-200 w-full sm:w-auto">
          <button
            onClick={() => setActiveModel('divergent')}
            className={`px-6 py-3 rounded-lg font-bold transition-all duration-200 flex-1 sm:flex-none ${
              activeModel === 'divergent' 
                ? 'bg-blue-600 text-white shadow-md' 
                : 'bg-transparent text-slate-600 hover:bg-slate-100'
            }`}
          >
            Continental Divergent
          </button>
          <button
            onClick={() => setActiveModel('oceanic')}
            className={`px-6 py-3 rounded-lg font-bold transition-all duration-200 flex-1 sm:flex-none ${
              activeModel === 'oceanic' 
                ? 'bg-blue-600 text-white shadow-md' 
                : 'bg-transparent text-slate-600 hover:bg-slate-100'
            }`}
          >
            Seabed Divergent
          </button>
          <button
            onClick={() => setActiveModel('convergent')}
            className={`px-6 py-3 rounded-lg font-bold transition-all duration-200 flex-1 sm:flex-none ${
              activeModel === 'convergent' 
                ? 'bg-blue-600 text-white shadow-md' 
                : 'bg-transparent text-slate-600 hover:bg-slate-100'
            }`}
          >
            Convergent Boundary
          </button>
          <button
            onClick={() => setActiveModel('transform')}
            className={`px-6 py-3 rounded-lg font-bold transition-all duration-200 flex-1 sm:flex-none ${
              activeModel === 'transform' 
                ? 'bg-blue-600 text-white shadow-md' 
                : 'bg-transparent text-slate-600 hover:bg-slate-100'
            }`}
          >
            Transform Boundary
          </button>
        </div>

        {/* Model Container */}
        <div className="w-full flex-grow bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden min-h-[500px]">
          {activeModel === 'divergent' && <DivergentModel />}
          {activeModel === 'oceanic' && <OceanicDivergentModel />}
          {activeModel === 'convergent' && <ConvergentModel />}
          {activeModel === 'transform' && <TransformModel />}
        </div>
        
      </main>
    </div>
  );
}

