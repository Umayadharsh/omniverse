import React from 'react';
import EventsCatalogueSection from '../components/EventsCatalogueSection';

export default function EventsPage() {
  return (
    <main>
      <EventsCatalogueSection variant="page" syncQueryWithUrl />
    </main>
  );
}
