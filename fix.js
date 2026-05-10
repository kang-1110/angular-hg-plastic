const fs = require('fs');
try {
  let content = fs.readFileSync('db.json', 'utf8');
  // Chuyển chuỗi JSON lỏng lẻo thành Object bằng Function
  let obj = new Function('return ' + content)();
  // Ghi lại file bằng chuẩn JSON nghiêm ngặt
  fs.writeFileSync('db.json', JSON.stringify(obj, null, 2));
  console.log('Fixed db.json successfully!');
} catch (e) {
  console.error(e);
}
