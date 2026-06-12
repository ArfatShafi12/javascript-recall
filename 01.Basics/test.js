const accountId = 12345;
let accountEmail = "arfat@google.com";
var accountName = "Arfat";
accountCity = "Karachi";
let accountState;

// accountId = 2;

/* Prefer not to use var variable
because of issue in block scope & function scope
*/
console.log(accountId);

console.table([accountId, accountEmail, accountName, accountCity, accountState]);