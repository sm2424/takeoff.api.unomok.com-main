import { useMutation } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';
import { toast } from '@/lib/toast';

interface ExportExcelPayload {
  takeoffId: string;
  measurementView: 'current-page' | 'aggregate';
  blueprintImageId?: string;
  projectName?: string;
  pageNumber?: number;
}

export const useExportToExcel = () => {
  return useMutation({
    mutationFn: async (payload: ExportExcelPayload) => {
      const response = await apiClient.post(
        `/export/takeoffs/${payload.takeoffId}/excel`,
        {
          measurementView: payload.measurementView,
          blueprintImageId: payload.blueprintImageId,
        },
        {
          responseType: 'blob',
          timeout: 30000, // 30 second timeout for large exports
        },
      );
      return {
        blob: response,
        projectName: payload.projectName,
        measurementView: payload.measurementView,
        pageNumber: payload.pageNumber,
      };
    },
    onSuccess: ({ blob, projectName, measurementView, pageNumber }) => {
      // Create and trigger download
      const url = URL.createObjectURL(blob as any);
      const a = document.createElement('a');
      a.href = url;

      // Generate filename based on measurement view
      // Sanitize project name for filename (remove/replace invalid characters)
      let filename = (projectName || 'takeoff_export')
        .replace(/[<>:"/\\|?*]/g, '_') // Replace invalid filename characters
        .replace(/\s+/g, '_') // Replace spaces with underscores
        .trim();
      if (measurementView === 'aggregate') {
        filename = `${filename}_takeoff_aggregate_summary`;
      } else if (measurementView === 'current-page' && pageNumber) {
        filename = `${filename}_takeoff_page${pageNumber}_summary`;
      } else {
        filename = `${filename}_summary`;
      }

      a.download = `${filename}.xlsx`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);

      toast.success('Excel file downloaded successfully');
    },
    onError: (error) => {
      console.error('Export error:', error);
      toast.error('Failed to export Excel file');
    },
  });
};
