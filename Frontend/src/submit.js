import React from 'react';
import useStore from './store';
import { Button } from './ui';
import axios from 'axios';

const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleSubmit = async () => {
    try {
      console.log('Submitting pipeline with:', { nodes: nodes.length, edges: edges.length });
      console.log('Nodes:', nodes);
      console.log('Edges:', edges);
      
      const response = await axios.post('http://localhost:8000/pipelines/parse', {
        nodes: nodes,
        edges: edges,
      }, {
        headers: {
          'Content-Type': 'application/json',
        },
        timeout: 5000,
      });

      console.log('Response received:', response.data);
      const { num_nodes, num_edges, is_dag } = response.data;
      
      const message = `Pipeline Analysis:\n\n` +
        `Number of Nodes: ${num_nodes}\n` +
        `Number of Edges: ${num_edges}\n` +
        `Is DAG: ${is_dag ? 'Yes' : 'No'}`;
      
      alert(message);
    } catch (error) {
      console.error('Error submitting pipeline:', error);
      console.error('Error details:', {
        message: error.message,
        code: error.code,
        response: error.response?.data,
        request: error.request,
        config: error.config,
      });
      
      let errorMessage = 'Error submitting pipeline.\n\n';
      
      if (error.response) {
        // Server responded with error status
        errorMessage += `Status: ${error.response.status}\n`;
        errorMessage += `Message: ${JSON.stringify(error.response.data)}`;
      } else if (error.request) {
        // Request was made but no response received
        errorMessage += 'No response from server.\n\n';
        errorMessage += 'This could mean:\n';
        errorMessage += '1. Backend is not running on http://localhost:8000\n';
        errorMessage += '2. CORS issue (check browser console)\n';
        errorMessage += '3. Network/firewall blocking the request\n\n';
        errorMessage += `Error code: ${error.code || 'N/A'}`;
      } else {
        // Error in request setup
        errorMessage += `Error: ${error.message}`;
      }
      
      alert(errorMessage);
    }
  };

  return (
    <div className="submit-container p-4 bg-white border-t border-gray-200">
      <Button onClick={handleSubmit} variant="primary" className="w-full">
        Submit Pipeline
      </Button>
    </div>
  );
};

export default SubmitButton;







