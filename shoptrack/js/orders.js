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

    let dRate = getDiscountRate(order.customerId, customerList);

    let discount = subtotal * dRate;

    let total = subtotal - discount;

    return {
        subtotal: Math.round(subtotal),
        discount: Math.round(discount),
        total: Math.round(total)
    };
}
function countByStatus(orderList) {
    let result = {
        pending: 0,
        shipped: 0,
        delivered: 0,
        cancelled: 0
    };

    for (let order of orderList) {
        if (result[order.status] !== undefined) {
            result[order.status]++;
        }
    }

    return result;
}
function ordersForCustomer(orderList, customerId) {
    return orderList.filter(order => order.customerId === customerId);
}
function totalSpentByCustomer(orderList, list, customerList, customerId) {
    let deliveredOrders = orderList.filter(order =>
        order.customerId === customerId && order.status === "delivered"
    );

    let totalSpent = 0;

    for (let order of deliveredOrders) {
        let result = calculateOrderTotal(order, list, customerList);

        totalSpent += result.total;
    }

    return totalSpent;
}
function bestCustomer(orderList, list, customerList) {
    let best = null;
    let highestSpent = 0;

    for (let customer of customerList) {
        let spent = totalSpentByCustomer(
            orderList,
            list,
            customerList,
            customer.id
        );

        if (spent > highestSpent) {
            highestSpent = spent;
            best = customer;
        }
    }

    return best;
}
function mostSoldProduct(orderList, list) {
    let sales = {};

    for (let order of orderList) {
        if (order.status === "cancelled") {
            continue;
        }

        for (let item of order.items) {
            if (!sales[item.productId]) {
                sales[item.productId] = 0;
            }

            sales[item.productId] += item.qty;
        }
    }

    let bestProductId = null;
    let highestQty = 0;

    for (let productId in sales) {
        if (sales[productId] > highestQty) {
            highestQty = sales[productId];
            bestProductId = productId;
        }
    }

    return list.find(product => product.id === bestProductId) || null;
}
function todayString() {
    let today = new Date();

    let year = today.getFullYear();

    let month = String(today.getMonth() + 1).padStart(2, "0");

    let day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}
function daysSince(dateString) {
    let givenDate = new Date(dateString);

    let today = new Date();

    let difference = today - givenDate;

    return Math.floor(difference / 86400000);
}
function generateOrderId(orderList) {
    let highest = 0;

    for (let order of orderList) {
        let number = parseInt(order.id.slice(1));

        if (number > highest) {
            highest = number;
        }
    }

    let nextNum = highest + 1;

    return "O" + String(nextNum).padStart(3, "0");
}
function randomPromoCode(length) {
    let characters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

    let code = "";

    for (let i = 0; i < length; i++) {
        let randomIndex = Math.floor(Math.random() * characters.length);

        code += characters[randomIndex];
    }

    return code;
}