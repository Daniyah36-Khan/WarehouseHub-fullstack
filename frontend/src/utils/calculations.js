// Business logic per assignment spec:
// Profit = (Selling - Cost) * Qty ; Loss comes from wastage ; low stock alert below threshold

export function calcProductProfit(product) {
  const sell = Number(product.sellingPrice) || 0;
  const cost = Number(product.costPrice) || 0;
  const qty = Number(product.quantity) || 0;
  return (sell - cost) * qty;
}

export function calcOrderProfit(order, productsById) {
  return (order.items || []).reduce((sum, item) => {
    const p = productsById[item.productId];
    if (!p) return sum;
    const sell = Number(item.price ?? p.sellingPrice) || 0;
    const cost = Number(p.costPrice) || 0;
    return sum + (sell - cost) * Number(item.qty || 0);
  }, 0);
}

export function calcWastageLoss(wastage, productsById) {
  return wastage.reduce((sum, w) => {
    const p = productsById[w.productId];
    const cost = p ? Number(p.costPrice) || 0 : 0;
    return sum + cost * Number(w.qty || 0);
  }, 0);
}

export function calcOrderRevenue(order) {
  return (order.items || []).reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.qty || 0),
    0
  );
}

export function isLowStock(product, threshold) {
  return Number(product.quantity) <= Number(threshold);
}
