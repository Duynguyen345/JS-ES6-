/**
 * Function Declaration (Khai báo hàm):
 * - Sử dụng từ khóa function kèm tên hàm.
 * - Có tính hoisting (có thể gọi hàm trước khi khai báo).
 */

sayHello('DuyNguyenDev')

function sayHello(name) {
  console.log(`Xin chào ${name}!`)
}

function sum(a, b) {
  return a + b
}

console.log('Tổng:', sum(5, 10))
