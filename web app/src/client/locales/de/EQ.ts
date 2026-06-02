const EQ = {
  // Page title and main content
  title: 'EQ Suchen',
  
  // Loading and error states
  loading: {
    title: 'EQ-Daten werden geladen...',
    message: 'Bitte warten Sie, während wir die EQ-Daten abrufen.',
    error: 'Fehler beim Laden der EQ-Daten: {{message}}',
  },
  
  // Selection status
  selection: {
    itemsSelected: '{{count}} Element(e) ausgewählt',
    selectAll: 'Alle auswählen',
    clearSelection: 'Auswahl löschen',
  },
  
  // Filters section
  filters: {
    keywordSearch: 'Stichwortsuche',
    keywordPlaceholder: 'Suchen...',
    startDate: 'Startdatum',
    endDate: 'Enddatum',
    datePlaceholder: 'YYYY/MM/DD',
    customerName: 'Kundenname',
    selectCustomer: 'Kunde auswählen',
    allCustomers: 'Alle Kunden',
    engineerName: 'Ingenieur-Name',
    selectEngineer: 'Ingenieur auswählen',
    allEngineers: 'Alle Ingenieure',
    allStatus: 'Alle Status',
    selectStatus: 'Status auswählen',
    allStatuses: 'Alle Status',
  },
  
  // Action buttons
  actions: {
    selectAll: 'Alle auswählen',
    createNewCase: 'Neuen Fall erstellen',
    editEQ: 'EQ bearbeiten',
    exportEQ: 'EQ exportieren',
    deleteSelected: 'Ausgewählte löschen ({{count}})',
    
    // Toast messages for actions
    selectToEdit: 'Bitte wählen Sie einen EQ-Datensatz zum Bearbeiten aus',
    selectOnlyOne: 'Bitte wählen Sie nur einen EQ-Datensatz zum Bearbeiten aus',
    selectToDelete: 'Bitte wählen Sie EQ-Datensätze zum Löschen aus',
    selectItemsToDelete: 'Bitte wählen Sie Elemente zum Löschen aus',
    deleteConfirm: 'Sind Sie sicher, dass Sie {{count}} EQ-Datensatz/Datensätze löschen möchten? Diese Aktion kann nicht rückgängig gemacht werden.',
    deleteSuccess: '{{count}} EQ(s) erfolgreich gelöscht',
    deleteFailed: 'Löschen der ausgewählten EQs fehlgeschlagen',
    exportAll: 'Alle EQ-Datensätze werden exportiert',
    exportSelected: '{{count}} ausgewählte EQ-Datensätze werden exportiert',
    exportSuccess: '{{count}} Datei(en) erfolgreich exportiert',
    exportFailed: 'Export der EQs fehlgeschlagen',
    noFilesToDownload: 'Keine Dateien zum Download verfügbar',
  },
  
  // File upload functionality
  upload: {
    uploadFile: 'Datei hochladen',
    replace: 'Ersetzen',
    processing: 'Verarbeitung läuft...',
    success: '{{fileName}} erfolgreich verarbeitet mit {{questionsCount}} Fragen',
    replaceSuccess: 'Erfolgreich ersetzt mit {{fileName}} mit {{questionsCount}} Fragen',
    replaceError: 'EQ konnte nicht ersetzt werden. Bitte versuchen Sie es erneut.',
    invalidFileType: 'Ungültiger Dateityp. Nur Excel-Dateien (.xlsx, .xls) werden unterstützt.',
    fileTooLarge: 'Datei ist zu groß. Maximale Größe ist 10MB.',
    unsupportedTemplate: 'Datei entspricht keiner unterstützten Vorlage (CEA, EQ, starteam).',
    connectionError: 'Verbindung zum Verarbeitungsservice nicht möglich. Bitte versuchen Sie es später erneut.',
    generalError: 'Verarbeitung der Excel-Datei fehlgeschlagen. Bitte versuchen Sie es erneut.',
  },
  
  // Data table
  table: {
    headers: {
      select: 'Auswählen',
      id: 'ID',
      eqStat: 'EQ-Status',
      closeD: 'Schließ-D',
      customer: 'Kunde',
      customerPN: 'Kunden P/N',
      factoryPN: 'Werk P/N',
      engineer: 'Ingenieur',
      stgPN: 'STG P/N',
    },
    
    // Table content
    noRecords: 'Keine EQ-Datensätze gefunden',
    unknown: 'Unbekannt',
    notAvailable: '-',
    
    // Status values
    status: {
      pending: 'Ausstehend',
      reviewing: 'In Prüfung',
      closed: 'Geschlossen',
      unknown: 'Unbekannt',
    },
  },
  
  // Pagination
  pagination: {
    pageInfo: 'Seite {{currentPage}} von {{totalPages}} (Gesamt {{totalCount}} Elemente)',
    previousPage: 'Vorherige Seite',
    nextPage: 'Nächste Seite',
  },
  
  // General error message
  error: 'Fehler: {{message}}',
};

export default EQ; 