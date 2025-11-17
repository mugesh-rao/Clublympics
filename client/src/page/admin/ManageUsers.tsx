import { useEffect, useMemo, useState } from 'react';
import { AdminLayout } from '../../components/Layout/AdminLayout';
import { DataTable } from '../../components/admin/DataTable';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Eye, Ban, CheckCircle, Upload, Download } from 'lucide-react';
import athleteService, { AthleteProfile } from '../../services/firebase/athleteService';
import clubService, { Club } from '../../services/firebase/clubService';
import { toast } from '../../components/ui/toaster';
import { uploadApi } from '../../services/api';

const ManageUsers = () => {
  const [activeTab, setActiveTab] = useState<'athletes' | 'clubs'>('athletes');
  const [athletes, setAthletes] = useState<AthleteProfile[]>([]);
  const [clubs, setClubs] = useState<Club[]>([]);
  const [loadingAthletes, setLoadingAthletes] = useState(true);
  const [loadingClubs, setLoadingClubs] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [showUploadCard, setShowUploadCard] = useState(false);

  const loadAthletes = async () => {
    setLoadingAthletes(true);
    try {
      const data = await athleteService.listAthletes();
      setAthletes(data);
    } catch (error: any) {
      toast.error('Failed to load athletes', error?.message || 'Please try again later.');
    } finally {
      setLoadingAthletes(false);
    }
  };

  const loadClubs = async () => {
    setLoadingClubs(true);
    try {
      const data = await clubService.listClubs();
      setClubs(data);
    } catch (error: any) {
      toast.error('Failed to load clubs', error?.message || 'Please try again later.');
    } finally {
      setLoadingClubs(false);
    }
  };

  useEffect(() => {
    loadAthletes();
    loadClubs();
  }, []);

  const handleParticipantUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;

    const file = e.target.files[0];
    setIsUploading(true);

    try {
      const response = await uploadApi.uploadParticipants({
        file,
      });

      if (response.success && response.data) {
        toast.success('Upload Successful', 
          `Created ${response.data.success} user profiles. ${response.data.failed} failed.`
        );
        // Reload athletes
        loadAthletes();
        setShowUploadCard(false);
      } else {
        toast.error('Upload Failed', response.error || 'Failed to process file');
      }
    } catch (error: any) {
      console.error('Upload error:', error);
      toast.error('Upload Failed', error.message || 'Network error. Please try again.');
    } finally {
      setIsUploading(false);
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

  const athleteColumns = useMemo(() => {
    const formatDate = (value?: unknown) => {
      if (!value) return '—';
      const date = value instanceof Date ? value : new Date(value as string);
      return Number.isNaN(date.getTime()) ? '—' : date.toLocaleDateString();
    };
    return [
      { header: 'Name', accessor: 'name' },
      { header: 'Email', accessor: 'email' },
      { header: 'Phone', accessor: 'phone' },
      { header: 'City', accessor: 'city' },
      { header: 'Gender', accessor: 'gender' },
      {
        header: 'Joined',
        accessor: 'createdAt',
        render: (_: unknown, row: AthleteProfile) => formatDate(row.createdAt),
      },
    ];
  }, []);

  const clubColumns = useMemo(
    () => [
      { header: 'Club Name', accessor: 'name' },
      { header: 'City', accessor: 'city' },
      { header: 'Members', accessor: 'members' },
      { header: 'Points', accessor: 'points' },
      { header: 'Status', accessor: 'status' },
    ],
    [],
  );

  const renderActions = (status = 'Active') => (
    <div className="flex gap-2">
      <Button size="sm" variant="outline" className="rounded-[16px]">
        <Eye className="w-4 h-4" />
      </Button>
      <Button size="sm" variant="outline" className="rounded-[16px]" title={status === 'Active' ? 'Disable' : 'Enable'}>
        {status === 'Active' ? <Ban className="w-4 h-4 text-red-600" /> : <CheckCircle className="w-4 h-4 text-green-600" />}
      </Button>
    </div>
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="font-medium text-black text-[32px] tracking-[-0.80px] mb-2">Manage Users</h1>
            <p className="font-medium text-black text-base tracking-[-0.28px] opacity-60">
              View and manage athletes and clubs
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={handleDownloadTemplate}
              className="bg-white text-black border border-[#e8e8e8] rounded-[20px] h-10 px-6 hover:bg-gray-50"
            >
              <Download className="w-4 h-4 mr-2" />
              Download Template
            </Button>
            <Button
              onClick={() => setShowUploadCard(!showUploadCard)}
              className="bg-[#144796] text-white rounded-[20px] h-10 px-6 hover:bg-[#144796]/90"
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload Participants
            </Button>
          </div>
        </div>

        <div className="flex gap-2 bg-black/[0.04] border border-[#e8e8e8] rounded-full p-1 w-fit">
          <button
            onClick={() => setActiveTab('athletes')}
            className={`px-6 py-2 rounded-full text-sm font-semibold transition ${
              activeTab === 'athletes' ? 'bg-black text-white' : 'text-gray-600 hover:text-black'
            }`}
          >
            Athletes
          </button>
          <button
            onClick={() => setActiveTab('clubs')}
            className={`px-6 py-2 rounded-full text-sm font-semibold transition ${
              activeTab === 'clubs' ? 'bg-black text-white' : 'text-gray-600 hover:text-black'
            }`}
          >
            Clubs
          </button>
        </div>

        {/* Upload Card */}
        {showUploadCard && (
          <Card className="bg-white rounded-3xl border border-solid border-[#e8e8e8]">
            <CardContent className="p-8">
              <h2 className="font-medium text-black text-xl tracking-[-0.32px] mb-4">
                Upload Participants
              </h2>
              <div className="border-2 border-dashed border-[#e8e8e8] rounded-3xl p-8 text-center hover:border-[#144796] transition-colors">
                <Upload className="w-10 h-10 mx-auto mb-3 text-gray-400" />
                <p className="font-medium text-black text-base tracking-[-0.28px] mb-2">
                  {isUploading ? 'Uploading...' : 'Click to upload Excel/CSV file'}
                </p>
                <p className="font-medium text-black text-sm tracking-[-0.24px] opacity-50 mb-4">
                  Supported: CSV, XLSX, XLS (Max 10MB)
                </p>
                <input
                  type="file"
                  accept=".csv,.xlsx,.xls"
                  onChange={handleParticipantUpload}
                  disabled={isUploading}
                  className="hidden"
                  id="participant-upload"
                />
                <label htmlFor="participant-upload">
                  <span className={`inline-flex items-center justify-center h-10 px-6 bg-[#144796] text-white rounded-[20px] font-medium text-base tracking-[-0.28px] hover:bg-[#144796]/90 cursor-pointer transition-colors ${
                    isUploading ? 'opacity-50 cursor-not-allowed' : ''
                  }`}>
                    {isUploading ? 'Processing...' : 'Choose File'}
                  </span>
                </label>
                <div className="mt-4 text-xs text-gray-500">
                  <p>Required columns: Name, Email, Phone</p>
                  <p>Optional: Date of Birth, Gender, City, Club</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'athletes' ? (
          <DataTable
            columns={athleteColumns}
            data={athletes}
            loading={loadingAthletes}
            emptyMessage="No athletes found."
            actions={(row) => renderActions((row as AthleteProfile).status ?? 'Active')}
          />
        ) : (
          <DataTable
            columns={clubColumns}
            data={clubs}
            loading={loadingClubs}
            emptyMessage="No clubs found."
            actions={(row) => renderActions((row as Club).status)}
          />
        )}
      </div>
    </AdminLayout>
  );
};

export default ManageUsers;
