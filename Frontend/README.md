
1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The app will open at http://localhost:3000

## Features

### Part 1: Node Abstraction
- Created a `BaseNode` component that provides a consistent structure for all nodes
- All nodes (input, output, LLM, text, and 5 new nodes) extend this abstraction
- New nodes: Transform, Filter, Aggregate, Condition, and Merge

### Part 2: Styling
- Modern, unified design using Tailwind CSS
- Color-coded nodes for easy identification
- Responsive layout with clean UI components

### Part 3: Text Node Logic
- Dynamic resizing based on text content
- Variable parsing: Use `{{ variableName }}` syntax to create input handles
- Real-time variable detection and display

### Part 4: Backend Integration
- Submit button sends pipeline data to backend
- Displays alert with node count, edge count, and DAG status







