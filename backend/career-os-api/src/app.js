const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
const { env } = require('./config/environment');
const { rootRouter } = require('./routes');
const {
  errorMiddleware,
  notFoundMiddleware
} = require('./middleware/error.middleware');

const app = express();
const allowedOrigins = new Set([
  env.frontendUrl,
  'http://localhost:4200',
  'http://127.0.0.1:4200',
  'http://[::1]:4200'
]);

const corsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.has(origin)) {
      return callback(null, true);
    }

    return callback(new Error(`Origin ${origin} is not allowed by CORS`));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 204
};

app.use(helmet());
app.use(cors(corsOptions));
app.options(/.*/, cors(corsOptions));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200
  })
);
app.use(compression());
app.use(morgan('dev'));
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

app.use(rootRouter);
app.use(notFoundMiddleware);
app.use(errorMiddleware);

module.exports = { app };
