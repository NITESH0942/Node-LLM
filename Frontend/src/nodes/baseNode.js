import React from 'react';
import { Handle, Position } from 'reactflow';

/**
 * Base Node Component - Abstraction for all node types
 * This provides a consistent structure and styling for all nodes
 */
const BaseNode = ({
  data,
  selected,
  id,
  inputs = [],
  outputs = [],
  children,
  className = '',
  headerColor = 'bg-blue-500',
  minWidth = 200,
  minHeight = 100,
  style = {},
}) => {
  const nodeStyle = {
    minWidth: `${minWidth}px`,
    minHeight: `${minHeight}px`,
    width: style.width || 'auto',
    height: style.height || 'auto',
    ...style,
  };

  return (
    <div
      className={`base-node bg-white border-2 rounded-lg shadow-lg overflow-hidden transition-all duration-200 ${
        selected ? 'border-blue-500 shadow-xl' : 'border-gray-300'
      } ${className}`}
      style={nodeStyle}
    >
      {/* Input Handles */}
      {inputs.map((input, index) => (
        <Handle
          key={`input-${input.id || index}`}
          type="target"
          position={Position.Left}
          id={input.id || `input-${index}`}
          className="w-3 h-3 bg-blue-500 border-2 border-white"
          style={{ top: input.position || `${20 + index * 30}px` }}
        />
      ))}

      {/* Node Header */}
      {data.label && (
        <div className={`${headerColor} text-white px-4 py-2 font-semibold`}>
          {data.label}
        </div>
      )}

      {/* Node Content */}
      <div className="p-4">
        {children || (
          <div className="text-sm text-gray-600">
            {data.content || 'No content'}
          </div>
        )}
      </div>

      {/* Output Handles */}
      {outputs.map((output, index) => (
        <Handle
          key={`output-${output.id || index}`}
          type="source"
          position={Position.Right}
          id={output.id || `output-${index}`}
          className="w-3 h-3 bg-green-500 border-2 border-white"
          style={{ top: output.position || `${20 + index * 30}px` }}
        />
      ))}
    </div>
  );
};

export default BaseNode;

