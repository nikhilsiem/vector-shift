// mergeNode.js

import React, { useState } from 'react';
import BaseNode from './BaseNode';
import { createInputHandle, createOutputHandle, createField } from './nodeConfigs';

/**
 * MergeNode - Node for combining multiple data streams
 * Provides multiple input handles, merge strategy selection, and single merged output
 */
export const MergeNode = ({ id, data }) => {
  const [mergeStrategy, setMergeStrategy] = useState(data?.mergeStrategy || 'concat');

  // Configuration for MergeNode using BaseNode
  const mergeConfig = {
    title: 'Merge',
    handles: {
      inputs: [
        createInputHandle('input1', { top: '20%' }),
        createInputHandle('input2', { top: '40%' }),
        createInputHandle('input3', { top: '60%' })
      ],
      outputs: [
        createOutputHandle('merged', { top: '80%' })
      ]
    },
    styling: {
      width: 'w-48',
      height: 'min-h-20'
    },
    fields: [
      createField('select', 'mergeStrategy', 'Merge Strategy', {
        value: mergeStrategy,
        onChange: (e) => setMergeStrategy(e.target.value),
        options: [
          { value: 'concat', label: 'Concatenate' },
          { value: 'union', label: 'Union' },
          { value: 'intersection', label: 'Intersection' },
          { value: 'join', label: 'Inner Join' },
          { value: 'leftJoin', label: 'Left Join' },
          { value: 'merge', label: 'Object Merge' },
          { value: 'zip', label: 'Zip Arrays' }
        ]
      })
    ]
  };

  return <BaseNode id={id} data={data} config={mergeConfig} />;
};

export default MergeNode;