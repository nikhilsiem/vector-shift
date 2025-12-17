// generatedNodes.js - Five new nodes created using the NodeFactory abstraction

import { createNodeComponent, FieldTypes, HandleTypes, Validators, Behaviors } from './NodeFactory';

/**
 * 1. Email Node - Sends emails with validation
 */
export const EmailNode = createNodeComponent({
  type: 'email',
  title: 'Email',
  description: 'Send emails with attachments and templates',
  category: 'communication',
  styling: {
    width: 'w-64',
    height: 'min-h-32'
  },
  handles: {
    inputs: HandleTypes.multipleInputs([
      { id: 'recipient', label: 'To' },
      { id: 'subject', label: 'Subject' },
      { id: 'body', label: 'Body' }
    ]),
    outputs: HandleTypes.singleOutput('sent')
  },
  fields: [
    FieldTypes.text('to', 'To Email', {
      placeholder: 'recipient@example.com',
      validation: Validators.email
    }),
    FieldTypes.text('subject', 'Subject', {
      placeholder: 'Email subject',
      validation: Validators.required
    }),
    FieldTypes.select('priority', 'Priority', ['Low', 'Normal', 'High'], {
      defaultValue: 'Normal'
    }),
    FieldTypes.checkbox('sendCopy', 'Send Copy to Self', {
      defaultValue: false
    })
  ],
  behavior: {
    onFieldChange: (fieldValues, setFieldValues, setNodeState) => {
      if (fieldValues.to && fieldValues.subject) {
        setNodeState('success');
      }
    }
  }
});

/**
 * 2. Timer Node - Delays execution or schedules tasks
 */
export const TimerNode = createNodeComponent({
  type: 'timer',
  title: 'Timer',
  description: 'Add delays or schedule execution',
  category: 'utility',
  styling: {
    width: 'w-52',
    height: 'min-h-28'
  },
  handles: {
    inputs: HandleTypes.singleInput('trigger'),
    outputs: HandleTypes.singleOutput('delayed')
  },
  fields: [
    FieldTypes.number('delay', 'Delay (seconds)', {
      defaultValue: 5,
      min: 0,
      max: 3600,
      validation: Validators.positiveNumber
    }),
    FieldTypes.select('unit', 'Time Unit', ['seconds', 'minutes', 'hours'], {
      defaultValue: 'seconds'
    }),
    FieldTypes.checkbox('repeat', 'Repeat', {
      defaultValue: false
    })
  ],
  behavior: {
    renderContent: (fieldValues, nodeState) => (
      <div className="mt-2">
        <div className="text-xs text-gray-600">
          Total delay: {fieldValues.delay} {fieldValues.unit}
        </div>
        {fieldValues.repeat && (
          <div className="text-xs text-blue-600">🔄 Repeating</div>
        )}
      </div>
    )
  }
});

/**
 * 3. Math Node - Performs mathematical operations
 */
export const MathNode = createNodeComponent({
  type: 'math',
  title: 'Math',
  description: 'Perform mathematical calculations',
  category: 'data',
  styling: {
    width: 'w-56',
    height: 'min-h-36'
  },
  handles: {
    inputs: HandleTypes.multipleInputs([
      { id: 'a', label: 'A' },
      { id: 'b', label: 'B' }
    ]),
    outputs: HandleTypes.singleOutput('result')
  },
  fields: [
    FieldTypes.select('operation', 'Operation', [
      'add', 'subtract', 'multiply', 'divide', 'power', 'modulo'
    ], {
      defaultValue: 'add'
    }),
    FieldTypes.number('precision', 'Decimal Places', {
      defaultValue: 2,
      min: 0,
      max: 10
    }),
    FieldTypes.checkbox('absolute', 'Absolute Result', {
      defaultValue: false
    })
  ],
  behavior: {
    renderContent: (fieldValues, nodeState) => {
      const symbols = {
        add: '+', subtract: '-', multiply: '×', 
        divide: '÷', power: '^', modulo: '%'
      };
      return (
        <div className="mt-2 text-center">
          <div className="text-sm font-mono bg-gray-100 px-2 py-1 rounded">
            A {symbols[fieldValues.operation]} B
          </div>
        </div>
      );
    }
  }
});

/**
 * 4. Webhook Node - Receives HTTP webhooks
 */
export const WebhookNode = createNodeComponent({
  type: 'webhook',
  title: 'Webhook',
  description: 'Receive HTTP webhook requests',
  category: 'integration',
  styling: {
    width: 'w-60',
    height: 'min-h-40'
  },
  handles: {
    inputs: [],
    outputs: HandleTypes.multipleOutputs([
      { id: 'headers', label: 'Headers' },
      { id: 'body', label: 'Body' },
      { id: 'query', label: 'Query' }
    ])
  },
  fields: [
    FieldTypes.text('path', 'Webhook Path', {
      placeholder: '/webhook/endpoint',
      defaultValue: '/webhook',
      validation: (value) => !value.startsWith('/') ? 'Path must start with /' : null
    }),
    FieldTypes.select('method', 'HTTP Method', ['POST', 'GET', 'PUT', 'PATCH'], {
      defaultValue: 'POST'
    }),
    FieldTypes.checkbox('authenticate', 'Require Authentication', {
      defaultValue: true
    }),
    FieldTypes.textarea('description', 'Description', {
      placeholder: 'Describe what this webhook does...',
      rows: 2
    })
  ],
  behavior: {
    onMount: (fieldValues, setFieldValues, setNodeState) => {
      // Generate a unique webhook URL
      const webhookId = Math.random().toString(36).substr(2, 9);
      setFieldValues(prev => ({
        ...prev,
        webhookUrl: `https://api.example.com${fieldValues.path}/${webhookId}`
      }));
    },
    renderContent: (fieldValues, nodeState) => (
      <div className="mt-2">
        {fieldValues.webhookUrl && (
          <div className="text-xs bg-blue-50 p-2 rounded border">
            <div className="font-medium text-blue-800">Webhook URL:</div>
            <div className="font-mono text-blue-600 break-all">
              {fieldValues.webhookUrl}
            </div>
          </div>
        )}
      </div>
    )
  }
});

/**
 * 5. Conditional Node - Implements if-then-else logic
 */
export const ConditionalNode = createNodeComponent({
  type: 'conditional',
  title: 'Conditional',
  description: 'Route data based on conditions',
  category: 'logic',
  styling: {
    width: 'w-64',
    height: 'min-h-44'
  },
  handles: {
    inputs: HandleTypes.multipleInputs([
      { id: 'input', label: 'Input' },
      { id: 'condition', label: 'Condition' }
    ]),
    outputs: HandleTypes.multipleOutputs([
      { id: 'true', label: 'True' },
      { id: 'false', label: 'False' }
    ])
  },
  fields: [
    FieldTypes.select('operator', 'Operator', [
      'equals', 'not_equals', 'greater_than', 'less_than', 
      'contains', 'starts_with', 'ends_with', 'is_empty'
    ], {
      defaultValue: 'equals'
    }),
    FieldTypes.text('compareValue', 'Compare Value', {
      placeholder: 'Value to compare against'
    }),
    FieldTypes.checkbox('caseSensitive', 'Case Sensitive', {
      defaultValue: false
    }),
    FieldTypes.select('dataType', 'Data Type', ['string', 'number', 'boolean'], {
      defaultValue: 'string'
    })
  ],
  behavior: {
    renderContent: (fieldValues, nodeState) => {
      const operatorLabels = {
        equals: '==', not_equals: '!=', greater_than: '>', less_than: '<',
        contains: '⊃', starts_with: '⌐', ends_with: '⌐⌐', is_empty: '∅'
      };
      
      return (
        <div className="mt-2">
          <div className="text-xs bg-gray-100 p-2 rounded font-mono text-center">
            input {operatorLabels[fieldValues.operator]} "{fieldValues.compareValue}"
          </div>
          <div className="flex justify-between mt-2 text-xs">
            <span className="text-green-600">✓ True</span>
            <span className="text-red-600">✗ False</span>
          </div>
        </div>
      );
    }
  }
});

// Export all nodes
export const GeneratedNodes = {
  EmailNode,
  TimerNode,
  MathNode,
  WebhookNode,
  ConditionalNode
};

export default GeneratedNodes;