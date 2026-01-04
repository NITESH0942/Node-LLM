import React from 'react';
import BaseNode from './baseNode';

const FilterNode = ({ data, selected }) => {
  return (
    <BaseNode
      data={data}
      selected={selected}
      inputs={[{ id: 'input' }]}
      outputs={[{ id: 'output' }, { id: 'rejected' }]}
      headerColor="bg-orange-500"
      minWidth={270}
    >
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Filter Condition</label>
          <select
            defaultValue={data.condition || 'contains'}
            onChange={(e) => {
              data.condition = e.target.value;
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value="contains">Contains</option>
            <option value="startsWith">Starts With</option>
            <option value="endsWith">Ends With</option>
            <option value="length">Length Check</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Filter Value</label>
          <input
            type="text"
            defaultValue={data.filterValue || ''}
            onChange={(e) => {
              data.filterValue = e.target.value;
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            placeholder="Enter filter value..."
          />
        </div>
      </div>
    </BaseNode>
  );
};

export default FilterNode;







