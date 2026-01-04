import React from 'react';
import BaseNode from './baseNode';

const LLMNode = ({ data, selected }) => {
  return (
    <BaseNode
      data={data}
      selected={selected}
      inputs={[{ id: 'input' }]}
      outputs={[{ id: 'output' }]}
      headerColor="bg-purple-500"
      minWidth={280}
    >
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Model</label>
          <select
            defaultValue={data.model || 'gpt-4'}
            onChange={(e) => {
              data.model = e.target.value;
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="gpt-4">GPT-4</option>
            <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
            <option value="claude-3">Claude 3</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Temperature</label>
          <input
            type="number"
            min="0"
            max="2"
            step="0.1"
            defaultValue={data.temperature || 0.7}
            onChange={(e) => {
              data.temperature = parseFloat(e.target.value);
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
      </div>
    </BaseNode>
  );
};

export default LLMNode;







