# VectorShift Frontend Assessment Design

## Overview

This design document outlines the architecture and implementation approach for enhancing the VectorShift pipeline builder. The solution focuses on creating a scalable node abstraction system, implementing modern Tailwind CSS styling, adding dynamic text functionality, and integrating with the FastAPI backend.

## Architecture

### Component Hierarchy
```
App
├── PipelineToolbar (Enhanced with new nodes)
├── PipelineUI (Styled with Tailwind)
└── SubmitButton (Enhanced with backend integration)
```

### Node System Architecture
```
BaseNode (Abstract Component)
├── InputNode (Refactored)
├── OutputNode (Refactored) 
├── LLMNode (Refactored)
├── TextNode (Enhanced with dynamic sizing)
└── New Nodes
    ├── DatabaseNode
    ├── APINode
    ├── TransformNode
    ├── FilterNode
    └── MergeNode
```

## Components and Interfaces

### BaseNode Component

**Purpose**: Provide a reusable abstraction for all node types

**Configuration Interface**:
```javascript
const nodeConfig = {
  title: string,
  content: ReactNode,
  handles: {
    inputs: [{ id: string, position: 'top' | 'left' | 'bottom', style?: object }],
    outputs: [{ id: string, position: 'right' | 'bottom', style?: object }]
  },
  styling: {
    width?: number,
    height?: number,
    className?: string,
    gradient?: string
  },
  fields?: [{ 
    type: 'input' | 'select' | 'textarea',
    name: string,
    value: any,
    onChange: function,
    options?: array
  }]
}
```

**Implementation Strategy**:
- Create a higher-order component that accepts configuration
- Handle common state management (field values, validation)
- Provide consistent styling and layout
- Support dynamic handle creation for TextNode variables

### Enhanced TextNode

**Dynamic Sizing Logic**:
- Use `useEffect` to monitor text content changes
- Calculate required dimensions based on content length and line breaks
- Apply smooth CSS transitions for size changes
- Maintain minimum and maximum size constraints

**Variable Detection System**:
```javascript
const variableRegex = /\{\{([a-zA-Z_$][a-zA-Z0-9_$]*)\}\}/g;

const parseVariables = (text) => {
  const matches = [...text.matchAll(variableRegex)];
  return matches.map(match => match[1]);
};
```

**Dynamic Handle Creation**:
- Parse text content on every change
- Compare current variables with previous state
- Add/remove handles based on variable differences
- Position handles evenly on the left side

### Styling System

**Tailwind Configuration**:
```javascript
// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        'vectorshift': {
          primary: '#8B5CF6',
          secondary: '#A855F7',
          dark: '#1E1B4B',
          accent: '#3B82F6'
        }
      },
      backgroundImage: {
        'gradient-vectorshift': 'linear-gradient(135deg, #8B5CF6 0%, #3B82F7 100%)',
        'node-gradient': 'linear-gradient(135deg, #1E1B4B 0%, #312E81 100%)'
      }
    }
  }
}
```

**Node Styling Classes**:
- Base node: `bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-600 rounded-lg shadow-lg`
- Hover effects: `hover:shadow-xl transition-all duration-200`
- Text styling: `text-white font-medium`
- Input fields: `bg-slate-700 border-slate-500 text-white rounded px-2 py-1`

### Backend Integration

**Frontend API Service**:
```javascript
const submitPipeline = async (nodes, edges) => {
  const response = await fetch('/pipelines/parse', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nodes, edges })
  });
  return response.json();
};
```

**Backend Endpoint Enhancement**:
```python
@app.post('/pipelines/parse')
def parse_pipeline(pipeline_data: dict):
    nodes = pipeline_data.get('nodes', [])
    edges = pipeline_data.get('edges', [])
    
    num_nodes = len(nodes)
    num_edges = len(edges)
    is_dag = validate_dag(nodes, edges)
    
    return {
        'num_nodes': num_nodes,
        'num_edges': num_edges,
        'is_dag': is_dag
    }
```

**DAG Validation Algorithm**:
- Use topological sorting to detect cycles
- Build adjacency list from edges
- Perform depth-first search with color marking
- Return false if back edge is found

## Data Models

### Node Data Structure
```javascript
const nodeData = {
  id: string,
  type: string,
  position: { x: number, y: number },
  data: {
    nodeType: string,
    fields: object,
    config: nodeConfig
  }
}
```

### Store Enhancement
```javascript
// Add to existing Zustand store
const useStore = create((set, get) => ({
  // ... existing state
  
  // New methods for enhanced functionality
  updateNodeSize: (nodeId, width, height) => { /* ... */ },
  addNodeHandle: (nodeId, handleConfig) => { /* ... */ },
  removeNodeHandle: (nodeId, handleId) => { /* ... */ },
  submitPipeline: async () => { /* ... */ }
}));
```

## Error Handling

### Frontend Error Handling
- Network request failures with user-friendly messages
- Invalid variable name detection with inline validation
- Node configuration validation before rendering
- Graceful fallbacks for missing node types

### Backend Error Handling
- Input validation for pipeline data
- Proper HTTP status codes for different error types
- Detailed error messages for debugging
- Timeout handling for long-running DAG validation

## Testing Strategy

### Unit Tests
- BaseNode configuration parsing
- Variable detection regex functionality
- DAG validation algorithm
- Store state management methods

### Integration Tests
- Node creation and interaction flow
- Backend API communication
- Dynamic handle creation/removal
- Pipeline submission and response handling

### Visual Testing
- Node styling consistency across types
- Responsive design behavior
- Animation and transition smoothness
- Cross-browser compatibility

## Performance Considerations

### Frontend Optimization
- Memoize expensive calculations (variable parsing, DAG validation)
- Use React.memo for node components to prevent unnecessary re-renders
- Debounce text input changes to reduce handle updates
- Lazy load node types to reduce initial bundle size

### Backend Optimization
- Cache DAG validation results for identical pipelines
- Implement request timeout limits
- Use efficient graph algorithms for large pipelines
- Add request rate limiting for production use

## Implementation Phases

### Phase 1: Foundation (Day 1 Morning)
- Install and configure Tailwind CSS
- Create BaseNode abstraction
- Refactor existing nodes to use BaseNode

### Phase 2: New Nodes (Day 1 Afternoon)
- Implement 5 new node types using BaseNode
- Add new nodes to toolbar
- Test node creation and basic functionality

### Phase 3: Enhanced TextNode (Day 2 Morning)
- Implement dynamic sizing
- Add variable detection system
- Create dynamic handle management

### Phase 4: Styling (Day 2 Afternoon)
- Apply VectorShift-inspired design
- Add animations and transitions
- Ensure responsive design

### Phase 5: Backend Integration (Day 3)
- Enhance FastAPI endpoint
- Implement frontend submission
- Add user feedback system
- Final testing and polish