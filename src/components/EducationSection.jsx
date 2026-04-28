import React from 'react';

export const EducationSection = () => {
  return (
    <div className="container mt-16 mb-24 animate-fade-in">
      <div className="glass p-8">
        <h2 className="text-3xl font-bold mb-6 text-gradient">How Randomized QuickSort Works</h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          
          <div className="prose">
            <h3 className="text-xl font-semibold mb-4 text-accent-primary">The Algorithm</h3>
            <ol className="list-decimal pl-5 space-y-3 text-text-secondary">
              <li><strong>Select a RANDOM pivot element</strong> from the active array partition.</li>
              <li><strong>Partition the array:</strong> Reorder elements so that everything smaller than the pivot goes to its left, and everything larger goes to its right.</li>
              <li><strong>Recursively sort</strong> the left and right partitions.</li>
              <li><strong>Base case:</strong> Arrays of size 1 or 0 are already sorted.</li>
            </ol>
            
            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4 text-accent-primary">Why Random?</h3>
              <p className="text-text-secondary mb-4">
                Standard QuickSort usually picks the first or last element as the pivot. If the array is already sorted or reverse-sorted, this degrades performance to O(n²).
              </p>
              <p className="text-text-secondary">
                By choosing a random pivot, we guarantee that the expected runtime is <strong>O(n log n)</strong> regardless of the initial arrangement of the array. It effectively avoids the worst-case scenario on practical datasets!
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4 text-[var(--color-pivot)]">Complexity Analysis</h3>
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center p-3 border border-text-muted rounded bg-bg-primary/50">
                <span>Best Case</span>
                <span className="font-mono text-accent-primary text-lg">O(n log n)</span>
              </div>
              <div className="flex justify-between items-center p-3 border border-text-muted rounded bg-bg-primary/50">
                <span>Average Case</span>
                <span className="font-mono text-accent-primary text-lg">O(n log n)</span>
              </div>
              <div className="flex justify-between items-center p-3 border border-text-muted rounded bg-[var(--color-right)]/10 border-[var(--color-right)]/30">
                <span>Worst Case</span>
                <span className="font-mono text-[var(--color-right)] text-lg">O(n²)</span>
              </div>
              <div className="flex justify-between items-center p-3 border border-text-muted rounded bg-bg-primary/50">
                <span>Space (Average)</span>
                <span className="font-mono text-text-primary text-lg">O(log n)</span>
              </div>
            </div>

            <h3 className="text-xl font-semibold mt-8 mb-4">Pseudocode</h3>
            <pre className="bg-[#0f111a] p-4 rounded-lg overflow-x-auto text-sm font-mono border border-[#1e2233]">
              <code className="text-[#38bdf8]">function</code> <code className="text-[#fbbf24]">randomizedQuickSort</code>(arr, low, high)<br/>
              <code className="text-[#c084fc]">  if</code> low &lt; high:<br/>
              {'    '}randomIndex = random(low, high)<br/>
              {'    '}pivot = partition(arr, low, high, randomIndex)<br/>
              {'    '}randomizedQuickSort(arr, low, pivot - 1)<br/>
              {'    '}randomizedQuickSort(arr, pivot + 1, high)<br/>
            </pre>
          </div>
          
        </div>
      </div>
    </div>
  );
};
