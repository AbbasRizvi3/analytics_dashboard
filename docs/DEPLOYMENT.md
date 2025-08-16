# 🚀 Deployment Guide

## Overview

This guide covers deploying the Analytics Dashboard to various hosting platforms and production environments.

## 📋 Prerequisites

### Required Accounts
- **MongoDB Atlas** (or self-hosted MongoDB)
- **Hosting Platform** (Vercel, Netlify, Heroku, etc.)
- **Domain Name** (optional)

### Environment Setup
- Node.js 16+ installed
- Git repository access
- Package manager (npm/yarn)

## 🗄️ Database Setup

### MongoDB Atlas (Recommended)

1. **Create Atlas Account**
   ```bash
   # Visit https://www.mongodb.com/atlas
   # Sign up for free tier
   ```

2. **Create Cluster**
   ```bash
   # Choose M0 (Free) tier
   # Select cloud provider and region
   # Create cluster
   ```

3. **Configure Network Access**
   ```bash
   # Go to Network Access
   # Add IP Address: 0.0.0.0/0 (for all IPs)
   # Or add specific IPs for security
   ```

4. **Create Database User**
   ```bash
   # Go to Database Access
   # Add new database user
   # Username: analytics_user
   # Password: secure_password
   # Role: Atlas admin
   ```

5. **Get Connection String**
   ```bash
   # Go to Clusters > Connect
   # Choose "Connect your application"
   # Copy connection string
   mongodb+srv://analytics_user:password@cluster.mongodb.net/analytics_dashboard
   ```

### Self-Hosted MongoDB

1. **Install MongoDB**
   ```bash
   # Ubuntu/Debian
   sudo apt update
   sudo apt install mongodb

   # macOS
   brew install mongodb-community

   # Windows
   # Download from https://www.mongodb.com/try/download/community
   ```

2. **Start MongoDB Service**
   ```bash
   # Ubuntu/Debian
   sudo systemctl start mongodb
   sudo systemctl enable mongodb

   # macOS
   brew services start mongodb-community

   # Windows
   # Start MongoDB service from Services
   ```

3. **Create Database**
   ```bash
   mongo
   use analytics_dashboard
   db.createUser({
     user: "analytics_user",
     pwd: "secure_password",
     roles: ["readWrite"]
   })
   ```

## 🌐 Frontend Deployment

### Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy Frontend**
   ```bash
   # Navigate to frontend directory
   cd analytics_dashboard

   # Build the project
   npm run build

   # Deploy to Vercel
   vercel --prod
   ```

4. **Configure Environment Variables**
   ```bash
   # In Vercel dashboard
   # Go to Project Settings > Environment Variables
   VITE_API_URL=https://your-backend-url.com
   ```

5. **Custom Domain (Optional)**
   ```bash
   # In Vercel dashboard
   # Go to Domains
   # Add custom domain
   # Configure DNS records
   ```

### Netlify

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**
   ```bash
   netlify login
   ```

3. **Deploy Frontend**
   ```bash
   # Build the project
   npm run build

   # Deploy to Netlify
   netlify deploy --prod --dir=dist
   ```

4. **Configure Environment Variables**
   ```bash
   # In Netlify dashboard
   # Go to Site Settings > Environment Variables
   VITE_API_URL=https://your-backend-url.com
   ```

### GitHub Pages

1. **Update package.json**
   ```json
   {
     "homepage": "https://username.github.io/repository-name",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

2. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

## 🔧 Backend Deployment

### Heroku

1. **Install Heroku CLI**
   ```bash
   # macOS
   brew tap heroku/brew && brew install heroku

   # Windows
   # Download from https://devcenter.heroku.com/articles/heroku-cli
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Heroku App**
   ```bash
   cd backend
   heroku create analytics-dashboard-api
   ```

4. **Configure Environment Variables**
   ```bash
   heroku config:set MONGODB_URI="mongodb+srv://user:pass@cluster.mongodb.net/analytics_dashboard"
   heroku config:set NODE_ENV="production"
   heroku config:set PORT="5000"
   ```

5. **Deploy Backend**
   ```bash
   git add .
   git commit -m "Deploy to Heroku"
   git push heroku main
   ```

6. **Seed Database**
   ```bash
   heroku run npm run seed
   ```

### Railway

1. **Connect GitHub Repository**
   ```bash
   # Visit https://railway.app
   # Connect your GitHub account
   # Select the repository
   ```

2. **Configure Environment Variables**
   ```bash
   # In Railway dashboard
   MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/analytics_dashboard
   NODE_ENV=production
   PORT=5000
   ```

3. **Deploy**
   ```bash
   # Railway automatically deploys on git push
   git push origin main
   ```

### DigitalOcean App Platform

1. **Create App**
   ```bash
   # Visit https://cloud.digitalocean.com/apps
   # Create new app
   # Connect GitHub repository
   ```

2. **Configure Environment**
   ```bash
   # Set environment variables
   MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/analytics_dashboard
   NODE_ENV=production
   PORT=8080
   ```

3. **Deploy**
   ```bash
   # DigitalOcean automatically deploys
   # Monitor deployment in dashboard
   ```

## 🔒 Production Security

### Environment Variables

**Frontend (.env.production)**
```env
VITE_API_URL=https://your-backend-url.com
VITE_APP_NAME=Analytics Dashboard
```

**Backend (.env.production)**
```env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/analytics_dashboard
NODE_ENV=production
PORT=5000
JWT_SECRET=your-super-secret-jwt-key
CORS_ORIGIN=https://your-frontend-url.com
```

### Security Headers

**Add to backend/server.js**
```javascript
import helmet from 'helmet';

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));
```

### CORS Configuration

```javascript
// Production CORS
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'https://your-frontend-url.com',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

## 📊 Performance Optimization

### Frontend Optimization

1. **Code Splitting**
   ```javascript
   // In vite.config.js
   export default defineConfig({
     build: {
       rollupOptions: {
         output: {
           manualChunks: {
             vendor: ['react', 'react-dom'],
             charts: ['recharts']
           }
         }
       }
     }
   });
   ```

2. **Image Optimization**
   ```bash
   # Install image optimization plugin
   npm install vite-plugin-imagemin
   ```

3. **Gzip Compression**
   ```bash
   # Add to nginx configuration
   gzip on;
   gzip_types text/plain text/css application/json application/javascript;
   ```

### Backend Optimization

1. **Database Indexing**
   ```javascript
   // Create indexes for better performance
   db.revenueovertimes.createIndex({ "date": 1 });
   db.products.createIndex({ "createdAt": 1 });
   db.marketingchannels.createIndex({ "createdAt": 1 });
   ```

2. **Caching**
   ```javascript
   // Add Redis caching
   import Redis from 'ioredis';
   
   const redis = new Redis(process.env.REDIS_URL);
   
   const cacheData = async (key, data, ttl = 3600) => {
     await redis.setex(key, ttl, JSON.stringify(data));
   };
   ```

3. **Rate Limiting**
   ```javascript
   import rateLimit from 'express-rate-limit';
   
   const limiter = rateLimit({
     windowMs: 15 * 60 * 1000, // 15 minutes
     max: 100 // limit each IP to 100 requests per windowMs
   });
   
   app.use('/api/', limiter);
   ```

## 🔍 Monitoring & Logging

### Application Monitoring

1. **Add Logging**
   ```javascript
   import winston from 'winston';
   
   const logger = winston.createLogger({
     level: 'info',
     format: winston.format.json(),
     transports: [
       new winston.transports.File({ filename: 'error.log', level: 'error' }),
       new winston.transports.File({ filename: 'combined.log' })
     ]
   });
   ```

2. **Health Check Endpoint**
   ```javascript
   app.get('/health', (req, res) => {
     res.json({
       status: 'OK',
       timestamp: new Date().toISOString(),
       uptime: process.uptime()
     });
   });
   ```

3. **Error Tracking**
   ```javascript
   // Add Sentry for error tracking
   import * as Sentry from "@sentry/node";
   
   Sentry.init({
     dsn: process.env.SENTRY_DSN,
     environment: process.env.NODE_ENV
   });
   ```

## 🔄 CI/CD Pipeline

### GitHub Actions

**Create .github/workflows/deploy.yml**
```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}

  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{ secrets.HEROKU_API_KEY }}
          heroku_app_name: ${{ secrets.HEROKU_APP_NAME }}
          heroku_email: ${{ secrets.HEROKU_EMAIL }}
```

## 🚨 Troubleshooting

### Common Issues

1. **CORS Errors**
   ```bash
   # Check CORS configuration
   # Ensure frontend URL is in allowed origins
   # Verify HTTPS/HTTP protocol matches
   ```

2. **Database Connection Issues**
   ```bash
   # Check MongoDB connection string
   # Verify network access settings
   # Test connection with MongoDB Compass
   ```

3. **Build Failures**
   ```bash
   # Clear node_modules and reinstall
   rm -rf node_modules package-lock.json
   npm install
   
   # Check for dependency conflicts
   npm audit fix
   ```

4. **Environment Variables**
   ```bash
   # Verify all required variables are set
   # Check variable names match code
   # Ensure no trailing spaces
   ```

### Performance Issues

1. **Slow API Responses**
   ```bash
   # Check database indexes
   # Monitor query performance
   # Implement caching
   ```

2. **Large Bundle Size**
   ```bash
   # Analyze bundle with webpack-bundle-analyzer
   # Remove unused dependencies
   # Implement code splitting
   ```

## 📈 Scaling Considerations

### Horizontal Scaling

1. **Load Balancer**
   ```bash
   # Use nginx as load balancer
   upstream backend {
     server backend1:5000;
     server backend2:5000;
     server backend3:5000;
   }
   ```

2. **Database Scaling**
   ```bash
   # MongoDB Atlas provides automatic scaling
   # Consider read replicas for heavy read loads
   # Implement database sharding for large datasets
   ```

3. **CDN Setup**
   ```bash
   # Use Cloudflare or AWS CloudFront
   # Cache static assets
   # Enable gzip compression
   ```

### Vertical Scaling

1. **Resource Monitoring**
   ```bash
   # Monitor CPU and memory usage
   # Scale up when resources are consistently high
   # Use auto-scaling policies
   ```

2. **Database Optimization**
   ```bash
   # Optimize queries
   # Add appropriate indexes
   # Consider database upgrades
   ```

## 🔐 SSL/TLS Configuration

### Automatic SSL (Recommended)

Most hosting platforms provide automatic SSL:
- **Vercel**: Automatic HTTPS
- **Netlify**: Automatic HTTPS
- **Heroku**: Automatic HTTPS
- **Railway**: Automatic HTTPS

### Manual SSL Configuration

```nginx
# Nginx SSL configuration
server {
    listen 443 ssl;
    server_name your-domain.com;
    
    ssl_certificate /path/to/certificate.crt;
    ssl_certificate_key /path/to/private.key;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## 📊 Analytics & Monitoring

### Application Performance Monitoring

1. **New Relic**
   ```javascript
   // Add New Relic agent
   require('newrelic');
   ```

2. **DataDog**
   ```javascript
   // Add DataDog tracer
   const tracer = require('dd-trace').init();
   ```

3. **Custom Metrics**
   ```javascript
   // Track API response times
   app.use((req, res, next) => {
     const start = Date.now();
     res.on('finish', () => {
       const duration = Date.now() - start;
       console.log(`${req.method} ${req.path} - ${duration}ms`);
     });
     next();
   });
   ```

## 🎯 Post-Deployment Checklist

- [ ] All environment variables configured
- [ ] Database seeded with sample data
- [ ] SSL certificate active
- [ ] CORS properly configured
- [ ] Health check endpoint responding
- [ ] Error tracking configured
- [ ] Performance monitoring active
- [ ] Backup strategy implemented
- [ ] Documentation updated
- [ ] Team access configured
