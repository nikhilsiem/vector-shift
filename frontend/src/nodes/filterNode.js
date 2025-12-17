// filterNode.js

import React, { useState } from 'react';
import BaseNode from './BaseNode';
import { createInputHandle, createOutputHandle, createField } from './nodeConfigs';

/**
 * FilterNode - Node for data filtering operations
 * Provides data input, condition input, and filtered output
 */
export const FilterNode = ({ id, data }) => {
  const [filterType, setFilterType] = useState(data?.filterType || 'condition');
  const [condition, setCondition] = useState(data?.condition || '');

  // Configuration for FilterNode using BaseNode
  const filterConfig = {
    title: 'Filter',
    handles: {
      inputs: [
        createInputHandle('data', { top: '25%' }),
        createInputHandle('condition', { top: '50%' })
      ],
      outputs: [
        createOutputHandle('filtered', { top: '75%' })
      ]
    },
    styling: {
      width: 'w-52',
      height: 'min-h-24'
    },
    fields: [
      createField('select', 'filterType', 'Filter Type', {
        value: filterType,
        onChange: (e) => setFilterType(e.target.value),
        options: [
          { value: 'condition', label: 'Condition' },
          { value: 'range', label: 'Range' },
          { value: 'contains', label: 'Contains' },
          { value: 'regex', label: 'Regex Pattern' },
          { value: 'null', label: 'Remove Null' },
          { value: 'unique', label: 'Unique Values' }
        ]
      }),
      createField('textarea', 'condition', 'Filter Condition', {
        value: condition,
        onChange: (e) => setCondition(e.target.value),
        placeholder: 'x => x.value > 10 // or filter condition',
        rows: 2
      })
    ]
  };

  return <BaseNode id={id} data={data} config={filterConfig} />;
};

export default FilterNode;