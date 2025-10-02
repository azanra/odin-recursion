const fibonacci = (function () {
  const fibs = (number) => {
    let firstNumber = 0;
    let secondNumber = 1;
    const resultArray = [firstNumber, secondNumber];
    for (let i = resultArray.length; i < number; i++) {
      const result = firstNumber + secondNumber;
      resultArray.push(result);
      firstNumber = secondNumber;
      secondNumber = result;
    }
    return resultArray;
  };

  const fibsRec = (
    number,
    firstNumber = 0,
    secondNumber = 1,
    resultArray = [firstNumber, secondNumber]
  ) => {
    if (resultArray.length === number) {
      return resultArray;
    }
    const result = firstNumber + secondNumber;
    resultArray.push(result);
    firstNumber = secondNumber;
    secondNumber = result;
    return fibsRec(number, firstNumber, secondNumber, resultArray);
  };

  return { fibs, fibsRec };
})();

export default fibonacci;
