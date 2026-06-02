const FAQ = {
  // Page title and main content
  title: 'ตัวจัดการคำถาม EQ',
  
  // Loading states
  loading: 'กำลังโหลดคำถาม... อาจใช้เวลาสักครู่สำหรับชุดข้อมูลขนาดใหญ่',
  searching: 'กำลังค้นหา...',
  
  // Error states
  errorLoading: 'เกิดข้อผิดพลาดในการโหลดคำถาม',
  errorDescription: 'หากคุณกำลังทำงานกับชุดข้อมูลขนาดใหญ่ กรุณาลองรีเฟรชหน้าหรือติดต่อฝ่ายสนับสนุน',
  
  // Filters
  filters: {
    selectCustomer: 'เลือกลูกค้า',
    allCustomers: 'ลูกค้าทั้งหมด',
    keyword: 'คำสำคัญ',
    startDate: 'วันที่เริ่มต้น',
    endDate: 'วันที่สิ้นสุด',
    status: 'สถานะ',
    allStatuses: 'สถานะทั้งหมด',
    stgPN: 'STG P/N',
  },
  
  // Table
  table: {
    title: 'คำถามทางวิศวกรรม',
    description: 'คำอธิบาย',
    expand: 'ขยาย',
    collapse: 'ย่อ',
    noResults: 'ไม่พบคำถามที่ตรงกับเงื่อนไขของคุณ',
    noDescription: 'ไม่มีคำอธิบาย',
  },
  
  // Question details
  details: {
    questionDetails: 'รายละเอียดคำถาม',
    questionNo: 'หมายเลขคำถาม',
    created: 'สร้างเมื่อ',
    questionId: 'ID คำถาม',
    description: 'คำอธิบาย',
    descriptionImages: 'รูปภาพคำอธิบาย',
    stgSuggestion: 'ข้อเสนอแนะ STG',
    suggestionImages: 'รูปภาพข้อเสนอแนะ',
    
    // EQ Information
    eqInformation: 'ข้อมูล EQ',
    eqCreated: 'สร้าง EQ เมื่อ',
    status: 'สถานะ',
    engineer: 'วิศวกร',
    customer: 'ลูกค้า',
    fileName: 'ชื่อไฟล์',
    eqId: 'EQ ID',
    
    // Part Numbers
    stgPN: 'STG P/N',
    customerPN: 'ลูกค้า P/N',
    factoryPN: 'โรงงาน P/N',
    
    // Technical Specifications
    baseMaterial: 'วัสดุฐาน',
    solderMask: 'หน้ากากบัดกรี',
    viaPluggingType: 'ประเภทการอุดรู Via',
    panelSize: 'ขนาดแผง',
    
    // Signature Information
    signatureInformation: 'ข้อมูลลายเซ็น',
    stgSignatureDate: 'วันที่ลายเซ็น STG',
    customerSignatureDate: 'วันที่ลายเซ็นลูกค้า',
    stgSignatures: 'ลายเซ็น STG',
    customerSignatures: 'ลายเซ็นลูกค้า',
    signatures: 'ลายเซ็น',
    
    // Customer Response
    customerResponse: 'การตอบกลับของลูกค้า',
    
    // Status values
    unknown: 'ไม่ทราบ',
  },
  
  // Pagination
  pagination: {
    showing: 'แสดง',
    to: 'ถึง',
    of: 'จาก',
    results: 'ผลลัพธ์',
    itemsPerPage: 'รายการต่อหน้า:',
    jumpToPage: 'ไปที่หน้า:',
    go: 'ไป',
  },
  
  // Image section (from ImageSection component)
  images: {
    noContent: 'ไม่มีเนื้อหา',
    clickToView: 'คลิกเพื่อดู',
    resetTranslation: 'รีเซ็ตการแปล',
  },
  
  // Translation functionality
  translation: {
    translationFailed: 'การแปลล้มเหลว',
    showOriginal: 'แสดงต้นฉบับ',
    showTranslation: 'แสดงการแปล',
    translateTo: 'แปลเป็น',
    translating: 'กำลังแปล...',
    tryAgain: 'ลองอีกครั้ง',
  },
};

export default FAQ; 