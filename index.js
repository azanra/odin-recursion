import fibonacci from "./solution/fibonacci.js";
import mergeSort from "./solution/mergeSort.js";

// console.log(`fibonacci iterative for 8 is ${fibonacci.fibs(8)}`);
// console.log(`fibonacci recursion for 8 is ${fibonacci.fibsRec(8)}`);
// console.log(`Solution for fib 8 is ${fibonacci.fibsSolution(8)}`);

const firstList = [1, 2];
const secondList = [5, 6];
console.log(
  `Merge for ${firstList} and ${secondList} is ${mergeSort.merge(
    firstList,
    secondList
  )}`
);
