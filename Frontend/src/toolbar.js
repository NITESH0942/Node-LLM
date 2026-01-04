import React from 'react';
import useStore from './store';
import { Button } from './ui';

const nodeTypes = [
  { type: 'input', label: 'Input' },
  { type: 'output', label: 'Output' },
  { type: 'llm', label: 'LLM' },
  { type: 'text', label: 'Text' },
  { type: 'transform', label: 'Transform' },
  { type: 'filter', label: 'Filter' },
  { type: 'aggregate', label: 'Aggregate' },
  { type: 'condition', label: 'Condition' },
  { type: 'merge', label: 'Merge' },
];

const Toolbar = () => {
  const addNode = useStore((state) => state.addNode);

  const handleAddNode = (type) => {
    const id = `${type}-${Date.now()}`;
    const position = {
      x: Math.random() * 400 + 100,
      y: Math.random() * 400 + 100,
    };

    const nodeData = {
      id,
      type,
      position,
      data: { 
        label: `${type.charAt(0).toUpperCase() + type.slice(1)} Node`,
      },
    };

    addNode(nodeData);
  };

  return (
    <div className="toolbar bg-white border-b border-gray-200 shadow-sm p-4">
      <div className="flex flex-wrap gap-2">
        <h2 className="text-lg font-semibold text-gray-800 mr-4 self-center">Add Node:</h2>
        {nodeTypes.map((nodeType) => (
          <Button
            key={nodeType.type}
            onClick={() => handleAddNode(nodeType.type)}
            variant="secondary"
            className="text-sm"
          >
            {nodeType.label}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default Toolbar;

