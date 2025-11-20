// server.js or index.js
const server = require("./src/app");

const PORT = process.env.PORT || 3052;

server.listen(PORT, () => {
  console.log(`Server is running on Port: ${PORT}`);
});
