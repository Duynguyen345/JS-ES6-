/**
 * Trong JavaScript, vòng lặp for...of dùng để lặp qua các giá trị của các đối tượng iterable
 * như Array, String, Map, Set...
 */

const hobbies = ['Lập trình', 'Đọc sách', 'Du lịch']

for (const hobby of hobbies) {
  console.log(`Sở thích: ${hobby}`)
}

console.log('--------------------')

const username = 'DuyNguyenDev'

for (const char of username) {
  console.log(char)
}
