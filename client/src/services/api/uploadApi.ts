/**
 * Upload API Service
 * Handles file uploads for participants and results
 */

import apiClient, { ApiResponse } from './apiClient';

export interface UploadParticipantsRequest {
  file: File;
  eventId?: string;
  eventName?: string;
  eventDate?: string;
  eventTime?: string;
  eventVenue?: string;
  eventCity?: string;
}

export interface UploadResultsRequest {
  file: File;
  eventId: string;
  eventName?: string;
  eventDate?: string;
}

export interface UploadResult {
  total: number;
  success: number;
  failed: number;
  errors?: Array<{ row?: number; error: string }>;
  created?: Array<{ email: string; name: string; userId: string }>;
  processed?: Array<{ athleteName: string; finishTime: string; position: number; resultId: string }>;
  clubScores?: Array<{
    clubName: string;
    rank: number;
    points: number;
    athleteCount: number;
    averageTime: number;
  }>;
}

class UploadApi {
  /**
   * Upload participants Excel/CSV file
   */
  async uploadParticipants(
    request: UploadParticipantsRequest
  ): Promise<ApiResponse<UploadResult>> {
    const formData = new FormData();
    formData.append('file', request.file);
    
    if (request.eventId) formData.append('eventId', request.eventId);
    if (request.eventName) formData.append('eventName', request.eventName);
    if (request.eventDate) formData.append('eventDate', request.eventDate);
    if (request.eventTime) formData.append('eventTime', request.eventTime);
    if (request.eventVenue) formData.append('eventVenue', request.eventVenue);
    if (request.eventCity) formData.append('eventCity', request.eventCity);

    return apiClient.uploadFile<UploadResult>('/api/upload/participants', formData);
  }

  /**
   * Upload results Excel/CSV file
   */
  async uploadResults(
    request: UploadResultsRequest
  ): Promise<ApiResponse<UploadResult>> {
    const formData = new FormData();
    formData.append('file', request.file);
    formData.append('eventId', request.eventId);
    
    if (request.eventName) formData.append('eventName', request.eventName);
    if (request.eventDate) formData.append('eventDate', request.eventDate);

    return apiClient.uploadFile<UploadResult>('/api/upload/results', formData);
  }

  /**
   * Download Excel template for participants
   */
  async downloadTemplate(): Promise<Blob | null> {
    return apiClient.downloadFile('/api/upload/template');
  }
}

export default new UploadApi();
