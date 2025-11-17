import { useEffect, useMemo, useState } from 'react';
import { Plus, Edit, Trash2, Eye, Upload, X, Loader2 } from 'lucide-react';
import { AdminLayout } from '../../components/Layout/AdminLayout';
import { DataTable } from '../../components/admin/DataTable';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Select } from '../../components/ui/select';
import eventService, { Event, EventFormData } from '../../services/firebase/eventService';
import { uploadEventImage } from '../../services/firebase/storageService';
import { toast } from '../../components/ui/toaster';

const ManageEvents = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [formData, setFormData] = useState<EventFormData>({
    name: '',
    date: '',
    time: '',
    city: 'Delhi',
    venue: '',
    category: 'Both',
    maxParticipants: '',
    registrationOpen: '',
    registrationClose: '',
    description: '',
    status: 'Draft',
    imageUrl: '',
    website: '',
  });
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  const fetchEvents = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const items = await eventService.listEvents();
      setEvents(items);
    } catch (err: any) {
      setError(err?.message || 'Failed to load events');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    // If there's a new image file but it hasn't been uploaded yet, upload it first
    if (imageFile && !formData.imageUrl) {
      try {
        setIsUploadingImage(true);
        const downloadURL = await uploadEventImage(imageFile, formData.name);
        formData.imageUrl = downloadURL;
      } catch (err: any) {
        toast.error('Upload failed', err.message || 'Failed to upload image');
        setIsSubmitting(false);
        setIsUploadingImage(false);
        return;
      } finally {
        setIsUploadingImage(false);
      }
    }

    if (editingEvent) {
      try {
        await eventService.updateEvent(editingEvent.id, formData);
        await fetchEvents();
        toast.success('Event updated', `${formData.name} has been updated.`);
      } catch (err: any) {
        const message = err?.message || 'Failed to update event';
        toast.error('Update failed', message);
        setIsSubmitting(false);
        return;
      }
    } else {
      try {
        await eventService.createEvent(formData);
        await fetchEvents();
        toast.success('Event created', `${formData.name} has been created.`);
      } catch (err: any) {
        const message = err?.message || 'Failed to create event';
        toast.error('Creation failed', message);
        setIsSubmitting(false);
        return;
      }
    }

    setShowModal(false);
    setEditingEvent(null);
    resetForm();
    setIsSubmitting(false);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      date: '',
      time: '',
      city: 'Delhi',
      venue: '',
      category: 'Both',
      maxParticipants: '',
      registrationOpen: '',
      registrationClose: '',
      description: '',
      status: 'Draft',
      imageUrl: '',
      website: '',
    });
    setImageFile(null);
    setImagePreview('');
  };

  const handleEdit = (event: Event) => {
    setEditingEvent(event);
    setFormData({
      name: event.name,
      date: event.date,
      time: event.time || '',
      city: event.city,
      venue: event.venue || '',
      category: event.category,
      maxParticipants: event.maxParticipants.toString(),
      registrationOpen: event.registrationOpen || '',
      registrationClose: event.registrationClose || '',
      description: event.description || '',
      status: event.status,
      imageUrl: event.imageUrl || '',
      website: event.website || '',
    });
    setImageFile(null);
    setImagePreview(event.imageUrl || '');
    setShowModal(true);
  };

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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

    setImageFile(file);

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview('');
    setFormData({ ...formData, imageUrl: '' });
  };

  const handleUploadImage = async () => {
    if (!imageFile || !formData.name.trim()) {
      toast.error('Upload failed', 'Please enter event name first');
      return;
    }

    try {
      setIsUploadingImage(true);
      const downloadURL = await uploadEventImage(imageFile, formData.name);
      setFormData({ ...formData, imageUrl: downloadURL });
      toast.success('Image uploaded', 'Event image has been uploaded successfully');
      setImageFile(null); // Clear file after successful upload
    } catch (err: any) {
      toast.error('Upload failed', err.message || 'Failed to upload image');
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleDelete = async (event: Event) => {
    if (!window.confirm(`Are you sure you want to delete "${event.name}"?`)) {
      return;
    }

    try {
      setDeletingId(event.id);
      await eventService.deleteEvent(event.id);
      await fetchEvents();
      toast.success('Event deleted', `${event.name} has been removed.`);
    } catch (err: any) {
      const message = err?.message || 'Failed to delete event';
      toast.error('Deletion failed', message);
    } finally {
      setDeletingId(null);
    }
  };

  const columns = useMemo(
    () => [
      { header: 'Event Name', accessor: 'name' },
      { header: 'Date', accessor: 'date' },
      { header: 'City', accessor: 'city' },
      { header: 'Category', accessor: 'category' },
      {
        header: 'Status',
        accessor: 'status',
        render: (value: string) => (
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              value === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
            }`}
          >
            {value}
          </span>
        ),
      },
      { header: 'Participants', accessor: 'currentParticipants' },
    ],
    [],
  );

  return (
    <AdminLayout>
      <div className="">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-medium text-black text-[32px] tracking-[-0.80px] mb-2">
              Manage Events
            </h1>
            <p className="font-medium text-black text-base tracking-[-0.28px] opacity-60">
              Create, edit, and manage all competition events
            </p>
          </div>
          <Button
            onClick={() => {
              resetForm();
              setEditingEvent(null);
              setShowModal(true);
            }}
            className="bg-[#144796] text-white rounded-[20px] h-12 px-6"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add New Event
          </Button>
        </div>

        {/* Events Table */}
        <Card className="bg-white border border-solid border-[#e8e8e8] rounded-3xl">
          <CardContent className="p-0">
            {isLoading ? (
              <div className="p-6 text-center text-sm text-gray-500">Loading events...</div>
            ) : error ? (
              <div className="p-6 text-center text-sm text-red-600">{error}</div>
            ) : events.length === 0 ? (
              <div className="p-6 text-center text-sm text-gray-500">No events found. Add your first event.</div>
            ) : (
              <DataTable
                columns={columns}
                data={events}
                actions={(row: Event) => (
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-[16px]"
                      onClick={() => alert(`Viewing ${row.name}`)}
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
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
                      className="rounded-[16px] text-red-600 hover:text-red-700"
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

        {/* Event Form Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
            <Card className="bg-white rounded-3xl border border-solid border-[#e8e8e8] max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <CardContent className="p-8">
                <h2 className="font-medium text-black text-2xl tracking-[-0.32px] mb-6">
                  {editingEvent ? 'Edit Event' : 'Add New Event'}
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                        Event Name *
                      </label>
                      <Input
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="Delhi Championship"
                      />
                    </div>
                    
                    <div>
                      <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                        Date *
                      </label>
                      <Input
                        required
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                        Time *
                      </label>
                      <Input
                        required
                        type="time"
                        value={formData.time}
                        onChange={(e) => setFormData({...formData, time: e.target.value})}
                      />
                    </div>
                    
                    <div>
                      <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                        City *
                      </label>
                      <Select
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({...formData, city: e.target.value})}
                      >
                        <option value="Delhi">Delhi</option>
                        <option value="Mumbai">Mumbai</option>
                        <option value="Bangalore">Bangalore</option>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                      Venue *
                    </label>
                    <Input
                      required
                      value={formData.venue}
                      onChange={(e) => setFormData({...formData, venue: e.target.value})}
                      placeholder="Jawaharlal Nehru Stadium"
                    />
                  </div>

                  <div>
                    <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                      Website URL
                    </label>
                    <Input
                      type="url"
                      value={formData.website}
                      onChange={(e) => setFormData({...formData, website: e.target.value})}
                      placeholder="https://example.com"
                    />
                  </div>

                  {/* Event Image Upload Section */}
                  <div>
                    <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                      Event Image
                    </label>
                    {imagePreview || formData.imageUrl ? (
                      <div className="relative">
                        <div className="border border-solid border-[#e8e8e8] rounded-[20px] p-4 bg-gray-50">
                          <div className="flex items-center gap-4">
                            <img
                              src={imagePreview || formData.imageUrl}
                              alt="Event preview"
                              className="w-32 h-32 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                              <p className="text-sm text-gray-600 mb-2">Image preview</p>
                              {formData.imageUrl && (
                                <p className="text-xs text-gray-500 break-all">{formData.imageUrl}</p>
                              )}
                            </div>
                            <Button
                              type="button"
                              variant="outline"
                              onClick={handleRemoveImage}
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
                          <p className="text-sm text-gray-600 mb-2">Upload event image</p>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageFileChange}
                            className="hidden"
                            id="event-image-upload"
                          />
                          <label
                            htmlFor="event-image-upload"
                            className="inline-block px-4 py-2 bg-[#144796] text-white rounded-[16px] text-sm font-medium cursor-pointer hover:bg-[#0f3a6e] transition-colors"
                          >
                            Choose File
                          </label>
                          <p className="text-xs text-gray-500 mt-2">PNG, JPG up to 5MB</p>
                        </div>
                      </div>
                    )}
                    {imageFile && !formData.imageUrl && (
                      <div className="mt-2">
                        <Button
                          type="button"
                          onClick={handleUploadImage}
                          disabled={isUploadingImage || !formData.name.trim()}
                          className="bg-orange-400 text-black rounded-[16px] hover:bg-orange-300 disabled:opacity-50"
                        >
                          {isUploadingImage ? (
                            <>
                              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                              Uploading...
                            </>
                          ) : (
                            <>
                              <Upload className="w-4 h-4 mr-2" />
                              Upload Image
                            </>
                          )}
                        </Button>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                        Category *
                      </label>
                      <Select
                        required
                        value={formData.category}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            category: e.target.value as EventFormData['category'],
                          })
                        }
                      >
                        <option value="Men">Men Only</option>
                        <option value="Women">Women Only</option>
                        <option value="Both">Men & Women</option>
                      </Select>
                    </div>
                    
                    <div>
                      <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                        Max Participants *
                      </label>
                      <Input
                        required
                        type="number"
                        value={formData.maxParticipants}
                        onChange={(e) => setFormData({...formData, maxParticipants: e.target.value})}
                        placeholder="500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                        Registration Opens *
                      </label>
                      <Input
                        required
                        type="date"
                        value={formData.registrationOpen}
                        onChange={(e) => setFormData({...formData, registrationOpen: e.target.value})}
                      />
                    </div>
                    
                    <div>
                      <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                        Registration Closes *
                      </label>
                      <Input
                        required
                        type="date"
                        value={formData.registrationClose}
                        onChange={(e) => setFormData({...formData, registrationClose: e.target.value})}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                      Description
                    </label>
                    <textarea
                      className="flex w-full rounded-[20px] border border-solid border-[#e8e8e8] bg-white px-4 py-3 text-sm tracking-[-0.28px] placeholder:text-gray-500 placeholder:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#144796] focus-visible:ring-offset-2 min-h-[100px]"
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      placeholder="Event description..."
                    />
                  </div>

                  <div>
                    <label className="block font-medium text-black text-sm tracking-[-0.24px] mb-2">
                      Status *
                    </label>
                    <Select
                      required
                      value={formData.status}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          status: e.target.value as EventFormData['status'],
                        })
                      }
                    >
                      <option value="Draft">Draft</option>
                      <option value="Active">Active</option>
                      <option value="Closed">Closed</option>
                      <option value="Cancelled">Cancelled</option>
                    </Select>
                  </div>

                  <div className="flex gap-4">
                    <Button
                      type="submit"
                      className="flex-1 bg-[#144796] text-white rounded-[20px] h-12"
                      disabled={isSubmitting}
                    >
                      {isSubmitting
                        ? editingEvent
                          ? 'Updating...'
                          : 'Creating...'
                        : editingEvent
                        ? 'Update Event'
                        : 'Create Event'}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setShowModal(false);
                        setEditingEvent(null);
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

export default ManageEvents;
