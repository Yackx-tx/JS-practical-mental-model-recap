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