import { useState, useEffect, useCallback } from 'react';
import resultsService, { ResultImport, ImportHistory } from '../services/firebase/resultsService';

export const useResultsImport = () => {
  const [imports, setImports] = useState<ResultImport[]>([]);
  const [importHistory, setImportHistory] = useState<ImportHistory[]>([]);
  const [availableEvents, setAvailableEvents] = useState<{ value: string; label: string }[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [isUploading, setIsUploading] = useState<boolean>(false);

  // Fetch all imports
  const fetchImports = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await resultsService.getAllImports();
      setImports(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch imports');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch import history
  const fetchImportHistory = useCallback(async (eventId?: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await resultsService.getImportHistory(eventId);
      setImportHistory(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch import history');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch available events
  const fetchAvailableEvents = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await resultsService.getAvailableEvents();
      setAvailableEvents(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch available events');
    } finally {
      setLoading(false);
    }
  }, []);

  // Upload results file
  const uploadResultsFile = useCallback(async (eventId: string, file: File) => {
    try {
      setIsUploading(true);
      setUploadProgress(0);
      setError(null);
      
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);
      
      const newImport = await resultsService.uploadResultsFile(eventId, file);
      
      clearInterval(progressInterval);
      setUploadProgress(100);
      
      // Add to imports list
      setImports(prev => [newImport, ...prev]);
      
      // Refresh import history
      await fetchImportHistory(eventId);
      
      return newImport;
    } catch (err: any) {
      setError(err.message || 'Failed to upload results file');
      throw err;
    } finally {
      setIsUploading(false);
      setTimeout(() => setUploadProgress(0), 1000);
    }
  }, [fetchImportHistory]);

  // Get import status
  const getImportStatus = useCallback(async (importId: string) => {
    try {
      setError(null);
      const importStatus = await resultsService.getImportStatus(importId);
      
      if (importStatus) {
        // Update the import in the list
        setImports(prev => 
          prev.map(imp => 
            imp.id === importId ? importStatus : imp
          )
        );
      }
      
      return importStatus;
    } catch (err: any) {
      setError(err.message || 'Failed to get import status');
      throw err;
    }
  }, []);

  // Delete import
  const deleteImport = useCallback(async (importId: string) => {
    try {
      setLoading(true);
      setError(null);
      await resultsService.deleteImport(importId);
      
      // Remove from imports list
      setImports(prev => prev.filter(imp => imp.id !== importId));
      
      // Refresh import history
      await fetchImportHistory();
    } catch (err: any) {
      setError(err.message || 'Failed to delete import');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchImportHistory]);

  // Retry failed import
  const retryImport = useCallback(async (importId: string) => {
    try {
      setLoading(true);
      setError(null);
      const updatedImport = await resultsService.retryImport(importId);
      
      // Update the import in the list
      setImports(prev => 
        prev.map(imp => 
          imp.id === importId ? updatedImport : imp
        )
      );
      
      return updatedImport;
    } catch (err: any) {
      setError(err.message || 'Failed to retry import');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Get import statistics
  const getImportStatistics = useCallback(async () => {
    try {
      setError(null);
      const stats = await resultsService.getImportStatistics();
      return stats;
    } catch (err: any) {
      setError(err.message || 'Failed to get import statistics');
      throw err;
    }
  }, []);

  // Poll for import status updates
  const pollImportStatus = useCallback(async (importId: string, interval: number = 2000) => {
    const poll = async () => {
      try {
        const status = await getImportStatus(importId);
        
        if (status && (status.status === 'Processed' || status.status === 'Failed')) {
          // Stop polling when import is complete
          return;
        }
        
        // Continue polling
        setTimeout(poll, interval);
      } catch (error) {
        console.error('Error polling import status:', error);
      }
    };
    
    // Start polling
    setTimeout(poll, interval);
  }, [getImportStatus]);

  // Initialize data on mount
  useEffect(() => {
    fetchImports();
    fetchAvailableEvents();
    fetchImportHistory();
  }, [fetchImports, fetchAvailableEvents, fetchImportHistory]);

  // Filter imports by status
  const getImportsByStatus = useCallback((status: 'Processing' | 'Processed' | 'Failed') => {
    return imports.filter(imp => imp.status === status);
  }, [imports]);

  // Get processing imports
  const processingImports = getImportsByStatus('Processing');
  
  // Get processed imports
  const processedImports = getImportsByStatus('Processed');
  
  // Get failed imports
  const failedImports = getImportsByStatus('Failed');

  return {
    // Data
    imports,
    importHistory,
    availableEvents,
    processingImports,
    processedImports,
    failedImports,
    
    // Loading states
    loading,
    isUploading,
    uploadProgress,
    error,
    
    // Actions
    fetchImports,
    fetchImportHistory,
    fetchAvailableEvents,
    uploadResultsFile,
    getImportStatus,
    deleteImport,
    retryImport,
    getImportStatistics,
    pollImportStatus,
    
    // Utilities
    getImportsByStatus,
    
    // Clear error
    clearError: () => setError(null)
  };
};