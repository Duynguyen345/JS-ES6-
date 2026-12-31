/**
 * Function Expression (Biểu thức hàm):
 * - Gán một hàm vào một biến (const/let/var).
 * - Không có tính hoisting như Function Declaration (không thể gọi trước khi khai báo).
 */

const sayHello = function (name) {
  console.log(`Xin chào ${name}!`)
}

sayHello('DuyNguyenDev')

const multiply = function (a, b) {
  return a * b
}

console.log('Tích:', multiply(4, 5))
