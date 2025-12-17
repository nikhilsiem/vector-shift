// inputNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { inputNodeConfig } from './nodeConfigs';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
  };

  // Create configuration with current state and handlers
  const config = {
    ...inputNodeConfig,
    fields: [
      {
        type: 'input',
        name: 'inputName',
        label: 'Name',
        value: currName,
        onChange: handleNameChange,
        placeholder: 'Enter input name'
      },
      {
        type: 'select',
        name: 'inputType',
        label: 'Type',
        value: inputType,
        onChange: handleTypeChange,
        options: [
          { value: 'Text', label: 'Text' },
          { value: 'File', label: 'File' }
        ]
      }
    ]
  };

  return <BaseNode id={id} data={data} config={config} />;
}
