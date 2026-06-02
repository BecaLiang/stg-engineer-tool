const Dashboard = {
  title: 'Dashboard',
  
  // Loading and error states
  loading: 'Laden...',
  noDataAvailable: 'Keine Daten verfügbar',
  unableToLoadData: 'Dashboard-Daten können nicht geladen werden. Bitte versuchen Sie es später erneut.',
  
  // EQs Overview Card
  eqsOverview: {
    title: 'EQ-Übersicht',
    legend: {
      reviewingDescription: 'Ingenieur-Fragenliste wird erstellt',
      pendingDescription: 'Ingenieur-Fragenliste wartet auf Kundenantwort',
      closedDescription: 'Ingenieur-Fragenliste ist bestätigt und geschlossen.',
    },
  },
  
  // Unresolved EQs Card
  unresolvedEQs: {
    title: 'Ungelöste EQs (nach Datum)',
    description: 'Ungelöste EQs: EQs mit Status Überprüfung und Ausstehend.',
    daysDescription: 'Tage = Systemdatum - EQ-Erstellungsdatum',
    over7Days: 'Über 7 Tage',
    between2And7Days: '2 bis 7 Tage',
    under2Days: 'Unter 2 Tage',
    eqsCount: 'EQs',
    viewDetails: 'Details anzeigen',
  },
  
  // Status labels for chart
  status: {
    closed: 'Geschlossen',
    reviewing: 'Überprüfung',
    pending: 'Ausstehend',
  },
};

export default Dashboard; 