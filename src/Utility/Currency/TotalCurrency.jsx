import React from "react";

export default function TotalCurrency({ currency }) {
  return <>${Math.round(currency * 10000) / 10000}</>;
}
