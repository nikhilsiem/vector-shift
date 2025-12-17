// submit.js

import { useState } from 'react';
import { useStore } from './store';
import { submitPipeline } from './services/api';

export const SubmitButton = ({ onResult, onError }) => {
    const [isLoading, setIsLoading] = useState(false);
    const { nodes, edges } = useStore();

    const handleSubmit = async () => {
        // Prevent multiple simultaneous submissions
        if (isLoading) {
            return;
        }

        // Validate that there are nodes to submit
        if (!nodes || nodes.length === 0) {
            const error = new Error('Cannot submit empty pipeline. Please add some nodes first.');
            if (onError) {
                onError(error);
            }
            return;
        }

        setIsLoading(true);

        try {
            console.log('Submitting pipeline with', nodes.length, 'nodes and', edges.length, 'edges');
            
            // Submit pipeline to backend
            const result = await submitPipeline(nodes, edges);
            
            console.log('Pipeline submission successful:', result);
            
            // Call success callback if provided
            if (onResult) {
                onResult(result);
            }
            
        } catch (error) {
            console.error('Pipeline submission failed:', error);
            
            // Call error callback if provided
            if (onError) {
                onError(error);
            }
            
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed bottom-8 right-8 z-10">
            <button 
                type="button"
                onClick={handleSubmit}
                disabled={isLoading || !nodes || nodes.length === 0}
                className={`
                    relative overflow-hidden font-semibold px-8 py-4 rounded-xl shadow-lg border transition-all duration-300 ease-out
                    ${isLoading 
                        ? 'bg-gray-600 dark:bg-gray-700 border-gray-500 dark:border-gray-600 cursor-not-allowed text-white' 
                        : nodes && nodes.length > 0
                            ? 'bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600 text-white border-blue-500 dark:border-blue-600 hover:shadow-xl focus:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-500/40 hover:scale-105 focus:scale-105 active:scale-100'
                            : 'bg-gray-400 dark:bg-gray-600 border-gray-400 dark:border-gray-600 text-gray-600 dark:text-gray-400 cursor-not-allowed'
                    }
                `}
                aria-label={isLoading ? "Submitting pipeline..." : "Submit the current pipeline for validation"}
            >
                {isLoading && (
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-600 to-gray-700 flex items-center justify-center">
                        <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            <span>Submitting...</span>
                        </div>
                    </div>
                )}
                <span className={isLoading ? 'invisible' : 'visible'}>
                    Submit Pipeline
                </span>
            </button>
        </div>
    );
}
