/** The space is a non-breaking one, so the amount never leaves its currency. */
export const nok = (amount: number) => `NOK\u00a0${String(Math.round(amount)).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
