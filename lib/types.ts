export type EventCategory = "conference" | "webinar" | "meeting" | "concert";

export type EventStatus = "planned" | "completed" | "cancelled";

export type SortField = "dateTime" | "title";

export type SortOrder = "asc" | "desc";

export interface Event {
  id: string;
  title: string;
  description?: string;
  dateTime: string;
  category: EventCategory;
  status: EventStatus;
  isFavorite: boolean;
   imageSrc?: string;
}

export interface EventFilters {
  category: EventCategory | "all";
  status: EventStatus | "all";
  searchQuery: string;
  sortField: SortField;
  sortOrder: SortOrder;
  showFavoritesOnly: boolean;
}
