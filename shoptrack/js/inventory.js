function getInStock(list) {
    return list.filter(function (product) {
        return product.stock > 0;
    });
}

function getLowStock(list, threshold) {
    if (threshold === undefined) {
        threshold = 5;
    }

    return list.filter(function (product) {
        return product.stock > 0 && product.stock <= threshold;
    });
}

function findById(list, id) {
    for (let i = 0; i < list.length; i++) {
        if (list[i].id === id) {
            return list[i];
        }
    }

    return null;
}

function getNames(list) {
    return list.map(function (product) {
        return product.name;
    });
}

function totalInventoryValue(list) {
    return list.reduce(function (total, product) {
        return total + (product.price * product.stock);
    }, 0);
}

function groupByCategory(list) {
    let groups = {};

    list.forEach(function (product) {
        if (groups[product.category] === undefined) {
            groups[product.category] = [];
        }

        groups[product.category].push(product);
    });

    return groups;
}

function allTags(list) {
    let tags = [];

    for (let i = 0; i < list.length; i++) {
        for (let j = 0; j < list[i].tags.length; j++) {
            if (tags.indexOf(list[i].tags[j]) === -1) {
                tags.push(list[i].tags[j]);
            }
        }
    }

    return tags.sort();
}

function sortByPrice(list, direction) {
    let copiedList = list.slice();

    copiedList.sort(function (a, b) {
        if (direction === "desc") {
            return b.price - a.price;
        }

        return a.price - b.price;
    });

    return copiedList;
}

function search(list, query) {
    let searchText = query.toLowerCase().trim();

    return list.filter(function (product) {
        let nameMatches = product.name.toLowerCase().indexOf(searchText) !== -1;
        let tagMatches = false;

        for (let i = 0; i < product.tags.length; i++) {
            if (product.tags[i].toLowerCase().indexOf(searchText) !== -1) {
                tagMatches = true;
                break;
            }
        }

        return nameMatches || tagMatches;
    });
}

function hasCategory(list, category) {
    return list.some(function (product) {
        return product.category === category;
    });
}

function allAffordable(list, maxPrice) {
    return list.every(function (product) {
        return product.price <= maxPrice;
    });
}

function cheapest(list) {
    if (list.length === 0) {
        return null;
    }

    let lowest = list[0];

    for (let i = 1; i < list.length; i++) {
        if (list[i].price < lowest.price) {
            lowest = list[i];
        }
    }

    return lowest;
}

