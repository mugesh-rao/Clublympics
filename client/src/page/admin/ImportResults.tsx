import { useState } from 'react';
import { Upload, FileText, Check, AlertCircle, Download } from 'lucide-react';
import { AdminLayout } from '../../components/Layout/AdminLayout';
import { DataTable } from '../../components/admin/DataTable';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Select } from '../../components/ui/select';
import { toast } from '../../components/ui/toaster';
import { uploadApi } from '../../services/api';

const ImportResults = () => {
  const [uploaded, setUploaded] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadResult, setUploadResult] = useState<any>(null);
  const [eventName, setEventName] = useState('');
  const [eventDate, setEventDate] = useState('');

  const events = [
    { value: '1', label: 'Delhi Championship - Dec 15, 2025' },
    { value: '2', label: 'Mumbai Circuit - Jan 5, 2026' },
    { value: '3', label: 'Bangalore Finals - Feb 20, 2026' },
  ];

  const recentImports = [
    { date: '2025-11-03', event: 'Delhi Practice Run', file: 'results_delhi.csv', status: 'Processed', records: 150 },
    { date: '2025-11-02', event: 'Mumbai Qualifier', file: 'results_mumbai.xlsx', status: 'Processed', records: 200 },
    { date: '2025-11-01', event: 'Bangalore Test', file: 'results_bang.pdf', status: 'Failed', records: 0 },
  ];

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;

    if (!selectedEvent) {
      toast.error('Event Required', 'Please select an event before uploading');
      return;
    }

    const file = e.target.files[0];
    setIsUploading(true);
    setUploadResult(null);

    try {
      const response = await uploadApi.uploadResults({
        file,
        eventId: selectedEvent,
        eventName: eventName || 'Race Event',
        eventDate: eventDate || new Date().toLocaleDateString(),
      });

      if (response.success && response.data) {
        setUploaded(true);
        setUploadResult(response.data);
        toast.success('Upload Successful', 
          `Processed ${response.data.success} results successfully. ${response.data.clubScores?.length || 0} clubs scored.`
        );
        setTimeout(() => setUploaded(false), 5000);
      } else {
        toast.error('Upload Failed', response.error || 'Failed to process results');
      }
    } catch (error: any) {
      console.error('Upload error:', error);
      toast.error('Upload Failed', error.message || 'Network error. Please try again.');
    } finally {
      setIsUploading(false);
      // Reset file input
      e.target.value = '';
    }
  };

  const handleDownloadTemplate = async () => {
    try {
      const blob = await uploadApi.downloadTemplate();
      
      if (!blob) throw new Error('Failed to download template');
      
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'participants-template.xlsx';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      toast.success('Template Downloaded', 'Excel template downloaded successfully');
    } catch (error: any) {
      toast.error('Download Failed', error.message || 'Failed to download template');
    }
  };

  const columns = [
    { header: 'Import Date', accessor: 'date' },
    { header: 'Event', accessor: 'event' },
    { header: 'File Name', accessor: 'file' },
    {
      header: 'Status',
      accessor: 'status',
      render: (value: string) => (
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
          value === 'Processed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          {value}
        </span>
      ),
    },
    { header: 'Records', accessor: 'records' },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-medium text-black text-[32px] tracking-[-0.80px] mb-2">
            Import Results
          </h1>
          <p className="font-medium text-black text-base tracking-[-0.28px] opacity-60">
            Upload race results from CSV, Excel, or PDF files
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* File Upload */}
          <Card className="bg-white rounded-3xl border border-solid border-[#e8e8e8]">
            <CardContent className="p-8">
              <h2 className="font-medium text-black text-xl tracking-[-0.32px] mb-6">
                Upload Results File
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                    Select Event *
                  </label>
                  <Select value={selectedEvent} onChange={(e) => setSelectedEvent(e.target.value)}>
                    <option value="">Choose an event...</option>
                    {events.map((event) => (
                      <option key={event.value} value={event.value}>{event.label}</option>
                    ))}
                  </Select>
                </div>

                <div>
                  <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                    Event Name
                  </label>
                  <input
                    type="text"
                    value={eventName}
                    onChange={(e) => setEventName(e.target.value)}
                    placeholder="Enter event name"
                    className="w-full px-4 py-2 rounded-2xl border border-[#e8e8e8] focus:border-[#144796] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                    Event Date
                  </label>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-4 py-2 rounded-2xl border border-[#e8e8e8] focus:border-[#144796] focus:outline-none"
                  />
                </div>

                <div className="border-2 border-dashed border-[#e8e8e8] rounded-3xl p-12 text-center hover:border-[#144796] transition-colors">
                  <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p className="font-medium text-black text-base tracking-[-0.28px] mb-2">
                    {isUploading ? 'Uploading...' : 'Drag & drop or click to upload'}
                  </p>
                  <p className="font-medium text-black text-sm tracking-[-0.24px] opacity-50 mb-4">
                    Supported: CSV, XLSX, XLS (Max 10MB)
                  </p>
                  <input
                    type="file"
                    accept=".csv,.xlsx,.xls"
                    onChange={handleFileUpload}
                    disabled={isUploading}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload">
                    <span className={`inline-flex items-center justify-center h-10 px-6 bg-[#144796] text-white rounded-[20px] font-medium text-base tracking-[-0.28px] hover:bg-[#144796]/90 cursor-pointer transition-colors ${
                      isUploading ? 'opacity-50 cursor-not-allowed' : ''
                    }`}>
                      {isUploading ? 'Processing...' : 'Choose File'}
                    </span>
                  </label>
                </div>

                {uploaded && uploadResult && (
                  <div className="bg-green-50 border border-green-200 rounded-2xl p-4 space-y-2">
                    <div className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-green-600" />
                      <p className="font-medium text-green-700 text-sm tracking-[-0.24px]">
                        Results processed successfully!
                      </p>
                    </div>
                    <div className="text-sm text-green-700 pl-8">
                      <p>✓ Total: {uploadResult.total} records</p>
                      <p>✓ Success: {uploadResult.success} results</p>
                      {uploadResult.failed > 0 && (
                        <p className="text-orange-700">⚠ Failed: {uploadResult.failed} records</p>
                      )}
                      {uploadResult.clubScores && uploadResult.clubScores.length > 0 && (
                        <p>✓ Club Scores: {uploadResult.clubScores.length} clubs updated</p>
                      )}
                    </div>
                    {uploadResult.errors && uploadResult.errors.length > 0 && (
                      <details className="text-xs text-orange-700 pl-8">
                        <summary className="cursor-pointer">View Errors</summary>
                        <ul className="mt-2 space-y-1">
                          {uploadResult.errors.slice(0, 5).map((err: any, idx: number) => (
                            <li key={idx}>{err.row ? `Row ${err.row}: ` : ''}{err.error}</li>
                          ))}
                        </ul>
                      </details>
                    )}
                  </div>
                )}

                <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
                  <p className="font-medium text-blue-900 text-xs tracking-[-0.24px] mb-2">
                    <strong>File Format Requirements:</strong>
                  </p>
                  <ul className="text-xs text-blue-800 space-y-1 ml-4 list-disc">
                    <li>Athlete Name / Name (required)</li>
                    <li>Finish Time / Time (required, format: HH:MM:SS or MM:SS)</li>
                    <li>Position / Rank (optional)</li>
                    <li>Club / Club Name (optional)</li>
                    <li>Gender / Category (optional)</li>
                    <li>Bib Number (optional)</li>
                  </ul>
                  <Button
                    onClick={handleDownloadTemplate}
                    className="mt-3 w-full bg-blue-600 text-white rounded-[16px] h-9 hover:bg-blue-700"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Template
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Manual Entry */}
          <Card className="bg-white rounded-3xl border border-solid border-[#e8e8e8]">
            <CardContent className="p-8">
              <h2 className="font-medium text-black text-xl tracking-[-0.32px] mb-6">
                Manual Entry (Coming Soon)
              </h2>
              <div className="bg-[#f9f9f9] rounded-2xl p-12 text-center">
                <FileText className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p className="font-medium text-black text-base tracking-[-0.28px] opacity-60">
                  Manual data entry grid will be available in the next update
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Imports */}
        <div>
          <h2 className="font-medium text-black text-xl tracking-[-0.32px] mb-4">
            Recent Imports
          </h2>
          <DataTable columns={columns} data={recentImports} />
        </div>
      </div>
    </AdminLayout>
  );
};

export default ImportResults;
