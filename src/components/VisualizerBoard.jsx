import React from 'react';
import classNames from 'classnames';

export const VisualizerBoard = ({
  array,
  activeIndices,
  pivotIndex,
  sortedIndices,
  leftPartitionBounds,
  rightPartitionBounds
}) => {
  return (
    <div className="glass p-6 w-full mt-8 animate-fade-in">
      <div className="visualizer-board">
        {array.map((value, index) => {
          
          let stateClass = 'unsorted';
          let inLeftPartition = leftPartitionBounds && index >= leftPartitionBounds[0] && index <= leftPartitionBounds[1];
          let inRightPartition = rightPartitionBounds && index >= rightPartitionBounds[0] && index <= rightPartitionBounds[1];
          
          if (sortedIndices.includes(index)) {
            stateClass = 'sorted';
          } else if (index === pivotIndex) {
            stateClass = 'pivot';
          } else if (activeIndices.includes(index)) {
            // currently being compared/swapped - could add a separate glow, but let's use pivot color slightly
            stateClass = 'pivot'; 
          } else if (inLeftPartition) {
            stateClass = 'left-partition';
          } else if (inRightPartition) {
            stateClass = 'right-partition';
          }

          // Container dimensions calculation
          const maxVal = Math.max(...array, 1);
          const heightPercent = (value / maxVal) * 100;
          const widthPercent = 100 / array.length;
          
          return (
            <div 
              key={index}
              className={classNames('sort-card flex-col', stateClass)}
              style={{
                height: `${heightPercent}%`,
                width: `${widthPercent}%`,
                left: `${index * widthPercent}%`,
                // Adding a bit of margin so they look like distinct cards
                boxSizing: 'border-box',
                border: '1px solid rgba(0,0,0,0.5)',
                margin: '0 1px'
              }}
            >
              {array.length <= 100 && (
                <span style={{ 
                  fontSize: array.length > 50 ? '0.5rem' : '0.7rem', 
                  writingMode: 'vertical-rl',
                  textOrientation: 'mixed',
                  padding: '2px 0'
                }}>
                  {value}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
