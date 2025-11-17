import { useState, useEffect, useCallback } from 'react';
import eventService, { Event, EventFormData, EventFilters } from '../services/firebase/eventService';

export interface UseEventManagementReturn {
  events: Event[];
  loading: boolean;
  error: string | null;
  totalEvents: number;
  currentPage: number;
  totalPages: number;
  filters: EventFilters;
  createEvent: (eventData: EventFormData) => Promise<void>;
  updateEvent: (id: string, eventData: Partial<EventFormData>) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
  getEventById: (id: string) => Promise<Event | null>;
  setFilters: (filters: EventFilters) => void;
  refreshEvents: () => Promise<void>;
  upcomingEvents: Event[];
  statistics: any;
}

export const useEventManagement = (initialFilters: EventFilters = {}): UseEventManagementReturn => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalEvents, setTotalEvents] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState<EventFilters>(initialFilters);
  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([]);
  const [statistics, setStatistics] = useState<any>(null);

  // Load events based on filters
  const loadEvents = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await eventService.getEvents({ ...filters, page: currentPage });
      setEvents(result.events);
      setTotalEvents(result.total);
      setTotalPages(result.totalPages);
    } catch (err: any) {
      setError(err.message || 'Failed to load events');
    } finally {
      setLoading(false);
    }
  }, [filters, currentPage]);

  // Load upcoming events
  const loadUpcomingEvents = useCallback(async () => {
    try {
      const events = await eventService.getUpcomingEvents();
      setUpcomingEvents(events);
    } catch (err: any) {
      console.error('Failed to load upcoming events:', err);
    }
  }, []);

  // Load statistics
  const loadStatistics = useCallback(async () => {
    try {
      const stats = await eventService.getEventStatistics();
      setStatistics(stats);
    } catch (err: any) {
      console.error('Failed to load statistics:', err);
    }
  }, []);

  // Initial load
  useEffect(() => {
    loadEvents();
    loadUpcomingEvents();
    loadStatistics();
  }, [loadEvents, loadUpcomingEvents, loadStatistics]);

  // Create event
  const createEvent = useCallback(async (eventData: EventFormData) => {
    setLoading(true);
    setError(null);
    
    try {
      await eventService.createEvent(eventData);
      await loadEvents(); // Refresh events list
    } catch (err: any) {
      setError(err.message || 'Failed to create event');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [loadEvents]);

  // Update event
  const updateEvent = useCallback(async (id: string, eventData: Partial<EventFormData>) => {
    setLoading(true);
    setError(null);
    
    try {
      await eventService.updateEvent(id, eventData);
      await loadEvents(); // Refresh events list
    } catch (err: any) {
      setError(err.message || 'Failed to update event');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [loadEvents]);

  // Delete event
  const deleteEvent = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    
    try {
      await eventService.deleteEvent(id);
      await loadEvents(); // Refresh events list
    } catch (err: any) {
      setError(err.message || 'Failed to delete event');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [loadEvents]);

  // Get event by ID
  const getEventById = useCallback(async (id: string): Promise<Event | null> => {
    try {
      return await eventService.getEventById(id);
    } catch (err: any) {
      setError(err.message || 'Failed to get event');
      return null;
    }
  }, []);

  // Update filters
  const updateFilters = useCallback((newFilters: EventFilters) => {
    setFilters(newFilters);
    setCurrentPage(1); // Reset to first page when filters change
  }, []);

  // Refresh events
  const refreshEvents = useCallback(async () => {
    await loadEvents();
    await loadUpcomingEvents();
    await loadStatistics();
  }, [loadEvents, loadUpcomingEvents, loadStatistics]);

  // Handle page change
  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  return {
    events,
    loading,
    error,
    totalEvents,
    currentPage,
    totalPages,
    filters,
    createEvent,
    updateEvent,
    deleteEvent,
    getEventById,
    setFilters: updateFilters,
    refreshEvents,
    upcomingEvents,
    statistics
  };
};

export default useEventManagement;