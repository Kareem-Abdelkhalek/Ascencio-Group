const fs = require("fs");

const token = JSON.parse(fs.readFileSync("token.json"));
console.log("Your refresh token is:", token.refresh_token);
