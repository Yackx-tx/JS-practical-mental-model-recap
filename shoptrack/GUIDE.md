# ShopTrack — Beginner JavaScript Implementation Reference

**Source:** [JS Practical Mental Model — Notion](https://app.notion.com/p/4a94745997bf8289a250819a6feff047?pvs=204)

**Purpose:** A reference implementation for a self-taught beginner. The code uses plain JavaScript, ordinary functions, loops, arrays, objects, constructor functions, and browser DOM APIs. It deliberately avoids frameworks, libraries, modules, and advanced abstractions.

> Use this as a reference, not as a submission to copy. Implement a function yourself first, then compare your reasoning and result with the reference. You should be able to explain every line.

## 1. Project structure

```text
shoptrack/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── data.js
│   ├── basics.js
│   ├── helpers.js
│   ├── inventory.js
│   ├── customers.js
│   ├── orders.js
│   ├── models.js
│   └── app.js
└── README.md
```

The scripts are classic browser scripts, not ES modules. They are loaded in dependency order at the bottom of `body`. This means functions and variables declared by an earlier script are available to later scripts through the shared global scope.

---

## 2. `index.html`

This is a small working page shell. The UI is intentionally simple; the main learning objective is JavaScript.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ShopTrack</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <header class="page-header">
        <div>
            <h1>ShopTrack</h1>
            <p>Electronics shop management</p>
        </div>
    </header>

    <main>
        <section class="summary-grid" aria-label="Shop summary">
            <article class="summary-card">
                <h2>Products</h2>
                <p id="product-count">0</p>
            </article>
            <article class="summary-card">
                <h2>Customers</h2>
                <p id="customer-count">0</p>
            </article>
            <article class="summary-card">
                <h2>Orders</h2>
                <p id="order-count">0</p>
            </article>
            <article class="summary-card">
                <h2>Out of stock</h2>
                <p id="out-of-stock-count">0</p>
            </article>
        </section>

        <section class="panel">
            <h2>Inventory</h2>
            <label for="product-search">Search products</label>
            <input id="product-search" type="search" placeholder="Search by name or tag">

            <label for="sort-products">Sort by price</label>
            <select id="sort-products">
                <option value="asc">Lowest price first</option>
                <option value="desc">Highest price first</option>
            </select>

            <div class="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody id="inventory-body"></tbody>
                </table>
            </div>
        </section>

        <section class="panel">
            <h2>Customers</h2>
            <ul id="customer-list"></ul>
        </section>

        <section class="panel">
            <h2>Create an order</h2>
            <form id="order-form">
                <label for="order-customer">Customer</label>
                <select id="order-customer" required></select>

                <label for="order-product">Product</label>
                <select id="order-product" required></select>

                <label for="order-quantity">Quantity</label>
                <input id="order-quantity" type="number" min="1" step="1" value="1" required>

                <button type="submit">Create order</button>
            </form>
            <p id="order-message" role="status"></p>
        </section>

        <section class="panel">
            <h2>Order history</h2>
            <div class="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>Order</th>
                            <th>Customer</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Items</th>
                        </tr>
                    </thead>
                    <tbody id="orders-body"></tbody>
                </table>
            </div>
        </section>
    </main>

    <!-- Keep this order: later files depend on earlier files. -->
    <script src="js/data.js"></script>
    <script src="js/basics.js"></script>
    <script src="js/helpers.js"></script>
    <script src="js/inventory.js"></script>
    <script src="js/customers.js"></script>
    <script src="js/orders.js"></script>
    <script src="js/models.js"></script>
    <script src="js/app.js"></script>
</body>
</html>
```

---

## 3. `js/data.js` — Starter data

This data is copied from the Notion specification. Keep the values and identifiers unchanged while completing the exercises.

```javascript
var products = [
    { id: "P001", name: "Wireless Mouse", category: "accessories", price: 15000, stock: 25, tags: ["wireless", "usb"] },
    { id: "P002", name: "Mechanical Keyboard", category: "accessories", price: 65000, stock: 10, tags: ["rgb", "usb"] },
    { id: "P003", name: "27 inch Monitor", category: "displays", price: 280000, stock: 4, tags: ["hdmi", "4k"] },
    { id: "P004", name: "USB-C Hub", category: "accessories", price: 32000, stock: 0, tags: ["usb-c", "hdmi"] },
    { id: "P005", name: "Laptop Stand", category: "furniture", price: 22000, stock: 15, tags: [] },
    { id: "P006", name: "Webcam 1080p", category: "accessories", price: 45000, stock: 7, tags: ["usb", "hd"] },
    { id: "P007", name: "Gaming Chair", category: "furniture", price: 350000, stock: 2, tags: ["ergonomic"] },
    { id: "P008", name: "Noise Cancelling Headphones", category: "audio", price: 120000, stock: 6, tags: ["wireless", "bluetooth"] }
];

var customers = [
    { id: "C001", name: "Aline Uwase", email: "aline@example.com", tier: "gold", address: { city: "Kigali", district: "Gasabo" } },
    { id: "C002", name: "Eric Mugisha", email: "eric@example.com", tier: "silver", address: { city: "Kigali", district: "Kicukiro" } },
    { id: "C003", name: "Diane Ishimwe", email: "  diane@example.com ", tier: "bronze", address: { city: "Musanze" } },
    { id: "C004", name: "Patrick Niyonzima", email: "PATRICK@EXAMPLE.COM", tier: "gold" }
];

var orders = [
    { id: "O001", customerId: "C001", date: "2026-11-02", status: "delivered", items: [{ productId: "P001", qty: 2 }, { productId: "P005", qty: 1 }] },
    { id: "O002", customerId: "C002", date: "2026-11-05", status: "shipped", items: [{ productId: "P003", qty: 1 }] },
    { id: "O003", customerId: "C001", date: "2026-11-10", status: "pending", items: [{ productId: "P008", qty: 1 }, { productId: "P001", qty: 1 }] },
    { id: "O004", customerId: "C003", date: "2026-11-18", status: "cancelled", items: [{ productId: "P007", qty: 1 }] },
    { id: "O005", customerId: "C004", date: "2026-11-25", status: "delivered", items: [{ productId: "P002", qty: 1 }, { productId: "P006", qty: 2 }] }
];
```

---

## 4. `js/basics.js` — Part 1: Variables, types and operators

```javascript
// Basic shop information. There are four unique categories in the starter data.
var shopName = "ShopTrack";
var openingYear = 2019;
var isOpen = true;
var manager = null;
var nextPromo;
var categoriesCount = 4;

console.log("shopName:", shopName, typeof shopName);
console.log("openingYear:", openingYear, typeof openingYear);
console.log("isOpen:", isOpen, typeof isOpen);
console.log("manager:", manager, typeof manager);
console.log("nextPromo:", nextPromo, typeof nextPromo);
console.log("categoriesCount:", categoriesCount, typeof categoriesCount);

// Converts a value to a number and returns zero when conversion produces NaN.
function toNumber(value) {
    var number = Number(value);

    if (isNaN(number)) {
        return 0;
    }

    return number;
}

console.log(toNumber("15000")); // 15000
console.log(toNumber("15,000")); // 0: commas prevent direct Number conversion.
console.log(toNumber("")); // 0: Number("") is already zero.
console.log(toNumber(null)); // 0
console.log(toNumber("abc")); // 0
console.log(toNumber(true)); // 1

// Returns true for the values specifically defined as empty in this exercise.
function isEmpty(value) {
    if (value === "" || value === null || value === undefined || value === 0) {
        return true;
    }

    if (typeof value === "number" && isNaN(value)) {
        return true;
    }

    if (Array.isArray(value) && value.length === 0) {
        return true;
    }

    return false;
}

console.log(isEmpty(""));
console.log(isEmpty(null));
console.log(isEmpty(undefined));
console.log(isEmpty(0));
console.log(isEmpty(NaN));
console.log(isEmpty([]));
console.log(isEmpty("ShopTrack"));
console.log(isEmpty([1]));

// Logs comparison and coercion examples with explanations.
function explainComparisons() {
    console.log(0 == ""); // true: loose equality converts the empty string to zero.
    console.log(0 === ""); // false: the operands have different types.
    console.log(null == undefined); // true: this is a special loose-equality rule.
    console.log(null === undefined); // false: null and undefined are different types.
    console.log("5" * "2"); // 10: multiplication converts both strings to numbers.
    console.log("5" + 2); // "52": + concatenates when one operand is a string.
    console.log(typeof null); // "object": historical JavaScript behaviour.
    console.log(NaN == NaN); // false: NaN is not equal to any value, including itself.
    console.log(1 < 2 < 3); // true: (1 < 2) becomes true, then true converts to 1.
    console.log(3 > 2 > 1); // false: (3 > 2) becomes true, then 1 > 1 is false.
    console.log("10" === 10); // false: string and number are different types.
    console.log(Boolean("")); // false: an empty string is falsy.
}

explainComparisons();

// Demonstrates function declaration hoisting and function-expression assignment.
function demonstrateHoisting() {
    console.log(declaredBeforeDefinition()); // Works: function declarations are hoisted.

    function declaredBeforeDefinition() {
        return "Function declaration works before its definition.";
    }

    var expressionBeforeDefinition;

    try {
        expressionBeforeDefinition(); // Fails: this variable is undefined at this point.
    } catch (error) {
        console.log("Function expression before assignment:", error.message);
    }

    expressionBeforeDefinition = function () {
        return "Function expression is now assigned.";
    };

    console.log(expressionBeforeDefinition());
}

demonstrateHoisting();
```

**Important:** `isEmpty()` follows the exact custom definition in the challenge. It does not mean “all falsy values”; for example, `false` is not listed as empty, so this function returns `false` for it.

---

## 5. `js/helpers.js` — Parts 2 and 3: Control flow, functions and scope

```javascript
// Returns the discount rate for a membership tier.
function getDiscountRate(tier) {
    switch (tier) {
        case "gold":
            return 0.10;
        case "silver":
            return 0.05;
        case "bronze":
            return 0;
        default:
            return 0;
    }
}

// Returns a readable label for the current stock amount.
function stockLabel(stock) {
    if (stock === 0) {
        return "Out of stock";
    } else if (stock >= 1 && stock <= 5) {
        return "Low stock";
    } else if (stock >= 6 && stock <= 20) {
        return "In stock";
    } else if (stock > 20) {
        return "Plenty";
    }

    return "Invalid stock";
}

// Counts products whose stock is greater than zero using a plain for loop.
function countInStock(list) {
    var count = 0;

    for (var i = 0; i < list.length; i++) {
        if (list[i].stock > 0) {
            count++;
        }
    }

    return count;
}

// Returns the first product with zero stock, then stops the loop.
function findFirstOutOfStock(list) {
    var foundProduct = null;

    for (var i = 0; i < list.length; i++) {
        if (list[i].stock === 0) {
            foundProduct = list[i];
            break;
        }
    }

    return foundProduct;
}

// Logs product names except products in the excluded category.
function printNamesExcept(list, category) {
    for (var i = 0; i < list.length; i++) {
        if (list[i].category === category) {
            continue;
        }

        console.log(list[i].name);
    }
}

// Adds the quantities of all items in one order.
function sumQuantities(order) {
    var total = 0;

    for (var i = 0; i < order.items.length; i++) {
        total += order.items[i].qty;
    }

    return total;
}

// Calculates an order's item total by matching item IDs to product IDs.
function orderTotal(order, list) {
    var total = 0;

    for (var i = 0; i < order.items.length; i++) {
        for (var j = 0; j < list.length; j++) {
            if (order.items[i].productId === list[j].id) {
                total += list[j].price * order.items[i].qty;
                break;
            }
        }
    }

    return total;
}

// Counts down to zero and then logs the sold-out message.
function countdownStock(n) {
    while (n > 0) {
        console.log(n);
        n--;
    }

    console.log("Sold out!");
}

// Keeps asking for a number from 1 to 10 until a valid number is entered.
function askUntilValid() {
    var answer;

    do {
        answer = Number(prompt("Enter a number between 1 and 10."));
    } while (isNaN(answer) || answer < 1 || answer > 10);

    return answer;
}

// Logs an n-by-n multiplication table.
function multiplicationTable(n) {
    for (var row = 1; row <= n; row++) {
        var line = "";

        for (var column = 1; column <= n; column++) {
            line += (row * column) + "\t";
        }

        console.log(line);
    }
}

// Formats a number as Rwandan Francs with manually inserted thousands separators.
function formatPrice(amount) {
    var numberText = String(Math.round(amount));
    var formatted = "";

    for (var i = 0; i < numberText.length; i++) {
        formatted += numberText[i];

        var digitsRemaining = numberText.length - i - 1;

        if (digitsRemaining > 0 && digitsRemaining % 3 === 0) {
            formatted += ",";
        }
    }

    return "RWF " + formatted;
}

// Changes YYYY-MM-DD into DD Mon YYYY using a month-name array.
function formatDate(dateString) {
    var parts = dateString.split("-");
    var year = parts[0];
    var monthNumber = Number(parts[1]);
    var day = parts[2];

    var monthNames = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

    if (parts.length !== 3 || monthNumber < 1 || monthNumber > 12) {
        return "Invalid date";
    }

    return day + " " + monthNames[monthNumber - 1] + " " + year;
}

// Converts a phrase into a lowercase hyphen-separated slug.
function slugify(text) {
    var words = text.toLowerCase().trim().split(" ");
    var cleanWords = [];

    for (var i = 0; i < words.length; i++) {
        if (words[i] !== "") {
            cleanWords.push(words[i]);
        }
    }

    return cleanWords.join("-");
}

// Adds all supplied arguments using the traditional arguments object.
function sumAll() {
    var total = 0;

    for (var i = 0; i < arguments.length; i++) {
        total += Number(arguments[i]);
    }

    return total;
}

// Calls the supplied callback a given number of times and passes its index.
function repeat(fn, times) {
    for (var i = 0; i < times; i++) {
        fn(i);
    }
}

// Applies a callback to each list item and returns a new array.
function applyToEach(list, fn) {
    var results = [];

    for (var i = 0; i < list.length; i++) {
        results.push(fn(list[i]));
    }

    return results;
}

// Creates sequential IDs; the inner function remembers the private counter by closure.
function createIdGenerator(prefix) {
    var counter = 5;

    return function () {
        counter++;
        return prefix + String(counter).padStart(3, "0");
    };
}

// Returns methods that read and update one private counter variable.
function makeCounter() {
    var count = 0;

    return {
        increment: function () {
            count++;
            return count;
        },
        decrement: function () {
            count--;
            return count;
        },
        getValue: function () {
            return count;
        }
    };
}

// Returns a wrapper that runs the original function once and remembers its first result.
function once(fn) {
    var hasRun = false;
    var savedResult;

    return function () {
        if (hasRun === false) {
            savedResult = fn.apply(this, arguments);
            hasRun = true;
        }

        return savedResult;
    };
}

// Demonstrates global and local variables. Undeclared assignment is intentionally avoided.
var scopeExample = "global value";

// Shows that a local variable can have the same name without changing the global variable.
function demonstrateScope() {
    var scopeExample = "local value";
    console.log(scopeExample);
    console.log(window.scopeExample);
}

demonstrateScope();

// In a non-strict classic script, assigning to an undeclared identifier may create a global.
// Do not rely on that behaviour: it is a common source of bugs. Strict mode throws an error.
```

**Notes about the reference:**
- `createIdGenerator("O")` starts at `O006`, matching the example in Notion. In a real application, use `generateOrderId()` from `orders.js` when creating order IDs from the existing order list.
- `String.prototype.padStart()` is used only for readable ID formatting. If your course has not covered it, replace it with a simple `if` that adds leading zeroes.
- The scope demonstration avoids creating an accidental global variable because that is unsafe practice. You can test the behaviour separately in a disposable browser console.

---

## 6. `js/inventory.js` — Part 4: Arrays and inventory

```javascript
/*
Array methods such as push, splice, sort and reverse change the original array.
Methods such as slice, concat, map and filter return a new array.
The functions below return new arrays when they need to update inventory.
*/

// Returns products that have at least one unit in stock.
function getInStock(list) {
    return list.filter(function (product) {
        return product.stock > 0;
    });
}

// Returns products with positive stock at or below the supplied threshold.
function getLowStock(list, threshold) {
    if (threshold === undefined) {
        threshold = 5;
    }

    return list.filter(function (product) {
        return product.stock > 0 && product.stock <= threshold;
    });
}

// Finds a product by ID or returns null when it does not exist.
function findById(list, id) {
    for (var i = 0; i < list.length; i++) {
        if (list[i].id === id) {
            return list[i];
        }
    }

    return null;
}

// Returns a new array containing only product names.
function getNames(list) {
    return list.map(function (product) {
        return product.name;
    });
}

// Calculates the total value of all stock.
function totalInventoryValue(list) {
    return list.reduce(function (total, product) {
        return total + (product.price * product.stock);
    }, 0);
}

// Groups products into an object using their category as the key.
function groupByCategory(list) {
    var groups = {};

    list.forEach(function (product) {
        if (groups[product.category] === undefined) {
            groups[product.category] = [];
        }

        groups[product.category].push(product);
    });

    return groups;
}

// Returns a sorted array of unique tags found across all products.
function allTags(list) {
    var tags = [];

    for (var i = 0; i < list.length; i++) {
        for (var j = 0; j < list[i].tags.length; j++) {
            if (tags.indexOf(list[i].tags[j]) === -1) {
                tags.push(list[i].tags[j]);
            }
        }
    }

    return tags.sort();
}

// Sorts a copy of the list by price, ascending or descending.
function sortByPrice(list, direction) {
    var copiedList = list.slice();

    copiedList.sort(function (a, b) {
        if (direction === "desc") {
            return b.price - a.price;
        }

        return a.price - b.price;
    });

    return copiedList;
}

// Finds products whose names or tags contain the query, ignoring letter case.
function search(list, query) {
    var searchText = query.toLowerCase().trim();

    return list.filter(function (product) {
        var nameMatches = product.name.toLowerCase().indexOf(searchText) !== -1;
        var tagMatches = false;

        for (var i = 0; i < product.tags.length; i++) {
            if (product.tags[i].toLowerCase().indexOf(searchText) !== -1) {
                tagMatches = true;
                break;
            }
        }

        return nameMatches || tagMatches;
    });
}

// Checks whether at least one product belongs to the requested category.
function hasCategory(list, category) {
    return list.some(function (product) {
        return product.category === category;
    });
}

// Checks whether every product costs no more than the maximum price.
function allAffordable(list, maxPrice) {
    return list.every(function (product) {
        return product.price <= maxPrice;
    });
}

// Returns the cheapest product, or null for an empty list.
function cheapest(list) {
    if (list.length === 0) {
        return null;
    }

    var lowest = list[0];

    for (var i = 1; i < list.length; i++) {
        if (list[i].price < lowest.price) {
            lowest = list[i];
        }
    }

    return lowest;
}

// Returns the most expensive product, or null for an empty list.
function mostExpensive(list) {
    if (list.length === 0) {
        return null;
    }

    var highest = list[0];

    for (var i = 1; i < list.length; i++) {
        if (list[i].price > highest.price) {
            highest = list[i];
        }
    }

    return highest;
}

// Returns a new list with the selected product's stock increased.
function restock(list, id, qty) {
    return list.map(function (product) {
        if (product.id === id) {
            var updatedProduct = {};

            for (var key in product) {
                if (product.hasOwnProperty(key)) {
                    updatedProduct[key] = product[key];
                }
            }

            updatedProduct.stock += qty;
            return updatedProduct;
        }

        return product;
    });
}

// Removes a product from a copied array, leaving the original list unchanged.
function removeProduct(list, id) {
    var copiedList = list.slice();
    var index = -1;

    for (var i = 0; i < copiedList.length; i++) {
        if (copiedList[i].id === id) {
            index = i;
            break;
        }
    }

    if (index !== -1) {
        copiedList.splice(index, 1);
    }

    return copiedList;
}

// Returns a new array with the supplied product added at the end.
function addProduct(list, product) {
    return list.concat(product);
}

// Sorts a copied list by stock using the bubble sort algorithm.
function bubbleSortByStock(list) {
    var copiedList = list.slice();

    for (var i = 0; i < copiedList.length - 1; i++) {
        for (var j = 0; j < copiedList.length - 1 - i; j++) {
            if (copiedList[j].stock > copiedList[j + 1].stock) {
                var temporary = copiedList[j];
                copiedList[j] = copiedList[j + 1];
                copiedList[j + 1] = temporary;
            }
        }
    }

    return copiedList;
}
```

**Immutability detail:** `restock()` creates a new object for the changed product. Other product objects are shared because they are not modified. This is sufficient for this function because it only changes the stock property of the matching product.

---

## 7. `js/customers.js` — Part 5: Objects and strings

```javascript
// Describes a customer and safely handles a missing address or district.
function describeCustomer(customer) {
    var location = "Unknown";

    if (customer.address !== undefined && customer.address !== null) {
        if (customer.address.city !== undefined) {
            location = customer.address.city;

            if (customer.address.district !== undefined) {
                location += ", " + customer.address.district;
            }
        }
    }

    return customer.name + " (" + customer.tier + ") - " + location;
}

// Trims and lowercases an email address.
function normalizeEmail(email) {
    return email.trim().toLowerCase();
}

// Hides all but the first character of an email's local part.
function maskEmail(email) {
    var atPosition = email.indexOf("@");

    if (atPosition <= 0) {
        return email;
    }

    var firstCharacter = email.slice(0, 1);
    var domain = email.slice(atPosition);

    return firstCharacter + "****" + domain;
}

// Checks the simple email conditions defined in the exercise, without regex.
function isValidEmail(email) {
    if (typeof email !== "string" || email.indexOf(" ") !== -1) {
        return false;
    }

    var atPosition = email.indexOf("@");
    var lastAtPosition = email.lastIndexOf("@");
    var dotPosition = email.indexOf(".", atPosition + 1);

    return atPosition > 0 &&
        atPosition === lastAtPosition &&
        dotPosition > atPosition + 1 &&
        dotPosition < email.length - 1;
}

// Returns the first letter of each word in a person's name.
function getInitials(name) {
    var words = name.trim().split(" ");
    var initials = "";

    for (var i = 0; i < words.length; i++) {
        if (words[i] !== "") {
            initials += words[i].charAt(0).toUpperCase();
        }
    }

    return initials;
}

// Counts only an object's own enumerable properties.
function countKeys(obj) {
    var count = 0;

    for (var key in obj) {
        if (obj.hasOwnProperty(key)) {
            count++;
        }
    }

    return count;
}

// Returns a new object containing only the requested keys that exist.
function pick(obj, keys) {
    var result = {};

    for (var i = 0; i < keys.length; i++) {
        if (obj.hasOwnProperty(keys[i])) {
            result[keys[i]] = obj[keys[i]];
        }
    }

    return result;
}

// Makes a shallow copy of an object using a for...in loop.
function copyObject(obj) {
    var copy = {};

    for (var key in obj) {
        if (obj.hasOwnProperty(key)) {
            copy[key] = obj[key];
        }
    }

    return copy;
}

// Adds or updates a property whose name is supplied at runtime.
function addKey(obj, key, value) {
    var copy = copyObject(obj);
    copy[key] = value;
    return copy;
}

// Finds a customer by comparing normalized email addresses.
function findCustomerByEmail(list, email) {
    var normalizedSearchEmail = normalizeEmail(email);

    for (var i = 0; i < list.length; i++) {
        if (normalizeEmail(list[i].email) === normalizedSearchEmail) {
            return list[i];
        }
    }

    return null;
}

// Counts customers in each membership tier.
function customersByTier(list) {
    var counts = {};

    for (var i = 0; i < list.length; i++) {
        var tier = list[i].tier;

        if (counts[tier] === undefined) {
            counts[tier] = 0;
        }

        counts[tier]++;
    }

    return counts;
}

// Converts an object to formatted JSON text.
function toJsonString(obj) {
    // Object properties whose values are undefined or functions are omitted by JSON.stringify.
    return JSON.stringify(obj, null, 2);
}

// Parses JSON text and returns the resulting JavaScript value.
function fromJsonString(str) {
    return JSON.parse(str);
}

// A plain object whose method reads its properties through this.
var shop = {
    name: "ShopTrack",
    city: "Kigali",
    openingYear: 2019,

    // Returns a sentence describing the shop.
    describe: function () {
        return this.name + ", " + this.city + ", since " + this.openingYear;
    }
};

console.log(shop.describe());

// When a method is detached from its object, it no longer receives shop as this.
// In a browser classic script, this can refer to window; in strict mode it is undefined.
var detachedDescribe = shop.describe;
console.log(detachedDescribe());
```

**Shallow-copy warning:** `copyObject()` copies top-level properties only. If a property contains an object or array, the original and copy still refer to the same nested value. Do not claim that it creates a deep copy.

---

## 8. `js/orders.js` — Parts 6 and 7: Orders, validation and errors

```javascript
// Validates the required customer ID and order item structure.
function isValidOrderInput(input) {
    if (input === null || typeof input !== "object") {
        return false;
    }

    if (typeof input.customerId !== "string" || input.customerId.trim() === "") {
        return false;
    }

    if (!Array.isArray(input.items) || input.items.length === 0) {
        return false;
    }

    for (var i = 0; i < input.items.length; i++) {
        var item = input.items[i];

        if (item === null || typeof item !== "object") {
            return false;
        }

        if (typeof item.productId !== "string") {
            return false;
        }

        if (typeof item.qty !== "number" || item.qty <= 0 || item.qty % 1 !== 0) {
            return false;
        }
    }

    return true;
}

// Calculates subtotal, membership discount and final order total.
function calculateOrderTotal(order, list, customerList) {
    var subtotal = 0;
    var customer = null;

    for (var i = 0; i < customerList.length; i++) {
        if (customerList[i].id === order.customerId) {
            customer = customerList[i];
            break;
        }
    }

    for (var j = 0; j < order.items.length; j++) {
        for (var k = 0; k < list.length; k++) {
            if (list[k].id === order.items[j].productId) {
                subtotal += list[k].price * order.items[j].qty;
                break;
            }
        }
    }

    var discountRate = customer ? getDiscountRate(customer.tier) : 0;
    var discount = Math.round(subtotal * discountRate);
    var total = Math.round(subtotal - discount);

    return {
        subtotal: Math.round(subtotal),
        discount: discount,
        total: total
    };
}

// Counts how many orders have each status.
function countByStatus(orderList) {
    var counts = {
        pending: 0,
        shipped: 0,
        delivered: 0,
        cancelled: 0
    };

    for (var i = 0; i < orderList.length; i++) {
        var status = orderList[i].status;

        if (counts[status] === undefined) {
            counts[status] = 0;
        }

        counts[status]++;
    }

    return counts;
}

// Returns all orders belonging to the selected customer.
function ordersForCustomer(orderList, customerId) {
    return orderList.filter(function (order) {
        return order.customerId === customerId;
    });
}

// Calculates a customer's spending using delivered orders only.
function totalSpentByCustomer(orderList, list, customerList, customerId) {
    var totalSpent = 0;
    var customerOrders = ordersForCustomer(orderList, customerId);

    for (var i = 0; i < customerOrders.length; i++) {
        if (customerOrders[i].status === "delivered") {
            totalSpent += calculateOrderTotal(customerOrders[i], list, customerList).total;
        }
    }

    return totalSpent;
}

// Returns the customer with the highest delivered-order spending, or null if none exist.
function bestCustomer(orderList, list, customerList) {
    var best = null;
    var highestSpending = -1;

    for (var i = 0; i < customerList.length; i++) {
        var spending = totalSpentByCustomer(
            orderList,
            list,
            customerList,
            customerList[i].id
        );

        if (spending > highestSpending) {
            highestSpending = spending;
            best = customerList[i];
        }
    }

    return best;
}

// Finds the product with the highest quantity in non-cancelled orders.
function mostSoldProduct(orderList, list) {
    var quantities = {};

    for (var i = 0; i < orderList.length; i++) {
        if (orderList[i].status !== "cancelled") {
            for (var j = 0; j < orderList[i].items.length; j++) {
                var productId = orderList[i].items[j].productId;

                if (quantities[productId] === undefined) {
                    quantities[productId] = 0;
                }

                quantities[productId] += orderList[i].items[j].qty;
            }
        }
    }

    var bestId = null;
    var highestQuantity = 0;

    for (var id in quantities) {
        if (quantities.hasOwnProperty(id) && quantities[id] > highestQuantity) {
            highestQuantity = quantities[id];
            bestId = id;
        }
    }

    if (bestId === null) {
        return null;
    }

    return findById(list, bestId);
}

// Returns today's local date in YYYY-MM-DD format.
function todayString() {
    var today = new Date();
    var year = today.getFullYear();
    var month = String(today.getMonth() + 1);
    var day = String(today.getDate());

    if (month.length === 1) {
        month = "0" + month;
    }

    if (day.length === 1) {
        day = "0" + day;
    }

    return year + "-" + month + "-" + day;
}

// Returns the whole-day difference from the supplied date to today.
function daysSince(dateString) {
    var suppliedDate = new Date(dateString + "T00:00:00");
    var today = new Date();
    today.setHours(0, 0, 0, 0);

    if (isNaN(suppliedDate.getTime())) {
        return null;
    }

    suppliedDate.setHours(0, 0, 0, 0);

    var difference = today.getTime() - suppliedDate.getTime();
    return Math.floor(difference / 86400000);
}

// Finds the highest numeric order ID and returns the next ID with three digits.
function generateOrderId(orderList) {
    var highestNumber = 0;

    for (var i = 0; i < orderList.length; i++) {
        var number = parseInt(orderList[i].id.slice(1), 10);

        if (!isNaN(number) && number > highestNumber) {
            highestNumber = number;
        }
    }

    var nextNumber = highestNumber + 1;
    var numberText = String(nextNumber);

    while (numberText.length < 3) {
        numberText = "0" + numberText;
    }

    return "O" + numberText;
}

// Generates a random promotion code from the specified unambiguous characters.
function randomPromoCode(length) {
    var characters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    var code = "";

    for (var i = 0; i < length; i++) {
        var randomIndex = Math.floor(Math.random() * characters.length);
        code += characters.charAt(randomIndex);
    }

    return code;
}

// Validates and creates an order while returning a new inventory array.
function createOrder(input, list, customerList, orderList) {
    if (!isValidOrderInput(input)) {
        throw new Error("Invalid order input");
    }

    var customer = null;

    for (var i = 0; i < customerList.length; i++) {
        if (customerList[i].id === input.customerId) {
            customer = customerList[i];
            break;
        }
    }

    if (customer === null) {
        throw new Error("Customer not found: " + input.customerId);
    }

    // First validate every product and stock quantity before changing any copy.
    for (var j = 0; j < input.items.length; j++) {
        var requestedItem = input.items[j];
        var product = findById(list, requestedItem.productId);

        if (product === null) {
            throw new Error("Product not found: " + requestedItem.productId);
        }

        var totalRequested = requestedItem.qty;

        // Account for repeated product IDs in the same order.
        for (var k = j + 1; k < input.items.length; k++) {
            if (input.items[k].productId === requestedItem.productId) {
                totalRequested += input.items[k].qty;
            }
        }

        if (product.stock < totalRequested) {
            throw new Error(
                "Not enough stock for " + product.id +
                " (requested " + totalRequested +
                ", available " + product.stock + ")"
            );
        }
    }

    // Make a new inventory array and new product objects.
    var updatedProducts = list.map(function (product) {
        var updatedProduct = {};

        for (var key in product) {
            if (product.hasOwnProperty(key)) {
                if (Array.isArray(product[key])) {
                    updatedProduct[key] = product[key].slice();
                } else {
                    updatedProduct[key] = product[key];
                }
            }
        }

        return updatedProduct;
    });

    // Deduct stock from the copied products only.
    for (var m = 0; m < input.items.length; m++) {
        for (var n = 0; n < updatedProducts.length; n++) {
            if (updatedProducts[n].id === input.items[m].productId) {
                updatedProducts[n].stock -= input.items[m].qty;
                break;
            }
        }
    }

    // Use the supplied current order list when available; otherwise use starter orders.
    if (orderList === undefined) {
        orderList = orders;
    }

    var newOrder = {
        id: generateOrderId(orderList),
        customerId: input.customerId,
        date: todayString(),
        status: "pending",
        items: input.items.map(function (item) {
            return {
                productId: item.productId,
                qty: item.qty
            };
        })
    };

    return {
        order: newOrder,
        updatedProducts: updatedProducts
    };
}

// Returns a new order with an allowed status transition.
function updateStatus(order, newStatus) {
    var allowed = false;

    if (order.status === "pending" && (newStatus === "shipped" || newStatus === "cancelled")) {
        allowed = true;
    }

    if (order.status === "shipped" && newStatus === "delivered") {
        allowed = true;
    }

    if (allowed === false) {
        throw new Error("Cannot change status from " + order.status + " to " + newStatus);
    }

    var updatedOrder = {};

    for (var key in order) {
        if (order.hasOwnProperty(key)) {
            if (Array.isArray(order[key])) {
                updatedOrder[key] = order[key].slice();
            } else {
                updatedOrder[key] = order[key];
            }
        }
    }

    updatedOrder.status = newStatus;
    return updatedOrder;
}

// Converts createOrder errors into a simple success or failure result.
function safeCreateOrder(input, list, customerList, orderList) {
    try {
        var result = createOrder(input, list, customerList, orderList);

        return {
            ok: true,
            data: result
        };
    } catch (error) {
        return {
            ok: false,
            message: error.message
        };
    } finally {
        console.log("Order attempt finished");
    }
}

// Converts a quantity string into a positive whole number or throws an error.
function parseQuantity(text) {
    var quantity = Number(text);

    if (text.trim() === "" || isNaN(quantity) || quantity <= 0 || quantity % 1 !== 0) {
        throw new Error("Quantity must be a whole number greater than 0");
    }

    return quantity;
}
```

**Important implementation decisions:**
1. `createOrder()` validates all requested products and stock before constructing the updated inventory. This prevents a partially processed order.
2. It handles repeated product IDs in the same order when checking stock.
3. It uses the global starter `orders` list to generate the next order ID, matching the project setup. If you later maintain a separate order list, pass that list into the function instead.
4. `daysSince()` returns `null` for an invalid date. A future date produces a negative number of days; the original specification does not define a different future-date policy.
5. The exercise asks for rounded totals but does not specify a currency precision. RWF values here are whole numbers, so `Math.round()` is appropriate.

---

## 9. `js/models.js` — Part 8: Constructor functions and prototypes

```javascript
// Creates a Product object with the supplied product information.
function Product(id, name, category, price, stock) {
    this.id = id;
    this.name = name;
    this.category = category;
    this.price = price;
    this.stock = stock;
}

// Returns true when the product has at least one unit in stock.
Product.prototype.isAvailable = function () {
    return this.stock > 0;
};

// Returns the product name and its formatted price.
Product.prototype.getLabel = function () {
    return this.name + " - " + formatPrice(this.price);
};

// Reduces stock when enough units are available.
Product.prototype.reduceStock = function (qty) {
    if (qty <= 0 || qty % 1 !== 0) {
        throw new Error("Quantity must be a whole number greater than 0");
    }

    if (this.stock < qty) {
        throw new Error("Not enough stock for " + this.id);
    }

    this.stock -= qty;
};

// Creates a Customer object.
function Customer(id, name, email, tier) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.tier = tier;
}

// Returns the discount rate for this customer's membership tier.
Customer.prototype.getDiscountRate = function () {
    return getDiscountRate(this.tier);
};

// Returns this customer's normalized email address.
Customer.prototype.getNormalizedEmail = function () {
    return normalizeEmail(this.email);
};

// Creates a shopping cart for one customer.
function Cart(customer) {
    this.customer = customer;
    this.items = [];
}

// Adds a product or increases its quantity if it is already in the cart.
Cart.prototype.addItem = function (product, qty) {
    if (qty <= 0 || qty % 1 !== 0) {
        throw new Error("Quantity must be a whole number greater than 0");
    }

    if (product.stock < qty) {
        throw new Error("Not enough stock for " + product.id);
    }

    for (var i = 0; i < this.items.length; i++) {
        if (this.items[i].product.id === product.id) {
            var newQuantity = this.items[i].qty + qty;

            if (product.stock < newQuantity) {
                throw new Error("Not enough stock for " + product.id);
            }

            this.items[i].qty = newQuantity;
            return;
        }
    }

    this.items.push({
        product: product,
        qty: qty
    });
};

// Removes a cart line by product ID.
Cart.prototype.removeItem = function (productId) {
    for (var i = 0; i < this.items.length; i++) {
        if (this.items[i].product.id === productId) {
            this.items.splice(i, 1);
            return true;
        }
    }

    return false;
};

// Calculates the cart subtotal before membership discount.
Cart.prototype.getSubtotal = function () {
    var subtotal = 0;

    for (var i = 0; i < this.items.length; i++) {
        subtotal += this.items[i].product.price * this.items[i].qty;
    }

    return subtotal;
};

// Calculates the total after applying the customer's membership discount.
Cart.prototype.getTotal = function () {
    var subtotal = this.getSubtotal();
    var discountRate = this.customer.getDiscountRate();
    var discount = Math.round(subtotal * discountRate);

    return Math.round(subtotal - discount);
};

// Returns a readable multi-line cart summary.
Cart.prototype.getSummary = function () {
    var lines = [];

    for (var i = 0; i < this.items.length; i++) {
        var item = this.items[i];
        var lineTotal = item.product.price * item.qty;

        lines.push(
            item.product.name + " x " + item.qty + " = " + formatPrice(lineTotal)
        );
    }

    lines.push("Total: " + formatPrice(this.getTotal()));
    return lines.join("\n");
};

// Removes all cart items.
Cart.prototype.clear = function () {
    this.items = [];
};

// Converts plain product objects into Product instances.
function convertAll(list) {
    var converted = [];

    for (var i = 0; i < list.length; i++) {
        var product = new Product(
            list[i].id,
            list[i].name,
            list[i].category,
            list[i].price,
            list[i].stock
        );

        // Preserve the tags property from the original data.
        product.tags = list[i].tags.slice();
        converted.push(product);
    }

    return converted;
}

/*
A method assigned to this inside a constructor is created separately for every instance.
A method assigned to Product.prototype is shared by all Product instances.
The prototype approach uses less memory when many products share the same methods.
*/
```

**Cart design note:** This exercise's Cart methods manage cart contents and totals. They do not deduct inventory. Stock deduction happens when an order is successfully created in `createOrder()`.

---

## 10. `js/app.js` — Part 9: DOM integration

The Notion page defines the DOM topics and includes `app.js` in the structure, but it does not give a detailed Part 9 function list or fixed interface requirements. The following is a small, practical implementation that connects the earlier functions to the browser.

```javascript
// Current inventory and orders used by the browser interface.
var currentProducts = products.slice();
var currentOrders = orders.slice();

// Finds an element by its ID.
function getElement(id) {
    return document.getElementById(id);
}

// Creates a table cell safely using textContent.
function createCell(value) {
    var cell = document.createElement("td");
    cell.textContent = value;
    return cell;
}

// Updates the summary numbers at the top of the page.
function renderSummary() {
    getElement("product-count").textContent = currentProducts.length;
    getElement("customer-count").textContent = customers.length;
    getElement("order-count").textContent = currentOrders.length;

    var outOfStock = currentProducts.filter(function (product) {
        return product.stock === 0;
    });

    getElement("out-of-stock-count").textContent = outOfStock.length;
}

// Displays products in the inventory table.
function renderInventory(list) {
    var tableBody = getElement("inventory-body");
    tableBody.textContent = "";

    for (var i = 0; i < list.length; i++) {
        var product = list[i];
        var row = document.createElement("tr");

        row.appendChild(createCell(product.name));
        row.appendChild(createCell(product.category));
        row.appendChild(createCell(formatPrice(product.price)));
        row.appendChild(createCell(product.stock));
        row.appendChild(createCell(stockLabel(product.stock)));

        tableBody.appendChild(row);
    }
}

// Displays all customers in a list.
function renderCustomers() {
    var customerList = getElement("customer-list");
    customerList.textContent = "";

    for (var i = 0; i < customers.length; i++) {
        var item = document.createElement("li");
        item.textContent = describeCustomer(customers[i]);
        customerList.appendChild(item);
    }
}

// Fills the customer and product dropdowns in the order form.
function renderOrderOptions() {
    var customerSelect = getElement("order-customer");
    var productSelect = getElement("order-product");

    customerSelect.textContent = "";
    productSelect.textContent = "";

    for (var i = 0; i < customers.length; i++) {
        var customerOption = document.createElement("option");
        customerOption.value = customers[i].id;
        customerOption.textContent = customers[i].name;
        customerSelect.appendChild(customerOption);
    }

    for (var j = 0; j < currentProducts.length; j++) {
        var product = currentProducts[j];

        if (product.stock > 0) {
            var productOption = document.createElement("option");
            productOption.value = product.id;
            productOption.textContent = product.name + " (" + product.stock + " available)";
            productSelect.appendChild(productOption);
        }
    }
}

// Displays orders in the order-history table.
function renderOrders() {
    var tableBody = getElement("orders-body");
    tableBody.textContent = "";

    for (var i = 0; i < currentOrders.length; i++) {
        var order = currentOrders[i];
        var row = document.createElement("tr");
        var customer = null;

        for (var j = 0; j < customers.length; j++) {
            if (customers[j].id === order.customerId) {
                customer = customers[j];
                break;
            }
        }

        var customerName = customer ? customer.name : "Unknown customer";

        row.appendChild(createCell(order.id));
        row.appendChild(createCell(customerName));
        row.appendChild(createCell(formatDate(order.date)));
        row.appendChild(createCell(order.status));
        row.appendChild(createCell(sumQuantities(order) + " item(s)"));

        tableBody.appendChild(row);
    }
}

// Filters the inventory table when the search field changes.
function handleProductSearch() {
    var query = getElement("product-search").value;
    var matchingProducts = search(currentProducts, query);
    renderInventory(matchingProducts);
}

// Sorts the inventory table when the sort dropdown changes.
function handleProductSort() {
    var direction = getElement("sort-products").value;
    var sortedProducts = sortByPrice(currentProducts, direction);
    renderInventory(sortedProducts);
}

// Handles the order form and updates state only after successful validation.
function handleOrderSubmit(event) {
    event.preventDefault();

    var customerId = getElement("order-customer").value;
    var productId = getElement("order-product").value;
    var quantityText = getElement("order-quantity").value;
    var message = getElement("order-message");

    try {
        var quantity = parseQuantity(quantityText);

        var result = safeCreateOrder({
            customerId: customerId,
            items: [{
                productId: productId,
                qty: quantity
            }]
        }, currentProducts, customers, currentOrders);

        if (result.ok === false) {
            message.textContent = result.message;
            return;
        }

        currentProducts = result.data.updatedProducts;
        currentOrders = currentOrders.concat(result.data.order);

        message.textContent = "Order " + result.data.order.id + " created successfully.";

        renderAll();
    } catch (error) {
        message.textContent = error.message;
    }
}

// Renders all interface sections from the current data.
function renderAll() {
    renderSummary();
    renderInventory(currentProducts);
    renderCustomers();
    renderOrderOptions();
    renderOrders();
}

// Connects browser events after the page elements exist.
function startApp() {
    getElement("product-search").addEventListener("input", handleProductSearch);
    getElement("sort-products").addEventListener("change", handleProductSort);
    getElement("order-form").addEventListener("submit", handleOrderSubmit);

    renderAll();
}

startApp();
```

**DOM safety:** The example uses `textContent` for values that come from data or user input. This avoids interpreting those values as HTML. `innerHTML` should not be used with untrusted text because it can create cross-site scripting vulnerabilities.

---

## 11. `css/style.css` — Simple styling

```css
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    background: #f4f6f8;
    color: #20252b;
    font-family: Arial, sans-serif;
    line-height: 1.5;
}

.page-header {
    padding: 24px;
    background: #172b4d;
    color: white;
}

.page-header h1,
.page-header p {
    margin: 0;
}

main {
    width: min(1100px, 94%);
    margin: 24px auto;
}

.summary-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    margin-bottom: 20px;
}

.summary-card,
.panel {
    padding: 18px;
    border: 1px solid #e0e5eb;
    border-radius: 8px;
    background: white;
}

.summary-card h2 {
    margin: 0;
    color: #687385;
    font-size: 14px;
}

.summary-card p {
    margin: 8px 0 0;
    font-size: 28px;
    font-weight: bold;
}

.panel {
    margin-bottom: 20px;
}

.panel h2 {
    margin-top: 0;
}

label {
    display: block;
    margin: 12px 0 5px;
    font-weight: bold;
}

input,
select,
button {
    width: 100%;
    max-width: 420px;
    padding: 10px;
    border: 1px solid #cbd3dc;
    border-radius: 5px;
    font: inherit;
}

button {
    margin-top: 16px;
    background: #1769aa;
    color: white;
    cursor: pointer;
}

button:hover {
    background: #10568e;
}

.table-wrapper {
    overflow-x: auto;
}

table {
    width: 100%;
    margin-top: 16px;
    border-collapse: collapse;
    text-align: left;
}

th,
td {
    padding: 10px;
    border-bottom: 1px solid #e6e9ed;
}

th {
    background: #f7f8fa;
}

#order-message {
    font-weight: bold;
}

@media (max-width: 700px) {
    .summary-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}
```

---

## 12. `README.md` — Suggested project documentation

Create a separate `README.md` file and write your explanations in your own words. This is a reference outline; personalize the answers after you understand the code.

```markdown
# ShopTrack

ShopTrack is a small browser-based electronics shop management application.
It practises JavaScript fundamentals through product, customer and order
management.

## Project structure

- `data.js`: starter products, customers and orders.
- `basics.js`: variables, types, conversion and operators.
- `helpers.js`: control flow, loops, functions, scope and closures.
- `inventory.js`: product filtering, searching, sorting and updates.
- `customers.js`: customer objects, strings and JSON.
- `orders.js`: order validation, calculations and error handling.
- `models.js`: constructor functions and prototypes.
- `app.js`: connects the JavaScript functions to the browser DOM.

## How to run

Open `index.html` in a browser. Open Developer Tools and inspect the Console
for JavaScript errors.

## Why script order matters

The scripts are loaded in dependency order. For example, `helpers.js` defines
functions used by later files, and `orders.js` uses functions from earlier
files. Loading a dependent file first could make a required function unavailable.

## == vs ===

Write 3–5 sentences in your own words explaining loose equality and strict
equality. Include one surprising example of type coercion.

## When should a function throw and when should it return null?

Write 3–5 sentences explaining the difference. Use `createOrder()` as an
example of an operation that must stop when stock is insufficient, and a
search function as an example where no match can reasonably return `null`.

## Immutability

Explain how inventory and order functions return new arrays or objects instead
of changing the data passed into them.

## Closures and prototypes

Explain how the ID generator remembers its counter and why prototype methods
are shared by instances.

## Testing

Describe the normal cases, boundary cases and invalid inputs you tested.

## Challenges and lessons learned

Describe the parts that were difficult and what you learned from implementing them.
```

---

## 13. Manual test checklist

Use the browser console to test each part as you complete it. Do not wait until the entire app is finished.

### Part 1 — Basics

```javascript
console.assert(toNumber("15000") === 15000);
console.assert(toNumber("15,000") === 0);
console.assert(toNumber("abc") === 0);
console.assert(toNumber(true) === 1);
console.assert(isEmpty([]) === true);
console.assert(isEmpty(false) === false);
```

### Part 2 and 3 — Helpers

```javascript
console.assert(getDiscountRate("gold") === 0.10);
console.assert(stockLabel(0) === "Out of stock");
console.assert(stockLabel(5) === "Low stock");
console.assert(stockLabel(6) === "In stock");
console.assert(countInStock(products) === 7);
console.assert(findFirstOutOfStock(products).id === "P004");
console.assert(sumQuantities(orders[0]) === 3);
console.assert(formatPrice(15000) === "RWF 15,000");
console.assert(formatDate("2026-11-02") === "02 Nov 2026");
console.assert(slugify("27 inch Monitor") === "27-inch-monitor");
console.assert(sumAll(1, 2, 3) === 6);
```

### Part 4 — Inventory

```javascript
console.assert(getInStock(products).length === 7);
console.assert(getLowStock(products).length === 2);
console.assert(findById(products, "P001").name === "Wireless Mouse");
console.assert(totalInventoryValue(products) > 0);
console.assert(hasCategory(products, "audio") === true);

var originalProducts = JSON.stringify(products);
var sortedProducts = sortByPrice(products, "desc");
console.assert(JSON.stringify(products) === originalProducts);
console.assert(sortedProducts[0].price >= sortedProducts[1].price);

var restockedProducts = restock(products, "P004", 5);
console.assert(findById(restockedProducts, "P004").stock === 5);
console.assert(findById(products, "P004").stock === 0);
```

### Part 5 — Customers

```javascript
console.assert(normalizeEmail("  PATRICK@EXAMPLE.COM ") === "patrick@example.com");
console.assert(findCustomerByEmail(customers, "  DIANE@example.com ") === customers[2]);
console.assert(describeCustomer(customers[2]) === "Diane Ishimwe (bronze) - Musanze");
console.assert(describeCustomer(customers[3]) === "Patrick Niyonzima (gold) - Unknown");
console.assert(customersByTier(customers).gold === 2);
```

### Part 6 and 7 — Orders

```javascript
console.assert(isValidOrderInput({
    customerId: "C001",
    items: [{ productId: "P001", qty: 1 }]
}) === true);

console.assert(countByStatus(orders).delivered === 2);
console.assert(generateOrderId(orders) === "O006");

var beforeOrderProducts = JSON.stringify(products);
var orderResult = safeCreateOrder({
    customerId: "C001",
    items: [{ productId: "P001", qty: 1 }]
}, products, customers);

console.assert(orderResult.ok === true);
console.assert(JSON.stringify(products) === beforeOrderProducts);

var invalidOrderResult = safeCreateOrder({
    customerId: "C001",
    items: [{ productId: "P004", qty: 2 }]
}, products, customers);

console.assert(invalidOrderResult.ok === false);
```

### Part 8 — Models

```javascript
var productInstances = convertAll(products);
console.assert(productInstances[0] instanceof Product);
console.assert(productInstances[0].isAvailable() === true);

var customerInstance = new Customer(
    customers[0].id,
    customers[0].name,
    customers[0].email,
    customers[0].tier
);

var cart = new Cart(customerInstance);
cart.addItem(productInstances[0], 1);
cart.addItem(productInstances[0], 1);

console.assert(cart.items.length === 1);
console.assert(cart.items[0].qty === 2);
console.assert(cart.getTotal() < cart.getSubtotal());
```

---

## 14. Known boundaries and sensible beginner-level decisions

1. **Part 9 is not fully specified in the Notion page.** The HTML and `app.js` above provide a reasonable basic interface, not an original list of required Part 9 functions.
2. **This is an in-memory application.** Refreshing the browser resets changes because there is no database or local storage requirement in the exercise.
3. **No authentication or payment processing is included.** This is a JavaScript learning project, not a production shop system.
4. **The simple email check is not a complete email-standard validator.** It implements only the exact conditions in the exercise.
5. **`createOrder()` uses the original global `orders` array for ID generation.** That matches the supplied classic-script setup. A later improvement would pass the current order list as an explicit parameter.
6. **The inventory functions are immutable at the level they change.** They do not deep-clone every nested value unnecessarily. For example, `restock()` creates a new product object for the changed product.
7. **The UI uses `textContent` rather than interpolating data into `innerHTML`.** This is a safer default when rendering values from data or user input.

## 15. Suggested order of study

Do not try to understand the entire project in one sitting.

1. Implement and test `basics.js`.
2. Implement Part 2 of `helpers.js`.
3. Implement Part 3 of `helpers.js`.
4. Implement `inventory.js`; pay special attention to copying arrays and objects.
5. Implement `customers.js`; test missing nested properties.
6. Implement Parts 6 and 7 in `orders.js`.
7. Implement `models.js`; understand `new`, `this`, and prototypes.
8. Build the DOM integration in `app.js`.
9. Run the manual tests and explain your implementation in the README.

**A section is complete only when you can explain what each function receives, what it returns, why its logic works, and which edge cases you tested.**
