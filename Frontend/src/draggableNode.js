import React from 'react';
import { Handle, Position } from 'reactflow';

const DraggableNode = ({ data, selected }) => {
  return (
    <div
      className={`draggable-node bg-white border-2 rounded-lg shadow-md p-4 min-w-[200px] ${
        selected ? 'border-blue-500' : 'border-gray-300'
      }`}
    >
      <Handle type="target" position={Position.Left} className="w-3 h-3 bg-blue-500" />
      <div className="node-content">
        <div className="font-semibold text-gray-800 mb-2">{data.label}</div>
        {data.content && <div className="text-sm text-gray-600">{data.content}</div>}
      </div>
      <Handle type="source" position={Position.Right} className="w-3 h-3 bg-green-500" />
    </div>
  );
};

export default DraggableNode;







