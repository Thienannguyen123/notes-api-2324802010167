
require('dotenv').config();

const app = require('./app');
const { connectDB } = require('./db');

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await connectDB(process.env.MONGODB_URI);
  } catch (err) {
    console.error(
      'Không kết nối được cơ sở dữ liệu:',
      err.message
    );
    console.warn('API tiếp tục chạy ở trạng thái degraded.');
  }

  app.listen(PORT, () => {
    console.log(`API đang chạy tại cổng ${PORT}`);
  });
}

startServer();
