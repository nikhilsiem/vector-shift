// transformNode.js

import React, { useState } from 'react';
import BaseNode from './BaseNode';
import { createInputHandle, createOutputHandle, createField } from './nodeConfigs';

/**
 * TransformNode - Node for data transformation operations
 * Provides data input, transformation logic input, and transformed output
 */
export const TransformNode = ({ id, data }) => {
  const [transformationType, setTransformationType] = useState(data?.transformationType || 'map');
  const [transformationLogic, setTransformationLogic] = useState(data?.transformationLogic || '');

  // Configuration for TransformNode using BaseNode
  const transformConfig = {
    title: 'Transform',
    handles: {
      inputs: [
        createInputHandle('data', { top: '25%' }),
        createInputHandle('logic', { top: '50%' })
      ],
      outputs: [
        createOutputHandle('transformed', { top: '75%' })
      ]
    },
    styling: {
      width: 'w-56',
      height: 'min-h-28'
    },
    fields: [
      createField('select', 'transformationType', 'Transformation Type', {
        value: transformationType,
        onChange: (e) => setTransformationType(e.target.value),
        options: [
          { value: 'map', label: 'Map' },
          { value: 'reduce', label: 'Reduce' },
          { value: 'filter', label: 'Filter' },
          { value: 'sort', label: 'Sort' },
          { value: 'group', label: 'Group By' },
          { value: 'aggregate', label: 'Aggregate' },
          { value: 'custom', label: 'Custom Function' }
        ]
      }),
      createField('textarea', 'transformationLogic', 'Transformation Logic', {
        value: transformationLogic,
        onChange: (e) => setTransformationLogic(e.target.value),
        placeholder: 'x => x * 2 // or custom transformation logic',
        rows: 3
      })
    ]
  };

  return <BaseNode id={id} data={data} config={transformConfig} />;
};

export default TransformNode;