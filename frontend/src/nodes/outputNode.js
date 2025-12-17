// outputNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { outputNodeConfig } from './nodeConfigs';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setOutputType(e.target.value);
  };

  // Create configuration with current state and handlers
  const config = {
    ...outputNodeConfig,
    fields: [
      {
        type: 'input',
        name: 'outputName',
        label: 'Name',
        value: currName,
        onChange: handleNameChange,
        placeholder: 'Enter output name'
      },
      {
        type: 'select',
        name: 'outputType',
        label: 'Type',
        value: outputType,
        onChange: handleTypeChange,
        options: [
          { value: 'Text', label: 'Text' },
          { value: 'Image', label: 'Image' }
        ]
      }
    ]
  };

  return <BaseNode id={id} data={data} config={config} />;
}
