const CreateEQ = {
  // Page title and main actions
  title: 'EQ Erstellen',
  
  // Form submission
  submit: {
    createEQ: 'EQ Erstellen',
    creatingEQ: 'EQ wird erstellt...',
    success: 'EQ erfolgreich erstellt!',
    failed: 'EQ-Erstellung fehlgeschlagen. Bitte versuchen Sie es erneut.',
  },
  
  // Validation messages
  validation: {
    customerNameRequired: 'Kundenname ist erforderlich',
    addAtLeastOneQuestion: 'Bitte fügen Sie mindestens eine Frage hinzu',
    addContentToQuestion: 'Bitte fügen Sie Inhalt zu mindestens einer Frage hinzu',
    enterTextFirst: 'Bitte geben Sie zuerst Text in den Ingenieur-Vorschlag ein',
  },
  
  // Progress tracking
  progress: {
    unsavedChanges: 'Ihr Fortschritt wird automatisch gespeichert. Sie können diese Seite sicher schließen und später zurückkehren.',
    lastSaved: 'Zuletzt gespeichert',
    justNow: 'Gerade eben',
    minutesAgo: 'vor {{minutes}} Minuten',
  },
  
  // Form reset
  reset: {
    resetForm: 'Formular zurücksetzen',
    confirmMessage: 'Sind Sie sicher, dass Sie das Formular zurücksetzen möchten? Alle ungespeicherten Änderungen gehen verloren.',
    success: 'Formular wurde zurückgesetzt',
  },
  
  // EQ Information Form
  eqInformation: {
    title: 'EQ-Informationen',
    customerName: 'Kundenname',
    customerNameRequired: 'Kundenname *',
    customerNamePlaceholder: 'Bitte geben Sie den Kundennamen ein, z.B. ABC Unternehmen',
    customerPN: 'Kunden P/N',
    customerPNPlaceholder: 'Bitte geben Sie die Kunden-Teilenummer ein, z.B. 83000573B0',
    stgPN: 'STG P/N',
    stgPNPlaceholder: 'Bitte geben Sie die STG-Teilenummer ein, z.B. 02R025178.A00',
    factoryPN: 'Werk P/N',
    factoryPNPlaceholder: 'Bitte geben Sie die Werk-Teilenummer ein, z.B. J0200464A00.0',
    factoryEngineer: 'Werksingenieur',
    factoryEngineerPlaceholder: 'Bitte geben Sie den Namen des Werksingenieurs ein, z.B. Hans Müller',
    date: 'Datum',
    viaPluggingType: 'Via-Füllungstyp',
    viaPluggingTypePlaceholder: 'Bitte geben Sie den Via-Füllungstyp ein',
    size: 'Größe (mm*mm)',
    sizePlaceholder: 'Bitte geben Sie die Lieferpanelgröße ein, z.B. 500*600 mm',
    baseMaterial: 'Basismaterial',
    baseMaterialPlaceholder: 'Bitte geben Sie den Basismaterialtyp ein, z.B. FR4',
    solderMask: 'Lötstopplack',
    solderMaskPlaceholder: 'Bitte geben Sie Lötstopplack-Informationen ein, z.B. Glänzend Grün',
    allStatus: 'Alle Status',
    selectStatus: 'Status auswählen',
    statusPending: 'Ausstehend',
    statusReviewing: 'In Prüfung',
    statusClosed: 'Geschlossen',
  },
  
  // EQ List (Questions)
  eqList: {
    title: 'EQ-Liste',
    newQuestion: 'Neue Frage',
    addAnotherQuestion: 'Weitere Frage hinzufügen',
    noQuestionsAlert: 'Bitte fügen Sie mindestens eine Frage hinzu.',
  },
  
  // Question Form
  question: {
    title: 'Frage',
    description: 'Beschreibung',
    descriptionPlaceholder: 'Fragebeschreibung',
    engineerSuggestion: 'Ingenieur-Vorschlag',
    engineerSuggestionPlaceholder: 'Ingenieur-Vorschlag',
    customerResponse: 'Kundenantwort',
    customerResponsePlaceholder: 'Kundenantwort',
    
    // AI Analysis functionality
    aiAnalysis: 'KI-Analyse',
    analyzing: 'Analysiere...',
    aiAnalysisSuccess: 'Beschreibung erfolgreich verfeinert!',
    aiAnalysisFailed: 'Beschreibungsanalyse fehlgeschlagen. Bitte versuchen Sie es erneut.',
    
    // Search functionality
    searchSimilar: 'Ähnliche Fragen suchen',
    searching: 'Suchen...',
    similarQuestions: 'Ähnliche Fragen',
    customerSpecifications: 'Kundenspezifikationen',
    found: 'gefunden',
    noSimilarFound: 'Keine ähnlichen Fragen gefunden. Versuchen Sie andere Suchbegriffe.',
    noSpecificationsFound: 'Keine ähnlichen Spezifikationen gefunden. Versuchen Sie andere Suchbegriffe.',
    searchSuccess: '{{count}} ähnliche Fragen und {{specCount}} Spezifikationen gefunden',
    searchNoResults: 'Keine ähnlichen Fragen oder Spezifikationen gefunden',
    searchFailed: 'Suche nach ähnlichen Fragen fehlgeschlagen. Bitte versuchen Sie es erneut.',
    
    // Tabs
    tabs: {
      questions: 'Fragen',
      specifications: 'Spezifikationen',
    },
    
    // Table headers
    tableHeaders: {
      no: 'Nr.',
      description: 'Beschreibung',
      suggestion: 'Vorschlag',
      customerResponse: 'Kundenantwort',
      similarity: 'Ähnlichkeit',
      date: 'Datum',
      // Specification headers
      customer: 'Kunde',
      fileName: 'Dateiname',
      content: 'Inhalt',
      page: 'Seite',
    },
    
    // Common values
    notAvailable: 'N/V',
  },
  
  // File Upload
  fileUpload: {
    uploadImage: 'Bild hochladen (Gerber-Dateien nicht unterstützt)',
    attachment: 'Anhang',
    customerResponseAttachment: 'Kundenantwort-Anhang',
    limitDescription: 'Limit 200MB pro Datei • JPG, JPEG, PNG',
    noFileChosen: 'Keine Datei ausgewählt',
    filesSelected: 'Datei(en) ausgewählt',
    fileCount: '{{count}}',
    dragAndDrop: 'Dateien hier hineinziehen',
    chooseFiles: 'Dateien auswählen',
    uploading: 'Hochladen...',
    
    // File operations
    uploadSuccess: '{{count}} Datei(en) erfolgreich hochgeladen',
    uploadFailed: 'Datei-Upload fehlgeschlagen',
    uploadFailedSingle: 'Upload von {{fileName}} fehlgeschlagen',
    downloadSuccess: 'Datei erfolgreich heruntergeladen',
    downloadFailed: 'Datei-Download fehlgeschlagen',
    deleteSuccess: 'Datei erfolgreich gelöscht',
    deleteFailed: 'Datei löschen fehlgeschlagen',
    
    // Validation messages
    fileTooLarge: 'Datei {{fileName}} ist zu groß. Maximale Größe ist {{maxSize}}MB.',
    fileTypeNotAccepted: 'Datei {{fileName}} ist kein akzeptierter Dateityp.',
    
    // File info
    megabytes: 'MB',
  },
};

export default CreateEQ; 