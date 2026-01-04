import React, { useState, useEffect, useRef } from 'react';
import { useReactFlow } from 'reactflow';
import BaseNode from './baseNode';

const TextNode = ({ data, selected, id, style }) => {
  const [text, setText] = useState(data.text || '');
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);
  const { setNodes } = useReactFlow();

  // Parse variables from text (e.g., {{ variableName }})
  const parseVariables = (textContent) => {
    const variableRegex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [];
    let match;
    
    while ((match = variableRegex.exec(textContent)) !== null) {
      const varName = match[1];
      if (!matches.find(v => v.name === varName)) {
        matches.push({ name: varName, id: varName });
      }
    }
    
    return matches;
  };

  // Calculate dynamic width and height
  const calculateDimensions = () => {
    const baseWidth = 300;
    const baseHeight = 120;
    const charWidth = 8;
    const lineHeight = 24;
    
    const lines = text.split('\n');
    const maxLineLength = Math.max(...lines.map(line => line.length), 20);
    const numLines = Math.max(lines.length, 3);
    
    const width = Math.max(baseWidth, Math.min(maxLineLength * charWidth + 40, 500));
    const height = Math.max(baseHeight, numLines * lineHeight + 80);
    
    return { width, height };
  };

  // Update variables when text changes
  useEffect(() => {
    const newVariables = parseVariables(text);
    setVariables(newVariables);
    
    // Update node data and dimensions
    const dimensions = calculateDimensions();
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === id) {
          return {
            ...node,
            data: {
              ...node.data,
              text,
              variables: newVariables,
            },
            style: {
              ...node.style,
              width: dimensions.width,
              height: dimensions.height,
            },
          };
        }
        return node;
      })
    );
  }, [text, id, setNodes]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const scrollHeight = textareaRef.current.scrollHeight;
      textareaRef.current.style.height = `${Math.max(100, scrollHeight)}px`;
    }
  }, [text]);

  const dimensions = calculateDimensions();

  return (
    <BaseNode
      data={data}
      selected={selected}
      inputs={variables.map((v, index) => ({
        id: v.id,
        position: `${40 + index * 35}px`,
      }))}
      outputs={[{ id: 'output' }]}
      headerColor="bg-blue-500"
      minWidth={dimensions.width}
      minHeight={dimensions.height}
      style={style}
    >
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Text Content</label>
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none overflow-hidden"
          placeholder="Enter text... Use {{ variableName }} for variables"
          style={{ minHeight: '100px' }}
        />
        {variables.length > 0 && (
          <div className="mt-2 pt-2 border-t border-gray-200">
            <div className="text-xs text-gray-500 mb-1">Variables detected:</div>
            <div className="flex flex-wrap gap-1">
              {variables.map((v) => (
                <span
                  key={v.id}
                  className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium"
                >
                  {v.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </BaseNode>
  );
};

export default TextNode;

