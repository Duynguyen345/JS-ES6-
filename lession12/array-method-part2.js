/**
 * Phần 2: concat(), slice(), splice(), every(), findIndex(), toString(), join()
 */

// concat() dùng để nối hai hoặc nhiều mảng lại với nhau. Không làm thay đổi cá
// c mảng gốc mà trả về một mảng mới chứa tất cả các phần tử của các mảng được nối.
const arr1 = [1, 2, 3]
const arr2 = [4, 5, 6]
const concatResult = arr1.concat(arr2)
console.log('concat:', concatResult) // [1, 2, 3, 4, 5, 6]

// slice() trả về một mảng con của mảng ban đầu, từ vị trí startIndex đến endIndex
//  (không bao gồm endIndex). Không làm thay đổi mảng gốc ban đầu.
const fruits = ['táo', 'cam', 'chuối', 'xoài', 'dưa hấu']
const sliceResult = fruits.slice(1, 3)
console.log('slice:', sliceResult) // ['cam', 'chuối']
console.log('fruits gốc:', fruits) // không đổi

// splice() dùng để thay đổi nội dung của mảng bằng cách xóa, thay thế hoặc thêm phần
//  tử mới. Sẽ làm thay đổi mảng gốc ban đầu
const colors = ['đỏ', 'xanh', 'vàng', 'tím']
colors.splice(1, 2, 'trắng', 'đen') // tại index 1, xóa 2 phần tử ('xanh', 'vàng'), thêm 'trắng', 'đen'
console.log('splice:', colors) // ['đỏ', 'trắng', 'đen', 'tím']

// every() kiểm tra xem tất cả các phần tử trong mảng có thỏa mãn điều kiện của hàm
//  callback hay không. Trả về true nếu tất cả đều thỏa mãn, ngược lại trả về false.
const numbers = [2, 4, 6, 8]
const isAllEven = numbers.every((num) => num % 2 === 0)
console.log('every (tất cả là số chẵn?):', isAllEven) // true

// findIndex() trả về chỉ số index của phần tử đầu tiên trong mảng thỏa mãn điều kiện
//  trong hàm callback. Nếu không có phần tử nào thỏa mãn, sẽ trả về -1
const ages = [12, 18, 25, 30]
const adultIndex = ages.findIndex((age) => age >= 18)
console.log('findIndex (người đầu tiên >= 18 tuổi):', adultIndex) // 1

// toString() Nối tất cả phần tử trong mảng thành một chuỗi String
const animals = ['chó', 'mèo', 'gà']
console.log('toString:', animals.toString()) // 'chó,mèo,gà'

// join() Nối tất cả phần tử trong mảng thành một chuỗi String (khác với toString() ở điểm
//  có thể chỉ định thêm dấu phân cách)
console.log('join:', animals.join(' - ')) // 'chó - mèo - gà'
