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

  return { fibs };
})();

export default fibonacci;
