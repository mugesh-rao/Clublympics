/**
 * API Services Index
 * Central export for all backend API integrations
 */

export { default as apiClient } from './apiClient';
export { default as certificateApi } from './certificateApi';
export { default as uploadApi } from './uploadApi';

export type { ApiResponse } from './apiClient';
export type { Certificate, CertificateGenerationRequest } from './certificateApi';
export type { 
  UploadParticipantsRequest, 
  UploadResultsRequest, 
  UploadResult 
} from './uploadApi';
