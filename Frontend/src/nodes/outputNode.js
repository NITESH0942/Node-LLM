import React from 'react';
import BaseNode from './baseNode';

const OutputNode = ({ data, selected }) => {
  return (
    <BaseNode
      data={data}
      selected={selected}
      inputs={[{ id: 'input' }]}
      outputs={[]}
      headerColor="bg-red-500"
      minWidth={250}
    >
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Output</label>
        <div className="px-3 py-2 bg-gray-100 border border-gray-300 rounded-md text-sm text-gray-700 min-h-[40px]">
          {data.value || 'No input received'}
        </div>
      </div>
    </BaseNode>
  );
};

export default OutputNode;







