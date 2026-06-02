const CreateEQ = {
  // Page title and main actions
  title: 'สร้าง EQ',
  
  // Form submission
  submit: {
    createEQ: 'สร้าง EQ',
    creatingEQ: 'กำลังสร้าง EQ...',
    success: 'สร้าง EQ สำเร็จ!',
    failed: 'สร้าง EQ ล้มเหลว กรุณาลองอีกครั้ง',
  },
  
  // Validation messages
  validation: {
    customerNameRequired: 'ต้องระบุชื่อลูกค้า',
    addAtLeastOneQuestion: 'กรุณาเพิ่มคำถามอย่างน้อยหนึ่งข้อ',
    addContentToQuestion: 'กรุณาเพิ่มเนื้อหาให้กับคำถามอย่างน้อยหนึ่งข้อ',
    enterTextFirst: 'กรุณาป้อนข้อความในข้อเสนอแนะของวิศวกรก่อน',
  },
  
  // Progress tracking
  progress: {
    unsavedChanges: 'ความคืบหน้าของคุณจะถูกบันทึกโดยอัตโนมัติ คุณสามารถปิดหน้านี้และกลับมาใหม่ได้อย่างปลอดภัย',
    lastSaved: 'บันทึกล่าสุด',
    justNow: 'เมื่อสักครู่',
    minutesAgo: '{{minutes}} นาทีที่แล้ว',
  },
  
  // Form reset
  reset: {
    resetForm: 'รีเซ็ตฟอร์ม',
    confirmMessage: 'คุณแน่ใจหรือไม่ว่าต้องการรีเซ็ตฟอร์ม? การเปลี่ยนแปลงที่ยังไม่ได้บันทึกทั้งหมดจะหายไป',
    success: 'ฟอร์มได้รับการรีเซ็ตแล้ว',
  },
  
  // EQ Information Form
  eqInformation: {
    title: 'ข้อมูล EQ',
    customerName: 'ชื่อลูกค้า',
    customerNameRequired: 'ชื่อลูกค้า *',
    customerNamePlaceholder: 'กรุณาป้อนชื่อลูกค้า เช่น บริษัท ABC',
    customerPN: 'ลูกค้า P/N',
    customerPNPlaceholder: 'กรุณาป้อนหมายเลขชิ้นส่วนลูกค้า เช่น 83000573B0',
    stgPN: 'STG P/N',
    stgPNPlaceholder: 'กรุณาป้อนหมายเลขชิ้นส่วน STG เช่น 02R025178.A00',
    factoryPN: 'โรงงาน P/N',
    factoryPNPlaceholder: 'กรุณาป้อนหมายเลขชิ้นส่วนโรงงาน เช่น J0200464A00.0',
    factoryEngineer: 'วิศวกรโรงงาน',
    factoryEngineerPlaceholder: 'กรุณาป้อนชื่อวิศวกรโรงงาน เช่น สมชาย ใจดี',
    date: 'วันที่',
    viaPluggingType: 'ประเภทการอุดรู Via',
    viaPluggingTypePlaceholder: 'กรุณาป้อนประเภทการอุดรู Via',
    size: 'ขนาด (mm*mm)',
    sizePlaceholder: 'กรุณาป้อนขนาดแผงส่งมอบ เช่น 500*600 mm',
    baseMaterial: 'วัสดุฐาน',
    baseMaterialPlaceholder: 'กรุณาป้อนประเภทวัสดุฐาน เช่น FR4',
    solderMask: 'หน้ากากบัดกรี',
    solderMaskPlaceholder: 'กรุณาป้อนข้อมูลหน้ากากบัดกรี เช่น เขียวเงา',
    allStatus: 'สถานะทั้งหมด',
    selectStatus: 'เลือกสถานะ',
    statusPending: 'รอดำเนินการ',
    statusReviewing: 'กำลังตรวจสอบ',
    statusClosed: 'ปิด',
  },
  
  // EQ List (Questions)
  eqList: {
    title: 'รายการ EQ',
    newQuestion: 'คำถามใหม่',
    addAnotherQuestion: 'เพิ่มคำถามอื่น',
    noQuestionsAlert: 'กรุณาเพิ่มคำถามอย่างน้อยหนึ่งข้อ',
  },
  
  // Question Form
  question: {
    title: 'คำถาม',
    description: 'คำอธิบาย',
    descriptionPlaceholder: 'คำอธิบายคำถาม',
    engineerSuggestion: 'ข้อเสนอแนะของวิศวกร',
    engineerSuggestionPlaceholder: 'ข้อเสนอแนะของวิศวกร',
    customerResponse: 'การตอบกลับของลูกค้า',
    customerResponsePlaceholder: 'การตอบกลับของลูกค้า',
    
    // AI Analysis functionality
    aiAnalysis: 'การวิเคราะห์ AI',
    analyzing: 'กำลังวิเคราะห์...',
    aiAnalysisSuccess: 'ปรับปรุงคำอธิบายสำเร็จ!',
    aiAnalysisFailed: 'การวิเคราะห์คำอธิบายล้มเหลว กรุณาลองอีกครั้ง',
    
    // Search functionality
    searchSimilar: 'ค้นหาคำถามที่คล้ายกัน',
    searching: 'กำลังค้นหา...',
    similarQuestions: 'คำถามที่คล้ายกัน',
    customerSpecifications: 'ข้อกำหนดลูกค้า',
    found: 'พบ',
    noSimilarFound: 'ไม่พบคำถามที่คล้ายกัน ลองใช้คำค้นหาอื่น',
    noSpecificationsFound: 'ไม่พบข้อกำหนดที่คล้ายกัน ลองใช้คำค้นหาอื่น',
    searchSuccess: 'พบคำถามที่คล้ายกัน {{count}} รายการ และข้อกำหนด {{specCount}} รายการ',
    searchNoResults: 'ไม่พบคำถามหรือข้อกำหนดที่คล้ายกัน',
    searchFailed: 'การค้นหาคำถามที่คล้ายกันล้มเหลว กรุณาลองใหม่อีกครั้ง',
    
    // Tabs
    tabs: {
      questions: 'คำถาม',
      specifications: 'ข้อกำหนด',
    },
    
    // Table headers
    tableHeaders: {
      no: 'ลำดับ',
      description: 'คำอธิบาย',
      suggestion: 'คำแนะนำ',
      customerResponse: 'การตอบกลับของลูกค้า',
      similarity: 'ความคล้ายคลึง',
      date: 'วันที่',
      // Specification headers
      customer: 'ลูกค้า',
      fileName: 'ชื่อไฟล์',
      content: 'เนื้อหา',
      page: 'หน้า',
    },
    
    // Common values
    notAvailable: 'ไม่มีข้อมูล',
  },
  
  // File Upload
  fileUpload: {
    uploadImage: 'อัปโหลดรูปภาพ (ไม่รองรับไฟล์ Gerber)',
    attachment: 'ไฟล์แนบ',
    customerResponseAttachment: 'ไฟล์แนบการตอบกลับของลูกค้า',
    limitDescription: 'จำกัด 200MB ต่อไฟล์ • JPG, JPEG, PNG',
    noFileChosen: 'ไม่ได้เลือกไฟล์',
    filesSelected: 'ไฟล์ที่เลือก',
    fileCount: '{{count}}',
    dragAndDrop: 'ลากและวางไฟล์ที่นี่',
    chooseFiles: 'เลือกไฟล์',
    uploading: 'กำลังอัปโหลด...',
    
    // File operations
    uploadSuccess: 'อัปโหลดไฟล์สำเร็จ {{count}} ไฟล์',
    uploadFailed: 'อัปโหลดไฟล์ล้มเหลว',
    uploadFailedSingle: 'อัปโหลด {{fileName}} ล้มเหลว',
    downloadSuccess: 'ดาวน์โหลดไฟล์สำเร็จ',
    downloadFailed: 'ดาวน์โหลดไฟล์ล้มเหลว',
    deleteSuccess: 'ลบไฟล์สำเร็จ',
    deleteFailed: 'ลบไฟล์ล้มเหลว',
    
    // Validation messages
    fileTooLarge: 'ไฟล์ {{fileName}} ใหญ่เกินไป ขนาดสูงสุด {{maxSize}}MB',
    fileTypeNotAccepted: 'ไฟล์ {{fileName}} ไม่ใช่ประเภทไฟล์ที่รองรับ',
    
    // File info
    megabytes: 'MB',
  },
};

export default CreateEQ; 