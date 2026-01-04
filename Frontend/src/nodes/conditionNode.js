import React from 'react';
import BaseNode from './baseNode';

const ConditionNode = ({ data, selected }) => {
  return (
    <BaseNode
      data={data}
      selected={selected}
      inputs={[{ id: 'input' }]}
      outputs={[{ id: 'true' }, { id: 'false' }]}
      headerColor="bg-pink-500"
      minWidth={290}
    >
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Condition Type</label>
          <select
            defaultValue={data.conditionType || 'equals'}
            onChange={(e) => {
              data.conditionType = e.target.value;
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
          >
            <option value="equals">Equals</option>
            <option value="greaterThan">Greater Than</option>
            <option value="lessThan">Less Than</option>
            <option value="notEquals">Not Equals</option>
            <option value="isEmpty">Is Empty</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Compare Value</label>
          <input
            type="text"
            defaultValue={data.compareValue || ''}
            onChange={(e) => {
              data.compareValue = e.target.value;
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
            placeholder="Enter value to compare..."
          />
        </div>
      </div>
    </BaseNode>
  );
};

export default ConditionNode;







