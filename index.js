
let numbers1 = [5, 2, 8];
numbers1[1] = 10;
console.log("1) Масив після зміни:", numbers1);

let strings1 = ["яблуко", "банан", "виноград"];
strings1.push("апельсин");
console.log("2) Масив рядків:", strings1);


let numsForSum = [1, 2, 3, 4, 5];
let sum = 0;
for (let i = 0; i < numsForSum.length; i++) {
    sum += numsForSum[i];
}
console.log("3) Сума чисел:", sum);


let numbers2 = [7, 14, 21, 28, 35];
console.log("4) Елементи масиву:");
for (let i = 0; i < numbers2.length; i++) {
    console.log(numbers2[i]);
}


let strings2 = ["сонце", "парасолька", "літо", "кавуни", "полуниця"];
console.log("5) Рядки з довжиною > 5:");
for (let i = 0; i < strings2.length; i++) {
    if (strings2[i].length > 5) {
        console.log(strings2[i]);
    }
}


let numbers3 = [3, 45, 12, 78, 34, 89, 23, 56, 90, 11];
let maxNum = numbers3[0];
for (let i = 1; i < numbers3.length; i++) {
    if (numbers3[i] > maxNum) {
        maxNum = numbers3[i];
    }
}
console.log("6) Максимальне число:", maxNum);


let numbers4 = [1, 4, 7, 10, 13, 16, 19, 22, 25, 28];
console.log("7) Парні числа:");
for (let i = 0; i < numbers4.length; i++) {
    if (numbers4[i] % 2 === 0) {
        console.log(numbers4[i]);
    }
}
