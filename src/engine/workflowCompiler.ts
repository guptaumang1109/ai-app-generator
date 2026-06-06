import { AppConfig, ComponentConfig } from '@/types/metadata';

export function generateWorkflowLogic(config: AppConfig): string {
  const apiPath = `/api/${config.appName.toLowerCase().replace(/\s+/g, '-')}`;

  return `/**
 * Generated Frontend Workflow Logic
 * Hook this into your UI components to handle live data events.
 */

export const useAppWorkflows = () => {
  
  const handleSubmission = async (data: any) => {
    console.log("🚀 Workflow Triggered: Submitting data...");
    
    try {
      const response = await fetch('${apiPath}', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      
      if (result.success) {
        alert("✅ App Workflow Complete: Record Saved!");
      } else {
        throw new Error(result.error);
      }
    } catch (err) {
      console.error("❌ Workflow Error:", err);
      alert("Failed to execute workflow.");
    }
  };

  return {
    handleSubmission
  };
};`;
}