// textNode.js

import { useState, useEffect, useRef } from 'react';
import { BaseNode } from './BaseNode';
import { textNodeConfig } from './nodeConfigs';
import { useStore } from '../store';

// Variable detection and parsing utilities
const VARIABLE_REGEX = /\{\{([a-zA-Z_$][a-zA-Z0-9_$]*)\}\}/g;

/**
 * Validates if a string is a valid JavaScript identifier
 * @param {string} identifier - The identifier to validate
 * @returns {boolean} - True if valid, false otherwise
 */
const isValidJavaScriptIdentifier = (identifier) => {
  // Check if it matches the strict JavaScript identifier pattern
  const identifierRegex = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/;
  
  // Also check that it's not a reserved keyword
  const reservedKeywords = [
    'break', 'case', 'catch', 'class', 'const', 'continue', 'debugger', 'default',
    'delete', 'do', 'else', 'export', 'extends', 'finally', 'for', 'function',
    'if', 'import', 'in', 'instanceof', 'new', 'return', 'super', 'switch',
    'this', 'throw', 'try', 'typeof', 'var', 'void', 'while', 'with', 'yield',
    'let', 'static', 'enum', 'implements', 'package', 'protected', 'interface',
    'private', 'public', 'await', 'abstract', 'boolean', 'byte', 'char', 'double',
    'final', 'float', 'goto', 'int', 'long', 'native', 'short', 'synchronized',
    'throws', 'transient', 'volatile', 'null', 'true', 'false', 'undefined'
  ];
  
  return identifierRegex.test(identifier) && !reservedKeywords.includes(identifier);
};



/**
 * Validates variable syntax in real-time and provides feedback
 * @param {string} text - The text to validate
 * @returns {Object} - Validation result with valid variables and errors
 */
const validateVariableSyntax = (text) => {
  if (!text || typeof text !== 'string') {
    return { validVariables: [], errors: [] };
  }
  
  const allMatches = [...text.matchAll(/\{\{([^}]*)\}\}/g)];
  const validVariables = [];
  const errors = [];
  
  allMatches.forEach((match, index) => {
    const fullMatch = match[0];
    const variableName = match[1];
    
    if (!variableName || variableName.trim() === '') {
      errors.push({
        type: 'empty',
        message: 'Empty variable name',
        match: fullMatch,
        position: match.index
      });
    } else if (!isValidJavaScriptIdentifier(variableName)) {
      errors.push({
        type: 'invalid_identifier',
        message: `"${variableName}" is not a valid JavaScript identifier`,
        match: fullMatch,
        position: match.index
      });
    } else if (!validVariables.includes(variableName)) {
      validVariables.push(variableName);
    }
  });
  
  return { validVariables, errors };
};

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const [validationErrors, setValidationErrors] = useState([]);
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const [cursorPosition, setCursorPosition] = useState(0);
  const textRef = useRef(null);
  
  // Store methods for dynamic handle management
  const updateNodeHandles = useStore((state) => state.updateNodeHandles);
  const nodes = useStore((state) => state.nodes);
  
  // Get available variables from other nodes
  const getAvailableVariables = () => {
    const availableVars = [];
    
    // Add input nodes
    nodes.forEach(node => {
      if (node.type === 'customInput' && node.data?.inputName) {
        availableVars.push(node.data.inputName);
      }
      if (node.type === 'customOutput' && node.data?.outputName) {
        availableVars.push(node.data.outputName);
      }
    });
    
    // Add some common variables
    availableVars.push('input', 'data', 'result', 'output', 'value', 'text', 'response');
    
    return [...new Set(availableVars)]; // Remove duplicates
  };



  // Create dynamic handles based on detected variables
  const createDynamicHandles = (variableList) => {
    const inputHandles = variableList.map((variable, index) => ({
      id: variable,
      position: 'left',
      style: {
        top: `${20 + (index * 25)}px`, // Position handles vertically with 25px spacing
        background: '#8B5CF6',
        border: '2px solid #A855F7',
        width: '8px',
        height: '8px'
      },
      label: variable
    }));

    return {
      inputs: inputHandles,
      outputs: [
        {
          id: 'output',
          position: 'right',
          style: {
            background: '#3B82F6',
            border: '2px solid #60A5FA'
          }
        }
      ]
    };
  };

  // Update variables and handles when text changes
  useEffect(() => {
    // Parse variables and validate syntax
    const validation = validateVariableSyntax(currText);
    setVariables(validation.validVariables);
    setValidationErrors(validation.errors);
    
    // Create and update dynamic handles
    const dynamicHandles = createDynamicHandles(validation.validVariables);
    updateNodeHandles(id, dynamicHandles);
  }, [currText, id, updateNodeHandles]);

  const handleTextChange = (e) => {
    const newText = e.target.value;
    const cursorPos = e.target.selectionStart;
    
    setCurrText(newText);
    setCursorPosition(cursorPos);
    
    // Check if user is typing {{ to show autocomplete
    const textBeforeCursor = newText.substring(0, cursorPos);
    const lastOpenBrace = textBeforeCursor.lastIndexOf('{{');
    const lastCloseBrace = textBeforeCursor.lastIndexOf('}}');
    
    if (lastOpenBrace > lastCloseBrace && lastOpenBrace !== -1) {
      // User is inside {{ }} brackets
      setShowAutocomplete(true);
    } else {
      setShowAutocomplete(false);
    }
  };
  
  const handleVariableSelect = (variable) => {
    const textBeforeCursor = currText.substring(0, cursorPosition);
    const textAfterCursor = currText.substring(cursorPosition);
    const lastOpenBrace = textBeforeCursor.lastIndexOf('{{');
    
    if (lastOpenBrace !== -1) {
      const newText = 
        currText.substring(0, lastOpenBrace) + 
        `{{${variable}}}` + 
        textAfterCursor;
      
      setCurrText(newText);
      setShowAutocomplete(false);
      
      // Focus back to textarea
      if (textRef.current) {
        textRef.current.focus();
        const newCursorPos = lastOpenBrace + variable.length + 4; // 4 for {{}}
        setTimeout(() => {
          textRef.current.setSelectionRange(newCursorPos, newCursorPos);
        }, 0);
      }
    }
  };
  
  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setShowAutocomplete(false);
    }
  };

  // Get dynamic handles from data or create default
  const dynamicHandles = data?.dynamicHandles || createDynamicHandles(variables);

  // Create configuration with current state, handlers, and dynamic handles
  const config = {
    title: 'Text',
    handles: dynamicHandles,
    styling: {
      width: 'w-64',
      height: variables.length > 0 ? `${Math.max(120, 80 + (variables.length * 25))}px` : 'min-h-24'
    },
    fields: [
      {
        type: 'textarea',
        name: 'text',
        label: 'Text',
        value: currText,
        onChange: handleTextChange,
        onKeyDown: handleKeyDown,
        placeholder: 'Enter text with {{variables}}',
        rows: Math.max(3, Math.min(6, Math.ceil(currText.length / 30))),
        ref: textRef
      }
    ],
    // Add validation errors display and autocomplete (no chips)
    content: (
      <div className="relative">
        {validationErrors.length > 0 && (
          <div className="mt-2">
            {validationErrors.map((error, index) => (
              <div key={index} className="text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded mb-1 border border-red-200 dark:border-red-800">
                {error.message}
              </div>
            ))}
          </div>
        )}
        
        {/* Show detected variables count only */}
        {variables.length > 0 && (
          <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
            {variables.length} variable{variables.length > 1 ? 's' : ''} detected
          </div>
        )}
        
        {/* Autocomplete dropdown */}
        {showAutocomplete && (
          <div 
            className="absolute z-50 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg max-h-40 overflow-y-auto min-w-32"
            style={{
              top: '100%',
              left: 0,
              marginTop: '4px'
            }}
          >
            <div className="p-2 text-xs text-gray-600 dark:text-gray-400 border-b border-gray-200 dark:border-gray-600">
              Available variables:
            </div>
            {getAvailableVariables().map((variable, index) => (
              <div
                key={index}
                className="px-3 py-2 text-sm text-gray-900 dark:text-gray-100 hover:bg-blue-50 dark:hover:bg-blue-900/30 cursor-pointer border-b border-gray-100 dark:border-gray-700 last:border-b-0"
                onClick={() => handleVariableSelect(variable)}
              >
                {variable}
              </div>
            ))}
          </div>
        )}
      </div>
    )
  };

  return <BaseNode id={id} data={data} config={config} />;
}
