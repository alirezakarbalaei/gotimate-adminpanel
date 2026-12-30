const formatPrice = (number: number | string | null | undefined): string => {
  if (number === null || number === undefined || Number.isNaN(Number(number))) {
    return "0";
  }

  const value = Number(number);
  let numberStr = String(number);

  if (value >= 1000000000) {
    numberStr = `${(value / 1000000000).toFixed(2)} B`;
  } else if (value >= 1000000) {
    numberStr = `${(value / 1000000).toFixed(2)} M`;
  } else {
    const [integerPart, decimalPart] = numberStr.split(".");
    const formattedInteger = integerPart.replace(
      /\B(?=(\d{3})+(?!\d))/g,
      ","
    );
    return decimalPart !== undefined
      ? `${formattedInteger}.${decimalPart}`
      : formattedInteger;
  }

  return numberStr;
};

export default formatPrice;
