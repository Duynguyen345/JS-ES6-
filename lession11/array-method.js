let number = [1,2,3,4,5]

console.log('length of numbers: ',number.length)


//push: them phan tu vao cuoi mang
number.push(6)
console.log('after push: ',number)
// pop: loai bo phan tu cuoi cung cua mang

number.pop()

console.log('after pop: ',number)

// shift loai bo phan tu dau tien cua mang

number.shift()
console.log('after shift: ',number)

// unshift them phan tu vao dau mang

number.unshift(1)

console.log('after unshift: ',number)


// forEach lap qua tung phan tu cua mang

console.log('Start forEach:')
number.forEach((number,index)=>{
  console.log(`Index: ${index} - Value: ${number}`)
})

// map Tao mot mang moi voi cac phan tu duoc bien doi tu mang goc , vi du binh phuong tung phan tu
let squaredNumbers = number.map((number) => {
  return number*number
})
console.log('after map() - squareNumbers: ',squaredNumbers)

// filter
let evenNumbers = number.filter((number) => {
  return number % 2 === 0
})
console.log('after filter(): ',evenNumbers)

// find tim phan tu thoa man dieu kien

let foundNumber = number.find((number)=>{
  return number >3
})

console.log('after find: ',foundNumber)

// reduce() - tinh toan mot gia tri duy nhat tu mang , vi du tinh tong cac so trong mang

let sum = number.reduce((total,number)=>{
  return total + number
},0)
console.log('after reduce: ',sum)

// some kiem tra xem mang co it nhat mot phan tu thoa mang dieu kien hay khong,tra ve boolean true/false
let hasEvenNumber = number.some((number) => {
  console.log('Test method some():',number)
  return number % 2===0
})

console.log('After some()',hasEvenNumber)