/**
 * Certificate API Service
 * Connects to backend certificate generation and download endpoints
 */

import apiClient, { ApiResponse } from './apiClient';

export interface CertificateGenerationRequest {
  athleteName: string;
  eventName: string;
  eventDate?: string;
  finishTime?: string;
  position?: number;
  category?: string;
  achievement?: string;
}

export interface Certificate {
  certificateId: string;
  athleteName: string;
  eventName: string;
  createdAt: string;
}

class CertificateApi {
  /**
   * Generate a new certificate
   */
  async generateCertificate(
    data: CertificateGenerationRequest
  ): Promise<ApiResponse<Certificate>> {
    return apiClient.post<Certificate>('/api/certificates/generate', data);
  }

  /**
   * Download certificate as PDF
   */
  async downloadPdf(certificateId: string): Promise<Blob | null> {
    return apiClient.downloadFile(`/api/certificates/${certificateId}/pdf`);
  }

  /**
   * Download certificate as PNG
   */
  async downloadPng(certificateId: string): Promise<Blob | null> {
    return apiClient.downloadFile(`/api/certificates/${certificateId}/png`);
  }

  /**
   * Get athlete's certificates
   */
  async getAthleteCertificates(athleteId: string): Promise<ApiResponse<Certificate[]>> {
    return apiClient.get<Certificate[]>(`/api/athlete/${athleteId}/certificates`);
  }
}

export default new CertificateApi();
