// api.js - API service for pipeline submission

/**
 * Configuration for API requests
 */
const API_CONFIG = {
  baseURL: 'http://localhost:8000',
  timeout: 10000, // 10 seconds
  maxRetries: 3,
  retryDelay: 1000 // 1 second
};

/**
 * Custom error class for API-related errors
 */
class APIError extends Error {
  constructor(message, status, response) {
    super(message);
    this.name = 'APIError';
    this.status = status;
    this.response = response;
  }
}

/**
 * Sleep utility for retry delays
 */
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Fetch with timeout support
 */
const fetchWithTimeout = async (url, options = {}) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.timeout);
  
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error.name === 'AbortError') {
      throw new APIError('Request timeout', 408, null);
    }
    throw error;
  }
};

/**
 * Submit pipeline data to backend with retry logic and error handling
 * @param {Array} nodes - Array of node objects from ReactFlow
 * @param {Array} edges - Array of edge objects from ReactFlow
 * @returns {Promise<Object>} Response object with num_nodes, num_edges, is_dag
 */
export const submitPipeline = async (nodes, edges) => {
  // Validate input parameters
  if (!Array.isArray(nodes)) {
    throw new APIError('Invalid input: nodes must be an array', 400, null);
  }
  
  if (!Array.isArray(edges)) {
    throw new APIError('Invalid input: edges must be an array', 400, null);
  }

  const payload = {
    nodes: nodes.map(node => ({
      id: node.id,
      type: node.type,
      position: node.position,
      data: node.data
    })),
    edges: edges.map(edge => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      sourceHandle: edge.sourceHandle || null,
      targetHandle: edge.targetHandle || null
    }))
  };

  let lastError;
  
  // Retry logic
  for (let attempt = 1; attempt <= API_CONFIG.maxRetries; attempt++) {
    try {
      console.log(`Submitting pipeline (attempt ${attempt}/${API_CONFIG.maxRetries})...`);
      
      const response = await fetchWithTimeout(`${API_CONFIG.baseURL}/pipelines/parse`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      // Handle HTTP errors
      if (!response.ok) {
        let errorMessage = `HTTP ${response.status}: ${response.statusText}`;
        let errorDetails = null;
        
        try {
          const errorData = await response.json();
          if (errorData.detail) {
            errorMessage = errorData.detail;
            errorDetails = errorData;
          }
        } catch (parseError) {
          // If we can't parse the error response, use the status text
          console.warn('Failed to parse error response:', parseError);
        }
        
        throw new APIError(errorMessage, response.status, errorDetails);
      }

      // Parse successful response
      const data = await response.json();
      
      // Validate response structure
      if (typeof data.num_nodes !== 'number' || 
          typeof data.num_edges !== 'number' || 
          typeof data.is_dag !== 'boolean') {
        throw new APIError('Invalid response format from server', 500, data);
      }

      console.log('Pipeline submitted successfully:', data);
      return data;

    } catch (error) {
      lastError = error;
      
      // Don't retry for client errors (4xx) or validation errors
      if (error instanceof APIError && error.status >= 400 && error.status < 500) {
        console.error('Client error, not retrying:', error.message);
        throw error;
      }
      
      // Don't retry on the last attempt
      if (attempt === API_CONFIG.maxRetries) {
        console.error('Max retries reached, giving up');
        break;
      }
      
      // Log retry attempt
      console.warn(`Attempt ${attempt} failed:`, error.message);
      console.log(`Retrying in ${API_CONFIG.retryDelay}ms...`);
      
      // Wait before retrying
      await sleep(API_CONFIG.retryDelay * attempt); // Exponential backoff
    }
  }
  
  // If we get here, all retries failed
  throw lastError || new APIError('Unknown error occurred', 500, null);
};

/**
 * Check if the backend API is available
 * @returns {Promise<boolean>} True if API is available, false otherwise
 */
export const checkAPIHealth = async () => {
  try {
    const response = await fetchWithTimeout(`${API_CONFIG.baseURL}/`);
    return response.ok;
  } catch (error) {
    console.warn('API health check failed:', error.message);
    return false;
  }
};