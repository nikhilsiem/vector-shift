// store.js

import { create } from "zustand";
import {
    addEdge,
    applyNodeChanges,
    applyEdgeChanges,
    MarkerType,
  } from 'reactflow';

export const useStore = create((set, get) => ({
    nodes: [],
    edges: [],
    getNodeID: (type) => {
        const newIDs = {...get().nodeIDs};
        if (newIDs[type] === undefined) {
            newIDs[type] = 0;
        }
        newIDs[type] += 1;
        set({nodeIDs: newIDs});
        return `${type}-${newIDs[type]}`;
    },
    addNode: (node) => {
        set({
            nodes: [...get().nodes, node]
        });
    },
    onNodesChange: (changes) => {
      set({
        nodes: applyNodeChanges(changes, get().nodes),
      });
    },
    onEdgesChange: (changes) => {
      set({
        edges: applyEdgeChanges(changes, get().edges),
      });
    },
    onConnect: (connection) => {
      set({
        edges: addEdge({...connection, type: 'smoothstep', animated: true, markerEnd: {type: MarkerType.Arrow, height: '20px', width: '20px'}}, get().edges),
      });
    },
    updateNodeField: (nodeId, fieldName, fieldValue) => {
      set({
        nodes: get().nodes.map((node) => {
          if (node.id === nodeId) {
            node.data = { ...node.data, [fieldName]: fieldValue };
          }
  
          return node;
        }),
      });
    },
    updateNodeHandles: (nodeId, newHandles) => {
      set({
        nodes: get().nodes.map((node) => {
          if (node.id === nodeId) {
            return {
              ...node,
              data: {
                ...node.data,
                dynamicHandles: newHandles
              }
            };
          }
          return node;
        }),
      });
    },
    addNodeHandle: (nodeId, handleConfig) => {
      set({
        nodes: get().nodes.map((node) => {
          if (node.id === nodeId) {
            const currentHandles = node.data.dynamicHandles || { inputs: [], outputs: [] };
            return {
              ...node,
              data: {
                ...node.data,
                dynamicHandles: {
                  ...currentHandles,
                  inputs: [...currentHandles.inputs, handleConfig]
                }
              }
            };
          }
          return node;
        }),
      });
    },
    removeNodeHandle: (nodeId, handleId) => {
      set({
        nodes: get().nodes.map((node) => {
          if (node.id === nodeId) {
            const currentHandles = node.data.dynamicHandles || { inputs: [], outputs: [] };
            return {
              ...node,
              data: {
                ...node.data,
                dynamicHandles: {
                  ...currentHandles,
                  inputs: currentHandles.inputs.filter(handle => handle.id !== handleId)
                }
              }
            };
          }
          return node;
        }),
      });
    },
  }));
