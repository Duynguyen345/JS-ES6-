/**
 * Trong JavaScript, vòng lặp for...in dùng để lặp qua các thuộc tính (key) của một object.
 * Có thể dùng với object và cả array (nhưng với array thường ưu tiên for hoặc for...of).
 */

const developer = {
  username: 'DuyNguyenDev',
  age: 22,
  country: 'Vietnam',
  hobbies: ['Lập trình', 'Đọc sách', 'Du lịch'],
}

for (const key in developer) {
  console.log(`${key}: ${developer[key]}`)
}
