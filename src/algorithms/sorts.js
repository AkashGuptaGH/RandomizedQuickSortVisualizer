export const PIVOT_STRATEGIES = {
  RANDOM: 'random',
  FIRST: 'first',
  MIDDLE: 'middle'
};

function copyArr(arr) {
  return [...arr];
}

export function* quickSortGenerator(elements, strategy = PIVOT_STRATEGIES.RANDOM) {
  let arr = copyArr(elements);
  
  yield* _quickSort(arr, 0, arr.length - 1, strategy, 1);
  
  yield {
    type: 'done',
    array: copyArr(arr)
  };
}

function* _quickSort(arr, low, high, strategy, depth) {
  yield { type: 'recursion_depth', depth };
  
  if (low < high) {
    // Partitioning
    const pivotIndex = yield* _partition(arr, low, high, strategy);
    
    // Sort left
    yield* _quickSort(arr, low, pivotIndex - 1, strategy, depth + 1);
    
    // Sort right
    yield* _quickSort(arr, pivotIndex + 1, high, strategy, depth + 1);
  } else if (low === high) {
    yield { type: 'sorted', index: low };
  }
}

function* _partition(arr, low, high, strategy) {
  let pivotIndex;
  
  // Select pivot based on strategy
  if (strategy === PIVOT_STRATEGIES.RANDOM) {
    pivotIndex = Math.floor(Math.random() * (high - low + 1)) + low;
  } else if (strategy === PIVOT_STRATEGIES.FIRST) {
    pivotIndex = low;
  } else if (strategy === PIVOT_STRATEGIES.MIDDLE) {
    pivotIndex = Math.floor((low + high) / 2);
  }
  
  yield { 
    type: 'pivot_selected', 
    index: pivotIndex, 
    value: arr[pivotIndex],
    bounds: [low, high]
  };

  // Swap chosen pivot to the end
  if (pivotIndex !== high) {
    yield { type: 'swap', indices: [pivotIndex, high], array: copyArr(arr) };
    let temp = arr[pivotIndex];
    arr[pivotIndex] = arr[high];
    arr[high] = temp;
    yield { type: 'array_update', array: copyArr(arr) };
  }
  
  let p = arr[high];
  let i = low - 1;
  
  let leftSet = [];
  let rightSet = [];
  
  for (let j = low; j < high; j++) {
    yield { type: 'compare', indices: [j, high] };
    
    if (arr[j] < p) {
      i++;
      leftSet.push(arr[j]);
      
      if (i !== j) {
        yield { type: 'swap', indices: [i, j], array: copyArr(arr) };
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
        yield { type: 'array_update', array: copyArr(arr) };
      }
    } else {
      rightSet.push(arr[j]);
    }
  }
  
  // Swap pivot to its correct position
  yield { type: 'swap', indices: [i + 1, high], array: copyArr(arr) };
  let temp = arr[i + 1];
  arr[i + 1] = arr[high];
  arr[high] = temp;
  yield { type: 'array_update', array: copyArr(arr) };
  
  yield {
    type: 'partition_created',
    leftBounds: [low, i],
    rightBounds: [i + 2, high],
    pivotIndex: i + 1
  };
  
  yield { type: 'sorted', index: i + 1 };
  
  return i + 1;
}

export const generateRandomArray = (size) => {
  const arr = Array.from({ length: size }, (_, i) => i + 1);
  // Fisher-Yates shuffle
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

export const generateNearlySortedArray = (size) => {
  const arr = Array.from({ length: size }, (_, i) => i + 1);
  // Swap a few elements to make it "nearly" sorted
  const swaps = Math.max(1, Math.floor(size * 0.1));
  for (let i = 0; i < swaps; i++) {
    const idx1 = Math.floor(Math.random() * size);
    const idx2 = Math.floor(Math.random() * size);
    [arr[idx1], arr[idx2]] = [arr[idx2], arr[idx1]];
  }
  return arr;
};

export const generateReversedArray = (size) => {
  return Array.from({ length: size }, (_, i) => size - i);
};
