import { useEffect, useState } from "react";
import axios from "axios";

export const useCurrencyInfo = (currency) => {
  if (!currency) return;
  const [currencyInfo, setCurrencyInfo] = useState({});
  useEffect(() => {
    const fetchCurrency = async () => {
      try {
        let url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@2026.6.12/v1/currencies/${currency}.json`;
        const result = await axios.get(url);
        setCurrencyInfo(result.data[currency]);
        console.log(result.data[currency]);
      } catch (error) {
        console.error(error);
      }
    };

    fetchCurrency();
  }, [currency]);

  return currencyInfo;
};
