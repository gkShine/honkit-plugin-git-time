const path = require('path');
const { execSync } = require('child_process');

module.exports = {
    // 过滤器
    filters: {
        // 获取当前文件的git最后提交时间
        gitTime: function(path, format = 'YYYY-MM-DD HH:mm:ss') {
            try {
                const output = execSync(`git log -1 --date=iso --follow -- ${path} | grep Date:`);
                const lastCommitDate = new Date(output.toString().replace('Date:', '').trim());

                return formatDate(lastCommitDate, format);
            } catch (error) {
                console.error(`Error getting git time for current file:`, error.message);
                return 'Error';
            }
        }
    }
};

// 日期格式化函数
function formatDate(date, format) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    
    return format
        .replace('YYYY', year)
        .replace('MM', month)
        .replace('DD', day)
        .replace('HH', hours)
        .replace('mm', minutes)
        .replace('ss', seconds);
}