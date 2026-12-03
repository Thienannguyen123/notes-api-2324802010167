const mongoose = require('mongoose');

async function connectDB(uri) {
  if (mongoose.connection.readyState === 1) return;

  const host = new URL(uri).host;
  console.log(`[DB DEBUG] MongoDB host: ${host}`);

  await mongoose.connect(uri, {
    dbName: 'notes',
    serverSelectionTimeoutMS: 5000
  });

  console.log(
    `Đã kết nối MongoDB Atlas: ${mongoose.connection.name}`
  );
}

module.exports = { connectDB };