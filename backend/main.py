from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Dict, Any
import logging

app = FastAPI()

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Pydantic models for request/response validation
class NodeData(BaseModel):
    id: str
    type: str
    position: Dict[str, float]
    data: Dict[str, Any]

class EdgeData(BaseModel):
    id: str
    source: str
    target: str
    sourceHandle: str = None
    targetHandle: str = None

class PipelineRequest(BaseModel):
    nodes: List[NodeData]
    edges: List[EdgeData]

class PipelineResponse(BaseModel):
    num_nodes: int
    num_edges: int
    is_dag: bool

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse', response_model=PipelineResponse)
def parse_pipeline(pipeline_data: PipelineRequest):
    try:
        logger.info(f"Received pipeline with {len(pipeline_data.nodes)} nodes and {len(pipeline_data.edges)} edges")
        
        # Validate input data structure
        if not isinstance(pipeline_data.nodes, list):
            raise HTTPException(
                status_code=400, 
                detail="Invalid pipeline data: 'nodes' must be a list"
            )
        
        if not isinstance(pipeline_data.edges, list):
            raise HTTPException(
                status_code=400, 
                detail="Invalid pipeline data: 'edges' must be a list"
            )
        
        # Validate node IDs are unique
        node_ids = [node.id for node in pipeline_data.nodes]
        if len(node_ids) != len(set(node_ids)):
            raise HTTPException(
                status_code=400,
                detail="Invalid pipeline data: duplicate node IDs found"
            )
        
        # Validate edges reference existing nodes
        valid_node_ids = set(node_ids)
        for edge in pipeline_data.edges:
            if edge.source not in valid_node_ids:
                raise HTTPException(
                    status_code=400,
                    detail=f"Invalid pipeline data: edge source '{edge.source}' references non-existent node"
                )
            if edge.target not in valid_node_ids:
                raise HTTPException(
                    status_code=400,
                    detail=f"Invalid pipeline data: edge target '{edge.target}' references non-existent node"
                )
        
        # Count nodes and edges
        num_nodes = len(pipeline_data.nodes)
        num_edges = len(pipeline_data.edges)
        
        # Validate DAG
        is_dag = validate_dag(pipeline_data.nodes, pipeline_data.edges)
        
        # Return response in required format: {num_nodes, num_edges, is_dag}
        response = PipelineResponse(
            num_nodes=num_nodes,
            num_edges=num_edges,
            is_dag=is_dag
        )
        
        logger.info(f"Pipeline validation complete: {response.dict()}")
        return response
        
    except HTTPException:
        # Re-raise HTTP exceptions with their original status codes
        raise
    except ValueError as e:
        logger.error(f"Validation error: {str(e)}")
        raise HTTPException(
            status_code=400, 
            detail=f"Invalid pipeline data: {str(e)}"
        )
    except Exception as e:
        logger.error(f"Unexpected error during pipeline validation: {str(e)}")
        raise HTTPException(
            status_code=500, 
            detail="Internal server error occurred during pipeline validation"
        )

def validate_dag(nodes: List[NodeData], edges: List[EdgeData]) -> bool:
    """
    Validate if the pipeline forms a Directed Acyclic Graph (DAG).
    Uses topological sorting with DFS to detect cycles.
    
    Args:
        nodes: List of node data objects
        edges: List of edge data objects
        
    Returns:
        bool: True if the graph is a DAG (no cycles), False otherwise
    """
    if not nodes:
        return True  # Empty graph is a DAG
    
    # Build adjacency list from edges
    adjacency_list = build_adjacency_list(nodes, edges)
    
    # Use DFS with color marking to detect cycles
    # White (0): unvisited, Gray (1): visiting, Black (2): visited
    color = {node.id: 0 for node in nodes}
    
    def has_cycle_dfs(node_id: str) -> bool:
        """DFS helper function to detect cycles"""
        if color[node_id] == 1:  # Gray - back edge found (cycle)
            return True
        if color[node_id] == 2:  # Black - already processed
            return False
            
        color[node_id] = 1  # Mark as gray (visiting)
        
        # Visit all neighbors
        for neighbor in adjacency_list.get(node_id, []):
            if has_cycle_dfs(neighbor):
                return True
                
        color[node_id] = 2  # Mark as black (visited)
        return False
    
    # Check for cycles starting from each unvisited node
    for node in nodes:
        if color[node.id] == 0:  # Unvisited
            if has_cycle_dfs(node.id):
                return False  # Cycle found - not a DAG
                
    return True  # No cycles found - is a DAG

def build_adjacency_list(nodes: List[NodeData], edges: List[EdgeData]) -> Dict[str, List[str]]:
    """
    Build adjacency list representation of the graph from nodes and edges.
    
    Args:
        nodes: List of node data objects
        edges: List of edge data objects
        
    Returns:
        Dict mapping node_id to list of connected node_ids
    """
    # Initialize adjacency list with all nodes
    adjacency_list = {node.id: [] for node in nodes}
    
    # Add edges to adjacency list
    for edge in edges:
        source = edge.source
        target = edge.target
        
        # Validate that source and target nodes exist
        if source in adjacency_list and target in adjacency_list:
            adjacency_list[source].append(target)
        else:
            logger.warning(f"Edge references non-existent node: {source} -> {target}")
    
    return adjacency_list
