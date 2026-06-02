const EQ = {
  // Page title and main content
  title: 'ค้นหา EQ',
  
  // Loading and error states
  loading: {
    title: 'กำลังโหลดข้อมูล EQ...',
    message: 'กรุณารอสักครู่ขณะที่เราดึงข้อมูล EQ',
    error: 'เกิดข้อผิดพลาดในการโหลดข้อมูล EQ: {{message}}',
  },
  
  // Selection status
  selection: {
    itemsSelected: 'เลือกแล้ว {{count}} รายการ',
    selectAll: 'เลือกทั้งหมด',
    clearSelection: 'ยกเลิกการเลือก',
  },
  
  // Filters section
  filters: {
    keywordSearch: 'ค้นหาด้วยคำสำคัญ',
    keywordPlaceholder: 'ค้นหา...',
    startDate: 'วันที่เริ่มต้น',
    endDate: 'วันที่สิ้นสุด',
    datePlaceholder: 'YYYY/MM/DD',
    customerName: 'ชื่อลูกค้า',
    selectCustomer: 'เลือกลูกค้า',
    allCustomers: 'ลูกค้าทั้งหมด',
    engineerName: 'ชื่อวิศวกร',
    selectEngineer: 'เลือกวิศวกร',
    allEngineers: 'วิศวกรทั้งหมด',
    allStatus: 'สถานะทั้งหมด',
    selectStatus: 'เลือกสถานะ',
    allStatuses: 'สถานะทั้งหมด',
  },
  
  // Action buttons
  actions: {
    selectAll: 'เลือกทั้งหมด',
    createNewCase: 'สร้างเคสใหม่',
    editEQ: 'แก้ไข EQ',
    exportEQ: 'ส่งออก EQ',
    deleteSelected: 'ลบรายการที่เลือก ({{count}})',
    
    // Toast messages for actions
    selectToEdit: 'กรุณาเลือกบันทึก EQ เพื่อแก้ไข',
    selectOnlyOne: 'กรุณาเลือกบันทึก EQ เพียงรายการเดียวเพื่อแก้ไข',
    selectToDelete: 'กรุณาเลือกบันทึก EQ เพื่อลบ',
    selectItemsToDelete: 'กรุณาเลือกรายการที่จะลบ',
    deleteConfirm: 'คุณแน่ใจหรือไม่ว่าต้องการลบบันทึก EQ {{count}} รายการ? การดำเนินการนี้ไม่สามารถยกเลิกได้',
    deleteSuccess: 'ลบ EQ {{count}} รายการสำเร็จ',
    deleteFailed: 'ลบ EQ ที่เลือกไว้ล้มเหลว',
    exportAll: 'กำลังส่งออกบันทึก EQ ทั้งหมด',
    exportSelected: 'กำลังส่งออกบันทึก EQ {{count}} รายการที่เลือก',
    exportSuccess: 'ส่งออกไฟล์ {{count}} ไฟล์สำเร็จ',
    exportFailed: 'ส่งออก EQ ล้มเหลว',
    noFilesToDownload: 'ไม่มีไฟล์สำหรับดาวน์โหลด',
  },
  
  // File upload functionality
  upload: {
    uploadFile: 'อัปโหลดไฟล์',
    replace: 'แทนที่',
    processing: 'กำลังประมวลผล...',
    success: 'ประมวลผล {{fileName}} สำเร็จ พร้อม {{questionsCount}} คำถาม',
    replaceSuccess: 'แทนที่สำเร็จด้วย {{fileName}} ที่มี {{questionsCount}} คำถาม',
    replaceError: 'ไม่สามารถแทนที่ EQ ได้ กรุณาลองใหม่',
    invalidFileType: 'ประเภทไฟล์ไม่ถูกต้อง รองรับเฉพาะไฟล์ Excel (.xlsx, .xls)',
    fileTooLarge: 'ไฟล์ใหญ่เกินไป ขนาดสูงสุด 10MB',
    unsupportedTemplate: 'ไฟล์ไม่ตรงกับแม่แบบที่รองรับ (CEA, EQ, starteam)',
    connectionError: 'ไม่สามารถเชื่อมต่อกับบริการประมวลผล กรุณาลองใหม่อีกครั้ง',
    generalError: 'ประมวลผลไฟล์ Excel ไม่สำเร็จ กรุณาลองใหม่',
  },
  
  // Data table
  table: {
    headers: {
      select: 'เลือก',
      id: 'ID',
      eqStat: 'สถานะ EQ',
      closeD: 'วันที่ปิด',
      customer: 'ลูกค้า',
      customerPN: 'ลูกค้า P/N',
      factoryPN: 'โรงงาน P/N',
      engineer: 'วิศวกร',
      stgPN: 'STG P/N',
    },
    
    // Table content
    noRecords: 'ไม่พบบันทึก EQ',
    unknown: 'ไม่ทราบ',
    notAvailable: '-',
    
    // Status values
    status: {
      pending: 'รอดำเนินการ',
      reviewing: 'กำลังตรวจสอบ',
      closed: 'ปิด',
      unknown: 'ไม่ทราบ',
    },
  },
  
  // Pagination
  pagination: {
    pageInfo: 'หน้า {{currentPage}} จาก {{totalPages}} (รวม {{totalCount}} รายการ)',
    previousPage: 'หน้าก่อนหน้า',
    nextPage: 'หน้าถัดไป',
  },
  
  // General error message
  error: 'ข้อผิดพลาด: {{message}}',
};

export default EQ; 