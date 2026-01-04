import React from 'react';
import BaseNode from './baseNode';

const AggregateNode = ({ data, selected }) => {
  return (
    <BaseNode
      data={data}
      selected={selected}
      inputs={[{ id: 'input1' }, { id: 'input2' }, { id: 'input3' }]}
      outputs={[{ id: 'output' }]}
      headerColor="bg-indigo-500"
      minWidth={280}
    >
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Aggregation Method</label>
          <select
            defaultValue={data.method || 'concat'}
            onChange={(e) => {
              data.method = e.target.value;
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="concat">Concatenate</option>
            <option value="sum">Sum</option>
            <option value="average">Average</option>
            <option value="max">Maximum</option>
            <option value="min">Minimum</option>
          </select>
        </div>
        <div className="text-xs text-gray-500">
          Combines multiple inputs using the selected method
        </div>
      </div>
    </BaseNode>
  );
};

export default AggregateNode;







