
import React from 'react';
import { UpcomingEvent } from '../types';

interface UpcomingEventsProps {
  events: UpcomingEvent[];
}

export const UpcomingEvents: React.FC<UpcomingEventsProps> = ({ events }) => {
  return (
    <div className="bg-gray-800/50 rounded-2xl p-4">
      <h3 className="text-sm font-semibold text-gray-400 uppercase px-2 mb-3">📅 UPCOMING</h3>
      <ul className="space-y-3">
        {events.map((event) => (
          <li key={event.id} className="text-gray-300 flex justify-between items-center text-sm ml-2">
            <span>• {event.title}</span>
            <span className="text-gray-500">{event.timeframe}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
