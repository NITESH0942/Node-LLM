This project implements a node-based pipeline builder with frontend (React) and backend (FastAPI) components.

## Project Structure

```
vectorshift/
├── frontend/          # React frontend application
│   ├── src/
│   │   ├── nodes/     # Node components (abstraction + implementations)
│   │   ├── App.js     # Main application component
│   │   ├── store.js   # State management (Zustand)
│   │   ├── submit.js  # Backend integration
│   │   └── ...
│   └── package.json
└── backend/           # FastAPI backend
    ├── main.py        # API server
    └── requirements.txt
```

## Setup Instructions

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will be available at http://localhost:3000

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Start the server:
```bash
uvicorn main:app --reload
```

The backend API will be available at http://localhost:8000

## Implementation Details

### Part 1: Node Abstraction ✅

Created a `BaseNode` component (`frontend/src/nodes/baseNode.js`) that provides:
- Consistent structure and styling for all nodes
- Configurable input/output handles
- Customizable header colors
- Dynamic sizing support

**Existing Nodes:**
- Input Node
- Output Node
- LLM Node
- Text Node

**New Nodes (5 examples):**
- Transform Node - Transforms text (uppercase, lowercase, etc.)
- Filter Node - Filters data based on conditions
- Aggregate Node - Combines multiple inputs
- Condition Node - Conditional branching
- Merge Node - Merges two inputs with different strategies

### Part 2: Styling ✅

- Modern, unified design using Tailwind CSS
- Color-coded nodes for easy identification
- Responsive layout with clean UI components
- Professional toolbar and submit button styling

### Part 3: Text Node Logic ✅

**Dynamic Resizing:**
- Text node automatically resizes based on content
- Width adjusts to longest line (max 500px)
- Height adjusts to number of lines

**Variable Parsing:**
- Detects variables in format: `{{ variableName }}`
- Creates input handles dynamically for each variable
- Displays detected variables in the node
- Supports valid JavaScript variable names

### Part 4: Backend Integration ✅

**Frontend (`frontend/src/submit.js`):**
- Sends pipeline data (nodes and edges) to backend
- Displays alert with analysis results

**Backend (`backend/main.py`):**
- `/pipelines/parse` endpoint accepts pipeline data
- Calculates number of nodes and edges
- Determines if pipeline is a Directed Acyclic Graph (DAG)
- Uses topological sort algorithm for DAG detection

**Response Format:**
```json
{
  "num_nodes": 5,
  "num_edges": 4,
  "is_dag": true
}
```

## Usage

1. Start both frontend and backend servers
2. Use the toolbar to add nodes to the canvas
3. Connect nodes by dragging from output handles to input handles
4. For Text nodes, type `{{ variableName }}` to create input handles
5. Click "Submit Pipeline" to analyze the pipeline
6. View the results in the alert dialog

## Technologies Used

- **Frontend:**
  - React 18
  - ReactFlow 11
  - Tailwind CSS
  - Zustand (state management)
  - Axios (HTTP client)

- **Backend:**
  - Python 3
  - FastAPI
  - Pydantic
  - Uvicorn

## Notes

- The Text node dynamically creates input handles when variables are detected
- All nodes use the BaseNode abstraction for consistency
- The backend uses topological sort to detect cycles in the graph
- CORS is enabled for localhost:3000 to allow frontend-backend communication







