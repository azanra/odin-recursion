import fibonacci from "./solution/fibonacci.js";
import mergeSort from "./solution/mergeSort.js";

// console.log(`fibonacci iterative for 8 is ${fibonacci.fibs(8)}`);
// console.log(`fibonacci recursion for 8 is ${fibonacci.fibsRec(8)}`);
// console.log(`Solution for fib 8 is ${fibonacci.fibsSolution(8)}`);

const firstList = [1, 2, 3, 4, 5];
const secondList = [5, 6, 7, 8];
console.log(
  `Merge for ${firstList} and ${secondList} is ${mergeSort.merge(
    firstList,
    secondList
  )}`
);
console.log("=====================");
const first = [];
const second = [73];
const third = [1, 2, 3, 4, 5];
const fourth = [3, 2, 1, 13, 8, 5, 0, 1];
const fifth = [105, 79, 100, 110];

console.log(`sorting for ${first} is ${mergeSort.sort(first)}`);
console.log("=====================");
console.log(`sorting for ${second} is ${mergeSort.sort(second)}`);
console.log("=====================");
console.log(`sorting for ${third} is ${mergeSort.sort(third)}`);
console.log("=====================");
console.log(`sorting for ${fourth} is ${mergeSort.sort(fourth)}`);
console.log("=====================");
console.log(`sorting for ${fifth} is ${mergeSort.sort(fifth)}`);
