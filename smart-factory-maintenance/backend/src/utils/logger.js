const fs = require('fs');
const fsPromises = require('fs').promises;
const path = require('path');

class Logger {
  constructor() {
    // ปรับเป็น ../../logs ตามที่คุณแก้ไขล่าสุด
    this.logsDir = path.resolve(__dirname, '../../logs');
    this.ensureLogsDir();
  }

  ensureLogsDir() {
    if (!fs.existsSync(this.logsDir)) {
      fs.mkdirSync(this.logsDir, { recursive: true });
    }
  }

  getTimestamp() {
    return new Date().toISOString();
  }

  // ปรับเป็น Async เพื่อเพิ่ม Performance และไม่บล็อก Thread หลัก
  async log(level, message, data = null) {
    const timestamp = this.getTimestamp();
    
    // ป้องกันแอปพังจาก Circular Reference ใน JSON.stringify
    let dataStr = '';
    if (data) {
      try {
        dataStr = ' ' + JSON.stringify(data);
      } catch (err) {
        dataStr = ' [Unserializable Data Object]';
      }
    }

    // ลบ Backslash ออกเพื่อให้ String แสดงผล [timestamp] [level] ได้ถูกต้อง
    const logMessage = `[${timestamp}] [${level}] ${message}${dataStr}`;
    
    // แสดงผลบน Console ทันที
    console.log(logMessage);
    
    try {
      const dateStr = new Date().toISOString().split('T')[0];
      const logFile = path.join(this.logsDir, `${dateStr}.log`);
      
      // เปลี่ยนมาเขียนไฟล์แบบ Non-blocking Asynchronous
      await fsPromises.appendFile(logFile, logMessage + '\n', 'utf8');
    } catch (error) {
      console.error('Failed to write to log file:', error);
    }
  }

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