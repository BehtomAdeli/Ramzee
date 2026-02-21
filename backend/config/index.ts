import dotenv from 'dotenv';

dotenv.config();

export const config = {
  // App
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT || '3000', 10),
  API_URL: process.env.API_URL || 'http://localhost:3000',
  FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:3000',

  // Database - PostgreSQL
  DB: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    database: process.env.DB_NAME || 'ramzee_db',
    user: process.env.DB_USER || 'ramzee_user',
    password: process.env.DB_PASSWORD || 'changeme',
    max: parseInt(process.env.DB_POOL_SIZE || '20', 10),
  },

  // Redis
  REDIS: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379', 10),
    password: process.env.REDIS_PASSWORD || undefined,
  },

  // Elasticsearch
  ELASTICSEARCH: {
    host: process.env.ELASTICSEARCH_HOST || 'localhost:9200',
    username: process.env.ELASTICSEARCH_USERNAME || 'elastic',
    password: process.env.ELASTICSEARCH_PASSWORD || 'changeme',
  },

  // JWT
  JWT: {
    secret: process.env.JWT_SECRET || 'dev-secret-change-in-production',
    refreshSecret: process.env.JWT_REFRESH_SECRET || 'dev-refresh-secret-change-in-production',
    expiresIn: process.env.JWT_EXPIRY || '15m',
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRY || '7d',
  },

  // AWS S3
  AWS: {
    region: process.env.AWS_REGION || 'us-east-1',
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
    s3Bucket: process.env.S3_BUCKET || 'ramzee-media',
    cloudFrontUrl: process.env.S3_CLOUDFRONT_URL || 'https://d123456.cloudfront.net',
  },

  // Email (SendGrid)
  EMAIL: {
    apiKey: process.env.SENDGRID_API_KEY || '',
    fromEmail: process.env.SENDGRID_FROM_EMAIL || 'noreply@ramzee.local',
  },

  // RabbitMQ
  RABBITMQ_URL: process.env.RABBITMQ_URL || 'amqp://localhost',

  // Firebase Cloud Messaging
  FCM: {
    projectId: process.env.FCM_PROJECT_ID || '',
    privateKey: process.env.FCM_PRIVATE_KEY || '',
    clientEmail: process.env.FCM_CLIENT_EMAIL || '',
  },

  // Apple Push Notifications
  APNS: {
    keyId: process.env.APNS_KEY_ID || '',
    teamId: process.env.APNS_TEAM_ID || '',
    bundleId: process.env.APNS_BUNDLE_ID || 'com.ramzee.app',
  },

  // Logging
  LOG_LEVEL: process.env.LOG_LEVEL || 'info',
  SENTRY_DSN: process.env.SENTRY_DSN || '',

  // Feature Flags
  FEATURES: {
    enableRegistration: process.env.ENABLE_REGISTRATION !== 'false',
    enableOAuth: process.env.ENABLE_OAUTH !== 'false',
    enablePushNotifications: process.env.ENABLE_PUSH_NOTIFICATIONS !== 'false',
    maintenanceMode: process.env.MAINTENANCE_MODE === 'true',
  },
};

export default config;
