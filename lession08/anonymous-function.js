/**
 * Anonymous Function (Hàm ẩn danh):
 * - Là hàm không có tên.
 * - Thường dùng làm callback (trong setTimeout, map, filter, addEventListener...) hoặc gán vào biến.
 */

setTimeout(function () {
  console.log('Hàm ẩn danh chạy sau 3 giây!')
}, 3000)

const numbers = [1, 2, 3, 4]
const doubled = numbers.map(function (num) {
  return num * 2
})

console.log('Mảng nhân đôi:', doubled)
