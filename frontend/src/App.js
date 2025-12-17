import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { AlertContainer, useAlerts, formatPipelineResult, formatAPIError } from './components/AlertSystem';
import { ThemeProvider } from './contexts/ThemeContext';

function App() {
  const { alerts, addAlert, removeAlert } = useAlerts();

  const handleSubmitResult = (result) => {
    const alertData = formatPipelineResult(result);
    addAlert(alertData);
  };

  const handleSubmitError = (error) => {
    const alertData = formatAPIError(error);
    addAlert(alertData);
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
        <PipelineToolbar />
        <PipelineUI />
        <SubmitButton 
          onResult={handleSubmitResult}
          onError={handleSubmitError}
        />
        <AlertContainer 
          alerts={alerts}
          onRemoveAlert={removeAlert}
        />
      </div>
    </ThemeProvider>
  );
}

export default App;
