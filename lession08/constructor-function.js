/**
 * Constructor Function (Hàm khởi tạo):
 * - Dùng để tạo nhiều object có cùng cấu trúc (bản thiết kế).
 * - Tên hàm thường viết hoa chữ cái đầu (PascalCase).
 * - Gọi bằng từ khóa `new`.
 */

function Developer(username, age) {
  this.username = username
  this.age = age
  this.greet = function () {
    console.log(`Xin chào, mình là ${this.username}, ${this.age} tuổi.`)
  }
}

const dev1 = new Developer('DuyNguyenDev', 22)
const dev2 = new Developer('Lucas', 25)

dev1.greet()
dev2.greet()
