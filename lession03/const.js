/** -----------CONST----------- */
// Hoisting: Biến khai báo bằng const cũng được hoisted (di chuyển lên đầu phạm vi khối (scope) của nó) nhưng lại không được khởi tạo giá trị mặc định ban đầu nào cả. Nên không thể sử dụng biến trước khi khai báo.

// Khai báo biến

// Tái khai báo: Không thể tái khai báo cùng một biến nhiều lần với const

// Gán lại: Không thể gán lại giá trị của biến const


// khi khai báo nó mà không gặp lỗi
// console.log('nameLet: ',nameLet)

// Khai báo biến 
// const nameLet = 'DuyNguyenDEv'
// console.log('nameLet: ',nameLet)

// tái khai báo:
const nameLet = 'DuyNguyenDev - Một lập trình viên'
console.log('nameLet: ',nameLet)

// Gán lại: 
nameLet = 'DuyNguyenDev - website'
console.log('nameLet: ',nameLet)