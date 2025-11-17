import { useEffect, useMemo, useState } from 'react';
import { AdminLayout } from '../../components/Layout/AdminLayout';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Select } from '../../components/ui/select';
import { Input } from '../../components/ui/input';
import { winnerBannerService, eventService } from '../../services/firebase';
import { WinnerBanner as WinnerBannerType, WinnerType } from '../../services/firebase/winnerBannerService';
import { Event } from '../../services/firebase/eventService';
import { toast } from '../../components/ui/toaster';

const WinnerBanner = () => {
  const [activeBanners, setActiveBanners] = useState<WinnerBannerType[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [formData, setFormData] = useState({
    eventId: '',
    winnerType: 'Athlete' as WinnerType,
    winnerName: '',
    displayFrom: '',
    displayTo: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadingBanners, setLoadingBanners] = useState(true);
  const [loadingEvents, setLoadingEvents] = useState(true);

  const loadBanners = async () => {
    setLoadingBanners(true);
    try {
      const banners = await winnerBannerService.listBanners('Active');
      setActiveBanners(banners);
    } catch (error: any) {
      toast.error('Failed to load banners', error?.message || 'Please try again later.');
    } finally {
      setLoadingBanners(false);
    }
  };

  const loadEvents = async () => {
    setLoadingEvents(true);
    try {
      const data = await eventService.listEvents({ status: 'Active' });
      setEvents(data);
    } catch (error: any) {
      toast.error('Failed to load events', error?.message || 'Please try again later.');
    } finally {
      setLoadingEvents(false);
    }
  };

  useEffect(() => {
    loadBanners();
    loadEvents();
  }, []);

  const selectedEvent = useMemo(
    () => events.find((event) => event.id === formData.eventId),
    [events, formData.eventId],
  );

  const resetForm = () => {
    setFormData({
      eventId: '',
      winnerType: 'Athlete',
      winnerName: '',
      displayFrom: '',
      displayTo: '',
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEvent) {
      toast.error('Missing event', 'Please select an event.');
      return;
    }

    if (!formData.winnerName.trim()) {
      toast.error('Missing winner', 'Please enter the winner name.');
      return;
    }

    setIsSubmitting(true);
    try {
      await winnerBannerService.createBanner({
        eventId: selectedEvent.id,
        eventName: selectedEvent.name,
        winnerName: formData.winnerName.trim(),
        winnerType: formData.winnerType,
        displayFrom: formData.displayFrom || undefined,
        displayTo: formData.displayTo || undefined,
      });
      toast.success('Banner activated', `${formData.winnerName.trim()} is now featured.`);
      await loadBanners();
      resetForm();
    } catch (error: any) {
      toast.error('Failed to activate banner', error?.message || 'Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeactivate = async (banner: WinnerBannerType) => {
    try {
      await winnerBannerService.updateBannerStatus(banner.id, 'Inactive');
      toast.success('Banner deactivated', `${banner.winnerName} banner has been removed.`);
      await loadBanners();
    } catch (error: any) {
      toast.error('Failed to deactivate', error?.message || 'Please try again.');
    }
  };

  const handleDelete = async (banner: WinnerBannerType) => {
    if (!window.confirm('Delete this banner permanently?')) {
      return;
    }

    try {
      await winnerBannerService.deleteBanner(banner.id);
      toast.success('Banner deleted', `${banner.winnerName} banner removed.`);
      await loadBanners();
    } catch (error: any) {
      toast.error('Failed to delete banner', error?.message || 'Please try again.');
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="font-medium text-black text-[32px] tracking-[-0.80px] mb-2">
            Winner Banner Management
          </h1>
          <p className="font-medium text-black text-base tracking-[-0.28px] opacity-60">
            Create and manage winner announcement banners
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-white rounded-3xl border border-solid border-[#e8e8e8]">
            <CardContent className="p-8">
              <h2 className="font-medium text-black text-xl tracking-[-0.32px] mb-6">
                Create Winner Banner
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block font-medium text-black text-sm mb-2">Event</label>
                  <Select
                    required
                    value={formData.eventId}
                    onChange={(e) => setFormData({ ...formData, eventId: e.target.value })}
                    disabled={loadingEvents}
                  >
                    <option value="">Select event...</option>
                    {events.map((event) => (
                      <option key={event.id} value={event.id}>
                        {event.name}
                      </option>
                    ))}
                  </Select>
                </div>
                <div>
                  <label className="block font-medium text-black text-sm mb-2">Winner Type</label>
                  <Select
                    value={formData.winnerType}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        winnerType: e.target.value as WinnerType,
                      })
                    }
                  >
                    <option value="Athlete">Individual Athlete</option>
                    <option value="Club">Club</option>
                  </Select>
                </div>
                <div>
                  <label className="block font-medium text-black text-sm mb-2">Winner Name</label>
                  <Input
                    required
                    placeholder="Enter winner name"
                    value={formData.winnerName}
                    onChange={(e) => setFormData({ ...formData, winnerName: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-medium text-black text-sm mb-2">Display From</label>
                    <Input
                      type="date"
                      value={formData.displayFrom}
                      onChange={(e) => setFormData({ ...formData, displayFrom: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-black text-sm mb-2">Display To</label>
                    <Input
                      type="date"
                      value={formData.displayTo}
                      onChange={(e) => setFormData({ ...formData, displayTo: e.target.value })}
                    />
                  </div>
                </div>
                <Button
                  type="submit"
                  className="w-full bg-[#144796] text-white rounded-[20px] h-12"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Activating...' : 'Activate Banner'}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="bg-[#f9f9f9] rounded-3xl border border-solid border-[#e8e8e8]">
            <CardContent className="p-8">
              <h2 className="font-medium text-black text-xl tracking-[-0.32px] mb-6">
                Active Banners
              </h2>
              {loadingBanners ? (
                <p className="text-center text-gray-500 py-8">Loading banners...</p>
              ) : activeBanners.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No active banners</p>
              ) : (
                <div className="space-y-4">
                  {activeBanners.map((banner) => (
                    <div key={banner.id} className="bg-white rounded-2xl p-4 border border-solid border-[#e8e8e8]">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-medium text-black text-base">{banner.eventName}</h3>
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                          {banner.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">
                        Winner: {banner.winnerName} ({banner.winnerType})
                      </p>
                      {(banner.displayFrom || banner.displayTo) && (
                        <p className="text-xs text-gray-500 mb-3">
                          Display:{' '}
                          {banner.displayFrom ? new Date(banner.displayFrom).toLocaleDateString() : 'Now'} →{' '}
                          {banner.displayTo ? new Date(banner.displayTo).toLocaleDateString() : 'Until further notice'}
                        </p>
                      )}
                      <div className="flex flex-col gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="rounded-[16px] w-full"
                          onClick={() => handleDeactivate(banner)}
                        >
                          Deactivate
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="rounded-[16px] w-full text-red-500 hover:text-red-600"
                          onClick={() => handleDelete(banner)}
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default WinnerBanner;
