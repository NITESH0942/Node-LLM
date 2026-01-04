# VectorShift Backend Technical Assessment

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Start the server:
```bash
uvicorn main:app --reload
```

The API will be available at http://localhost:8000

## API Endpoints

### POST /pipelines/parse
Accepts pipeline data (nodes and edges) and returns:
- `num_nodes`: Number of nodes in the pipeline
- `num_edges`: Number of edges in the pipeline
- `is_dag`: Boolean indicating if the pipeline forms a Directed Acyclic Graph (DAG)

### Request Body
```json
{
  "nodes": [...],
  "edges": [...]
}
```

### Response
```json
{
  "num_nodes": 5,
  "num_edges": 4,
  "is_dag": true
}
```

## DAG Detection
The backend uses topological sort algorithm to determine if the graph is acyclic.







