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

  return { merge };
})();

export default mergeSort;
