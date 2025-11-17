import { useState, useEffect } from 'react';
import { Check, QrCode, LogOut, RefreshCw, MessageCircle } from 'lucide-react';
import { AdminLayout } from '../../components/Layout/AdminLayout';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { toast } from '../../components/ui/toaster';
import QRCode from 'qrcode';

function ManageWhatsApp() {
  const [sessionDetails, setSessionDetails] = useState<any>(null);
  const [qrCode, setQrCode] = useState('');
  const [qrCodeImage, setQrCodeImage] = useState('');
  const [sessionStatus, setSessionStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Your API configuration
  const API_BASE_URL = process.env.REACT_APP_WHATSAPP_API_BASE_URL || 'https://wasenderapi.com/api';
  const API_KEY = process.env.REACT_APP_WHATSAPP_API_KEY || '';
  const SESSION_ID = process.env.REACT_APP_WHATSAPP_SESSION_ID || '';

  // Fetch session details on component mount
  useEffect(() => {
    fetchSessionDetails();
  }, []);

  // Generate QR code image from text
  const generateQRCodeImage = async (qrText: string) => {
    try {
      const qrImageUrl = await QRCode.toDataURL(qrText, {
        width: 280,
        margin: 2,
        color: {
          dark: '#1f2937',
          light: '#ffffff'
        },
        errorCorrectionLevel: 'H'
      });
      setQrCodeImage(qrImageUrl);
    } catch (err) {
      console.error('Error generating QR code:', err);
      setError('Failed to generate QR code image');
      toast.error('QR Code Error', 'Failed to generate QR code image');
    }
  };

  // Get specific WhatsApp session details
  const fetchSessionDetails = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch(`${API_BASE_URL}/whatsapp-sessions/${SESSION_ID}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setSessionDetails(data.data || data);
      setSessionStatus(data.data?.status || data.status || 'Unknown');
    } catch (err: any) {
      const errorMsg = `Failed to fetch session details: ${err.message}`;
      setError(errorMsg);
      toast.error('Connection Error', errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // Connect WhatsApp session
  const connectSession = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch(`${API_BASE_URL}/whatsapp-sessions/${SESSION_ID}/connect`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setSessionStatus('Connecting...');
      toast.success('Session Connecting', 'WhatsApp session is connecting...');
      
      // After connecting, automatically get QR code
      setTimeout(() => {
        getQRCode();
      }, 2000);
    } catch (err: any) {
      const errorMsg = `Failed to connect session: ${err.message}`;
      setError(errorMsg);
      toast.error('Connection Failed', errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // Get QR code for the session
  const getQRCode = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch(`${API_BASE_URL}/whatsapp-sessions/${SESSION_ID}/qrcode`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log(data);

      // The QR code might be returned as base64 image or URL or plain text
      if (data.data?.qrCode || data.qr_code || data.qrcode || data.data?.qr_code) {
        const qrText = data.data?.qrCode || data.qr_code || data.qrcode || data.data?.qr_code;
        setQrCode(qrText);
        
        // Generate QR code image if it's plain text
        if (!qrText.startsWith('data:image') && !qrText.startsWith('http')) {
          await generateQRCodeImage(qrText);
        } else {
          setQrCodeImage(qrText);
        }
        toast.success('QR Code Generated', 'Scan the QR code with your WhatsApp mobile app');
      } else {
        throw new Error('QR code not found in response');
      }
    } catch (err: any) {
      const errorMsg = `Failed to get QR code: ${err.message}`;
      setError(errorMsg);
      toast.error('QR Code Error', errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // Check session status
  const checkStatus = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/status`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setSessionStatus(data.status || 'Unknown');
      toast.success('Status Updated', 'Session status has been refreshed');
      
      // Also refresh session details
      fetchSessionDetails();
    } catch (err: any) {
      const errorMsg = `Failed to check status: ${err.message}`;
      setError(errorMsg);
      toast.error('Status Check Failed', errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // Disconnect session
  const disconnectSession = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch(`${API_BASE_URL}/whatsapp-sessions/${SESSION_ID}/disconnect`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      setSessionStatus('Disconnected');
      setQrCode('');
      setQrCodeImage('');
      toast.success('Session Disconnected', 'WhatsApp session has been disconnected');
      fetchSessionDetails();
    } catch (err: any) {
      const errorMsg = `Failed to disconnect session: ${err.message}`;
      setError(errorMsg);
      toast.error('Disconnect Failed', errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // Refresh QR code
  const refreshQRCode = async () => {
    setQrCode('');
    setQrCodeImage('');
    await getQRCode();
  };

  const StatusBadge = ({ status }: { status: string }) => {
    const getStatusConfig = (status: string) => {
      switch (status?.toLowerCase()) {
        case 'connected':
          return { 
            color: 'bg-emerald-100 text-emerald-800 border-emerald-200', 
            dot: 'bg-emerald-500', 
            icon: '✓' 
          };
        case 'connecting':
          return { 
            color: 'bg-amber-100 text-amber-800 border-amber-200', 
            dot: 'bg-amber-500', 
            icon: '○' 
          };
        case 'disconnected':
          return { 
            color: 'bg-red-100 text-red-800 border-red-200', 
            dot: 'bg-red-500', 
            icon: '×' 
          };
        default:
          return { 
            color: 'bg-gray-100 text-gray-800 border-gray-200', 
            dot: 'bg-gray-500', 
            icon: '?' 
          };
      }
    };

    const config = getStatusConfig(status);
    return (
      <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border ${config.color}`}>
        <div className={`w-2 h-2 rounded-full ${config.dot}`}></div>
        <span className="capitalize">{status || 'Unknown'}</span>
      </div>
    );
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-medium text-black text-[32px] tracking-[-0.80px] mb-2">
              WhatsApp Integration
            </h1>
            <p className="font-medium text-black text-base tracking-[-0.28px] opacity-60">
              Manage your WhatsApp session for OTP and messaging
            </p>
          </div>
          <div className="flex items-center gap-4">
            <StatusBadge status={sessionDetails?.status || sessionStatus} />
            <div className="text-sm text-gray-500">
              Session: <span className="font-mono text-gray-900">{SESSION_ID}</span>
            </div>
          </div>
        </div>

        {/* Alert Messages */}
        {error && (
          <Card className="bg-red-50 border-red-200 rounded-3xl">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  <svg className="w-5 h-5 text-red-400 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-red-800">Connection Error</h3>
                  <p className="mt-1 text-sm text-red-700">{error}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {sessionDetails?.status === 'connected' && (
          <Card className="bg-emerald-50 border-emerald-200 rounded-3xl">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  <svg className="w-5 h-5 text-emerald-400 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.236 4.53L8.23 10.661a.75.75 0 00-1.06 1.06l1.5 1.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-emerald-800">Session Active</h3>
                  <p className="mt-1 text-sm text-emerald-700">Your WhatsApp session is connected and ready for messaging operations.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Session Info & Actions */}
          <div className="lg:col-span-1 space-y-6">
            {/* Session Details Card */}
            <Card className="bg-white border border-solid border-[#e8e8e8] rounded-3xl">
              <CardContent className="p-6">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Session Details</h3>
                  <p className="text-sm text-gray-500">Current session information</p>
                </div>

                {sessionDetails ? (
                  <dl className="space-y-4">
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Session Name</dt>
                      <dd className="mt-1 text-sm text-gray-900">{sessionDetails.session_name || sessionDetails.name || 'N/A'}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Phone Number</dt>
                      <dd className="mt-1 text-sm font-mono text-gray-900">{sessionDetails.phone_number || 'Not connected'}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Status</dt>
                      <dd className="mt-1">
                        <StatusBadge status={sessionDetails.status || sessionStatus} />
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Last Active</dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {sessionDetails.last_active
                          ? new Date(sessionDetails.last_active).toLocaleString()
                          : 'Never'}
                      </dd>
                    </div>
                  </dl>
                ) : (
                  <div className="animate-pulse space-y-4">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-white border border-solid border-[#e8e8e8] rounded-3xl">
              <CardContent className="p-6">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Quick Actions</h3>
                  <p className="text-sm text-gray-500">Manage your session</p>
                </div>

                <div className="space-y-3">
                  <Button
                    onClick={connectSession}
                    disabled={loading || sessionDetails?.status === 'connected'}
                    className="w-full bg-[#144796] text-white rounded-[20px] h-12 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Connecting...
                      </>
                    ) : (
                      <>
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Connect Session
                      </>
                    )}
                  </Button>

                  <Button
                    onClick={getQRCode}
                    disabled={loading}
                    className="w-full bg-orange-400 text-black rounded-[20px] h-12 hover:bg-orange-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <QrCode className="w-4 h-4 mr-2" />
                    Generate QR Code
                  </Button>

                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      onClick={checkStatus}
                      disabled={loading}
                      variant="outline"
                      className="rounded-[20px] border-[#e8e8e8]"
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Status
                    </Button>

                    <Button
                      onClick={fetchSessionDetails}
                      disabled={loading}
                      variant="outline"
                      className="rounded-[20px] border-[#e8e8e8]"
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Refresh
                    </Button>
                  </div>

                  {sessionDetails?.status === 'connected' && (
                    <Button
                      onClick={disconnectSession}
                      disabled={loading}
                      variant="outline"
                      className="w-full border-red-200 text-red-700 hover:bg-red-50 rounded-[20px] h-12"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Disconnect Session
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - QR Code */}
          <div className="lg:col-span-2">
            <Card className="bg-white border border-solid border-[#e8e8e8] rounded-3xl h-full">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">QR Code Scanner</h3>
                    <p className="text-sm text-gray-500">Scan with your WhatsApp mobile app</p>
                  </div>
                  {qrCodeImage && (
                    <Button
                      onClick={refreshQRCode}
                      disabled={loading}
                      variant="outline"
                      className="rounded-[20px] border-[#e8e8e8]"
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Refresh QR
                    </Button>
                  )}
                </div>

                <div className="flex items-center justify-center min-h-[500px]">
                  {qrCodeImage ? (
                    <div className="text-center max-w-md w-full">
                      <div className="inline-block p-6 bg-white rounded-2xl shadow-lg border-2 border-gray-100 mb-6">
                        <img
                          src={qrCodeImage}
                          alt="WhatsApp QR Code"
                          className="w-72 h-72 mx-auto"
                        />
                      </div>
                      <Card className="bg-blue-50 border-blue-200 rounded-3xl">
                        <CardContent className="p-6 text-left">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                              <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <h4 className="font-semibold text-blue-900">Connection Steps</h4>
                          </div>
                          <ol className="space-y-2 text-sm text-blue-800">
                            <li className="flex items-start gap-3">
                              <span className="flex-shrink-0 w-5 h-5 bg-blue-200 text-blue-800 rounded-full flex items-center justify-center text-xs font-medium">1</span>
                              <span>Open WhatsApp on your mobile device</span>
                            </li>
                            <li className="flex items-start gap-3">
                              <span className="flex-shrink-0 w-5 h-5 bg-blue-200 text-blue-800 rounded-full flex items-center justify-center text-xs font-medium">2</span>
                              <span>Navigate to <strong>Settings → Linked Devices</strong></span>
                            </li>
                            <li className="flex items-start gap-3">
                              <span className="flex-shrink-0 w-5 h-5 bg-blue-200 text-blue-800 rounded-full flex items-center justify-center text-xs font-medium">3</span>
                              <span>Tap <strong>"Link a Device"</strong></span>
                            </li>
                            <li className="flex items-start gap-3">
                              <span className="flex-shrink-0 w-5 h-5 bg-blue-200 text-blue-800 rounded-full flex items-center justify-center text-xs font-medium">4</span>
                              <span>Scan this QR code with your camera</span>
                            </li>
                            <li className="flex items-start gap-3">
                              <span className="flex-shrink-0 w-5 h-5 bg-blue-200 text-blue-800 rounded-full flex items-center justify-center text-xs font-medium">5</span>
                              <span>Wait for connection confirmation</span>
                            </li>
                          </ol>
                        </CardContent>
                      </Card>
                    </div>
                  ) : (
                    <div className="text-center w-full">
                      <div className="w-72 h-72 mx-auto bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 flex items-center justify-center mb-6">
                        <div className="text-center">
                          <QrCode className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                          <p className="text-gray-500 font-medium">No QR Code Generated</p>
                          <p className="text-sm text-gray-400 mt-1">Click "Generate QR Code" to create a scannable code</p>
                        </div>
                      </div>
                      <Card className="bg-amber-50 border-amber-200 rounded-3xl max-w-md mx-auto">
                        <CardContent className="p-6">
                          <div className="flex items-center gap-3 mb-3">
                            <svg className="w-5 h-5 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            <h4 className="font-semibold text-amber-900">Ready to Connect</h4>
                          </div>
                          <p className="text-sm text-amber-800">
                            Follow these steps: <strong>Connect Session</strong> → <strong>Generate QR Code</strong> → <strong>Scan with WhatsApp</strong>
                          </p>
                        </CardContent>
                      </Card>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

export default ManageWhatsApp;

