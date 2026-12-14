
import React from 'react';
import { UpcomingEvent } from '../types';

interface UpcomingEventsProps {
  events: UpcomingEvent[];
}

export const UpcomingEvents: React.FC<UpcomingEventsProps> = ({ events }) => {
  return (
    <section aria-labelledby="upcoming-heading" className="bg-gray-800/50 rounded-2xl p-4">
      <h2 id="upcoming-heading" className="text-sm font-semibold text-gray-400 uppercase px-2 mb-3"><span role="img" aria-label="Calendar">📅</span> UPCOMING</h2>
      <ul className="space-y-3">
        {events.map((event) => (
          <li key={event.id} className="text-gray-300 flex justify-between items-center gap-3 text-sm ml-2">
            <span className="min-w-0 truncate">• {event.title}</span>
            <span className="text-gray-500 shrink-0">{event.timeframe}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};
