const fs = require('fs');
const fsPromises = require('fs').promises;
const path = require('path');

class Logger {
  constructor() {
    // ใช้ path.resolve เพื่อความแม่นยำของตำแหน่งโฟลเดอร์
    this.logsDir = path.resolve(__dirname, '../logs');
    this.ensureLogsDir();
  }

  ensureLogsDir() {
    // การเช็คแบบ Sync ใน Constructor ทำได้เพราะทำงานแค่ครั้งเดียวตอนสตาร์ทแอป
    if (!fs.existsSync(this.logsDir)) {
      fs.mkdirSync(this.logsDir, { recursive: true });
    }
  }

  getTimestamp() {
    return new Date().toISOString();
  }

  // ปรับเป็น async function เพื่อไม่ให้บล็อกการทำงานหลัก
  async log(level, message, data = null) {
    const timestamp = this.getTimestamp();
    
    // จัดการเรื่อง data เผื่อเกิด Circular Reference
    let dataStr = '';
    if (data) {
      try {
        dataStr = ' ' + JSON.stringify(data);
      } catch (err) {
        dataStr = ' [Unserializable Data]';
      }
    }

    // เอา backslash ออกเพื่อให้ string คลีนขึ้น
    const logMessage = `[${timestamp}] [${level}] ${message}${dataStr}`;
    
    // พิมพ์ออก Console ทันที
    console.log(logMessage);
    
    try {
      // ใช้ชื่อไฟล์ตามวันปัจจุบัน (YYYY-MM-DD)
      const dateStr = new Date().toISOString().split('T')[0];
      const logFile = path.join(this.logsDir, `${dateStr}.log`);
      
      // เขียนไฟล์แบบ Async
      await fsPromises.appendFile(logFile, logMessage + '\n', 'utf8');
    } catch (error) {
      console.error('Failed to write to log file:', error);
    }
  }

  // เปลี่ยนเป็นเรียกใช้แบบปกติ (ไม่ต้องรอ await ในนี้ เพื่อไม่ให้หน่วงฟังก์ชันหลักของแอป)
  info(message, data) {
    this.log('INFO', message, data);
  }

  error(message, data) {
    this.log('ERROR', message, data);
  }

  warn(message, data) {
    this.log('WARN', message, data);
  }

  debug(message, data) {
    if (process.env.NODE_ENV === 'development') {
      this.log('DEBUG', message, data);
    }
  }
}

module.exports = {
  logger: new Logger()
};