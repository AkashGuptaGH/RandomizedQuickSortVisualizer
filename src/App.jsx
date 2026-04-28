import React, { useState, useEffect } from 'react';
import { PIVOT_STRATEGIES, generateRandomArray } from './algorithms/sorts';
import { useSortAnimation } from './hooks/useSortAnimation';
import { ControlPanel } from './components/ControlPanel';
import { VisualizerBoard } from './components/VisualizerBoard';
import { StatsPanel } from './components/StatsPanel';
import { ComparisonSection } from './components/ComparisonSection';
import { EducationSection } from './components/EducationSection';

function App() {
  const [arraySize, setArraySize] = useState(52);
  const [speed, setSpeed] = useState(150);
  const [strategy, setStrategy] = useState(PIVOT_STRATEGIES.RANDOM);
  const [baseArray, setBaseArray] = useState(() => generateRandomArray(52));

  const {
    array,
    isPlaying,
    isSorted,
    stats,
    activeIndices,
    pivotIndex,
    sortedIndices,
    leftPartitionBounds,
    rightPartitionBounds,
    togglePlay,
    resetAll
  } = useSortAnimation(baseArray, speed, strategy);

  useEffect(() => {
    // Generate new array when array size changes
    const newArr = generateRandomArray(arraySize);
    setBaseArray(newArr);
  }, [arraySize]);

  const handleGenerateNew = () => {
    const newArr = generateRandomArray(arraySize);
    setBaseArray(newArr);
  };

  const handleReset = () => {
    // Reset to the same unsorted initial array
    resetAll(baseArray);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <header className="container pt-12 text-center animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
          Randomized QuickSort Visualizer
        </h1>
        <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-8">
          See how cards get sorted using randomized pivot selection. Watch a shuffled deck of playing cards get sorted in real-time and understand how pivot selection affects performance!
        </p>
      </header>

      {/* Main Visualizer App Container */}
      <main className="container pb-16">
        
        {/* The Controls */}
        <ControlPanel 
          size={arraySize} setSize={setArraySize}
          speed={speed} setSpeed={setSpeed}
          strategy={strategy} setStrategy={setStrategy}
          isPlaying={isPlaying} togglePlay={togglePlay}
          reset={handleReset} generateNew={handleGenerateNew}
          isSorted={isSorted}
        />

        {/* The Cards Board */}
        <VisualizerBoard
          array={array}
          activeIndices={activeIndices}
          pivotIndex={pivotIndex}
          sortedIndices={sortedIndices}
          leftPartitionBounds={leftPartitionBounds}
          rightPartitionBounds={rightPartitionBounds}
        />

        {/* Realtime Stats */}
        <StatsPanel 
          stats={stats} 
          arraySize={arraySize} 
        />

      </main>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-[var(--accent-primary)] to-transparent opacity-30 my-8"></div>

      <ComparisonSection />

      <div className="w-full h-px bg-gradient-to-r from-transparent via-[var(--color-pivot)] to-transparent opacity-30 my-8"></div>

      <EducationSection />

    </div>
  );
}

export default App;
