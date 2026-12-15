import React from 'react';
import ScheduleSection from '../components/ScheduleSection';
import CountdownTimer from '../components/CountdownTimer';

export default function SchedulePage() {
  return (
    <main>
      <CountdownTimer />
      <ScheduleSection />
    </main>
  );
}
