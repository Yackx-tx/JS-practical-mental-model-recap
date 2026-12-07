function describeCustomer(customer) {
  let location = "Unknown";

  if (customer.address !== undefined && customer.address !== null) {
    if (customer.address.city !== undefined) {
      location = customer.address.city;
      if (customer.address.district !== undefined) {
        location += ", " + customer.address.district;
      }
    }
  }
//   "Aline Uwase (gold) - Kigali, Gasabo"

  return customer.name + "(" + customer.tier + ") - " + location;
}



function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

function maskEmail(email) {
  let pos = email.indexOf("@");

  if (pos <= 0) {
    return email;
  }

  let firstChar = email.slice(0, 1);
  let domain = email.slice(pos);

  return firstChar + "****" + domain;
}


function isValidEmail(email){
    if(typeof email !== "string" || email.indexOf(" ") !== -1){
        return false;
    }
    

    let pos = email.indexOf("@");
    let lastPos = email.lastIndexOf("@");
    let dotPos = email.indexOf(".", pos + 1);

    return pos > 0 &&
    pos === lastPos &&
    dotPos > pos+1 &&
    dotPos < email.length - 1;
}

console.log(isValidEmail("gisubizoaime@yannickgmailcom."));
