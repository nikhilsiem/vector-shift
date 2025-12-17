// apiNode.js

import React, { useState } from 'react';
import BaseNode from './BaseNode';
import { createInputHandle, createOutputHandle, createField } from './nodeConfigs';

/**
 * APINode - Node for HTTP API operations
 * Provides URL input, HTTP method selection, request body input, and response output
 */
export const APINode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || '');
  const [method, setMethod] = useState(data?.method || 'GET');
  const [requestBody, setRequestBody] = useState(data?.requestBody || '');
  const [errorHandling, setErrorHandling] = useState(data?.errorHandling || 'throw');

  // Configuration for APINode using BaseNode
  const apiConfig = {
    title: 'API',
    handles: {
      inputs: [
        createInputHandle('body', { top: '85%' })
      ],
      outputs: [
        createOutputHandle('response', { top: '33.33%' }),
        createOutputHandle('error', { top: '66.66%' })
      ]
    },
    styling: {
      width: 'w-56',
      height: 'min-h-32'
    },
    fields: [
      createField('input', 'url', 'URL', {
        value: url,
        onChange: (e) => setUrl(e.target.value),
        placeholder: 'https://api.example.com/endpoint'
      }),
      createField('select', 'method', 'HTTP Method', {
        value: method,
        onChange: (e) => setMethod(e.target.value),
        options: [
          { value: 'GET', label: 'GET' },
          { value: 'POST', label: 'POST' },
          { value: 'PUT', label: 'PUT' },
          { value: 'DELETE', label: 'DELETE' },
          { value: 'PATCH', label: 'PATCH' }
        ]
      }),
      createField('select', 'errorHandling', 'Error Handling', {
        value: errorHandling,
        onChange: (e) => setErrorHandling(e.target.value),
        options: [
          { value: 'throw', label: 'Throw Error' },
          { value: 'return', label: 'Return Error' },
          { value: 'ignore', label: 'Ignore Error' }
        ]
      }),
      createField('textarea', 'requestBody', 'Request Body (JSON)', {
        value: requestBody,
        onChange: (e) => setRequestBody(e.target.value),
        placeholder: '{"key": "value"}',
        rows: 2
      })
    ]
  };

  return <BaseNode id={id} data={data} config={apiConfig} />;
};

export default APINode;