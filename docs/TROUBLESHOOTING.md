# 🚨 Troubleshooting Guide

## Common Issues and Solutions

### 1. Date-fns Dependency Resolution Errors

**Error Message:**
```
X [ERROR] Could not resolve "date-fns/isDate"
X [ERROR] Could not resolve "date-fns/isValid"
X [ERROR] Could not resolve "date-fns/format"
```

**OR**

```
Error: Failed to resolve entry for package "date-fns". The package may have incorrect main/module/exports specified in its package.json.
```

**Cause:** Missing `date-fns` dependency, version incompatibility with `react-datepicker`, or Vite resolution issues.

**Quick Fix (Recommended):**
```bash
# Run the automated fix script
node fix-dependencies.js
```

**Manual Solution:**
```bash
# Install the correct version
npm install date-fns@^2.29.3

# Clear everything and reinstall
rm -rf node_modules package-lock.json
rm -rf backend/node_modules backend/package-lock.json
rm -rf .vite
npm install
cd backend && npm install
cd ..
npm run dev
```

**Alternative Solution (if the above doesn't work):**
```bash
# Try different versions
npm install react-datepicker@^4.25.0 date-fns@^2.29.3

# Or use latest stable versions
npm install react-datepicker@latest date-fns@latest
```

### 2. React Version Conflicts

**Error Message:**
```
ERESOLVE overriding peer dependency
```

**Cause:** Incompatible React versions between packages.

**Solution:**
```bash
# Check current React version
npm list react react-dom

# Downgrade to compatible versions
npm install react@^18.3.1 react-dom@^18.3.1

# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

### 3. MongoDB Connection Issues

**Error Message:**
```
MongoServerSelectionError: connect ECONNREFUSED
```

**Cause:** MongoDB service not running or wrong connection string.

**Solution:**
```bash
# Start MongoDB (Windows)
net start MongoDB

# Start MongoDB (macOS)
brew services start mongodb-community

# Start MongoDB (Linux)
sudo systemctl start mongodb

# Check if MongoDB is running
mongo --eval "db.runCommand('ping')"
```

**For MongoDB Atlas:**
```bash
# Verify connection string format
mongodb+srv://username:password@cluster.mongodb.net/database

# Check network access in Atlas dashboard
# Ensure your IP is whitelisted
```

### 4. Port Already in Use

**Error Message:**
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Cause:** Another process is using the same port.

**Solution:**
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (Windows)
taskkill /PID <process_id> /F

# Find and kill process (macOS/Linux)
lsof -ti:5000 | xargs kill -9

# Or use a different port
PORT=5001 npm start
```

### 5. CORS Errors

**Error Message:**
```
Access to fetch at 'http://localhost:5000/api/revenue' from origin 'http://localhost:5173' has been blocked by CORS policy
```

**Cause:** CORS not properly configured on backend.

**Solution:**
```javascript
// In backend/server.js, ensure CORS is configured
import cors from 'cors';

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));
```

### 6. Build Failures

**Error Message:**
```
Build failed with errors
```

**Solution:**
```bash
# Clear all caches
rm -rf node_modules package-lock.json
rm -rf dist .vite

# Reinstall dependencies
npm install

# Try building again
npm run build
```

### 7. Chart Not Rendering

**Symptoms:** Charts appear empty or don't load data.

**Causes and Solutions:**

1. **Data not loading:**
```javascript
// Check browser console for API errors
// Verify backend is running
// Check network tab for failed requests
```

2. **Chart configuration issues:**
```javascript
// Ensure data format matches expected structure
// Check for null/undefined values
// Verify chart props are correct
```

3. **CSS conflicts:**
```css
/* Ensure chart containers have proper dimensions */
.chart-container {
  height: 400px;
  width: 100%;
  overflow: visible;
}
```

### 8. Filter Not Working

**Symptoms:** Changing filters doesn't update charts.

**Solution:**
```javascript
// Check if useEffect is properly set up
useEffect(() => {
  loadData();
}, [filters]); // Ensure filters is in dependency array

// Verify filter change handler
const handleFilterChange = (newFilters) => {
  setFilters(prev => ({ ...prev, ...newFilters }));
};
```

### 9. Performance Issues

**Symptoms:** Slow loading, laggy interactions.

**Solutions:**

1. **Optimize data fetching:**
```javascript
// Implement debouncing
useEffect(() => {
  const timeoutId = setTimeout(() => {
    loadData();
  }, 300);
  return () => clearTimeout(timeoutId);
}, [filters]);
```

2. **Reduce bundle size:**
```javascript
// Use dynamic imports for large components
const ChartComponent = lazy(() => import('./ChartComponent'));
```

3. **Optimize database queries:**
```javascript
// Add proper indexes
db.collection.createIndex({ "date": 1 });
db.collection.createIndex({ "createdAt": 1 });
```

### 10. Environment Variables Not Working

**Error Message:**
```
process is not defined
```

**Solution:**
```javascript
// Use Vite's import.meta.env instead of process.env
const apiUrl = import.meta.env.VITE_API_URL;

// Create .env file in root directory
VITE_API_URL=http://localhost:5000
```

## Development Environment Setup

### Prerequisites Check

```bash
# Check Node.js version (should be 16+)
node --version

# Check npm version
npm --version

# Check if MongoDB is installed
mongod --version

# Check if Git is installed
git --version
```

### Fresh Installation

```bash
# Clone repository
git clone <repository-url>
cd analytics_dashboard

# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..

# Start MongoDB
mongod

# In another terminal, seed database
cd backend
npm run seed

# Start backend server
npm start

# In another terminal, start frontend
npm run dev
```

## Debugging Tools

### Browser Developer Tools

1. **Console:** Check for JavaScript errors
2. **Network:** Monitor API requests
3. **Elements:** Inspect DOM structure
4. **Performance:** Analyze loading times

### Backend Debugging

```javascript
// Add logging to server.js
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`, req.query);
  next();
});

// Add error handling
app.use((error, req, res, next) => {
  console.error('Error:', error);
  res.status(500).json({ error: error.message });
});
```

### Database Debugging

```javascript
// Test database connection
mongoose.connection.on('connected', () => {
  console.log('Connected to MongoDB');
});

mongoose.connection.on('error', (err) => {
  console.error('MongoDB connection error:', err);
});
```

## Performance Optimization

### Frontend

1. **Code Splitting:**
```javascript
// Use React.lazy for route-based splitting
const Dashboard = lazy(() => import('./Dashboard'));
```

2. **Memoization:**
```javascript
// Memoize expensive calculations
const chartData = useMemo(() => {
  return processData(rawData);
}, [rawData]);
```

3. **Bundle Analysis:**
```bash
# Install bundle analyzer
npm install --save-dev vite-bundle-analyzer

# Analyze bundle
npm run build -- --analyze
```

### Backend

1. **Database Indexing:**
```javascript
// Create indexes for frequently queried fields
db.revenueovertimes.createIndex({ "date": 1 });
db.products.createIndex({ "createdAt": 1 });
```

2. **Caching:**
```javascript
// Implement Redis caching
const cacheData = async (key, data, ttl = 3600) => {
  await redis.setex(key, ttl, JSON.stringify(data));
};
```

3. **Query Optimization:**
```javascript
// Use projection to limit returned fields
const data = await Model.find({}, { _id: 0, date: 1, revenue: 1 });
```

## Common Commands

### Development

```bash
# Start development servers
npm run dev                    # Frontend
cd backend && npm run dev      # Backend

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Database

```bash
# Seed database
cd backend && npm run seed

# Clear database
cd backend && npm run clear-db

# Backup database
mongodump --db analytics_dashboard

# Restore database
mongorestore --db analytics_dashboard dump/analytics_dashboard
```

### Deployment

```bash
# Build frontend
npm run build

# Deploy to Vercel
vercel --prod

# Deploy backend to Heroku
cd backend
git push heroku main
```

## Getting Help

### Before Asking for Help

1. **Check this troubleshooting guide**
2. **Search existing issues** in the repository
3. **Check browser console** for errors
4. **Verify all prerequisites** are installed
5. **Try a fresh installation**

### When Reporting Issues

Include the following information:

1. **Operating System:** Windows/macOS/Linux
2. **Node.js Version:** `node --version`
3. **npm Version:** `npm --version`
4. **Error Message:** Complete error text
5. **Steps to Reproduce:** Detailed steps
6. **Expected vs Actual Behavior:** What you expected vs what happened
7. **Browser/Console Logs:** Any relevant logs

### Useful Resources

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Recharts Documentation](https://recharts.org/)
- [React DatePicker Documentation](https://reactdatepicker.com/)

## Emergency Fixes

### Quick Reset

```bash
# Complete reset (use with caution)
rm -rf node_modules package-lock.json
rm -rf backend/node_modules backend/package-lock.json
npm install
cd backend && npm install
cd ..
npm run dev
```

### Fallback Configuration

If all else fails, try this minimal configuration:

```javascript
// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173
  }
})
```

```javascript
// backend/server.js - minimal setup
import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/test', (req, res) => {
  res.json({ message: 'API is working' });
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});
```
