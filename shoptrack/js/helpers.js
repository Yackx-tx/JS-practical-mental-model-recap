function getDiscountRate(tier) {
  switch (tier) {
    case "gold":
      return 0.1;
    case "silver":
      return 0.05;
    case "bronze":
      return 0;
    default:
      return 0;
  }
}

function stockLabel(stock) {
  if (stock === 0) {
    return "Out of stock";
  } else if (stock >= 1 && stock <= 5) {
    return "Low stock";
  } else if (stock >= 6 && stock <= 20) {
    return "In stock";
  } else if (stock > 20) {
    return "Plenty";
  } else {
    return "Invalid stock";
  }
}

function countInStock(list) {
  let count = 0;

  for (let i = 0; i < list.length; i++) {
    if (list[i].stock > 0) {
      count++;
    }
  }
  return count;
}

function findFirstOutOfStock(list) {
  let found = null;

  for (let i = 0; i < list.length; i++) {
    if (list[i].stock === 0) {
      found = list[i];
      break;
    }
  }
  return found;
}

function printNamesExcept(list, category) {
  for (let i = 0; i < list.length; i++) {
    if (list[i].category === category) {
      continue;
    }
    console.log(list[i].name);
  }
}

function sumQuantities(order) {
  let total = 0;
  for (let i = 0; i < order.items.length; i++) {
    total += order.items[i].qyt;
  }
  return total;
}

function orderTotal(order, list) {
  let total = 0;
  for (let i = 0; i < order.items.length; i++) {
    for (let j = 0; j < list.length; j++) {
      if (order.items[i].productId === list[j].id) {
        total += list[j].price * order.items[i].qty;
        break;
      }
    }
  }
  return total;
}

function countdownStock(n) {
  while (n > 0) {
    console.log(n);
    n--;
  }
  console.log("Sold out! :-(");
}

function askUntilValid() {
  let answ;

  do {
    answ = Number(prompt("Enter a number between 1 and 10."));
  } while (isNaN(answ) || answ < 1 || answ > 10);

  return answ;
}

function multiplicationTable(n) {
  for (let row = 1; row <= n; row++) {
    let line = "Multiplication of " + row + ": \n";
    for (let col = 1; col <= n; col++) {
      line += row * col + "\t";
    }
    console.log(line);
  }
}

// Part 3: Functions & Scope

function formatPrice(amount) {
  let numberText = String(Math.round(amount));
  let formatted = "";
  for (let i = 0; i < numberText.length; i++) {
    formatted += numberText[i];
    let digitsRemaining = numberText.length - i - 1;

    if (digitsRemaining > 0 && digitsRemaining % 3 === 0) {
      formatted += ",";
    }
  }
  return "RWF " + formatted;
}

function formatDate(dateStr) {
  let parts = dateStr.split("-");
  let year = parts[0]; //in the format yyyy-mm-dd
  let monthNumber = Number(parts[1]);
  let day = parts[2];

  let monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  if (parts.length !== 3 || monthNumber < 1 || monthNumber > 12) {
    return "invalid date";
  }

  return day + "" + monthNames[monthNumber - 1] + "" + year;
}

function slugify(text) {
  let words = text.toLowerCase().trim().split(" ");
  let cleanWords = [];

  for (let i = 0; i < words.length; i++) {
    if (words[i] !== "") {
      cleanWords.push(words[i]);
    }
  }
  return cleanWords.join("-");
}

function sumAll() {
  let total = 0;

  for (let i = 0; i < arguments.length; i++) {
    total += Number(arguments[i]);
  }
  return total;
}

function repeat(fn, times) {
  for (let i = 0; i < times; i++) {
    fn(i);
  }
}

function applyToEach(list, fn) {
  let results = [];

  for (let i = 0; i < list.length; i++) {
    results.push(fn(list[i]));
  }

  return results;
}

function createIdGenerator(prefix) {
  let counter = 5;

  return function () {
    counter++;
    return prefix + String(counter).padStart(3, "0");
  };
}

function makeCounter() {
  let count = 0;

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
    },
  };
}

function once(fn) {
    let hasRun = false;
    let savedResult;

    return function () {
        if (hasRun === false) {
            savedResult = fn.apply(this, arguments);
            hasRun = true;
        }

        return savedResult;
    };
}

var scopeExample = "global value";

function demonstrateScope(){
  var scopeExample = "local value";
  console.log(scopeExample);
  console.log(window.scopeExample);
}
demonstrateScope();
