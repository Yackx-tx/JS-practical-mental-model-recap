function isValidOrderInput(input) {
    if (typeof input.customerId !== "string" || input.customerId.trim() === "") {
        return false;
    }

    if (!Array.isArray(input.items) || input.items.length === 0) {
        return false;
    }

    for (let item of input.items) {
        if (typeof item.productId !== "string") {
            return false;
        }

        if (!Number.isInteger(item.qty) || item.qty <= 0) {
            return false;
        }
    }

    return true;
}
function calculateOrderTotal(order, list, customerList) {
    let subtotal = 0;

    for (let item of order.items) {
        let product = list.find(p => p.id === item.productId);

        if (product) {
            subtotal += product.price * item.qty;
        }
    }

    let discountRate = getDiscountRate(order.customerId, customerList);

    let discount = subtotal * discountRate;

    let total = subtotal - discount;

    return {
        subtotal: Math.round(subtotal),
        discount: Math.round(discount),
        total: Math.round(total)
    };
}