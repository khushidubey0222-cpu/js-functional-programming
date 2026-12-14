// Task 1
function addPure(currentTotal, num) {
  return currentTotal + num;
}

const newTotal = addPure(10, 5);
console.log(newTotal);


// Task 2
const grades = [85,90,78,92,88];

function getAverage(arr) {
  const sum = arr.reduce((total, grade) => total + grade, 0);
  return sum / arr.length;
}

const averageGrade = getAverage(grades);
console.log(averageGrade);


// Task 3
const applyDiscount = rate => price => price - (price * rate);

const apply10 = applyDiscount(0.1);
console.log(apply10(200));


// Task 4
const products = [
  { name: "Book", price: 200 },
  { name: "Pen", price: 30 },
  { name: "Laptop", price: 50000 },
  { name: "Bag", price: 700 }
];

const finalTotal = products
  .filter(item => item.price > 500)
  .map(item => item.price * 0.9)
  .reduce((sum, price) => sum + price, 0);

console.log("Final total after discount:", finalTotal);
