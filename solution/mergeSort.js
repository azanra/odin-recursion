const mergeSort = (function () {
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

  return { merge, sort };
})();

export default mergeSort;
