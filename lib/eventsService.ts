import {
  Event,
  EventFilters,
  SortField,
  SortOrder,
} from "./types";

export function addEvent(events: Event[], newEvent: Event): Event[] {
  return [...events, newEvent];
}

export function updateEvent(events: Event[], updated: Event): Event[] {
  return events.map((event) => (event.id === updated.id ? updated : event));
}

export function deleteEvent(events: Event[], id: string): Event[] {
  return events.filter((event) => event.id !== id);
}

export function toggleFavorite(events: Event[], id: string): Event[] {
  return events.map((event) =>
    event.id === id ? { ...event, isFavorite: !event.isFavorite } : event
  );
}

export function filterEvents(events: Event[], filters: EventFilters): Event[] {
  return events.filter((event) => {
    if (filters.category !== "all" && event.category !== filters.category) {
      return false;
    }

    if (filters.status !== "all" && event.status !== filters.status) {
      return false;
    }

    if (filters.showFavoritesOnly && !event.isFavorite) {
      return false;
    }

    if (filters.searchQuery.trim()) {
      const q = filters.searchQuery.toLowerCase();
      const inTitle = event.title.toLowerCase().includes(q);
      const inDescription = event.description
        ? event.description.toLowerCase().includes(q)
        : false;
      if (!inTitle && !inDescription) {
        return false;
      }
    }

    return true;
  });
}

export function sortEvents(
  events: Event[],
  sortField: SortField,
  sortOrder: SortOrder
): Event[] {
  const sorted = [...events].sort((a, b) => {
    if (sortField === "dateTime") {
      const aTime = new Date(a.dateTime).getTime();
      const bTime = new Date(b.dateTime).getTime();
      return aTime - bTime;
    }

   
    return a.title.localeCompare(b.title);
  });

  return sortOrder === "desc" ? sorted.reverse() : sorted;
}

export function paginateEvents<T>(
  items: T[],
  page: number,
  pageSize: number
): T[] {
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
}

