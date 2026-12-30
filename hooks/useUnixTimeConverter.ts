import { useState } from "react";

function useUnixTimeConverter(initialUnixTime: number) {
  const [unixTime, setUnixTime] = useState(initialUnixTime);

  function convertUnixTime() {
    const date = new Date(unixTime * 1000); // Convert Unix time to milliseconds
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are zero-indexed, so add 1
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}/${month}/${day}`;
  }

  return [convertUnixTime, setUnixTime] as const;
}

export default useUnixTimeConverter;
