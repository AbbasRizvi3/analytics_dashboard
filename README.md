# 📊 Ecommerce Analytics Dashboard

A comprehensive, real-time analytics dashboard for ecommerce performance monitoring with interactive charts, filtering capabilities, and responsive design.

## 🚀 Features

### 📈 **Data Visualization**
- **Revenue Over Time**: Line chart showing revenue trends with seasonal patterns
- **Product Performance**: Bar charts for revenue and conversion rates by product
- **Marketing Channel Analysis**: Performance metrics across different advertising platforms
- **Geographic Insights**: State-wise revenue distribution
- **Device Analytics**: Performance across desktop, mobile, tablet, and other devices

### 🎛️ **Interactive Filtering**
- **Date Range Selection**: Filter data from 2019-2023 with custom date ranges
- **KPI Selection**: Choose primary metrics (Revenue, Customers, Conversion Rate, etc.)
- **Breakdown Options**: Analyze by time period, product, marketing channel, state, or device
- **Comparison Periods**: Compare with previous year, month, or week

### 📊 **KPI Dashboard**
- **Ecommerce Revenue**: Total revenue tracking
- **New Customers**: Customer acquisition metrics
- **Average Order Value**: Transaction value analysis
- **Conversion Rate**: Sales funnel performance
- **Repeat Purchase Rate**: Customer retention metrics

### 🎨 **Modern UI/UX**
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Real-time Updates**: Live data refresh with loading indicators
- **Interactive Charts**: Hover tooltips, legends, and animations
- **Professional Styling**: Clean, modern interface with consistent branding

## 🛠️ Technology Stack

### **Frontend**
- **React 18.3.1**: Modern UI framework
- **Vite**: Fast build tool and development server
- **Recharts**: Professional charting library
- **React DatePicker**: Date selection component
- **Lucide React**: Icon library
- **CSS Grid & Flexbox**: Modern layout system

### **Backend**
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **CORS**: Cross-origin resource sharing

### **Data Features**
- **5 Years of Data**: 2019-2023 comprehensive dataset
- **Seasonal Patterns**: Holiday boosts, summer sales, etc.
- **Growth Trends**: Year-over-year improvements
- **Realistic Variations**: Random fluctuations and performance differences

## 📦 Installation & Setup

### **Prerequisites**
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

### **1. Clone the Repository**
```bash
git clone <repository-url>
cd analytics_dashboard
```

### **2. Backend Setup**
```bash
cd backend
npm install
```

**Environment Configuration**
Create a `.env` file in the `backend` directory:
```env
MONGODB_URI=mongodb://localhost:27017/analytics_dashboard
PORT=5000
NODE_ENV=development
```

**Database Setup**
```bash
# Start MongoDB (if running locally)
mongod

# Seed the database with sample data
npm run seed
```

**Start Backend Server**
```bash
npm start
# or for development with auto-restart
npm run dev
```

### **3. Frontend Setup**
```bash
cd ../
npm install
```

**Start Development Server**
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 📊 Data Structure

### **Revenue Over Time**
```javascript
{
  date: Date,
  revenue: Number,
  conversionRate: Number,
  createdAt: Date
}
```

### **Products**
```javascript
{
  product: String,
  revenue: Number,
  conversionRate: Number,
  createdAt: Date
}
```

### **Marketing Channels**
```javascript
{
  channel: String,
  revenue: Number,
  conversionRate: Number,
  createdAt: Date
}
```

### **States**
```javascript
{
  state: String,
  revenue: Number,
  createdAt: Date
}
```

### **Devices**
```javascript
{
  device: String,
  revenue: Number,
  conversionRate: Number,
  createdAt: Date
}
```

### **KPIs**
```javascript
{
  date: Date,
  ecommerceRevenue: Number,
  newCustomers: Number,
  averageOrderValue: Number,
  ecommerceConversionRate: Number,
  repeatPurchaseRate: Number
}
```

## 🔌 API Endpoints

### **Base URL**: `http://localhost:5000/api`

### **Revenue Data**
```http
GET /revenue
GET /revenue?startDate=2022-01-01&endDate=2022-12-31
```

### **Product Performance**
```http
GET /products
GET /products?startDate=2022-01-01&endDate=2022-12-31
```

### **Marketing Channels**
```http
GET /marketing
GET /marketing?startDate=2022-01-01&endDate=2022-12-31
```

### **State Performance**
```http
GET /states
GET /states?startDate=2022-01-01&endDate=2022-12-31
```

### **Device Analytics**
```http
GET /devices
GET /devices?startDate=2022-01-01&endDate=2022-12-31
```

### **KPI Metrics**
```http
GET /kpis
GET /kpis?startDate=2022-01-01&endDate=2022-12-31
```

## 🎯 Usage Guide

### **Filtering Data**
1. **Date Range**: Select start and end dates to filter data
2. **Primary KPI**: Choose the main metric to focus on
3. **Breakdown**: Select how to categorize the data
4. **Comparison**: Enable period-over-period analysis

### **Chart Interactions**
- **Hover**: View detailed tooltips with exact values
- **Legend**: Click to show/hide specific data series
- **Zoom**: Some charts support zoom functionality
- **Export**: Right-click charts for export options

### **Responsive Design**
- **Desktop**: Full dashboard with all charts visible
- **Tablet**: Optimized layout for medium screens
- **Mobile**: Stacked layout with touch-friendly controls

## 🔧 Configuration

### **Chart Customization**
Charts can be customized in their respective component files:
- `src/components/RevenueChart.jsx`
- `src/components/ProductChart.jsx`
- `src/components/MarketingChart.jsx`
- `src/components/StateMap.jsx`
- `src/components/DeviceChart.jsx`

### **Styling**
Main styles are in `src/App.css`:
- Color schemes
- Layout configurations
- Responsive breakpoints
- Chart styling

### **Data Generation**
Customize data generation in `backend/seedData.js`:
- Date ranges
- Revenue patterns
- Seasonal variations
- Growth trends

## 🚀 Deployment

### **Frontend Deployment**
```bash
npm run build
# Deploy the 'dist' folder to your hosting service
```

### **Backend Deployment**
```bash
# Set production environment variables
NODE_ENV=production
MONGODB_URI=your-production-mongodb-uri

# Start the server
npm start
```

### **Environment Variables**
```env
# Production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/analytics_dashboard
PORT=5000
NODE_ENV=production

# Development
MONGODB_URI=mongodb://localhost:27017/analytics_dashboard
PORT=5000
NODE_ENV=development
```

## 📈 Data Insights

### **Seasonal Patterns**
- **Holiday Season**: 50% revenue boost in December/January
- **Summer Sales**: 20% increase in July
- **Black Friday**: 30% spike in November

### **Growth Trends**
- **Yearly Growth**: 25% average annual revenue increase
- **Customer Acquisition**: 33% yearly growth in new customers
- **Conversion Optimization**: 8% yearly improvement in conversion rates

### **Performance Metrics**
- **Desktop Dominance**: 60% of revenue from desktop users
- **Mobile Growth**: 25% of revenue from mobile devices
- **Geographic Focus**: California and Texas lead in revenue

## 🐛 Troubleshooting

### **Common Issues**

**Charts Not Loading**
```bash
# Check if backend is running
curl http://localhost:5000/api/revenue

# Verify database connection
npm run seed
```

**Filter Not Working**
```bash
# Check browser console for errors
# Verify date format (YYYY-MM-DD)
# Ensure MongoDB is running
```

**Build Errors**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### **Performance Optimization**
- **Data Pagination**: Implement for large datasets
- **Caching**: Add Redis for frequently accessed data
- **CDN**: Use CDN for static assets
- **Database Indexing**: Index date fields for faster queries

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

### **Development Guidelines**
- Follow React best practices
- Use consistent code formatting
- Add comments for complex logic
- Test thoroughly before submitting

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the API documentation

---

**Built with ❤️ using React, Node.js, and MongoDB**
