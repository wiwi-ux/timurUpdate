'use client';

import { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';

export function CurrentTime() {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    const intervalId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  const formatDate = (date: Date | null) => {
    if (!date) return 'Loading...';
    return new Intl.DateTimeFormat('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  };
  
  const formatTime = (date: Date | null) => {
    if (!date) return '';
    return new Intl.DateTimeFormat('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZoneName: 'shortOffset',
    }).format(date);
  };

  return (
    <div className="flex items-center gap-2">
      <Calendar className="h-4 w-4" />
      <span>{formatDate(time)}, {formatTime(time)}</span>
    </div>
  );
}
