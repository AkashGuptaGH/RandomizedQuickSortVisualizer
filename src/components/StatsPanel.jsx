import React from 'react';

export const StatsPanel = ({ stats, arraySize }) => {
  return (
    <div className="glass p-6 mt-6 animate-fade-in">
      <h3 className="text-xl font-bold mb-4 border-b border-text-muted pb-2">Real-time Statistics</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="flex flex-col">
          <span className="text-text-muted text-sm uppercase tracking-wider">Comparisons</span>
          <span className="text-2xl font-bold text-accent-primary">{stats.comparisons.toLocaleString()}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-text-muted text-sm uppercase tracking-wider">Swaps</span>
          <span className="text-2xl font-bold text-[var(--color-right)]">{stats.swaps.toLocaleString()}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-text-muted text-sm uppercase tracking-wider">Max Depth</span>
          <span className="text-2xl font-bold text-[var(--color-sorted)]">{stats.recursionDepth}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-text-muted text-sm uppercase tracking-wider">Partitions</span>
          <span className="text-2xl font-bold text-[var(--color-left)]">{stats.partitionsCreated}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-text-muted text-sm uppercase tracking-wider">Array Size</span>
          <span className="text-2xl font-bold text-[var(--color-pivot)]">{arraySize}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-text-muted text-sm uppercase tracking-wider">Time</span>
          <span className="text-2xl font-bold text-text-primary">{stats.timeElapsed}s</span>
        </div>
      </div>
    </div>
  );
};
