/**
 * Method Function (Phương thức):
 * - Là hàm được định nghĩa bên trong một object.
 * - Từ khóa `this` trỏ về chính object chứa nó.
 */

const developer = {
  username: 'DuyNguyenDev',
  age: 22,
  greet: function () {
    console.log(`Xin chào, mình là ${this.username}, ${this.age} tuổi.`)
  },
  // Cú pháp rút gọn (ES6)
  code() {
    console.log(`${this.username} đang viết code JavaScript!`)
  },
}

developer.greet()
developer.code()
