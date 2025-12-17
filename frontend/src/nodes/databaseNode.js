// databaseNode.js

import React, { useState } from 'react';
import BaseNode from './BaseNode';
import { createInputHandle, createOutputHandle, createField } from './nodeConfigs';

/**
 * DatabaseNode - Node for database operations
 * Provides connection string input, query input, and result output
 */
export const DatabaseNode = ({ id, data }) => {
  const [connectionString, setConnectionString] = useState(data?.connectionString || '');
  const [query, setQuery] = useState(data?.query || '');

  // Configuration for DatabaseNode using BaseNode
  const databaseConfig = {
    title: 'Database',
    handles: {
      inputs: [
        createInputHandle('query', { top: '75%' })
      ],
      outputs: [
        createOutputHandle('result')
      ]
    },
    styling: {
      width: 'w-56',
      height: 'min-h-24'
    },
    fields: [
      createField('input', 'connectionString', 'Connection String', {
        value: connectionString,
        onChange: (e) => setConnectionString(e.target.value),
        placeholder: 'postgresql://user:pass@host:port/db'
      }),
      createField('textarea', 'query', 'SQL Query', {
        value: query,
        onChange: (e) => setQuery(e.target.value),
        placeholder: 'SELECT * FROM table_name',
        rows: 3
      })
    ]
  };

  return <BaseNode id={id} data={data} config={databaseConfig} />;
};

export default DatabaseNode;