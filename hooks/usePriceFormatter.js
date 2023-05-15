import React from "react";

function usePriceFormatter(number) {
  // Convert number to string
  let numberStr = String(number);

  // Determine the price unit (thousand, million, or billion)
  if (number >= 1000000000) {
    // Billion
    numberStr = `${(number / 1000000000).toFixed(2)} B`;
  } else if (number >= 1000000) {
    // Million
    numberStr = `${(number / 1000000).toFixed(2)} M`;
  } else {
    // Thousand or less
    numberStr = String(number);
  }

  // Format the number with commas every three digits
  numberStr = numberStr.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  return numberStr;
}

export default usePriceFormatter;
