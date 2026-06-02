const EditEQ = {
  // Page title and main actions
  title: 'EQ Bearbeiten',
  
  // Loading and error states
  loading: 'Lädt...',
  notFound: 'EQ nicht gefunden',
  notFoundOrError: 'EQ nicht gefunden oder ein Fehler ist aufgetreten',
  noEqIdProvided: 'Keine EQ-ID angegeben',
  fetchError: 'EQ konnte nicht abgerufen werden: {{message}}',
  
  // Form submission
  submit: {
    updateEQ: 'EQ Aktualisieren',
    updatingEQ: 'EQ wird aktualisiert...',
    eqUpdateSuccess: 'EQ erfolgreich aktualisiert!',
    eqUpdateFailed: 'EQ-Aktualisierung fehlgeschlagen: {{message}}',
    questionCreated: 'Frage {{no}} erfolgreich erstellt',
    questionCreateFailed: 'Erstellung von Frage {{no}} fehlgeschlagen: {{message}}',
    questionUpdated: 'Frage {{no}} erfolgreich aktualisiert',
    questionUpdateFailed: 'Aktualisierung von Frage {{no}} fehlgeschlagen: {{message}}',
    questionDeleted: 'Frage {{no}} erfolgreich gelöscht',
    questionDeleteFailed: 'Löschen von Frage {{no}} fehlgeschlagen: {{message}}',
    allQuestionsProcessed: 'Alle Fragen erfolgreich verarbeitet',
    questionsOrRefetchFailed: 'Fragenverarbeitung oder Datenaktualisierung fehlgeschlagen: {{message}}',
    refetchEmptyOrEqNotFound: 'Daten aktualisiert, aber EQ nicht gefunden',
    refetchFailed: 'Datenaktualisierung fehlgeschlagen',
  },
  
  // Validation messages
  validation: {
    noEqId: 'Keine EQ-ID angegeben',
    customerNameRequired: 'Kundenname ist erforderlich',
    addAtLeastOneQuestion: 'Bitte fügen Sie mindestens eine Frage hinzu',
    addContentToQuestion: 'Bitte fügen Sie Inhalt zu mindestens einer Frage hinzu',
  },
};

export default EditEQ; 