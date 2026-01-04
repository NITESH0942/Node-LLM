import React from 'react';
import BaseNode from './baseNode';

const InputNode = ({ data, selected }) => {
  return (
    <BaseNode
      data={data}
      selected={selected}
      inputs={[]}
      outputs={[{ id: 'output' }]}
      headerColor="bg-green-500"
      minWidth={250}
    >
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Input Value</label>
        <input
          type="text"
          defaultValue={data.value || ''}
          onChange={(e) => {
            data.value = e.target.value;
          }}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          placeholder="Enter input..."
        />
      </div>
    </BaseNode>
  );
};

export default InputNode;







