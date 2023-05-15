import { useState, useEffect } from 'react';

function useExcerpt(text, maxLength) {
  const [excerpt, setExcerpt] = useState(text);

  useEffect(() => {
    if (text.length > maxLength) {
      setExcerpt(text.substring(0, maxLength) + '...');
    } else {
      setExcerpt(text);
    }
  }, [text, maxLength]);

  return excerpt;
}