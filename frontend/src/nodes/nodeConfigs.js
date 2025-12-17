// nodeConfigs.js

/**
 * Configuration objects for different node types
 * These configurations define the structure, handles, and fields for each node type
 */

/**
 * Validates a node configuration object
 * @param {Object} config - Configuration object to validate
 * @returns {boolean} - True if valid, false otherwise
 */
export const validateNodeConfig = (config) => {
  if (!config || typeof config !== 'object') {
    console.warn('Node config must be an object');
    return false;
  }

  if (!config.title || typeof config.title !== 'string') {
    console.warn('Node config must have a title string');
    return false;
  }

  if (config.handles) {
    if (config.handles.inputs && !Array.isArray(config.handles.inputs)) {
      console.warn('Node config handles.inputs must be an array');
      return false;
    }
    if (config.handles.outputs && !Array.isArray(config.handles.outputs)) {
      console.warn('Node config handles.outputs must be an array');
      return false;
    }
  }

  if (config.fields && !Array.isArray(config.fields)) {
    console.warn('Node config fields must be an array');
    return false;
  }

  return true;
};

/**
 * Helper function to create common handle configurations
 */
export const createHandle = (id, position = 'right', style = {}) => ({
  id,
  position,
  style
});

/**
 * Helper function to create input handles with common positioning
 */
export const createInputHandle = (id, style = {}) => createHandle(id, 'left', style);

/**
 * Helper function to create output handles with common positioning
 */
export const createOutputHandle = (id, style = {}) => createHandle(id, 'right', style);

/**
 * Helper function to create form field configurations
 */
export const createField = (type, name, label, options = {}) => ({
  type,
  name,
  label: label || name,
  ...options
});

/**
 * Configuration for InputNode
 */
export const inputNodeConfig = {
  title: 'Input',
  handles: {
    inputs: [],
    outputs: [createOutputHandle('value')]
  },
  fields: [
    createField('input', 'inputName', 'Name', { 
      placeholder: 'Enter input name' 
    }),
    createField('select', 'inputType', 'Type', {
      options: [
        { value: 'Text', label: 'Text' },
        { value: 'File', label: 'File' }
      ]
    })
  ]
};

/**
 * Configuration for OutputNode
 */
export const outputNodeConfig = {
  title: 'Output',
  handles: {
    inputs: [createInputHandle('value')],
    outputs: []
  },
  fields: [
    createField('input', 'outputName', 'Name', { 
      placeholder: 'Enter output name' 
    }),
    createField('select', 'outputType', 'Type', {
      options: [
        { value: 'Text', label: 'Text' },
        { value: 'Image', label: 'Image' }
      ]
    })
  ]
};

/**
 * Configuration for LLMNode
 */
export const llmNodeConfig = {
  title: 'LLM',
  handles: {
    inputs: [
      createInputHandle('system', { top: '33.33%' }),
      createInputHandle('prompt', { top: '66.66%' })
    ],
    outputs: [createOutputHandle('response')]
  },
  content: (
    <div>
      <span className="text-slate-300 text-xs">This is a LLM.</span>
    </div>
  )
};

/**
 * Configuration for TextNode
 */
export const textNodeConfig = {
  title: 'Text',
  handles: {
    inputs: [],
    outputs: [createOutputHandle('output')]
  },
  fields: [
    createField('input', 'text', 'Text', { 
      placeholder: 'Enter text with {{variables}}' 
    })
  ]
};

/**
 * Configuration for DatabaseNode
 */
export const databaseNodeConfig = {
  title: 'Database',
  handles: {
    inputs: [createInputHandle('query')],
    outputs: [createOutputHandle('result')]
  },
  fields: [
    createField('input', 'connectionString', 'Connection String', { 
      placeholder: 'postgresql://user:pass@host:port/db' 
    }),
    createField('textarea', 'query', 'SQL Query', {
      placeholder: 'SELECT * FROM table_name',
      rows: 3
    })
  ]
};

/**
 * Configuration for APINode
 */
export const apiNodeConfig = {
  title: 'API',
  handles: {
    inputs: [createInputHandle('body')],
    outputs: [
      createOutputHandle('response'),
      createOutputHandle('error')
    ]
  },
  fields: [
    createField('input', 'url', 'URL', {
      placeholder: 'https://api.example.com/endpoint'
    }),
    createField('select', 'method', 'HTTP Method', {
      options: [
        { value: 'GET', label: 'GET' },
        { value: 'POST', label: 'POST' },
        { value: 'PUT', label: 'PUT' },
        { value: 'DELETE', label: 'DELETE' },
        { value: 'PATCH', label: 'PATCH' }
      ]
    }),
    createField('select', 'errorHandling', 'Error Handling', {
      options: [
        { value: 'throw', label: 'Throw Error' },
        { value: 'return', label: 'Return Error' },
        { value: 'ignore', label: 'Ignore Error' }
      ]
    })
  ]
};

/**
 * Configuration for TransformNode
 */
export const transformNodeConfig = {
  title: 'Transform',
  handles: {
    inputs: [
      createInputHandle('data'),
      createInputHandle('logic')
    ],
    outputs: [createOutputHandle('transformed')]
  },
  fields: [
    createField('select', 'transformationType', 'Transformation Type', {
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
      placeholder: 'x => x * 2 // or custom transformation logic',
      rows: 3
    })
  ]
};

/**
 * Configuration for FilterNode
 */
export const filterNodeConfig = {
  title: 'Filter',
  handles: {
    inputs: [
      createInputHandle('data'),
      createInputHandle('condition')
    ],
    outputs: [createOutputHandle('filtered')]
  },
  fields: [
    createField('select', 'filterType', 'Filter Type', {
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
      placeholder: 'x => x.value > 10 // or filter condition',
      rows: 2
    })
  ]
};

/**
 * Configuration for MergeNode
 */
export const mergeNodeConfig = {
  title: 'Merge',
  handles: {
    inputs: [
      createInputHandle('input1'),
      createInputHandle('input2'),
      createInputHandle('input3')
    ],
    outputs: [createOutputHandle('merged')]
  },
  fields: [
    createField('select', 'mergeStrategy', 'Merge Strategy', {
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

/**
 * Helper function to get configuration for a specific node type
 * @param {string} nodeType - The type of node
 * @returns {Object} - Configuration object for the node type
 */
export const getNodeConfig = (nodeType) => {
  const configs = {
    input: inputNodeConfig,
    output: outputNodeConfig,
    llm: llmNodeConfig,
    text: textNodeConfig,
    database: databaseNodeConfig,
    api: apiNodeConfig,
    transform: transformNodeConfig,
    filter: filterNodeConfig,
    merge: mergeNodeConfig
  };

  const config = configs[nodeType.toLowerCase()];
  
  if (!config) {
    console.warn(`No configuration found for node type: ${nodeType}`);
    return null;
  }

  if (!validateNodeConfig(config)) {
    console.error(`Invalid configuration for node type: ${nodeType}`);
    return null;
  }

  return config;
};

/**
 * Helper function to create a new node configuration with custom overrides
 * @param {string} baseType - Base node type to extend
 * @param {Object} overrides - Configuration overrides
 * @returns {Object} - New configuration object
 */
export const createNodeConfig = (baseType, overrides = {}) => {
  const baseConfig = getNodeConfig(baseType);
  
  if (!baseConfig) {
    return null;
  }

  const newConfig = {
    ...baseConfig,
    ...overrides,
    handles: {
      ...baseConfig.handles,
      ...overrides.handles
    },
    styling: {
      ...baseConfig.styling,
      ...overrides.styling
    }
  };

  if (!validateNodeConfig(newConfig)) {
    console.error('Created configuration is invalid');
    return null;
  }

  return newConfig;
};

export default {
  inputNodeConfig,
  outputNodeConfig,
  llmNodeConfig,
  textNodeConfig,
  databaseNodeConfig,
  apiNodeConfig,
  transformNodeConfig,
  filterNodeConfig,
  mergeNodeConfig,
  getNodeConfig,
  createNodeConfig,
  validateNodeConfig,
  createHandle,
  createInputHandle,
  createOutputHandle,
  createField
};