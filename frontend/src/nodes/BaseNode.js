// BaseNode.js

import React from 'react';
import { Handle, Position } from 'reactflow';

/**
 * BaseNode - A reusable abstraction for all node types
 * 
 * @param {Object} props - Component props
 * @param {string} props.id - Unique node identifier
 * @param {Object} props.data - Node data containing configuration
 * @param {Object} props.config - Node configuration object
 * @param {string} props.config.title - Node title/type display name
 * @param {React.ReactNode} props.config.content - Custom content to render inside node
 * @param {Object} props.config.handles - Handle configuration
 * @param {Array} props.config.handles.inputs - Input handle configurations
 * @param {Array} props.config.handles.outputs - Output handle configurations
 * @param {Object} props.config.styling - Styling configuration
 * @param {Array} props.config.fields - Form field configurations
 */
export const BaseNode = ({ id, data, config }) => {
  // Use config from props or fallback to data.config
  const nodeConfig = config || data?.config || {};
  
  const {
    title = 'Node',
    content = null,
    handles = { inputs: [], outputs: [] },
    styling = {},
    fields = []
  } = nodeConfig;

  // Default styling with clean, compact design and dark mode support
  const defaultStyling = {
    width: styling.width || 'w-48',
    height: styling.height || 'min-h-20',
    className: styling.className || 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm hover:shadow-md dark:hover:shadow-lg transition-all duration-200 p-3',
    minWidth: styling.minWidth,
    maxWidth: styling.maxWidth,
    minHeight: styling.minHeight,
    maxHeight: styling.maxHeight,
    ...styling
  };

  // Position mapping for handles
  const positionMap = {
    top: Position.Top,
    right: Position.Right,
    bottom: Position.Bottom,
    left: Position.Left
  };

  // Render input handles
  const renderInputHandles = () => {
    return handles.inputs?.map((handle, index) => (
      <div key={`input-${handle.id || index}`} className="relative">
        <Handle
          type="target"
          position={positionMap[handle.position] || Position.Left}
          id={`${id}-${handle.id || `input-${index}`}`}
          style={handle.style || {}}
        />
        {handle.label && (
          <div 
            className="absolute text-xs text-vectorshift-primary/80 font-medium pointer-events-none whitespace-nowrap bg-slate-900/80 px-1 py-0.5 rounded backdrop-blur-sm"
            style={{
              left: handle.position === 'left' ? '12px' : undefined,
              right: handle.position === 'right' ? '12px' : undefined,
              top: handle.style?.top || `${index * 25 + 15}px`,
              transform: 'translateY(-50%)'
            }}
          >
            {handle.label}
          </div>
        )}
      </div>
    ));
  };

  // Render output handles
  const renderOutputHandles = () => {
    return handles.outputs?.map((handle, index) => (
      <div key={`output-${handle.id || index}`} className="relative">
        <Handle
          type="source"
          position={positionMap[handle.position] || Position.Right}
          id={`${id}-${handle.id || `output-${index}`}`}
          style={handle.style || {}}
        />
        {handle.label && (
          <div 
            className="absolute text-xs text-vectorshift-primary/80 font-medium pointer-events-none whitespace-nowrap bg-slate-900/80 px-1 py-0.5 rounded backdrop-blur-sm"
            style={{
              left: handle.position === 'left' ? '12px' : undefined,
              right: handle.position === 'right' ? '12px' : undefined,
              top: handle.style?.top || `${index * 25 + 15}px`,
              transform: 'translateY(-50%)'
            }}
          >
            {handle.label}
          </div>
        )}
      </div>
    ));
  };

  // Render form fields
  const renderFields = () => {
    return fields.map((field, index) => {
      const fieldKey = `field-${field.name || index}`;
      
      switch (field.type) {
        case 'input':
          return (
            <div key={fieldKey}>
              <label className="block">
                <span className="text-xs text-gray-700 dark:text-gray-300 font-medium">{field.label || field.name}:</span>
                <input
                  type={field.inputType || 'text'}
                  value={field.value || ''}
                  onChange={field.onChange}
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  className={`w-full bg-white dark:bg-gray-700 border focus:ring-1 focus:outline-none text-gray-900 dark:text-gray-100 text-xs rounded px-2 py-1 mt-1 transition-colors duration-200 placeholder-gray-400 dark:placeholder-gray-500 ${
                    field.error 
                      ? 'border-red-300 dark:border-red-600 focus:border-red-500 focus:ring-red-500' 
                      : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-blue-500'
                  }`}
                  placeholder={field.placeholder}
                  aria-label={field.label || field.name}
                  autoComplete="off"
                />
              </label>
              {field.error && (
                <div className="text-xs text-red-600 dark:text-red-400 mt-1">{field.error}</div>
              )}
            </div>
          );
        
        case 'select':
          return (
            <label key={fieldKey} className="block">
              <span className="text-xs text-gray-700 dark:text-gray-300 font-medium">{field.label || field.name}:</span>
              <select
                value={field.value || ''}
                onChange={field.onChange}
                className="w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none text-gray-900 dark:text-gray-100 text-xs rounded px-2 py-1 mt-1 transition-colors duration-200 cursor-pointer"
                aria-label={field.label || field.name}
              >
                {field.options?.map((option, optIndex) => (
                  <option key={optIndex} value={option.value || option} className="bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100">
                    {option.label || option}
                  </option>
                ))}
              </select>
            </label>
          );
        
        case 'textarea':
          return (
            <label key={fieldKey} className="block">
              <span className="text-xs text-gray-700 dark:text-gray-300 font-medium">{field.label || field.name}:</span>
              <textarea
                ref={field.ref}
                value={field.value || ''}
                onChange={field.onChange}
                onKeyDown={field.onKeyDown}
                className="w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none text-gray-900 dark:text-gray-100 text-xs rounded px-2 py-1 mt-1 transition-colors duration-200 resize-none placeholder-gray-400 dark:placeholder-gray-500"
                rows={field.rows || 2}
                placeholder={field.placeholder}
                aria-label={field.label || field.name}
              />
            </label>
          );
        
        case 'checkbox':
          return (
            <label key={fieldKey} className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={field.value || false}
                onChange={field.onChange}
                className="w-3 h-3 text-blue-600 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500 focus:ring-1"
                aria-label={field.label || field.name}
              />
              <span className="text-xs text-gray-700 dark:text-gray-300 font-medium">{field.label || field.name}</span>
            </label>
          );
        
        default:
          return null;
      }
    });
  };

  // Create inline styles for dynamic sizing
  const inlineStyles = {
    width: defaultStyling.width.includes('px') ? defaultStyling.width : undefined,
    height: defaultStyling.height.includes('px') ? defaultStyling.height : undefined,
    minWidth: defaultStyling.minWidth,
    maxWidth: defaultStyling.maxWidth,
    minHeight: defaultStyling.minHeight,
    maxHeight: defaultStyling.maxHeight
  };

  // Filter out undefined values
  const filteredStyles = Object.fromEntries(
    Object.entries(inlineStyles).filter(([_, value]) => value !== undefined)
  );

  // Use Tailwind classes for non-pixel values, inline styles for pixel values
  const classNames = [
    !defaultStyling.width.includes('px') ? defaultStyling.width : '',
    !defaultStyling.height.includes('px') ? defaultStyling.height : '',
    defaultStyling.className
  ].filter(Boolean).join(' ');

  return (
    <div 
      className={classNames}
      style={filteredStyles}
    >
      {/* Render input handles */}
      {renderInputHandles()}
      
      {/* Node header - clean and simple */}
      <div className="mb-2 pb-1 border-b border-gray-200 dark:border-gray-600">
        <span className="text-gray-800 dark:text-gray-200 font-medium text-sm">
          {title}
        </span>
      </div>
      
      {/* Custom content or form fields */}
      <div className="space-y-2">
        {renderFields()}
        {content && content}
      </div>
      
      {/* Render output handles */}
      {renderOutputHandles()}
    </div>
  );
};

export default BaseNode;