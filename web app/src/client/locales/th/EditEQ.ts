const EditEQ = {
  // Page title and main actions
  title: 'แก้ไข EQ',
  
  // Loading and error states
  loading: 'กำลังโหลด...',
  notFound: 'ไม่พบ EQ',
  notFoundOrError: 'ไม่พบ EQ หรือเกิดข้อผิดพลาด',
  noEqIdProvided: 'ไม่ได้ระบุ EQ ID',
  fetchError: 'ไม่สามารถดึงข้อมูล EQ ได้: {{message}}',
  
  // Form submission
  submit: {
    updateEQ: 'อัปเดต EQ',
    updatingEQ: 'กำลังอัปเดต EQ...',
    eqUpdateSuccess: 'อัปเดต EQ สำเร็จ!',
    eqUpdateFailed: 'อัปเดต EQ ล้มเหลว: {{message}}',
    questionCreated: 'สร้างคำถาม {{no}} สำเร็จ',
    questionCreateFailed: 'สร้างคำถาม {{no}} ล้มเหลว: {{message}}',
    questionUpdated: 'อัปเดตคำถาม {{no}} สำเร็จ',
    questionUpdateFailed: 'อัปเดตคำถาม {{no}} ล้มเหลว: {{message}}',
    questionDeleted: 'ลบคำถาม {{no}} สำเร็จ',
    questionDeleteFailed: 'ลบคำถาม {{no}} ล้มเหลว: {{message}}',
    allQuestionsProcessed: 'ประมวลผลคำถามทั้งหมดสำเร็จ',
    questionsOrRefetchFailed: 'การประมวลผลคำถามหรือการรีเฟรชข้อมูลล้มเหลว: {{message}}',
    refetchEmptyOrEqNotFound: 'รีเฟรชข้อมูลแล้วแต่ไม่พบ EQ',
    refetchFailed: 'รีเฟรชข้อมูลล้มเหลว',
  },
  
  // Validation messages
  validation: {
    noEqId: 'ไม่ได้ระบุ EQ ID',
    customerNameRequired: 'ต้องระบุชื่อลูกค้า',
    addAtLeastOneQuestion: 'กรุณาเพิ่มคำถามอย่างน้อยหนึ่งข้อ',
    addContentToQuestion: 'กรุณาเพิ่มเนื้อหาให้กับคำถามอย่างน้อยหนึ่งข้อ',
  },
};

export default EditEQ; 