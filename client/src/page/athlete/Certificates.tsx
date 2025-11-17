import { useEffect, useState } from 'react';
import { Download, Share2, Award, Trophy, FileText } from 'lucide-react';
import { AthleteLayout } from '../../components/Layout/AthleteLayout';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from '../../components/ui/toaster';
import { certificateApi } from '../../services/api';

const Certificates = () => {
  const { athlete } = useAuth();
  const [certificates, setCertificates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (athlete) {
      loadCertificates();
    }
  }, [athlete]);

  const loadCertificates = async () => {
    try {
      setLoading(true);
      
      if (!athlete?.id) {
        setCertificates([]);
        return;
      }
      
      const response = await certificateApi.getAthleteCertificates(athlete.id);
      
      if (response.success && response.data) {
        setCertificates(response.data);
      } else {
        // Fallback to mock data for development
        setCertificates([
          {
            id: 'CERT-001',
            title: 'Participation Certificate',
            event: 'Bangalore Qualifier',
            date: 'September 10, 2025',
            achievement: 'Successfully completed the event',
            image: <Award className="w-16 h-16 text-[#144796]" />,
          },
          {
            id: 'CERT-002',
            title: 'Top 20 Finisher',
            event: 'Delhi Practice Run',
            date: 'August 5, 2025',
            achievement: 'Ranked 25th out of 200 participants',
            image: <Trophy className="w-16 h-16 text-[#144796]" />,
          },
        ]);
      }
    } catch (error: any) {
      console.error('Certificate load error:', error);
      toast.error('Failed to Load', 'Could not load certificates');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (cert: any, format: string) => {
    try {
      const blob = format === 'PDF' 
        ? await certificateApi.downloadPdf(cert.id)
        : await certificateApi.downloadPng(cert.id);
      
      if (!blob) {
        throw new Error('Failed to download certificate');
      }
      
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${cert.title}.${format.toLowerCase()}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      toast.success('Download Started', `Downloading ${cert.title} as ${format}...`);
    } catch (error: any) {
      toast.error('Download Failed', error.message || 'Failed to download certificate');
    }
  };

  const handleShare = async (cert: any) => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: cert.title,
          text: `I earned ${cert.title} at ${cert.event}!`,
          url: window.location.href
        });
      } else {
        // Fallback to clipboard
        await navigator.clipboard.writeText(
          `I earned ${cert.title} at ${cert.event}! ${window.location.href}`
        );
        toast.success('Link Copied', 'Certificate link copied to clipboard');
      }
    } catch (error: any) {
      toast.error('Share Failed', 'Could not share certificate');
    }
  };

  return (
    <AthleteLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-medium text-black text-[32px] tracking-[-0.80px] mb-2">
            My Certificates
          </h1>
          <p className="font-medium text-black text-base tracking-[-0.28px] opacity-60">
            Download and share your achievement certificates
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {loading ? (
            <Card className="bg-white rounded-3xl border border-solid border-[#e8e8e8] p-12 text-center col-span-full">
              <p className="font-medium text-black text-base tracking-[-0.28px] opacity-60">
                Loading certificates...
              </p>
            </Card>
          ) : certificates.length === 0 ? (
            <Card className="bg-white rounded-3xl border border-solid border-[#e8e8e8] p-12 text-center col-span-full">
              <FileText className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <p className="font-medium text-black text-base tracking-[-0.28px] opacity-60">
                No certificates available yet. Complete events to earn certificates!
              </p>
            </Card>
          ) : (
            certificates.map((cert, index) => (
            <Card key={index} className="bg-white rounded-3xl border border-solid border-[#e8e8e8] hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                {/* Certificate Preview */}
                <div className="bg-gradient-to-br from-[#144796]/10 to-[#144796]/5 rounded-2xl p-12 mb-6 border-2 border-dashed border-[#144796]/20 text-center">
                  <div className="text-6xl mb-4">{cert.image}</div>
                  <h3 className="font-medium text-black text-2xl tracking-[-0.32px] mb-2">
                    {cert.title}
                  </h3>
                  <p className="font-medium text-black text-base tracking-[-0.28px] opacity-60 mb-1">
                    {cert.event}
                  </p>
                  <p className="font-medium text-black text-sm tracking-[-0.24px] opacity-50">
                    {cert.date}
                  </p>
                  <div className="mt-4 pt-4 border-t border-solid border-[#e8e8e8]">
                    <p className="font-medium text-black text-sm tracking-[-0.24px]">
                      {cert.achievement}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <Button
                      onClick={() => handleDownload(cert, 'PDF')}
                      className="flex-1 bg-[#144796] text-white rounded-[20px] h-10"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download PDF
                    </Button>
                    <Button
                      onClick={() => handleDownload(cert, 'PNG')}
                      variant="outline"
                      className="flex-1 rounded-[20px] h-10"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      PNG
                    </Button>
                  </div>
                  <Button
                    onClick={() => handleShare(cert)}
                    variant="outline"
                    className="w-full rounded-[20px] h-10"
                  >
                    <Share2 className="w-4 h-4 mr-2" />
                    Share Certificate
                  </Button>
                </div>

                {/* Certificate Details */}
                <div className="mt-6 p-4 bg-[#f9f9f9] rounded-2xl">
                  <p className="font-medium text-black text-xs tracking-[-0.24px] opacity-60">
                    Certificate ID: {cert.id || `CERT-${index + 1}-2025-${Math.random().toString(36).substr(2, 9).toUpperCase()}`}
                  </p>
                </div>
              </CardContent>
            </Card>
          )))
          }
        </div>

        {/* Info Section */}
        <Card className="bg-blue-50 border-blue-200 rounded-3xl">
          <CardContent className="p-6">
            <h3 className="font-medium text-blue-900 text-base tracking-[-0.28px] mb-2">
              <FileText className="w-5 h-5 inline mr-2" />
              About Certificates
            </h3>
            <ul className="text-sm text-blue-800 space-y-1 list-disc ml-4">
              <li>Certificates are issued within 7 days of event completion</li>
              <li>Available in PDF and PNG formats for easy sharing</li>
              <li>Each certificate has a unique verification ID</li>
              <li>Share on LinkedIn, Instagram, or download for printing</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </AthleteLayout>
  );
};

export default Certificates;
