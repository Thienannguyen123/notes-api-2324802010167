const express = require('express');
const os = require('os');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');

const notesRouter = require('./routes/notes');
const authRouter = require('./routes/auth');

// Chống một số dạng NoSQL injection
mongoose.set('sanitizeFilter', true);

const app = express();

// Codespaces và Vercel có thể hoạt động sau proxy
app.set('trust proxy', 1);

// HTTP Security Headers
app.use(helmet());

// Giới hạn kích thước JSON request
app.use(express.json({ limit: '100kb' }));

// Giới hạn số lần đăng ký và đăng nhập
app.use(
  '/auth',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {
      error: 'Quá nhiều yêu cầu, vui lòng thử lại sau 15 phút'
    }
  }),
  authRouter
);

// Route GET / của Bài 1
app.get('/', (req, res) => {
  res.json({
    message: 'Xin chào từ đám mây!',
    host: os.hostname(),
    platform: `${os.type()} ${os.release()}`,
    cpus: os.cpus().length,
    memoryGB: Number((os.totalmem() / 1024 ** 3).toFixed(1)),
    uptimeSec: Math.round(os.uptime()),
    time: new Date().toISOString()
  });
});

// API Notes của Bài 3, hiện đã yêu cầu JWT
app.use('/notes', notesRouter);

// Middleware xử lý lỗi
app.use((err, req, res, next) => {
  console.error(err);

  const clientError =
    ['ValidationError', 'CastError'].includes(err.name) ||
    err.code === 'LIMIT_FILE_SIZE';

  res.status(clientError ? 400 : 500).json({
    error: clientError ? err.message : 'Lỗi máy chủ nội bộ'
  });
});

module.exports = app;
