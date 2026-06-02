const Dashboard = {
  title: 'แดชบอร์ด',
  
  // Loading and error states
  loading: 'กำลังโหลด...',
  noDataAvailable: 'ไม่มีข้อมูล',
  unableToLoadData: 'ไม่สามารถโหลดข้อมูลแดชบอร์ดได้ กรุณาลองใหม่อีกครั้ง',
  
  // EQs Overview Card
  eqsOverview: {
    title: 'ภาพรวม EQ',
    legend: {
      reviewingDescription: 'รายการคำถามวิศวกรรมอยู่ระหว่างการร่าง',
      pendingDescription: 'รายการคำถามวิศวกรรมรอการตอบกลับจากลูกค้า',
      closedDescription: 'รายการคำถามวิศวกรรมได้รับการยืนยันและปิดแล้ว',
    },
  },
  
  // Unresolved EQs Card
  unresolvedEQs: {
    title: 'EQ ที่ยังไม่ได้แก้ไข (ตามวันที่)',
    description: 'EQ ที่ยังไม่ได้แก้ไข: EQ ที่มีสถานะกำลังตรวจสอบและรอดำเนินการ',
    daysDescription: 'วัน = วันที่ระบบ - วันที่สร้าง EQ',
    over7Days: 'มากกว่า 7 วัน',
    between2And7Days: '2 ถึง 7 วัน',
    under2Days: 'น้อยกว่า 2 วัน',
    eqsCount: 'EQ',
    viewDetails: 'ดูรายละเอียด',
  },
  
  // Status labels for chart
  status: {
    closed: 'ปิด',
    reviewing: 'กำลังตรวจสอบ',
    pending: 'รอดำเนินการ',
  },
};

export default Dashboard; 