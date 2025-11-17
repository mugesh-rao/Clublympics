import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "./config";

export interface Event {
  id: string;
  name: string;
  date: string;
  time: string;
  city: string;
  venue: string;
  category: "Men" | "Women" | "Both";
  maxParticipants: number;
  currentParticipants: number;
  registrationOpen: string;
  registrationClose: string;
  description: string;
  status: "Draft" | "Active" | "Closed" | "Cancelled";
  imageUrl?: string;
  website?: string;
  createdAt: string;
  updatedAt: string;
}

export interface EventFormData {
  name: string;
  date: string;
  time: string;
  city: string;
  venue: string;
  category: "Men" | "Women" | "Both";
  maxParticipants: string;
  registrationOpen: string;
  registrationClose: string;
  description: string;
  status: "Draft" | "Active" | "Closed" | "Cancelled";
  imageUrl?: string;
  website?: string;
}

export interface EventFilters {
  status?: string;
  city?: string;
  category?: string;
  search?: string;
}

const EVENTS_COLLECTION = collection(db, "events");

const toISOString = (value: unknown): string => {
  if (!value) return "";
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (value instanceof Date) {
    return value.toISOString();
  }
  if (typeof value === "string") {
    return value;
  }
  return "";
};

const mapEvent = (docSnap: any): Event => {
  const data = docSnap.data();
  return {
    id: docSnap.id,
    name: data.name ?? "",
    date: data.date ?? "",
    time: data.time ?? "",
    city: data.city ?? "",
    venue: data.venue ?? "",
    category: data.category ?? "Both",
    maxParticipants: Number(data.maxParticipants ?? 0),
    currentParticipants: Number(data.currentParticipants ?? 0),
    registrationOpen: data.registrationOpen ?? "",
    registrationClose: data.registrationClose ?? "",
    description: data.description ?? "",
    status: data.status ?? "Draft",
    imageUrl: data.imageUrl ?? "",
    website: data.website ?? "",
    createdAt: toISOString(data.createdAt),
    updatedAt: toISOString(data.updatedAt),
  };
};

class EventService {
  async listEvents(filters: EventFilters = {}): Promise<Event[]> {
    const conditions = [];
    if (filters.status) {
      conditions.push(where("status", "==", filters.status));
    }
    if (filters.city) {
      conditions.push(where("city", "==", filters.city));
    }
    if (filters.category) {
      conditions.push(where("category", "==", filters.category));
    }

    const eventQuery =
      conditions.length > 0
        ? query(EVENTS_COLLECTION, ...conditions, orderBy("createdAt", "desc"))
        : query(EVENTS_COLLECTION, orderBy("createdAt", "desc"));

    const snapshot = await getDocs(eventQuery);
    let events = snapshot.docs.map(mapEvent);

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      events = events.filter(
        (event) =>
          event.name.toLowerCase().includes(searchLower) ||
          event.description.toLowerCase().includes(searchLower) ||
          event.city.toLowerCase().includes(searchLower),
      );
    }

    return events;
  }

  async getEventById(id: string): Promise<Event | null> {
    const docRef = doc(db, "events", id);
    const snapshot = await getDoc(docRef);
    if (!snapshot.exists()) return null;
    return mapEvent(snapshot);
  }

  async createEvent(eventData: EventFormData): Promise<Event> {
    const payload = {
      name: eventData.name.trim(),
      date: eventData.date,
      time: eventData.time,
      city: eventData.city,
      venue: eventData.venue,
      category: eventData.category,
      maxParticipants: Number(eventData.maxParticipants || 0),
      currentParticipants: 0,
      registrationOpen: eventData.registrationOpen,
      registrationClose: eventData.registrationClose,
      description: eventData.description,
      status: eventData.status,
      imageUrl: eventData.imageUrl ?? "",
      website: eventData.website ?? "",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    const docRef = await addDoc(EVENTS_COLLECTION, payload);
    const created = await getDoc(docRef);
    return mapEvent(created);
  }

  async updateEvent(id: string, eventData: Partial<EventFormData>): Promise<Event> {
    const docRef = doc(db, "events", id);
    const snapshot = await getDoc(docRef);
    if (!snapshot.exists()) {
      throw new Error("Event not found");
    }

    const payload: Record<string, unknown> = {
      updatedAt: serverTimestamp(),
    };

    if (eventData.name !== undefined) payload.name = eventData.name.trim();
    if (eventData.date !== undefined) payload.date = eventData.date;
    if (eventData.time !== undefined) payload.time = eventData.time;
    if (eventData.city !== undefined) payload.city = eventData.city;
    if (eventData.venue !== undefined) payload.venue = eventData.venue;
    if (eventData.category !== undefined) payload.category = eventData.category;
    if (eventData.maxParticipants !== undefined) {
      payload.maxParticipants = Number(eventData.maxParticipants || 0);
    }
    if (eventData.registrationOpen !== undefined) payload.registrationOpen = eventData.registrationOpen;
    if (eventData.registrationClose !== undefined) payload.registrationClose = eventData.registrationClose;
    if (eventData.description !== undefined) payload.description = eventData.description;
    if (eventData.status !== undefined) payload.status = eventData.status;
    if (eventData.imageUrl !== undefined) payload.imageUrl = eventData.imageUrl;
    if (eventData.website !== undefined) payload.website = eventData.website;

    await updateDoc(docRef, payload);
    const updated = await getDoc(docRef);
    return mapEvent(updated);
  }

  async deleteEvent(id: string): Promise<void> {
    const docRef = doc(db, "events", id);
    const snapshot = await getDoc(docRef);
    if (!snapshot.exists()) {
      throw new Error("Event not found");
    }

    const data = snapshot.data();
    if ((data?.currentParticipants ?? 0) > 0) {
      throw new Error("Cannot delete event with registered participants");
    }

    await deleteDoc(docRef);
  }
}

export default new EventService();