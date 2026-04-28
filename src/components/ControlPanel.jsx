import React from 'react';
import { PIVOT_STRATEGIES } from '../algorithms/sorts';
import { Play, Pause, RotateCcw, Shuffle } from 'lucide-react';

export const ControlPanel = ({
  size, setSize,
  speed, setSpeed,
  strategy, setStrategy,
  isPlaying, togglePlay,
  reset, generateNew,
  isSorted
}) => {
  return (
    <div className="glass p-6 mt-8 flex flex-col gap-4 animate-fade-in w-full">
      <div className="flex flex-col md:flex-row gap-8 justify-between">
        
        {/* Sliders Area */}
        <div className="flex flex-col gap-4 w-full md:w-1/3">
          <div className="flex flex-col gap-2">
            <div className="flex justify-between">
              <label className="text-sm font-semibold">Array Size ({size})</label>
            </div>
            <input 
              type="range" 
              min="10" 
              max="100" 
              value={size} 
              onChange={(e) => setSize(Number(e.target.value))}
              disabled={isPlaying}
            />
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold">Animation Speed</label>
            <select 
              value={speed} 
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="p-2 rounded bg-bg-secondary text-text-primary border border-text-muted focus:outline-none"
            >
              <option value="500">Slow (0.5s)</option>
              <option value="150">Medium (0.15s)</option>
              <option value="20">Fast (0.02s)</option>
            </select>
          </div>
        </div>

        {/* Strategy Area */}
        <div className="flex flex-col gap-4 w-full md:w-1/3">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold">Pivot Strategy</label>
            <select 
              value={strategy} 
              onChange={(e) => setStrategy(e.target.value)}
              disabled={isPlaying}
              className="p-2 rounded bg-bg-secondary text-text-primary border border-text-muted focus:outline-none"
            >
              <option value={PIVOT_STRATEGIES.RANDOM}>Random Pivot</option>
              <option value={PIVOT_STRATEGIES.FIRST}>First Element</option>
              <option value={PIVOT_STRATEGIES.MIDDLE}>Middle Element</option>
            </select>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-4 w-full md:w-1/3 justify-center">
          <div className="flex gap-2 justify-center flex-wrap">
            <button 
              className="btn btn-primary w-full md:w-auto" 
              onClick={togglePlay}
              disabled={isSorted}
            >
              {isPlaying ? <><Pause size={18} /> Pause</> : <><Play size={18} /> Start</>}
            </button>
            <button 
              className="btn btn-secondary flex-1" 
              onClick={reset}
            >
              <RotateCcw size={18} /> Reset
            </button>
            <button 
              className="btn btn-secondary flex-1" 
              onClick={generateNew}
              disabled={isPlaying}
            >
              <Shuffle size={18} /> New Deck
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
