import mongoose from 'mongoose';
import dotenv from 'dotenv';
import KPI from './models/KPI.js';
import RevenueOverTime from './models/RevenueOverTime.js';
import Product from './models/Product.js';
import MarketingChannel from './models/MarketingChannel.js';
import State from './models/State.js';
import Device from './models/Device.js';

dotenv.config();

// Generate diverse data spanning multiple years
const generateRevenueData = () => {
  const data = [];
  const startDate = new Date('2019-01-01');
  const endDate = new Date('2023-12-31');
  
  for (let date = new Date(startDate); date <= endDate; date.setDate(date.getDate() + 7)) {
    // Add seasonal variations and growth trends
    const year = date.getFullYear();
    const month = date.getMonth();
    const dayOfYear = Math.floor((date - new Date(year, 0, 0)) / (1000 * 60 * 60 * 24));
    
    // Base revenue with yearly growth
    let baseRevenue = 15000 + (year - 2019) * 5000;
    
    // Seasonal adjustments
    const seasonalMultiplier = 1 + 0.3 * Math.sin((dayOfYear / 365) * 2 * Math.PI);
    
    // Holiday boosts
    const holidayBoost = (month === 11 || month === 0) ? 1.5 : // December/January
                        (month === 6) ? 1.2 : // July (summer sales)
                        (month === 10) ? 1.3 : // November (Black Friday)
                        1.0;
    
    // Random variation
    const randomVariation = 0.8 + Math.random() * 0.4; // 0.8 to 1.2
    
    const revenue = Math.round(baseRevenue * seasonalMultiplier * holidayBoost * randomVariation);
    const conversionRate = 0.05 + Math.random() * 0.15; // 5% to 20%
    
    data.push({
      date: new Date(date),
      revenue,
      conversionRate
    });
  }
  
  return data;
};

const generateProductData = () => {
  const products = [
    { name: "Premium Laptop", baseRevenue: 45000, baseConversion: 0.08 },
    { name: "Wireless Headphones", baseRevenue: 32000, baseConversion: 0.12 },
    { name: "Smart Watch", baseRevenue: 28000, baseConversion: 0.10 },
    { name: "Gaming Console", baseRevenue: 38000, baseConversion: 0.06 },
    { name: "Bluetooth Speaker", baseRevenue: 22000, baseConversion: 0.15 },
    { name: "Tablet Pro", baseRevenue: 35000, baseConversion: 0.09 },
    { name: "Wireless Mouse", baseRevenue: 18000, baseConversion: 0.18 },
    { name: "Mechanical Keyboard", baseRevenue: 25000, baseConversion: 0.11 },
    { name: "Monitor 4K", baseRevenue: 42000, baseConversion: 0.07 },
    { name: "Webcam HD", baseRevenue: 15000, baseConversion: 0.20 }
  ];
  
  return products.map((product, index) => ({
    product: product.name,
    revenue: Math.round(product.baseRevenue * (0.8 + Math.random() * 0.4)),
    conversionRate: product.baseConversion * (0.8 + Math.random() * 0.4),
    createdAt: new Date(2020 + Math.floor(index / 3), (index % 12), 15 + (index % 15))
  }));
};

const generateMarketingData = () => {
  const channels = [
    { name: "Google Ads", baseRevenue: 55000, baseConversion: 0.09 },
    { name: "Facebook Ads", baseRevenue: 48000, baseConversion: 0.11 },
    { name: "Instagram Ads", baseRevenue: 42000, baseConversion: 0.13 },
    { name: "LinkedIn Ads", baseRevenue: 38000, baseConversion: 0.08 },
    { name: "YouTube Ads", baseRevenue: 35000, baseConversion: 0.10 },
    { name: "TikTok Ads", baseRevenue: 32000, baseConversion: 0.14 },
    { name: "Twitter Ads", baseRevenue: 28000, baseConversion: 0.07 },
    { name: "Pinterest Ads", baseRevenue: 25000, baseConversion: 0.12 },
    { name: "Snapchat Ads", baseRevenue: 22000, baseConversion: 0.15 },
    { name: "Reddit Ads", baseRevenue: 18000, baseConversion: 0.06 }
  ];
  
  return channels.map((channel, index) => ({
    channel: channel.name,
    revenue: Math.round(channel.baseRevenue * (0.7 + Math.random() * 0.6)),
    conversionRate: channel.baseConversion * (0.7 + Math.random() * 0.6),
    createdAt: new Date(2020 + Math.floor(index / 3), (index % 12), 10 + (index % 20))
  }));
};

const generateStateData = () => {
  const states = [
    { name: "California", baseRevenue: 85000 },
    { name: "Texas", baseRevenue: 65000 },
    { name: "Florida", baseRevenue: 58000 },
    { name: "New York", baseRevenue: 72000 },
    { name: "Illinois", baseRevenue: 45000 },
    { name: "Pennsylvania", baseRevenue: 38000 },
    { name: "Ohio", baseRevenue: 32000 },
    { name: "Georgia", baseRevenue: 35000 },
    { name: "North Carolina", baseRevenue: 30000 },
    { name: "Michigan", baseRevenue: 28000 },
    { name: "Washington", baseRevenue: 52000 },
    { name: "Arizona", baseRevenue: 32000 },
    { name: "Colorado", baseRevenue: 28000 },
    { name: "Virginia", baseRevenue: 26000 },
    { name: "Tennessee", baseRevenue: 24000 },
    { name: "Indiana", baseRevenue: 22000 },
    { name: "Missouri", baseRevenue: 20000 },
    { name: "Maryland", baseRevenue: 18000 },
    { name: "Wisconsin", baseRevenue: 16000 },
    { name: "Minnesota", baseRevenue: 14000 },
    { name: "Oregon", baseRevenue: 25000 },
    { name: "Nevada", baseRevenue: 22000 },
    { name: "Utah", baseRevenue: 20000 },
    { name: "Iowa", baseRevenue: 18000 },
    { name: "Arkansas", baseRevenue: 16000 },
    { name: "Mississippi", baseRevenue: 14000 },
    { name: "Kansas", baseRevenue: 12000 },
    { name: "Nebraska", baseRevenue: 10000 }
  ];
  
  return states.map((state, index) => ({
    state: state.name,
    revenue: Math.round(state.baseRevenue * (0.6 + Math.random() * 0.8)),
    createdAt: new Date(2020 + Math.floor(index / 8), (index % 12), 5 + (index % 25))
  }));
};

const generateDeviceData = () => {
  const devices = [
    { name: "Desktop", baseRevenue: 120000, baseConversion: 0.11 },
    { name: "Mobile", baseRevenue: 85000, baseConversion: 0.08 },
    { name: "Tablet", baseRevenue: 95000, baseConversion: 0.13 },
    { name: "Smart TV", baseRevenue: 65000, baseConversion: 0.06 },
    { name: "Wearable", baseRevenue: 45000, baseConversion: 0.15 }
  ];
  
  return devices.map((device, index) => ({
    device: device.name,
    revenue: Math.round(device.baseRevenue * (0.7 + Math.random() * 0.6)),
    conversionRate: device.baseConversion * (0.7 + Math.random() * 0.6),
    createdAt: new Date(2020 + Math.floor(index / 2), (index % 12), 15 + (index % 15))
  }));
};

const generateKPIData = () => {
  const kpis = [];
  const startDate = new Date('2019-01-01');
  const endDate = new Date('2023-12-31');
  
  for (let date = new Date(startDate); date <= endDate; date.setMonth(date.getMonth() + 1)) {
    const year = date.getFullYear();
    const month = date.getMonth();
    
    // Base values with yearly growth
    let baseRevenue = 250000 + (year - 2019) * 75000;
    let baseCustomers = 150 + (year - 2019) * 50;
    let baseAOV = 350 + (year - 2019) * 25;
    let baseConversion = 1.2 + (year - 2019) * 0.1;
    let baseRepeatRate = 65 + (year - 2019) * 2;
    
    // Seasonal adjustments
    const seasonalMultiplier = 1 + 0.2 * Math.sin((month / 12) * 2 * Math.PI);
    const holidayBoost = (month === 11 || month === 0) ? 1.4 : 1.0;
    
    // Random variation
    const randomVariation = 0.85 + Math.random() * 0.3;
    
    const totalMultiplier = seasonalMultiplier * holidayBoost * randomVariation;
    
    kpis.push({
      date: new Date(date),
      ecommerceRevenue: Math.round(baseRevenue * totalMultiplier),
      newCustomers: Math.round(baseCustomers * totalMultiplier),
      averageOrderValue: Math.round(baseAOV * totalMultiplier),
      ecommerceConversionRate: baseConversion * totalMultiplier,
      repeatPurchaseRate: Math.min(95, baseRepeatRate * totalMultiplier)
    });
  }
  
  return kpis;
};

async function seedData() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/analytics_dashboard');
    console.log('Connected to MongoDB');

    // Clear existing data
    await Promise.all([
      KPI.deleteMany({}),
      RevenueOverTime.deleteMany({}),
      Product.deleteMany({}),
      MarketingChannel.deleteMany({}),
      State.deleteMany({}),
      Device.deleteMany({})
    ]);
    console.log('Cleared existing data');

    // Generate and seed data
    const revenueData = generateRevenueData();
    const productData = generateProductData();
    const marketingData = generateMarketingData();
    const stateData = generateStateData();
    const deviceData = generateDeviceData();
    const kpiData = generateKPIData();

    // Seed Revenue Over Time
    const revenuePromises = revenueData.map(item => {
      return new RevenueOverTime({
        date: item.date,
        revenue: item.revenue,
        conversionRate: item.conversionRate,
        createdAt: item.date
      }).save();
    });
    await Promise.all(revenuePromises);
    console.log(`Seeded ${revenueData.length} Revenue Over Time records`);

    // Seed Products
    const productPromises = productData.map(item => {
      return new Product({
        product: item.product,
        revenue: item.revenue,
        conversionRate: item.conversionRate,
        createdAt: item.createdAt
      }).save();
    });
    await Promise.all(productPromises);
    console.log(`Seeded ${productData.length} Product records`);

    // Seed Marketing Channels
    const marketingPromises = marketingData.map(item => {
      return new MarketingChannel({
        channel: item.channel,
        revenue: item.revenue,
        conversionRate: item.conversionRate,
        createdAt: item.createdAt
      }).save();
    });
    await Promise.all(marketingPromises);
    console.log(`Seeded ${marketingData.length} Marketing Channel records`);

    // Seed States
    const statePromises = stateData.map(item => {
      return new State({
        state: item.state,
        revenue: item.revenue,
        createdAt: item.createdAt
      }).save();
    });
    await Promise.all(statePromises);
    console.log(`Seeded ${stateData.length} State records`);

    // Seed Devices
    const devicePromises = deviceData.map(item => {
      return new Device({
        device: item.device,
        revenue: item.revenue,
        conversionRate: item.conversionRate,
        createdAt: item.createdAt
      }).save();
    });
    await Promise.all(devicePromises);
    console.log(`Seeded ${deviceData.length} Device records`);

    // Seed KPIs (monthly data)
    const kpiPromises = kpiData.map(item => {
      return new KPI({
        date: item.date,
        ecommerceRevenue: item.ecommerceRevenue,
        newCustomers: item.newCustomers,
        averageOrderValue: item.averageOrderValue,
        ecommerceConversionRate: item.ecommerceConversionRate,
        repeatPurchaseRate: item.repeatPurchaseRate
      }).save();
    });
    await Promise.all(kpiPromises);
    console.log(`Seeded ${kpiData.length} KPI records`);

    console.log('Database seeded successfully with comprehensive data!');
    console.log(`Total records created:`);
    console.log(`- Revenue Over Time: ${revenueData.length}`);
    console.log(`- Products: ${productData.length}`);
    console.log(`- Marketing Channels: ${marketingData.length}`);
    console.log(`- States: ${stateData.length}`);
    console.log(`- Devices: ${deviceData.length}`);
    console.log(`- KPIs: ${kpiData.length}`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
}

seedData();
