import React from 'react';
import BaseNode from './baseNode';

const MergeNode = ({ data, selected }) => {
  return (
    <BaseNode
      data={data}
      selected={selected}
      inputs={[{ id: 'input1' }, { id: 'input2' }]}
      outputs={[{ id: 'output' }]}
      headerColor="bg-teal-500"
      minWidth={250}
    >
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Merge Strategy</label>
          <select
            defaultValue={data.strategy || 'combine'}
            onChange={(e) => {
              data.strategy = e.target.value;
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <option value="combine">Combine</option>
            <option value="override">Override (Input 2 wins)</option>
            <option value="prefer">Prefer (Input 1 wins)</option>
            <option value="intersection">Intersection</option>
          </select>
        </div>
        <div className="text-xs text-gray-500">
          Merges two inputs based on selected strategy
        </div>
      </div>
    </BaseNode>
  );
};

export default MergeNode;







