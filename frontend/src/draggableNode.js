// draggableNode.js

export const DraggableNode = ({ type, label }) => {
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };
  
    return (
      <div
        className={`${type} cursor-grab active:cursor-grabbing px-3 py-1.5 flex items-center rounded-md bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 justify-center hover:bg-gray-200 dark:hover:bg-gray-600 hover:border-gray-400 dark:hover:border-gray-500 focus:bg-gray-200 dark:focus:bg-gray-600 focus:border-gray-400 dark:focus:border-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all duration-200 shadow-sm`}
        onDragStart={(event) => onDragStart(event, type)}
        draggable
        tabIndex={0}
        role="button"
        aria-label={`Drag to add ${label} node to pipeline`}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            // Could trigger a different action for keyboard users
          }
        }}
      >
          <span className="text-gray-700 dark:text-gray-300 font-medium text-sm pointer-events-none">{label}</span>
      </div>
    );
  };
  