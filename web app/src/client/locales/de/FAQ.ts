const FAQ = {
  // Page title and main content
  title: 'EQ Fragen-Manager',
  
  // Loading states
  loading: 'Fragen werden geladen... Dies kann bei großen Datensätzen einen Moment dauern.',
  searching: 'Suche läuft...',
  
  // Error states
  errorLoading: 'Fehler beim Laden der Fragen',
  errorDescription: 'Wenn Sie mit einem großen Datensatz arbeiten, versuchen Sie bitte, die Seite zu aktualisieren oder wenden Sie sich an den Support.',
  
  // Filters
  filters: {
    selectCustomer: 'Kunde auswählen',
    allCustomers: 'Alle Kunden',
    keyword: 'Stichwort',
    startDate: 'Startdatum',
    endDate: 'Enddatum',
    status: 'Status',
    allStatuses: 'Alle Status',
    stgPN: 'STG P/N',
  },
  
  // Table
  table: {
    title: 'Technische Fragen',
    description: 'Beschreibung',
    expand: 'Erweitern',
    collapse: 'Einklappen',
    noResults: 'Keine Fragen gefunden, die Ihren Kriterien entsprechen.',
    noDescription: 'Keine Beschreibung verfügbar',
  },
  
  // Question details
  details: {
    questionDetails: 'Fragen-Details',
    questionNo: 'Fragen-Nr.',
    created: 'Erstellt',
    questionId: 'Fragen-ID',
    description: 'Beschreibung',
    descriptionImages: 'Beschreibungsbilder',
    stgSuggestion: 'STG-Vorschlag',
    suggestionImages: 'Vorschlagsbilder',
    
    // EQ Information
    eqInformation: 'EQ-Informationen',
    eqCreated: 'EQ erstellt',
    status: 'Status',
    engineer: 'Ingenieur',
    customer: 'Kunde',
    fileName: 'Dateiname',
    eqId: 'EQ-ID',
    
    // Part Numbers
    stgPN: 'STG P/N',
    customerPN: 'Kunden P/N',
    factoryPN: 'Werk P/N',
    
    // Technical Specifications
    baseMaterial: 'Basismaterial',
    solderMask: 'Lötstopplack',
    viaPluggingType: 'Via-Füllungstyp',
    panelSize: 'Panelgröße',
    
    // Signature Information
    signatureInformation: 'Unterschriften-Informationen',
    stgSignatureDate: 'STG-Unterschriftsdatum',
    customerSignatureDate: 'Kunden-Unterschriftsdatum',
    stgSignatures: 'STG-Unterschriften',
    customerSignatures: 'Kunden-Unterschriften',
    signatures: 'Unterschrift(en)',
    
    // Customer Response
    customerResponse: 'Kundenantwort',
    
    // Status values
    unknown: 'Unbekannt',
  },
  
  // Pagination
  pagination: {
    showing: 'Zeige',
    to: 'bis',
    of: 'von',
    results: 'Ergebnissen',
    itemsPerPage: 'Einträge pro Seite:',
    jumpToPage: 'Zu Seite springen:',
    go: 'Los',
  },
  
  // Image section (from ImageSection component)
  images: {
    noContent: 'Kein Inhalt',
    clickToView: 'Zum Anzeigen klicken',
    resetTranslation: 'Übersetzung zurücksetzen',
  },
  
  // Translation functionality
  translation: {
    translationFailed: 'Übersetzung fehlgeschlagen',
    showOriginal: 'Original anzeigen',
    showTranslation: 'Übersetzung anzeigen',
    translateTo: 'Übersetzen nach',
    translating: 'Übersetze...',
    tryAgain: 'Erneut versuchen',
  },
};

export default FAQ; 