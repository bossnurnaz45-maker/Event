"use client";

import { useEffect, useMemo, useReducer, useState } from "react";
import type { Event, EventFilters } from "../../../lib/types";
import { eventsMock } from "../../../lib/eventsMock";
import { loadEvents, saveEvents } from "../../../lib/storage";
import {
  addEvent,
  deleteEvent,
  filterEvents,
  paginateEvents,
  sortEvents,
  toggleFavorite,
  updateEvent,
} from "../../../lib/eventsService";
import styles from "./EventDashboard.module.css";
import Header from "../Header/Header";
import EventTabs from "./EventTabs/EventTabs";
import EventFilters from "./EventFilters/EventFilters";
import EventCards from "./EventCards/EventCards";
import EventTable from "./EventTable/EventTable";
import Pagination from "./Pagination/Pagination";
import ConfirmDialog from "./ConfirmDialog/ConfirmDialog";
import Notification from "./Notification/Notification";
import EventForm from "./EventForm/EventForm";

type EventDashboardProps = {
  initialEvents: Event[];
};

type ViewMode = "cards" | "table";

type State = {
  events: Event[];
  filters: EventFilters;
  viewMode: ViewMode;
  currentPage: number;
  pageSize: number;
};

type Action =
  | { type: "setEvents"; payload: Event[] }
  | { type: "setFilters"; payload: Partial<EventFilters> }
  | { type: "setViewMode"; payload: ViewMode }
  | { type: "setPage"; payload: number };

const initialFilters: EventFilters = {
  category: "all",
  status: "all",
  searchQuery: "",
  sortField: "dateTime",
  sortOrder: "asc",
  showFavoritesOnly: false,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "setEvents":
      return { ...state, events: action.payload };
    case "setFilters":
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
        currentPage: 1,
      };
    case "setViewMode":
      return { ...state, viewMode: action.payload };
    case "setPage":
      return { ...state, currentPage: action.payload };
    default:
      return state;
  }
}

export default function EventDashboard({ initialEvents }: EventDashboardProps) {
  const [state, dispatch] = useReducer(reducer, {
    events: [],
    filters: initialFilters,
    viewMode: "cards",
    currentPage: 1,
    pageSize: 6,
  });

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [notification, setNotification] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  useEffect(() => {
    const stored = loadEvents();
    if (stored.length > 0) {
      dispatch({ type: "setEvents", payload: stored });
    } else {
      dispatch({ type: "setEvents", payload: initialEvents.length ? initialEvents : eventsMock });
    }
  }, [initialEvents]);

  useEffect(() => {
    if (state.events.length > 0) {
      saveEvents(state.events);
    }
  }, [state.events]);

  useEffect(() => {
    if (!notification) return;
    const timer = setTimeout(() => setNotification(null), 3000);
    return () => clearTimeout(timer);
  }, [notification]);

  const filteredAndSorted = useMemo(() => {
    const filtered = filterEvents(state.events, state.filters);
    return sortEvents(filtered, state.filters.sortField, state.filters.sortOrder);
  }, [state.events, state.filters]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredAndSorted.length / state.pageSize)
  );

  const pagedEvents = paginateEvents(
    filteredAndSorted,
    Math.min(state.currentPage, totalPages),
    state.pageSize
  );

  const handleAddEventClick = () => {
    setEditingEvent(null);
    setIsFormOpen(true);
  };

  const handleSaveEvent = (event: Event) => {
    const exists = state.events.some((e) => e.id === event.id);
    const nextEvents = exists
      ? updateEvent(state.events, event)
      : addEvent(state.events, event);
    dispatch({ type: "setEvents", payload: nextEvents });
    setIsFormOpen(false);
    setEditingEvent(null);
    setNotification({
      type: "success",
      message: exists ? "Событие обновлено" : "Событие добавлено",
    });
  };

  const handleEditEvent = (event: Event) => {
    setEditingEvent(event);
    setIsFormOpen(true);
  };

  const handleDeleteConfirmed = () => {
    if (!confirmDeleteId) return;
    const nextEvents = deleteEvent(state.events, confirmDeleteId);
    dispatch({ type: "setEvents", payload: nextEvents });
    setConfirmDeleteId(null);
    setNotification({ type: "success", message: "Событие удалено" });
  };

  const handleToggleFavorite = (id: string) => {
    const nextEvents = toggleFavorite(state.events, id);
    dispatch({ type: "setEvents", payload: nextEvents });
  };

  const handleExportJson = () => {
    const blob = new Blob(
      [JSON.stringify(filteredAndSorted, null, 2)],
      { type: "application/json" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "events.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={styles.dashboard}>
      <Header
        title="Панель мероприятий"
        searchValue={state.filters.searchQuery}
        onSearchChange={(value) =>
          dispatch({ type: "setFilters", payload: { searchQuery: value } })
        }
        onAddEvent={handleAddEventClick}
        onExportJson={handleExportJson}
      />

      <div className={styles.content}>
        <EventTabs
          activeTab={state.filters.showFavoritesOnly ? "favorites" : "all"}
          onChange={(tab) =>
            dispatch({
              type: "setFilters",
              payload: { showFavoritesOnly: tab === "favorites" },
            })
          }
        />

        <EventFilters
          filters={state.filters}
          viewMode={state.viewMode}
          onChangeFilters={(changes) =>
            dispatch({ type: "setFilters", payload: changes })
          }
          onChangeViewMode={(mode) =>
            dispatch({ type: "setViewMode", payload: mode })
          }
        />

        {filteredAndSorted.length === 0 ? (
          <div className={styles.emptyState}>
            Мероприятия не найдены по текущим фильтрам.
          </div>
        ) : (
          <>
            {state.viewMode === "cards" ? (
              <EventCards
                events={pagedEvents}
                onEdit={handleEditEvent}
                onDelete={(id) => setConfirmDeleteId(id)}
                onToggleFavorite={handleToggleFavorite}
              />
            ) : (
              <EventTable
                events={pagedEvents}
                onEdit={handleEditEvent}
                onDelete={(id) => setConfirmDeleteId(id)}
                onToggleFavorite={handleToggleFavorite}
              />
            )}

            <Pagination
              currentPage={state.currentPage}
              totalPages={totalPages}
              onPageChange={(page) =>
                dispatch({ type: "setPage", payload: page })
              }
            />
          </>
        )}
      </div>

      {isFormOpen && (
        <EventForm
          initialEvent={editingEvent}
          onSave={handleSaveEvent}
          onCancel={() => {
            setIsFormOpen(false);
            setEditingEvent(null);
          }}
        />
      )}

      <ConfirmDialog
        isOpen={confirmDeleteId !== null}
        message="Удалить это мероприятие?"
        onConfirm={handleDeleteConfirmed}
        onCancel={() => setConfirmDeleteId(null)}
      />

      {notification && (
        <Notification
          type={notification.type}
          message={notification.message}
          onClose={() => setNotification(null)}
        />
      )}
    </div>
  );
}

