export const formatMoney = (price) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(price * 83);
};

export function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n));
}
