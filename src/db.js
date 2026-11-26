
const mongoose = require('mongoose');

async function connectDB(uri) {
  if (mongoose.connection.readyState === 1) return;

  await mongoose.connect(uri, {
    dbName: 'notes',
    serverSelectionTimeoutMS: 5000
  });

  console.log(
    `Đã kết nối MongoDB Atlas: ${mongoose.connection.name}`
  );
}

module.exports = { connectDB };
