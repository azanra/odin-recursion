# odin-recursion

This is solution for the Odin Javascript recursion, recursion is when a solution to a problem consist of smaller or simple solution that broken down to make the whole solution. recursion is when the function call itself and to exit and prevent infinite loop. we need to provide base case so that the function can exit.

Fibonacci sequence is when a current number coming from sum of the previous two number. it start with 0 and 1, and the next number would be 0 + 1 which is 1 and.

My solution is to initialize the firstNumber and secondNumber to 0 and 1. an array to hold the sequence and result to hold the sum of first and second number. it would push those result to sequence and call the function again with the new value that was provided

```js
const fibsRec = (
  number,
  firstNumber = 0,
  secondNumber = 1,
  resultArray = []
) => {
  if (resultArray.length === number) {
    return resultArray;
  } else if (resultArray.length === 0) {
    resultArray.push(firstNumber);
    return fibsRec(number, firstNumber, secondNumber, resultArray);
  } else if (resultArray.length === 1) {
    resultArray.push(secondNumber);
    return fibsRec(number, firstNumber, secondNumber, resultArray);
  } else {
    const result = firstNumber + secondNumber;
    resultArray.push(result);
    firstNumber = secondNumber;
    secondNumber = result;
    return fibsRec(number, firstNumber, secondNumber, resultArray);
  }
};
```

While this is working, i need to provide the value as an argument, this is not that much different from the iterative solution. and for the test it would have an extra call because it have it will exit when the length is the same as number. it also need to add one to the number to the complete sequence.

after looking in to for the other answer, (which i shouldn't do) on the internet i found a proper solution, the base will return an array, and it will call itself with decremented amount and hold the result in variable.
after it react the base case (in this case is one) it will return [0,1]. after that it will count the next number with the sum of the previous two number. and return it result array. and it will continue on.

```js
const fibsSolution = (amount) => {
  if (amount === 0) return [0];
  if (amount === 1) return [0, 1];
  const arr = fibsSolution(amount - 1);
  const result = [...arr, arr[amount - 1] + arr[amount - 2]];
  return result;
};
```

For the merge sort the algorithm would be sort the left half, sort the right half and merge those two half. for the merge algorithm it will need a new array to hold the merged result, a pointer for the left, right half, and the merged array result. it will loop through while the pointer still less than the length of the both half and check which current pointed number is smaller, if it is it will push those into merged array and increment both pointer. after going through all of it and there are some leftover. it will loop through leftover list, and push it to the merged array.

```js
const merge = (firstList, secondList) => {
  let firstListIndex = 0;
  let secondListIndex = 0;
  let sortedListIndex = 0;
  const sortedList = [];

  while (
    firstListIndex < firstList.length &&
    secondListIndex < secondList.length
  ) {
    if (firstList[firstListIndex] < secondList[secondListIndex]) {
      sortedList[sortedListIndex++] = firstList[firstListIndex++];
    } else {
      sortedList[sortedListIndex++] = secondList[secondListIndex++];
    }
  }

  for (firstListIndex; firstListIndex < firstList.length; firstListIndex++) {
    sortedList[sortedListIndex++] = firstList[firstListIndex];
  }
  for (
    secondListIndex;
    secondListIndex < secondList.length;
    secondListIndex++
  ) {
    sortedList[sortedListIndex++] = secondList[secondListIndex];
  }

  return sortedList;
};
```

for the sort, i need to get the middle index, which it will round the number. if the array is having an odd number of length, the right half side would be get more number (which will be used on all of sort so that it consistent). after that it will call the sort again with both half and store it in the variable.it will go one until the array length is one, if it is it will merge those both half and return the sorted list.

```js
const sort = (unsortedArray) => {
  if (unsortedArray.length < 2) return unsortedArray;

  const middle = Math.floor(unsortedArray.length / 2);
  const left = unsortedArray.slice(0, middle);
  const right = unsortedArray.slice(middle, unsortedArray.length);

  const sortedLeft = sort(left);
  const sortedRight = sort(right);
  const sortedArray = merge(sortedLeft, sortedRight);
  return sortedArray;
};
```
