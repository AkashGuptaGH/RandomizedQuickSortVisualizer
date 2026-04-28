import { useState, useEffect, useRef, useCallback } from 'react';
import { quickSortGenerator, PIVOT_STRATEGIES } from '../algorithms/sorts';

export function useSortAnimation(initialArray, initialSpeed = 500, strategy = PIVOT_STRATEGIES.RANDOM) {
  const [array, setArray] = useState(initialArray);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSorted, setIsSorted] = useState(false);
  const [stats, setStats] = useState({
    comparisons: 0,
    swaps: 0,
    recursionDepth: 0,
    partitionsCreated: 0,
    timeElapsed: '0.0'
  });
  
  // States corresponding to cards
  const [activeIndices, setActiveIndices] = useState([]);
  const [pivotIndex, setPivotIndex] = useState(-1);
  const [sortedIndices, setSortedIndices] = useState([]);
  const [leftPartitionBounds, setLeftPartitionBounds] = useState(null);
  const [rightPartitionBounds, setRightPartitionBounds] = useState(null);

  const generatorRef = useRef(null);
  const timeoutRef = useRef(null);
  const startTimeRef = useRef(null);
  const timerIntervalRef = useRef(null);

  const speedRef = useRef(initialSpeed);
  // Ensure speed ref is updated
  useEffect(() => { speedRef.current = initialSpeed; }, [initialSpeed]);

  const resetAll = useCallback((newArray) => {
    setArray(newArray);
    setIsPlaying(false);
    setIsSorted(false);
    setStats({ comparisons: 0, swaps: 0, recursionDepth: 0, partitionsCreated: 0, timeElapsed: '0.0' });
    setActiveIndices([]);
    setPivotIndex(-1);
    setSortedIndices([]);
    setLeftPartitionBounds(null);
    setRightPartitionBounds(null);
    generatorRef.current = quickSortGenerator(newArray, strategy);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    startTimeRef.current = null;
  }, [strategy]);

  useEffect(() => {
    resetAll(initialArray);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [initialArray, strategy, resetAll]);

  const processNextStep = useCallback(() => {
    if (!generatorRef.current) return;
    
    const { value, done } = generatorRef.current.next();
    
    if (done || value?.type === 'done') {
      setIsPlaying(false);
      setIsSorted(true);
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      if (startTimeRef.current) {
        setStats(s => ({ ...s, timeElapsed: ((Date.now() - startTimeRef.current) / 1000).toFixed(2) }));
      }
      // Mark all as sorted
      setSortedIndices(array.map((_, i) => i));
      setActiveIndices([]);
      setPivotIndex(-1);
      setLeftPartitionBounds(null);
      setRightPartitionBounds(null);
      if (value?.array) setArray(value.array);
      return;
    }

    // Process event
    if (value) {
      switch (value.type) {
        case 'compare':
          setActiveIndices(value.indices);
          setStats(s => ({ ...s, comparisons: s.comparisons + 1 }));
          break;
        case 'swap':
        case 'array_update':
          if (value.array) setArray(value.array);
          if (value.type === 'swap') {
             setStats(s => ({ ...s, swaps: s.swaps + 1 }));
          }
          break;
        case 'pivot_selected':
          setPivotIndex(value.index);
          break;
        case 'partition_created':
          setLeftPartitionBounds(value.leftBounds);
          setRightPartitionBounds(value.rightBounds);
          setStats(s => ({ ...s, partitionsCreated: s.partitionsCreated + 1 }));
          break;
        case 'recursion_depth':
          setStats(s => ({ ...s, recursionDepth: Math.max(s.recursionDepth, value.depth) }));
          break;
        case 'sorted':
          if (value.index !== undefined) {
             setSortedIndices(prev => [...prev, value.index]);
          }
          break;
        default:
          break;
      }
    }

    if (isPlaying) {
      timeoutRef.current = setTimeout(processNextStep, speedRef.current);
    }
  }, [array, isPlaying]);

  useEffect(() => {
    if (isPlaying) {
      if (!startTimeRef.current) {
        startTimeRef.current = Date.now() - (parseFloat(stats.timeElapsed) * 1000);
      }
      timerIntervalRef.current = setInterval(() => {
        setStats(s => ({ ...s, timeElapsed: ((Date.now() - startTimeRef.current) / 1000).toFixed(2) }));
      }, 100);
      
      timeoutRef.current = setTimeout(processNextStep, speedRef.current);
    } else {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    }
    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [isPlaying, processNextStep]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  return {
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
  };
}
