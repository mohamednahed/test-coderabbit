function calculateTotal(price, discount) {
  if (discount > 100) {
    return 0;
  }

  const total = price - (price * discount / 100);
  return total;
}

console.log(calculateTotal(100, 20));
