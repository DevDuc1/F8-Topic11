const a = "15";
const b = "4";
const sum2str = a + b;

console.log(`Giá trị của a: ${a}`);
console.log(`Giá trị của b: ${b}`);
console.log(
    `Đây là kết quả của việc sử dụng "+" giữa 2 string nên sẽ thực hiện việc nối chuỗi: ${sum2str}`,
);

const numA = Number(a);
const numB = Number(b);

const sum = numA + numB;
const minus = numA - numB;
const times = numA * numB;
const div = numA / numB;
const remain = numA % numB;

console.log(`Giá trị của a khi ép kiểu qua number: ${numA}`);
console.log(`Giá trị của b khi ép kiểu qua number: ${numB}`);
console.log(`a + b: ${sum}`);
console.log(`a - b: ${minus}`);
console.log(`a * b: ${times}`);
console.log(`a / b: ${div.toFixed(2)}`);
console.log(`a % b: ${remain}`);

const rather = numA > numB;
const less = numA < numB;
const equal = numA == numB;
const differ = numA != numB;

console.log(`a > b: ${rather}`);
console.log(`a < b: ${less}`);
console.log(`a == b: ${equal}`);
console.log(`a != b: ${differ}`);
