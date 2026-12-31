/**
 * Trong JavaScript, đối tượng (object) là một cấu trúc dữ liệu linh hoạt và mạnh mẽ,
 *  cho phép lưu trữ và quản lý các dữ liệu phức tạp. Đối tượng bao gồm các cặp key-value (khóa - giá trị).
 *  Mỗi key là một chuỗi (string) và giá trị có thể là bất kỳ loại dữ liệu nào, bao gồm cả các đối tượng khác (nested object).
 */

/** 2 cách Tạo Object với cú pháp object literal và từ khóa new Object() */


//Cú pháp object Literal

let developer = {
  username: 'DuyNguyenDev',
  age: 30,
  greet: function(){
    console.log(`Hi Aliens, I am ${this.username} from the planet Earth.` )
  },
  skills:['JavaScript','React','Node,js','Express','MongoDB','MySQL'],
  position: {
    frontEnd: ['React', 'Vue', 'Angular'],
    backEnd: ['Node.js', 'Express', 'NestJS'],
    fullStack: true,
  },
}

// Truy cập thuộc tính & gọi phương thức
console.log(developer.username) // Dot notation
console.log(developer['age']) // Bracket notation
developer.greet()

// Thêm / Sửa / Xóa thuộc tính
developer.country = 'Vietnam' // Thêm
developer.age = 31 // Sửa
delete developer.country // Xóa

console.log('Sau khi cập nhật:', developer)

console.log('--------------------')

// Cách 2: Sử dụng từ khóa new Object()
let developer2 = new Object()
developer2.username = 'DuyNguyenDev'
developer2.age = 22
developer2.skills = ['HTML', 'CSS', 'JavaScript']
developer2.greet = function () {
  console.log(`Xin chào, mình là ${this.username}, ${this.age} tuổi.`)
}

developer2.greet()
console.log(developer2)