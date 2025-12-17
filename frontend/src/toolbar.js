// toolbar.js

import { DraggableNode } from './draggableNode';
import { useTheme } from './contexts/ThemeContext';

export const PipelineToolbar = () => {
    const { isDark, toggleTheme } = useTheme();

    return (
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
            {/* Top navigation bar */}
            <div className="px-4 py-2 border-b border-gray-100 dark:border-gray-700">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Pipeline Builder</h1>
                    </div>
                    <div className="flex items-center space-x-2">
                        <button 
                            onClick={toggleTheme}
                            className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                            aria-label="Toggle theme"
                        >
                            {isDark ? (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            ) : (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                </svg>
                            )}
                        </button>
                        <button className="px-3 py-1 text-sm bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600 text-white rounded transition-colors">
                            Run
                        </button>
                    </div>
                </div>
            </div>
            
            {/* Node categories */}
            <div className="px-4 py-3">
                <div className="flex items-center space-x-8">
                    {/* Basic nodes */}
                    <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Basic:</span>
                        <DraggableNode type='customInput' label='Input' />
                        <DraggableNode type='customOutput' label='Output' />
                        <DraggableNode type='text' label='Text' />
                    </div>
                    
                    {/* AI nodes */}
                    <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">AI:</span>
                        <DraggableNode type='llm' label='LLM' />
                    </div>
                    
                    {/* Data nodes */}
                    <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Data:</span>
                        <DraggableNode type='database' label='Database' />
                        <DraggableNode type='api' label='API' />
                        <DraggableNode type='transform' label='Transform' />
                        <DraggableNode type='filter' label='Filter' />
                        <DraggableNode type='merge' label='Merge' />
                    </div>
                    
                    {/* Generated nodes */}
                    <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Advanced:</span>
                        <DraggableNode type='email' label='Email' />
                        <DraggableNode type='timer' label='Timer' />
                        <DraggableNode type='math' label='Math' />
                        <DraggableNode type='webhook' label='Webhook' />
                        <DraggableNode type='conditional' label='Conditional' />
                    </div>
                </div>
            </div>
        </div>
    );
};
