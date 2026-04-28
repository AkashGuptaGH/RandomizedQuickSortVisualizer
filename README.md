# 🃏 Randomized QuickSort Visualizer

A premium, interactive web application that visualizes the **Randomized QuickSort** algorithm using a deck of playing cards. This tool is designed to help students and developers understand the mechanics of partitioning and the critical role of pivot selection in algorithm performance.

![Randomized QuickSort Visualizer](src/assets/hero.png)

## ✨ Key Features

- **🎮 Real-Time Interactive Visualizer**: Watch the sorting process step-by-step with smooth, high-performance animations.
- **🎯 Multiple Pivot Strategies**:
  - **Random Pivot**: Demonstrates the robustness of randomized selection.
  - **First Element**: Shows potential worst-case scenarios on sorted data.
  - **Middle Element**: A common deterministic optimization.
- **📊 Live Statistics**: Track algorithm efficiency in real-time with counters for:
  - Total Comparisons
  - Total Swaps
  - Elapsed Time
  - Maximum Recursion Depth
- **📈 Performance Comparison**: Benchmark different pivot strategies against various dataset types (Random, Nearly Sorted, Reversed).
- **📚 Educational Content**: In-depth explanation of the QuickSort algorithm, Time Complexity (O(n log n)), and why randomization matters.
- **📱 Responsive Design**: Fully optimized for desktop and tablet viewing with a premium "Glassmorphism" aesthetic.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 8](https://vitejs.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: Vanilla CSS with a custom-built modern design system (featuring dark mode, gradients, and micro-animations).

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/AkashGuptaGH/RandomizedQuickSortVisualizer.git
   cd RandomizedQuickSortVisualizer
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

## 🧠 How It Works

QuickSort is a "Divide and Conquer" algorithm. It works by:
1. **Selecting a Pivot**: This visualizer allows you to choose how the pivot is selected.
2. **Partitioning**: Reordering the array so that all elements less than the pivot come before it, and all elements greater than it come after it.
3. **Recursing**: Recursively applying the above steps to the sub-arrays.

**Randomization** is the "secret sauce" that prevents QuickSort from falling into its worst-case O(n²) performance on already sorted or nearly sorted data!

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! If you have ideas for new features or improvements, feel free to open an issue or submit a pull request.

---
Built with ❤️ for algorithm enthusiasts.
