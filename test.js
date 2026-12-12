// Retry test
function calculateDiscount(price, discount) {
  if (price < 0) {
    throw new Error("Invalid price");
  }

  return price - (price * discount) / 100;
}

const finalPrice = calculateDiscount(1000, 20);

console.log("Final price:", finalPrice);
console.log("")
