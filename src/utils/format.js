// 1250 -> "₹1,250"
export function formatPrice(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}
