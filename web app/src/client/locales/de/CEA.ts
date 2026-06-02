const CEA = {
  // Page title and description
  title: 'Kunden-Engineering-Genehmigungen',
  description: 'Verwalten und verfolgen Sie Engineering-Genehmigungsdokumente',
  
  // Header actions
  newApproval: 'Neue Genehmigung',
  export: 'Exportieren',
  edit: 'Bearbeiten',
  delete: 'Löschen',
  
  // Search and filters
  searchPlaceholder: 'Genehmigungen suchen...',
  clearFilters: 'Filter löschen',
  
  // Filter labels
  filters: {
    customer: 'Kunde',
    factoryEngineer: 'Werks-Ingenieur',
    questionStatus: 'Anfrage-Status',
    dateFrom: 'Datum von',
    dateTo: 'Datum bis',
    allCustomers: 'Alle Kunden',
    allEngineers: 'Alle Ingenieure',
    allStatuses: 'Alle Status',
  },
  
  // Stats cards
  stats: {
    totalApprovals: 'Genehmigungen gesamt',
    closedApprovals: 'Geschlossene Genehmigungen',
    openApprovals: 'Offene Genehmigungen',
    thisMonth: 'Diesen Monat',
  },
  
  // Approval list
  list: {
    title: 'Genehmigungen',
    noApprovals: 'Keine Genehmigungen gefunden',
    noApprovalsDescription: 'Erstellen Sie Ihre erste Kunden-Engineering-Genehmigung, um zu beginnen.',
  },
  
  // Status values
  status: {
    noQuestions: 'Keine Anfragen',
    closed: 'Geschlossen',
    open: 'Offen',
    inProgress: 'In Bearbeitung',
  },
  
  // Form labels and placeholders
  form: {
    customerName: 'Kundenname',
    customerNameRequired: 'Kundenname *',
    customerNamePlaceholder: 'Kundenname eingeben',
    factoryEngineer: 'Werks-Ingenieur',
    factoryEngineerPlaceholder: 'Ingenieur-Name eingeben',
    fileName: 'Dateiname',
    fileNameRequired: 'Dateiname *',
    fileNamePlaceholder: 'Dateiname eingeben',
    date: 'Datum',
    baseMaterial: 'Basismaterial',
    baseMaterialPlaceholder: 'Basismaterial eingeben',
    solderMask: 'Lötstopplack',
    solderMaskPlaceholder: 'Lötstopplack eingeben',
    approvalStatement: 'Genehmigungserklärung',
    approvalStatementPlaceholder: 'Genehmigungserklärung eingeben',
    signatureDate: 'Unterschriftsdatum',
    notSpecified: 'Nicht angegeben',
  },
  
  // Part numbers section
  partNumbers: {
    title: 'Teilenummern',
    customerPN: 'Kunden-Teilenummer',
    customerPNPlaceholder: 'Kunden-Teilenummer eingeben',
    factoryPN: 'Werks-Teilenummer',
    factoryPNPlaceholder: 'Werks-Teilenummer eingeben',
    stgPN: 'STG-Teilenummer',
    stgPNPlaceholder: 'STG-Teilenummer eingeben',
    addPartNumber: 'Teilenummer hinzufügen',
    removePartNumber: 'Entfernen',
  },
  
  // Materials section
  materials: {
    title: 'Materialien',
  },
  
  // Questions section
  questions: {
    title: 'Engineering-Anfragen',
    addQuestion: 'Anfrage hinzufügen',
    removeQuestion: 'Anfrage entfernen',
    noQuestions: 'Noch keine Anfragen hinzugefügt. Klicken Sie auf "Anfrage hinzufügen", um zu beginnen.',
    description: 'Beschreibung',
    descriptionPlaceholder: 'Anfrage-Beschreibung',
    factorySuggestion: 'Werks-Vorschlag',
    factorySuggestionPlaceholder: 'Werks-Vorschlag',
    customerResponse: 'Kunden-Antwort',
    customerResponsePlaceholder: 'Kunden-Antwort',
    status: 'Status',
    images: 'Bilder',
  },
  
  // Approval section
  approval: {
    title: 'Genehmigungserklärung',
    signatures: 'Unterschriften',
    noApprovalStatement: 'Keine Genehmigungserklärung bereitgestellt.',
  },
  
  // Tabs
  tabs: {
    basicInfo: 'Grundinformationen',
    partNumbers: 'Teilenummern',
    questions: 'Anfragen',
    approval: 'Genehmigung',
    overview: 'Übersicht',
    materials: 'Materialien',
  },
  
  // Dialog titles and descriptions
  dialogs: {
    create: {
      title: 'Kunden-Engineering-Genehmigung erstellen',
      description: 'Erstellen Sie eine neue Kunden-Engineering-Genehmigung mit zugehörigen Anfragen und Dokumentation.',
    },
    edit: {
      title: 'Kunden-Engineering-Genehmigung bearbeiten',
      description: 'Aktualisieren Sie die Informationen der Kunden-Engineering-Genehmigung.',
    },
    delete: {
      title: 'Kunden-Engineering-Genehmigung löschen',
      description: 'Sind Sie sicher, dass Sie diese Kunden-Engineering-Genehmigung löschen möchten? Diese Aktion kann nicht rückgängig gemacht werden und entfernt die Genehmigung und alle zugehörigen Anfragen dauerhaft.',
    },
  },
  
  // Buttons
  buttons: {
    create: 'Genehmigung erstellen',
    update: 'Genehmigung aktualisieren',
    cancel: 'Abbrechen',
    save: 'Speichern',
    creating: 'Erstelle...',
    updating: 'Aktualisiere...',
    deleting: 'Lösche...',
  },
  
  // Toast messages
  messages: {
    createSuccess: 'Kunden-Engineering-Genehmigung erfolgreich erstellt',
    updateSuccess: 'Kunden-Engineering-Genehmigung erfolgreich aktualisiert',
    deleteSuccess: 'Kunden-Engineering-Genehmigung erfolgreich gelöscht',
    exportInfo: 'Export-Funktionalität wird bald implementiert',
    loadError: 'Fehler beim Laden der Kunden-Engineering-Genehmigungen. Bitte versuchen Sie es erneut.',
  },
  
  // Loading states
  loading: 'Lädt...',
  
  // Error states
  error: 'Fehler',
};

export default CEA; 