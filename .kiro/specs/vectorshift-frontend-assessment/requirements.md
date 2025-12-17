# VectorShift Frontend Assessment Requirements

## Introduction

This document outlines the requirements for completing the VectorShift frontend technical assessment. The project involves enhancing a React-based pipeline builder with node abstraction, modern styling, dynamic text functionality, and backend integration.

## Glossary

- **Pipeline_Builder**: The main React application that allows users to create visual workflows
- **Node_System**: Individual components that can be connected to form workflows
- **BaseNode**: Abstract component that provides common functionality for all node types
- **Handle_System**: Connection points on nodes that allow data flow between components
- **Variable_Detection**: System that parses text input for JavaScript variable patterns
- **DAG_Validator**: Backend service that validates if a pipeline forms a directed acyclic graph

## Requirements

### Requirement 1: Node Abstraction System

**User Story:** As a developer, I want a reusable node abstraction system, so that I can quickly create new node types without duplicating code.

#### Acceptance Criteria

1. THE Pipeline_Builder SHALL provide a BaseNode component that encapsulates common node functionality
2. WHEN a developer creates a new node type, THE BaseNode SHALL accept configuration objects for handles, content, and styling
3. THE BaseNode SHALL support dynamic handle positioning and styling through configuration
4. THE Pipeline_Builder SHALL demonstrate the abstraction by implementing five new node types using the BaseNode
5. THE BaseNode SHALL maintain backward compatibility with existing InputNode, OutputNode, LLMNode, and TextNode components

### Requirement 2: Modern UI Styling

**User Story:** As a user, I want a visually appealing and professional interface, so that the application feels modern and trustworthy.

#### Acceptance Criteria

1. THE Pipeline_Builder SHALL implement Tailwind CSS for all styling
2. THE Pipeline_Builder SHALL use a purple gradient theme inspired by VectorShift's design
3. THE Pipeline_Builder SHALL apply consistent styling across all node types
4. THE Pipeline_Builder SHALL include smooth animations and transitions for user interactions
5. THE Pipeline_Builder SHALL maintain responsive design principles for different screen sizes

### Requirement 3: Dynamic Text Node Functionality

**User Story:** As a user, I want the text node to adapt to my input and support variables, so that I can create more flexible and visible text content.

#### Acceptance Criteria

1. WHEN a user types in the text input, THE TextNode SHALL automatically resize its width and height to accommodate the content
2. WHEN a user enters a valid JavaScript identifier surrounded by double curly brackets, THE TextNode SHALL create a new Handle on the left side
3. THE Variable_Detection SHALL validate variable names using strict JavaScript identifier rules
4. THE TextNode SHALL dynamically update handles when variables are added or removed from the text
5. THE TextNode SHALL maintain proper handle positioning when multiple variables are present

### Requirement 4: Backend Integration

**User Story:** As a user, I want to submit my pipeline and receive validation feedback, so that I can ensure my workflow is properly structured.

#### Acceptance Criteria

1. WHEN a user clicks the submit button, THE Pipeline_Builder SHALL send the current nodes and edges to the backend
2. THE DAG_Validator SHALL calculate the number of nodes and edges in the submitted pipeline
3. THE DAG_Validator SHALL determine if the pipeline forms a directed acyclic graph
4. THE DAG_Validator SHALL return a response in the format: {num_nodes: int, num_edges: int, is_dag: bool}
5. WHEN the frontend receives the backend response, THE Pipeline_Builder SHALL display an alert with the validation results in a user-friendly format

### Requirement 5: Code Quality and Maintainability

**User Story:** As a developer, I want clean and maintainable code, so that the project can be easily extended and debugged.

#### Acceptance Criteria

1. THE Pipeline_Builder SHALL follow React best practices for component structure and state management
2. THE Pipeline_Builder SHALL include proper error handling for backend communication
3. THE Pipeline_Builder SHALL maintain the existing Zustand store pattern for state management
4. THE Pipeline_Builder SHALL include appropriate code comments and documentation
5. THE Pipeline_Builder SHALL ensure all new components integrate seamlessly with the existing ReactFlow implementation