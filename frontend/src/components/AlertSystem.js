// AlertSystem.js - User-friendly alert system for displaying validation results

import { useState, useEffect } from 'react';

/**
 * Alert component for displaying success and error messages
 */
export const Alert = ({ type, title, message, onClose, autoClose = true, duration = 5000 }) => {
  useEffect(() => {
    if (autoClose && onClose) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      
      return () => clearTimeout(timer);
    }
  }, [autoClose, duration, onClose]);

  const getAlertStyles = () => {
    switch (type) {
      case 'success':
        return {
          container: 'bg-green-50 border-green-200 text-green-800',
          icon: 'text-green-400',
          iconPath: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
        };
      case 'error':
        return {
          container: 'bg-red-50 border-red-200 text-red-800',
          icon: 'text-red-400',
          iconPath: 'M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z'
        };
      case 'warning':
        return {
          container: 'bg-yellow-50 border-yellow-200 text-yellow-800',
          icon: 'text-yellow-400',
          iconPath: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z'
        };
      default:
        return {
          container: 'bg-blue-50 border-blue-200 text-blue-800',
          icon: 'text-blue-400',
          iconPath: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
        };
    }
  };

  const styles = getAlertStyles();

  return (
    <div className={`border rounded-lg p-4 shadow-lg ${styles.container} animate-in slide-in-from-top-2 duration-300`}>
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <svg className={`h-5 w-5 ${styles.icon}`} fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d={styles.iconPath} clipRule="evenodd" />
          </svg>
        </div>
        <div className="ml-3 flex-1">
          {title && (
            <h3 className="text-sm font-medium mb-1">
              {title}
            </h3>
          )}
          <div className="text-sm">
            {message}
          </div>
        </div>
        {onClose && (
          <div className="ml-auto pl-3">
            <button
              onClick={onClose}
              className={`inline-flex rounded-md p-1.5 focus:outline-none focus:ring-2 focus:ring-offset-2 hover:bg-opacity-20 hover:bg-gray-600 ${styles.icon}`}
              aria-label="Close alert"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Alert container that manages multiple alerts
 */
export const AlertContainer = ({ alerts, onRemoveAlert }) => {
  if (!alerts || alerts.length === 0) {
    return null;
  }

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-md">
      {alerts.map((alert) => (
        <Alert
          key={alert.id}
          type={alert.type}
          title={alert.title}
          message={alert.message}
          onClose={() => onRemoveAlert(alert.id)}
          autoClose={alert.autoClose}
          duration={alert.duration}
        />
      ))}
    </div>
  );
};

/**
 * Hook for managing alerts
 */
export const useAlerts = () => {
  const [alerts, setAlerts] = useState([]);

  const addAlert = (alert) => {
    const id = Date.now() + Math.random();
    const newAlert = {
      id,
      autoClose: true,
      duration: 5000,
      ...alert
    };
    
    setAlerts(prev => [...prev, newAlert]);
    return id;
  };

  const removeAlert = (id) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  const clearAlerts = () => {
    setAlerts([]);
  };

  return {
    alerts,
    addAlert,
    removeAlert,
    clearAlerts
  };
};

/**
 * Format pipeline validation results for user display
 */
export const formatPipelineResult = (result) => {
  const { num_nodes, num_edges, is_dag } = result;
  
  const title = is_dag ? 'Pipeline Valid ✓' : 'Pipeline Invalid ✗';
  
  const details = [
    `Nodes: ${num_nodes}`,
    `Connections: ${num_edges}`,
    is_dag ? 'Structure: Valid (no cycles detected)' : 'Structure: Invalid (cycles detected)'
  ];
  
  const message = details.join(' • ');
  
  return {
    type: is_dag ? 'success' : 'error',
    title,
    message,
    autoClose: true,
    duration: is_dag ? 4000 : 8000 // Show errors longer
  };
};

/**
 * Format API errors for user display
 */
export const formatAPIError = (error) => {
  let title = 'Submission Failed';
  let message = 'An unexpected error occurred while submitting your pipeline.';
  
  if (error.name === 'APIError') {
    switch (error.status) {
      case 400:
        title = 'Invalid Pipeline';
        message = error.message || 'The pipeline data is invalid. Please check your nodes and connections.';
        break;
      case 408:
        title = 'Request Timeout';
        message = 'The request took too long to complete. Please try again.';
        break;
      case 500:
        title = 'Server Error';
        message = 'The server encountered an error. Please try again later.';
        break;
      default:
        title = 'Network Error';
        message = error.message || 'Failed to connect to the server. Please check your connection and try again.';
    }
  } else if (error.message) {
    message = error.message;
  }
  
  return {
    type: 'error',
    title,
    message,
    autoClose: true,
    duration: 8000
  };
};