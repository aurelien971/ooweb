"use client";

import { useSyncExternalStore } from "react";

// The price is the same number everywhere; only the sign in front changes with where the visitor is. The time zone tells us
// that without asking anyone. The payment page is told the same currency, so what is shown is what is charged.
export type Currency = "usd" | "eur" | "gbp";
const SIGN: Record<Currency, string> = { usd: "$", eur: "€", gbp: "£" };
const POUND = /^Europe\/(London|Belfast|Jersey|Guernsey|Isle_of_Man)$/;
const EURO = /^(Europe\/(Amsterdam|Andorra|Athens|Berlin|Bratislava|Brussels|Busingen|Dublin|Helsinki|Lisbon|Ljubljana|Luxembourg|Madrid|Malta|Mariehamn|Monaco|Paris|Podgorica|Riga|Rome|San_Marino|Sofia|Tallinn|Vatican|Vienna|Vilnius|Zagreb)|Atlantic\/(Azores|Canary|Madeira)|Africa\/Ceuta|Asia\/(Nicosia|Famagusta))$/;

export const currencyHere = (): Currency => {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  return POUND.test(zone) ? "gbp" : EURO.test(zone) ? "eur" : "usd";
};

// Prices that come from the server are written in dollars: the same ones, with the sign for here.
export const inSign = <T,>(prices: T): T => JSON.parse(JSON.stringify(prices ?? null).replaceAll("$", SIGN[currencyHere()])) as T;

const still = () => () => {};
// The sign to put before a price. The page is built with dollars and corrected in the browser.
export const useSign = () => SIGN[useSyncExternalStore(still, currencyHere, () => "usd" as Currency)];
