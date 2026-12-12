const fullName = "Nguyen Van A";
const birthYear = 2005;
const age = 2026 - birthYear;
const averageScore = (9 + 10 + 10) / 3;
const isGraduated = false;

console.log(typeof fullName);
console.log(typeof birthYear);
console.log(typeof age);
console.log(typeof averageScore);
console.log(typeof isGraduated);

console.log(`Họ và tên: ${fullName}`);
console.log(`Tuổi: ${age}`);
console.log(`Điểm trung bình: ${averageScore.toFixed(2)}`);
console.log(`Đã tốt nghiệp: ${isGraduated}`);
