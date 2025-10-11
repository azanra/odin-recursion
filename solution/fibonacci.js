const fibonacci = (function () {
  const fibs = (number) => {
    let firstNumber = 0;
    let secondNumber = 1;
    const resultArray = [];
    for (let i = resultArray.length; i < number; i++) {
      if (i === 0) {
        resultArray.push(firstNumber);
      } else if (i === 1) {
        resultArray.push(secondNumber);
      } else {
        const result = firstNumber + secondNumber;
        resultArray.push(result);
        firstNumber = secondNumber;
        secondNumber = result;
      }
    }
    return resultArray;
  };

  const fibsRec = (
    number,
    firstNumber = 0,
    secondNumber = 1,
    resultArray = []
  ) => {
    console.log("This was printed recursively by my answer");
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

  const fibsSolution = (amount) => {
    console.log("This was printed recursively");
    if (amount === 0) return [0];
    if (amount === 1) return [0, 1];
    const arr = fibsSolution(amount - 1);
    const result = [...arr, arr[amount - 1] + arr[amount - 2]];
    return result;
  };

  return { fibs, fibsRec, fibsSolution };
})();

export default fibonacci;
