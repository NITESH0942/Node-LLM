import React from 'react';
import BaseNode from './baseNode';

const TransformNode = ({ data, selected }) => {
  return (
    <BaseNode
      data={data}
      selected={selected}
      inputs={[{ id: 'input' }]}
      outputs={[{ id: 'output' }]}
      headerColor="bg-yellow-500"
      minWidth={260}
    >
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Transform Type</label>
          <select
            defaultValue={data.transformType || 'uppercase'}
            onChange={(e) => {
              data.transformType = e.target.value;
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
          >
            <option value="uppercase">Uppercase</option>
            <option value="lowercase">Lowercase</option>
            <option value="capitalize">Capitalize</option>
            <option value="reverse">Reverse</option>
          </select>
        </div>
        <div className="text-xs text-gray-500">
          Transforms input text according to selected type
        </div>
      </div>
    </BaseNode>
  );
};

export default TransformNode;







