let shopName = "ShopTrack";
let openingYear = "2012";
let isOpen = true;
let manager = null;
let nextPromo;
let categoriesCount = 4;

console.log("shopName: " + shopName + " is " + typeof shopName);
console.log("openingYear: " + openingYear + " is " + typeof openingYear);
console.log("isOpen: " + isOpen + " is " + typeof isOpen);
console.log("manager: " + manager + " is " + typeof manager);
console.log("nextPromo: " + nextPromo + " is " + typeof nextPromo);
console.log(
  "categoryCount: " + categoriesCount + " is " + typeof categoriesCount,
);

function toNumber(value) {
  let number = Number(value);

  if (isNaN(number)) {
    return 0;
  }

  return number;
}

function isEmpty(value) {
  if (value === "" || value === null || value === undefined || value === 0) {
    return true;
  }

  if (typeof value === "number" && isNaN(value)) return true;

  if (Array.isArray(value) && value.length === 0) return true;

  return false;
}

function explainComparisons() {
  console.log(0 == ""); // 1. true: loose equality converts the empty string to zero.
  console.log(0 === ""); // 2. false: the operands have different types.
  console.log(null == undefined); // 3. true: this is a special loose-equality rule.
  console.log(null === undefined); // 4. false: null and undefined are different types.
  console.log("5" * "2"); // 5. 10: multiplication converts both strings to numbers
  console.log("5" + 2); // 6. "52": concetenates when one operand is a string.
  console.log(typeof null); // 7. "object": it a historical javascript behaviour
  console.log(NaN == NaN); // 8. false: NaN is not equal to any value including itself.
  console.log(1 < 2 < 3); // 9. true: (1<2) is true and then true converts to 1 then also (1<3) is true.
  console.log(3 > 2 > 1); // 10. false: (3>2) it true and then true converts to 1 then (1>1) turn false.
}
explainComparisons();


function demonstrateHoisting(){
    console.log(declaredBeforeDefinition()); // this will work because the function declarations are hoisted.

    function declaredBeforeDefinition(){
        return "Function declaration works before its definition.";
    }

    let expressionBeforeDefinition;

    try{
        expressionBeforeDefinition(); // this fails because this variable is undefined at this point.

    } catch(error){
        console.log("Function expression before assignment:", error.message);
    }

    expressionBeforeDefinition = function (){
        return "Function expression is now assigned.";
    };

    console.log(expressionBeforeDefinition());
}

demonstrateHoisting();
