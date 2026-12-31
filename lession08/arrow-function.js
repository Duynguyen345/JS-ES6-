/**
 * Arrow Function (Hàm mũi tên - ES6):
 * - Cú pháp ngắn gọn hơn function expression.
 * - Không có `this` riêng (kế thừa từ phạm vi bên ngoài).
 */

const sayHello = (name) => {
  console.log(`Xin chào ${name}!`)
}

sayHello('DuyNguyenDev')

// Cú pháp rút gọn khi chỉ có 1 câu lệnh return
const subtract = (a, b) => a - b
console.log('Hiệu:', subtract(10, 3))
