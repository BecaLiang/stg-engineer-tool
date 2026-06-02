const CEA = {
  // Page title and description
  title: 'การอนุมัติวิศวกรรมลูกค้า',
  description: 'จัดการและติดตามเอกสารการอนุมัติทางวิศวกรรม',
  
  // Header actions
  newApproval: 'การอนุมัติใหม่',
  export: 'ส่งออก',
  edit: 'แก้ไข',
  delete: 'ลบ',
  
  // Search and filters
  searchPlaceholder: 'ค้นหาการอนุมัติ...',
  clearFilters: 'ล้างตัวกรอง',
  
  // Filter labels
  filters: {
    customer: 'ลูกค้า',
    factoryEngineer: 'วิศวกรโรงงาน',
    questionStatus: 'สถานะคำถาม',
    dateFrom: 'วันที่เริ่มต้น',
    dateTo: 'วันที่สิ้นสุด',
    allCustomers: 'ลูกค้าทั้งหมด',
    allEngineers: 'วิศวกรทั้งหมด',
    allStatuses: 'สถานะทั้งหมด',
  },
  
  // Stats cards
  stats: {
    totalApprovals: 'การอนุมัติทั้งหมด',
    closedApprovals: 'การอนุมัติที่ปิด',
    openApprovals: 'การอนุมัติที่เปิด',
    thisMonth: 'เดือนนี้',
  },
  
  // Approval list
  list: {
    title: 'การอนุมัติ',
    noApprovals: 'ไม่พบการอนุมัติ',
    noApprovalsDescription: 'สร้างการอนุมัติวิศวกรรมลูกค้าแรกของคุณเพื่อเริ่มต้น',
  },
  
  // Status values
  status: {
    noQuestions: 'ไม่มีคำถาม',
    closed: 'ปิด',
    open: 'เปิด',
    inProgress: 'กำลังดำเนินการ',
  },
  
  // Form labels and placeholders
  form: {
    customerName: 'ชื่อลูกค้า',
    customerNameRequired: 'ชื่อลูกค้า *',
    customerNamePlaceholder: 'กรอกชื่อลูกค้า',
    factoryEngineer: 'วิศวกรโรงงาน',
    factoryEngineerPlaceholder: 'กรอกชื่อวิศวกร',
    fileName: 'ชื่อไฟล์',
    fileNameRequired: 'ชื่อไฟล์ *',
    fileNamePlaceholder: 'กรอกชื่อไฟล์',
    date: 'วันที่',
    baseMaterial: 'วัสดุพื้นฐาน',
    baseMaterialPlaceholder: 'กรอกวัสดุพื้นฐาน',
    solderMask: 'หน้ากากบัดกรี',
    solderMaskPlaceholder: 'กรอกหน้ากากบัดกรี',
    approvalStatement: 'คำแถลงการอนุมัติ',
    approvalStatementPlaceholder: 'กรอกคำแถลงการอนุมัติ',
    signatureDate: 'วันที่ลงนาม',
    notSpecified: 'ไม่ได้ระบุ',
  },
  
  // Part numbers section
  partNumbers: {
    title: 'หมายเลขชิ้นส่วน',
    customerPN: 'หมายเลขชิ้นส่วนลูกค้า',
    customerPNPlaceholder: 'กรอกหมายเลขชิ้นส่วนลูกค้า',
    factoryPN: 'หมายเลขชิ้นส่วนโรงงาน',
    factoryPNPlaceholder: 'กรอกหมายเลขชิ้นส่วนโรงงาน',
    stgPN: 'หมายเลขชิ้นส่วน STG',
    stgPNPlaceholder: 'กรอกหมายเลขชิ้นส่วน STG',
    addPartNumber: 'เพิ่มหมายเลขชิ้นส่วน',
    removePartNumber: 'ลบ',
  },
  
  // Materials section
  materials: {
    title: 'วัสดุ',
  },
  
  // Questions section
  questions: {
    title: 'คำถามทางวิศวกรรม',
    addQuestion: 'เพิ่มคำถาม',
    removeQuestion: 'ลบคำถาม',
    noQuestions: 'ยังไม่มีคำถามที่เพิ่ม คลิก "เพิ่มคำถาม" เพื่อเริ่มต้น',
    description: 'คำอธิบาย',
    descriptionPlaceholder: 'คำอธิบายคำถาม',
    factorySuggestion: 'ข้อเสนอแนะจากโรงงาน',
    factorySuggestionPlaceholder: 'ข้อเสนอแนะจากโรงงาน',
    customerResponse: 'การตอบสนองของลูกค้า',
    customerResponsePlaceholder: 'การตอบสนองของลูกค้า',
    status: 'สถานะ',
    images: 'รูปภาพ',
  },
  
  // Approval section
  approval: {
    title: 'คำแถลงการอนุมัติ',
    signatures: 'ลายเซ็น',
    noApprovalStatement: 'ไม่มีคำแถลงการอนุมัติ',
  },
  
  // Tabs
  tabs: {
    basicInfo: 'ข้อมูลพื้นฐาน',
    partNumbers: 'หมายเลขชิ้นส่วน',
    questions: 'คำถาม',
    approval: 'การอนุมัติ',
    overview: 'ภาพรวม',
    materials: 'วัสดุ',
  },
  
  // Dialog titles and descriptions
  dialogs: {
    create: {
      title: 'สร้างการอนุมัติวิศวกรรมลูกค้า',
      description: 'สร้างการอนุมัติวิศวกรรมลูกค้าใหม่พร้อมคำถามและเอกสารที่เกี่ยวข้อง',
    },
    edit: {
      title: 'แก้ไขการอนุมัติวิศวกรรมลูกค้า',
      description: 'อัปเดตข้อมูลการอนุมัติวิศวกรรมลูกค้า',
    },
    delete: {
      title: 'ลบการอนุมัติวิศวกรรมลูกค้า',
      description: 'คุณแน่ใจหรือไม่ว่าต้องการลบการอนุมัติวิศวกรรมลูกค้านี้? การดำเนินการนี้ไม่สามารถยกเลิกได้และจะลบการอนุมัติและคำถามที่เกี่ยวข้องทั้งหมดอย่างถาวร',
    },
  },
  
  // Buttons
  buttons: {
    create: 'สร้างการอนุมัติ',
    update: 'อัปเดตการอนุมัติ',
    cancel: 'ยกเลิก',
    save: 'บันทึก',
    creating: 'กำลังสร้าง...',
    updating: 'กำลังอัปเดต...',
    deleting: 'กำลังลบ...',
  },
  
  // Toast messages
  messages: {
    createSuccess: 'สร้างการอนุมัติวิศวกรรมลูกค้าสำเร็จ',
    updateSuccess: 'อัปเดตการอนุมัติวิศวกรรมลูกค้าสำเร็จ',
    deleteSuccess: 'ลบการอนุมัติวิศวกรรมลูกค้าสำเร็จ',
    exportInfo: 'ฟังก์ชันการส่งออกจะถูกพัฒนาเร็วๆ นี้',
    loadError: 'ไม่สามารถโหลดการอนุมัติวิศวกรรมลูกค้าได้ กรุณาลองใหม่อีกครั้ง',
  },
  
  // Loading states
  loading: 'กำลังโหลด...',
  
  // Error states
  error: 'ข้อผิดพลาด',
};

export default CEA; 