// NodeFactory.js - Advanced node abstraction system

import React, { useState, useEffect } from 'react';
import { BaseNode } from './BaseNode';
import { createInputHandle, createOutputHandle, createField } from './nodeConfigs';

/**
 * NodeFactory - Creates nodes dynamically based on configuration
 * This abstraction allows rapid creation of new nodes with minimal code
 */

/**
 * Creates a React component for a node type based on configuration
 * @param {Object} nodeDefinition - Complete node definition
 * @returns {React.Component} - Configured node component
 */
export const createNodeComponent = (nodeDefinition) => {
  const {
    type,
    title,
    description,
    category,
    icon,
    styling = {},
    handles = {},
    fields = [],
    validation = {},
    behavior = {},
    defaultData = {}
  } = nodeDefinition;

  // Return the actual React component
  return ({ id, data }) => {
    // Initialize state for all fields
    const [fieldValues, setFieldValues] = useState(() => {
      const initialValues = { ...defaultData };
      fields.forEach(field => {
        if (data?.[field.name] !== undefined) {
          initialValues[field.name] = data[field.name];
        } else if (field.defaultValue !== undefined) {
          initialValues[field.name] = field.defaultValue;
        }
      });
      return initialValues;
    });

    const [validationErrors, setValidationErrors] = useState({});
    const [nodeState, setNodeState] = useState('idle'); // idle, processing, error, success

    // Handle field changes with validation
    const handleFieldChange = (fieldName, value) => {
      setFieldValues(prev => ({ ...prev, [fieldName]: value }));
      
      // Run field validation if defined
      const field = fields.find(f => f.name === fieldName);
      if (field?.validation) {
        const error = field.validation(value, fieldValues);
        setValidationErrors(prev => ({
          ...prev,
          [fieldName]: error
        }));
      }
    };

    // Create field configurations with state management
    const configuredFields = fields.map(field => ({
      ...field,
      value: fieldValues[field.name] || '',
      onChange: (e) => {
        const value = field.type === 'checkbox' ? e.target.checked : e.target.value;
        handleFieldChange(field.name, value);
      },
      error: validationErrors[field.name]
    }));

    // Execute behavior hooks
    useEffect(() => {
      if (behavior.onMount) {
        behavior.onMount(fieldValues, setFieldValues, setNodeState);
      }
    }, []);

    useEffect(() => {
      if (behavior.onFieldChange) {
        behavior.onFieldChange(fieldValues, setFieldValues, setNodeState);
      }
    }, [fieldValues]);

    // Build node configuration
    const config = {
      title,
      handles: {
        inputs: handles.inputs || [],
        outputs: handles.outputs || []
      },
      styling: {
        width: 'w-56',
        height: 'min-h-24',
        ...styling
      },
      fields: configuredFields,
      content: (
        <div>
          {/* Node status indicator */}
          {nodeState !== 'idle' && (
            <div className={`text-xs px-2 py-1 rounded mb-2 ${
              nodeState === 'processing' ? 'bg-yellow-100 text-yellow-800' :
              nodeState === 'error' ? 'bg-red-100 text-red-800' :
              nodeState === 'success' ? 'bg-green-100 text-green-800' : ''
            }`}>
              {nodeState === 'processing' && '⏳ Processing...'}
              {nodeState === 'error' && '❌ Error'}
              {nodeState === 'success' && '✅ Success'}
            </div>
          )}
          
          {/* Validation errors */}
          {Object.values(validationErrors).some(error => error) && (
            <div className="mb-2">
              {Object.entries(validationErrors).map(([fieldName, error]) => 
                error && (
                  <div key={fieldName} className="text-xs text-red-600 bg-red-50 px-2 py-1 rounded mb-1">
                    {error}
                  </div>
                )
              )}
            </div>
          )}
          
          {/* Custom content */}
          {behavior.renderContent && behavior.renderContent(fieldValues, nodeState)}
        </div>
      )
    };

    return <BaseNode id={id} data={data} config={config} />;
  };
};

/**
 * Pre-built field types for common use cases
 */
export const FieldTypes = {
  text: (name, label, options = {}) => ({
    type: 'input',
    inputType: 'text',
    name,
    label,
    placeholder: options.placeholder || `Enter ${label.toLowerCase()}`,
    defaultValue: options.defaultValue || '',
    validation: options.validation,
    ...options
  }),

  number: (name, label, options = {}) => ({
    type: 'input',
    inputType: 'number',
    name,
    label,
    placeholder: options.placeholder || `Enter ${label.toLowerCase()}`,
    defaultValue: options.defaultValue || 0,
    min: options.min,
    max: options.max,
    step: options.step,
    validation: options.validation,
    ...options
  }),

  select: (name, label, options, fieldOptions = {}) => ({
    type: 'select',
    name,
    label,
    options: options.map(opt => 
      typeof opt === 'string' ? { value: opt, label: opt } : opt
    ),
    defaultValue: fieldOptions.defaultValue || options[0],
    validation: fieldOptions.validation,
    ...fieldOptions
  }),

  textarea: (name, label, options = {}) => ({
    type: 'textarea',
    name,
    label,
    placeholder: options.placeholder || `Enter ${label.toLowerCase()}`,
    rows: options.rows || 3,
    defaultValue: options.defaultValue || '',
    validation: options.validation,
    ...options
  }),

  checkbox: (name, label, options = {}) => ({
    type: 'checkbox',
    name,
    label,
    defaultValue: options.defaultValue || false,
    validation: options.validation,
    ...options
  })
};

/**
 * Pre-built handle configurations
 */
export const HandleTypes = {
  singleInput: (id = 'input', position = 'left') => [
    createInputHandle(id, { position })
  ],

  singleOutput: (id = 'output', position = 'right') => [
    createOutputHandle(id, { position })
  ],

  multipleInputs: (inputs) => inputs.map((input, index) => 
    createInputHandle(input.id || `input${index}`, {
      position: 'left',
      top: `${20 + (index * 30)}px`,
      ...input.style
    })
  ),

  multipleOutputs: (outputs) => outputs.map((output, index) => 
    createOutputHandle(output.id || `output${index}`, {
      position: 'right',
      top: `${20 + (index * 30)}px`,
      ...output.style
    })
  ),

  dataFlow: () => ({
    inputs: [createInputHandle('data', { position: 'left' })],
    outputs: [createOutputHandle('result', { position: 'right' })]
  })
};

/**
 * Common validation functions
 */
export const Validators = {
  required: (value) => !value ? 'This field is required' : null,
  
  minLength: (min) => (value) => 
    value && value.length < min ? `Minimum ${min} characters required` : null,
  
  maxLength: (max) => (value) => 
    value && value.length > max ? `Maximum ${max} characters allowed` : null,
  
  number: (value) => 
    isNaN(Number(value)) ? 'Must be a valid number' : null,
  
  positiveNumber: (value) => 
    isNaN(Number(value)) || Number(value) <= 0 ? 'Must be a positive number' : null,
  
  url: (value) => {
    try {
      new URL(value);
      return null;
    } catch {
      return 'Must be a valid URL';
    }
  },
  
  email: (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return !emailRegex.test(value) ? 'Must be a valid email' : null;
  }
};

/**
 * Node behavior helpers
 */
export const Behaviors = {
  autoSave: (interval = 1000) => ({
    onFieldChange: (fieldValues, setFieldValues, setNodeState) => {
      // Debounced auto-save logic
      const timeoutId = setTimeout(() => {
        console.log('Auto-saving node data:', fieldValues);
        setNodeState('success');
        setTimeout(() => setNodeState('idle'), 1000);
      }, interval);
      
      return () => clearTimeout(timeoutId);
    }
  }),

  validation: (validationRules) => ({
    onFieldChange: (fieldValues) => {
      // Run validation rules
      Object.entries(validationRules).forEach(([fieldName, validator]) => {
        const error = validator(fieldValues[fieldName], fieldValues);
        if (error) {
          console.warn(`Validation error for ${fieldName}:`, error);
        }
      });
    }
  })
};

export default {
  createNodeComponent,
  FieldTypes,
  HandleTypes,
  Validators,
  Behaviors
};