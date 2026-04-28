import React, { useState, useEffect } from 'react';
import { useSortAnimation } from '../hooks/useSortAnimation';
import { VisualizerBoard } from './VisualizerBoard';
import { PIVOT_STRATEGIES, generateRandomArray, generateNearlySortedArray, generateReversedArray } from '../algorithms/sorts';
import { Play, RotateCcw } from 'lucide-react';

const ComparisonInstance = ({ title, strategy, initialArray, playSignal, resetSignal }) => {
  const {
    array, stats, isSorted, activeIndices, pivotIndex, sortedIndices, 
    leftPartitionBounds, rightPartitionBounds, togglePlay, resetAll
  } = useSortAnimation(initialArray, 30, strategy);

  useEffect(() => {
    if (playSignal) {
      if (!isSorted) togglePlay();
    }
  }, [playSignal]);

  useEffect(() => {
    if (resetSignal) {
      resetAll(initialArray);
    }
  }, [initialArray, resetSignal]);

  return (
    <div className="flex flex-col gap-2 bg-bg-card rounded-lg p-4 border border-[rgba(255,255,255,0.05)] shadow-lg">
      <h4 className="text-center font-semibold text-lg pb-2 border-b border-white/10">{title}</h4>
      <div className="w-full relative py-2">
        <VisualizerBoard
          array={array}
          activeIndices={activeIndices}
          pivotIndex={pivotIndex}
          sortedIndices={sortedIndices}
          leftPartitionBounds={leftPartitionBounds}
          rightPartitionBounds={rightPartitionBounds}
        />
      </div>
      <div className="flex flex-col gap-1 text-sm mt-2 p-2 bg-black/20 rounded">
        <div className="flex justify-between w-full">
          <span className="text-text-muted">Comparisons:</span>
          <span className="font-mono text-accent-primary">{stats.comparisons}</span>
        </div>
        <div className="flex justify-between w-full">
          <span className="text-text-muted">Time Elapsed:</span>
          <span className="font-mono">{stats.timeElapsed}s</span>
        </div>
      </div>
      <div className="h-6 mt-1 flex justify-center items-center">
        {isSorted && <span className="text-center text-[var(--color-sorted)] font-bold text-sm tracking-widest uppercase">Finished</span>}
      </div>
    </div>
  );
};

export const ComparisonSection = () => {
  const [arraySize, setArraySize] = useState(50);
  const [datasetType, setDatasetType] = useState('random');
  const [baseArray, setBaseArray] = useState(() => generateRandomArray(50));
  const [playSignal, setPlaySignal] = useState(0);
  const [resetSignal, setResetSignal] = useState(0);

  const getNewArray = (size, type) => {
    switch (type) {
      case 'nearly-sorted': return generateNearlySortedArray(size);
      case 'reversed': return generateReversedArray(size);
      case 'random':
      default: return generateRandomArray(size);
    }
  };

  const handleGenerate = () => {
    setBaseArray(getNewArray(arraySize, datasetType));
    setResetSignal(prev => prev + 1);
  };

  // When type or size changes, we might want to auto-generate
  useEffect(() => {
    setBaseArray(getNewArray(arraySize, datasetType));
    setResetSignal(prev => prev + 1);
  }, [arraySize, datasetType]);

  return (
    <div className="container mt-16 mb-16 animate-fade-in">
      <h2 className="text-3xl font-bold mb-6 text-center text-gradient">Strategy Comparison</h2>
      <p className="text-center text-text-muted mb-8 max-w-2xl mx-auto">
        Watch how different pivot selection strategies perform on the exact same dataset. Notice how the randomized pivot avoids worst-case behaviors, especially on already sorted or reversed data!
      </p>
      
      <div className="glass p-4 rounded-lg mb-8 max-w-3xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div className="flex flex-col gap-2 w-full md:w-1/3">
          <label className="text-sm font-semibold">Dataset Type</label>
          <select 
            value={datasetType} 
            onChange={(e) => setDatasetType(e.target.value)}
            className="p-2 rounded bg-bg-secondary text-text-primary border border-text-muted focus:outline-none w-full"
          >
            <option value="random">Random Shuffled</option>
            <option value="nearly-sorted">Nearly Sorted</option>
            <option value="reversed">Reverse Sorted</option>
          </select>
        </div>

        <div className="flex flex-col gap-2 w-full md:w-1/3">
           <label className="text-sm font-semibold">Array Size: {arraySize}</label>
           <input 
              type="range" 
              min="10" 
              max="100" 
              value={arraySize} 
              onChange={(e) => setArraySize(Number(e.target.value))}
              className="w-full mt-2"
            />
        </div>

        <div className="flex flex-col gap-2 w-full md:w-1/3 pt-6">
          <div className="flex gap-2">
            <button className="btn btn-primary flex-1 px-2" onClick={() => setPlaySignal(prev => prev + 1)}>
              <Play size={16} /> Start Race
            </button>
            <button className="btn btn-secondary flex-1 px-2" onClick={handleGenerate}>
               <RotateCcw size={16} /> Reset
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-8 px-2">
        <ComparisonInstance 
          title="Random Pivot" 
          strategy={PIVOT_STRATEGIES.RANDOM} 
          initialArray={baseArray}
          playSignal={playSignal}
          resetSignal={resetSignal}
        />
        <ComparisonInstance 
          title="Middle Pivot" 
          strategy={PIVOT_STRATEGIES.MIDDLE} 
          initialArray={baseArray}
          playSignal={playSignal}
          resetSignal={resetSignal}
        />
        <ComparisonInstance 
          title="First Pivot" 
          strategy={PIVOT_STRATEGIES.FIRST} 
          initialArray={baseArray}
          playSignal={playSignal}
          resetSignal={resetSignal}
        />
      </div>
    </div>
  );
};
