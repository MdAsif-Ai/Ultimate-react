import { useState, useEffect } from "react";

export function useLocalStorage(initialState = [], key) {
  const [value, setValue] = useState(function () {
    const savedMovie = localStorage.getItem(key);
    return savedMovie ? JSON.parse(savedMovie) : [];
  });
  useEffect(
    function () {
      localStorage.setItem(key, JSON.stringify(value));
    },
    [value, key]
  );
  return [value, setValue];
}
