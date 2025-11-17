import { useEffect, useMemo, useState } from 'react';
import { Plus, Edit, Trash2, Upload, X, Loader2 } from 'lucide-react';
import { AdminLayout } from '../../components/Layout/AdminLayout';
import { DataTable } from '../../components/admin/DataTable';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Select } from '../../components/ui/select';
import sponsorService, { Sponsor, SponsorFormData } from '../../services/firebase/sponsorService';
import { uploadSponsorLogo } from '../../services/firebase/storageService';
import { toast } from '../../components/ui/toaster';

const ManageSponsors = () => {
  const [showModal, setShowModal] = useState(false);
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [editingSponsor, setEditingSponsor] = useState<Sponsor | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string>('');
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);

  const [formData, setFormData] = useState<SponsorFormData>({
    name: '',
    tier: 'Silver',
    website: '',
    logoUrl: '',
    contactPerson: '',
    email: '',
    phone: '',
    status: 'Active',
    description: '',
  });

  const fetchSponsors = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const items = await sponsorService.listSponsors();
      setSponsors(items);
    } catch (err: any) {
      setError(err?.message || 'Failed to load sponsors');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSponsors();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    // Validate required fields
    if (!formData.name.trim()) {
      toast.error('Validation failed', 'Sponsor name is required');
      setIsSubmitting(false);
      return;
    }
    if (!formData.website.trim()) {
      toast.error('Validation failed', 'Website is required');
      setIsSubmitting(false);
      return;
    }
    if (!formData.logoUrl || !formData.logoUrl.trim()) {
      toast.error('Validation failed', 'Logo is required. Please upload a logo.');
      setIsSubmitting(false);
      return;
    }

    // If there's a new logo file but it hasn't been uploaded yet, upload it first
    if (logoFile && !formData.logoUrl) {
      try {
        setIsUploadingLogo(true);
        const downloadURL = await uploadSponsorLogo(logoFile, formData.name);
        formData.logoUrl = downloadURL;
      } catch (err: any) {
        toast.error('Upload failed', err.message || 'Failed to upload logo');
        setIsSubmitting(false);
        setIsUploadingLogo(false);
        return;
      } finally {
        setIsUploadingLogo(false);
      }
    }

    try {
      if (editingSponsor) {
        await sponsorService.updateSponsor(editingSponsor.id, formData);
        toast.success('Sponsor updated', `${formData.name} has been updated.`);
      } else {
        await sponsorService.createSponsor(formData);
        toast.success('Sponsor added', `${formData.name} has been added.`);
      }

      await fetchSponsors();
      setShowModal(false);
      setEditingSponsor(null);
      resetForm();
    } catch (err: any) {
      const message = err?.message || 'Failed to save sponsor';
      toast.error('Action failed', message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      tier: 'Silver',
      website: '',
      logoUrl: '',
      contactPerson: '',
      email: '',
      phone: '',
      status: 'Active',
      description: '',
    });
    setLogoFile(null);
    setLogoPreview('');
  };

  const handleEdit = (sponsor: Sponsor) => {
    setEditingSponsor(sponsor);
    setFormData({
      name: sponsor.name,
      tier: sponsor.tier,
      website: sponsor.website,
      logoUrl: sponsor.logoUrl ?? '',
      contactPerson: sponsor.contactPerson ?? '',
      email: sponsor.email ?? '',
      phone: sponsor.phone ?? '',
      status: sponsor.status,
      description: sponsor.description ?? '',
    });
    setLogoFile(null);
    setLogoPreview(sponsor.logoUrl || '');
    setShowModal(true);
  };

  const handleLogoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Invalid file type', 'Please select an image file');
      return;
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      toast.error('File too large', 'Image size must be less than 5MB');
      return;
    }

    setLogoFile(file);

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setLogoPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveLogo = () => {
    setLogoFile(null);
    setLogoPreview('');
    setFormData({ ...formData, logoUrl: '' });
  };

  const handleUploadLogo = async () => {
    if (!logoFile || !formData.name.trim()) {
      toast.error('Upload failed', 'Please enter sponsor name first');
      return;
    }

    try {
      setIsUploadingLogo(true);
      const downloadURL = await uploadSponsorLogo(logoFile, formData.name);
      setFormData({ ...formData, logoUrl: downloadURL });
      toast.success('Logo uploaded', 'Logo has been uploaded successfully');
      setLogoFile(null); // Clear file after successful upload
    } catch (err: any) {
      toast.error('Upload failed', err.message || 'Failed to upload logo');
    } finally {
      setIsUploadingLogo(false);
    }
  };

  const handleDelete = async (sponsor: Sponsor) => {
    if (!window.confirm(`Delete sponsor "${sponsor.name}"?`)) {
      return;
    }

    try {
      setDeletingId(sponsor.id);
      await sponsorService.deleteSponsor(sponsor.id);
      toast.success('Sponsor deleted', `${sponsor.name} has been removed.`);
      await fetchSponsors();
    } catch (err: any) {
      const message = err?.message || 'Failed to delete sponsor';
      toast.error('Deletion failed', message);
    } finally {
      setDeletingId(null);
    }
  };

  const columns = useMemo(
    () => [
      { header: 'Sponsor Name', accessor: 'name' },
      {
        header: 'Tier',
        accessor: 'tier',
        render: (value: string) => (
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              value === 'Gold'
                ? 'bg-yellow-100 text-yellow-700'
                : value === 'Silver'
                ? 'bg-gray-200 text-gray-700'
                : 'bg-orange-100 text-orange-700'
            }`}
          >
            {value}
          </span>
        ),
      },
      { header: 'Website', accessor: 'website' },
      { header: 'Status', accessor: 'status' },
    ],
    [],
  );

  return (
    <AdminLayout>
      <div className="">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-medium text-black text-[32px] tracking-[-0.80px] mb-2">
              Manage Sponsors
            </h1>
            <p className="font-medium text-black text-base tracking-[-0.28px] opacity-60">
              Add and manage event sponsors
            </p>
          </div>
          <Button
            onClick={() => {
              resetForm();
              setEditingSponsor(null);
              setShowModal(true);
            }}
            className="bg-[#144796] text-white rounded-[20px] h-12 px-6"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Sponsor
          </Button>
        </div>

        <Card className="bg-white border border-solid border-[#e8e8e8] rounded-3xl">
          <CardContent className="p-0">
            {isLoading ? (
              <div className="p-6 text-center text-sm text-gray-500">Loading sponsors...</div>
            ) : error ? (
              <div className="p-6 text-center text-sm text-red-600">{error}</div>
            ) : sponsors.length === 0 ? (
              <div className="p-6 text-center text-sm text-gray-500">
                No sponsors found. Add your first sponsor.
              </div>
            ) : (
              <DataTable
                columns={columns}
                data={sponsors}
                actions={(row: Sponsor) => (
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-[16px]"
                      onClick={() => handleEdit(row)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-[16px] text-red-600"
                      onClick={() => handleDelete(row)}
                      disabled={deletingId === row.id}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              />
            )}
          </CardContent>
        </Card>

        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
            <Card className="bg-white rounded-3xl max-w-5xl w-full">
              <CardContent className="p-8">
                <h2 className="font-medium text-black text-2xl tracking-[-0.32px] mb-6">
                  {editingSponsor ? 'Edit Sponsor' : 'Add New Sponsor'}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-medium text-black text-sm mb-2">Name *</label>
                      <Input required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                    </div>
                    <div>
                      <label className="block font-medium text-black text-sm mb-2">Tier *</label>
                      <Select required value={formData.tier} onChange={(e) => setFormData({...formData, tier: e.target.value as SponsorFormData['tier']})}>
                        <option value="Gold">Gold</option>
                        <option value="Silver">Silver</option>
                        <option value="Bronze">Bronze</option>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <label className="block font-medium text-black text-sm mb-2">Website *</label>
                    <Input required placeholder="https://example.com" value={formData.website} onChange={(e) => setFormData({...formData, website: e.target.value})} />
                  </div>
                  
                  {/* Logo Upload Section */}
                  <div>
                    <label className="block font-medium text-black text-sm mb-2">Logo *</label>
                    {logoPreview || formData.logoUrl ? (
                      <div className="relative">
                        <div className="border border-solid border-[#e8e8e8] rounded-[20px] p-4 bg-gray-50">
                          <div className="flex items-center gap-4">
                            <img
                              src={logoPreview || formData.logoUrl}
                              alt="Logo preview"
                              className="w-20 h-20 object-contain rounded-lg"
                            />
                            <div className="flex-1">
                              <p className="text-sm text-gray-600 mb-2">Logo preview</p>
                              {formData.logoUrl && (
                                <p className="text-xs text-gray-500 break-all">{formData.logoUrl}</p>
                              )}
                            </div>
                            <Button
                              type="button"
                              variant="outline"
                              onClick={handleRemoveLogo}
                              className="rounded-[16px]"
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="border-2 border-dashed border-[#e8e8e8] rounded-[20px] p-6 bg-gray-50">
                        <div className="text-center">
                          <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-sm text-gray-600 mb-2">Upload sponsor logo</p>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleLogoFileChange}
                            className="hidden"
                            id="logo-upload"
                          />
                          <label
                            htmlFor="logo-upload"
                            className="inline-block px-4 py-2 bg-[#144796] text-white rounded-[16px] text-sm font-medium cursor-pointer hover:bg-[#0f3a6e] transition-colors"
                          >
                            Choose File
                          </label>
                          <p className="text-xs text-gray-500 mt-2">PNG, JPG up to 5MB</p>
                        </div>
                      </div>
                    )}
                    {logoFile && !formData.logoUrl && (
                      <div className="mt-2">
                        <Button
                          type="button"
                          onClick={handleUploadLogo}
                          disabled={isUploadingLogo || !formData.name.trim()}
                          className="bg-orange-400 text-black rounded-[16px] hover:bg-orange-300 disabled:opacity-50"
                        >
                          {isUploadingLogo ? (
                            <>
                              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                              Uploading...
                            </>
                          ) : (
                            <>
                              <Upload className="w-4 h-4 mr-2" />
                              Upload Logo
                            </>
                          )}
                        </Button>
                      </div>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-medium text-black text-sm mb-2">Contact Person (Optional)</label>
                      <Input placeholder="Contact Person" value={formData.contactPerson} onChange={(e) => setFormData({...formData, contactPerson: e.target.value})} />
                    </div>
                    <div>
                      <label className="block font-medium text-black text-sm mb-2">Email (Optional)</label>
                      <Input type="email" placeholder="email@example.com" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                    </div>
                    <div>
                      <label className="block font-medium text-black text-sm mb-2">Phone (Optional)</label>
                      <Input placeholder="Phone" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                    </div>
                    <div>
                      <label className="block font-medium text-black text-sm mb-2">Status</label>
                      <Select value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value as SponsorFormData['status']})}>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                      </Select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block font-medium text-black text-sm mb-2">Description (Optional)</label>
                      <textarea
                        className="flex w-full rounded-[20px] border border-solid border-[#e8e8e8] bg-white px-4 py-3 text-sm tracking-[-0.28px] placeholder:text-gray-500 placeholder:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#144796] focus-visible:ring-offset-2 min-h-[100px]"
                        placeholder="Description"
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button type="submit" className="flex-1 bg-[#144796] text-white rounded-[20px] h-12" disabled={isSubmitting}>
                      {isSubmitting ? 'Saving...' : editingSponsor ? 'Update Sponsor' : 'Add Sponsor'}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setShowModal(false);
                        setEditingSponsor(null);
                        resetForm();
                      }}
                      className="flex-1 rounded-[20px] h-12"
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default ManageSponsors;
