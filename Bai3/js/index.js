const score = 11;
const absentDays = 1;
if (score < 0 || score > 10) {
    console.log(`Điểm không hợp lệ`);
} else if (score >= 9) {
    console.log(`Xuất sắc`);
} else if (score >= 8 && score < 9) {
    console.log(`Giỏi`);
} else if (score >= 6.5 && score < 8) {
    console.log(`Khá`);
} else if (score >= 5 && score < 6.5) {
    console.log("Trung bình");
} else if (score < 5) {
    console.log(`Yếu`);
} else {
    console.log(`Hãy nhập số!`);
}

if (score >= 0 && score <= 10) {
    if (score >= 8 && absentDays <= 2) {
        console.log(`Được nhận học bổng`);
    } else {
        console.log("Không đủ điều kiện học bổng");
    }
}
