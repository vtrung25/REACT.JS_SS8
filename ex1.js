"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var weekDays;
(function (weekDays) {
    weekDays["Monday"] = "Th\u1EE9 Hai";
    weekDays["Tuesday"] = "Th\u1EE9 Ba";
    weekDays["Wednesday"] = "Th\u1EE9 T\u01B0";
    weekDays["Thursday"] = "Th\u1EE9 N\u0103m";
    weekDays["Friday"] = "Th\u1EE9 S\u00E1u";
    weekDays["Saturday"] = "Th\u1EE9 B\u1EA3y";
    weekDays["Sunday"] = "Ch\u1EE7 Nh\u1EADt";
})(weekDays || (weekDays = {}));
console.log(weekDays.Monday); // Output: Thứ Hai
console.log(weekDays.Tuesday); // Output: Chủ Nhật 
console.log(weekDays.Wednesday); // Output: Thứ Tư
console.log(weekDays.Thursday); // Output: Thứ Năm
console.log(weekDays.Friday); // Output: Thứ Sáu
console.log(weekDays.Saturday); // Output: Thứ Bảy
console.log(weekDays.Sunday); // Output: Chủ Nhật
