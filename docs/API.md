# 🔌 API Documentation

## Overview

The Analytics Dashboard API provides RESTful endpoints for retrieving ecommerce performance data with filtering capabilities.

**Base URL**: `http://localhost:5000/api`

## Authentication

Currently, the API does not require authentication. For production use, consider implementing JWT tokens or API keys.

## Response Format

All API responses follow this standard format:

```json
{
  "success": true,
  "data": [...],
  "message": "Data retrieved successfully"
}
```

## Endpoints

### 📊 Revenue Over Time

#### GET `/revenue`

Retrieves revenue data over time with optional date filtering.

**Query Parameters:**
- `startDate` (optional): Start date in YYYY-MM-DD format
- `endDate` (optional): End date in YYYY-MM-DD format

**Example Request:**
```bash
curl "http://localhost:5000/api/revenue?startDate=2022-01-01&endDate=2022-12-31"
```

**Example Response:**
```json
[
  {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d0",
    "date": "2022-01-01T00:00:00.000Z",
    "revenue": 25000,
    "conversionRate": 0.12,
    "createdAt": "2022-01-01T00:00:00.000Z"
  },
  {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d1",
    "date": "2022-01-08T00:00:00.000Z",
    "revenue": 28000,
    "conversionRate": 0.15,
    "createdAt": "2022-01-08T00:00:00.000Z"
  }
]
```

### 🛍️ Product Performance

#### GET `/products`

Retrieves product performance data with revenue and conversion rates.

**Query Parameters:**
- `startDate` (optional): Start date in YYYY-MM-DD format
- `endDate` (optional): End date in YYYY-MM-DD format

**Example Request:**
```bash
curl "http://localhost:5000/api/products?startDate=2022-01-01&endDate=2022-12-31"
```

**Example Response:**
```json
[
  {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d2",
    "product": "Premium Laptop",
    "revenue": 45000,
    "conversionRate": 0.08,
    "createdAt": "2022-03-15T00:00:00.000Z"
  },
  {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d3",
    "product": "Wireless Headphones",
    "revenue": 32000,
    "conversionRate": 0.12,
    "createdAt": "2022-06-15T00:00:00.000Z"
  }
]
```

### 📢 Marketing Channels

#### GET `/marketing`

Retrieves marketing channel performance data.

**Query Parameters:**
- `startDate` (optional): Start date in YYYY-MM-DD format
- `endDate` (optional): End date in YYYY-MM-DD format

**Example Request:**
```bash
curl "http://localhost:5000/api/marketing?startDate=2022-01-01&endDate=2022-12-31"
```

**Example Response:**
```json
[
  {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d4",
    "channel": "Google Ads",
    "revenue": 55000,
    "conversionRate": 0.09,
    "createdAt": "2022-01-10T00:00:00.000Z"
  },
  {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d5",
    "channel": "Facebook Ads",
    "revenue": 48000,
    "conversionRate": 0.11,
    "createdAt": "2022-04-10T00:00:00.000Z"
  }
]
```

### 🗺️ State Performance

#### GET `/states`

Retrieves revenue data by state.

**Query Parameters:**
- `startDate` (optional): Start date in YYYY-MM-DD format
- `endDate` (optional): End date in YYYY-MM-DD format

**Example Request:**
```bash
curl "http://localhost:5000/api/states?startDate=2022-01-01&endDate=2022-12-31"
```

**Example Response:**
```json
[
  {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d6",
    "state": "California",
    "revenue": 85000,
    "createdAt": "2022-01-05T00:00:00.000Z"
  },
  {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d7",
    "state": "Texas",
    "revenue": 65000,
    "createdAt": "2022-05-05T00:00:00.000Z"
  }
]
```

### 💻 Device Analytics

#### GET `/devices`

Retrieves device performance data.

**Query Parameters:**
- `startDate` (optional): Start date in YYYY-MM-DD format
- `endDate` (optional): End date in YYYY-MM-DD format

**Example Request:**
```bash
curl "http://localhost:5000/api/devices?startDate=2022-01-01&endDate=2022-12-31"
```

**Example Response:**
```json
[
  {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d8",
    "device": "Desktop",
    "revenue": 120000,
    "conversionRate": 0.11,
    "createdAt": "2022-01-15T00:00:00.000Z"
  },
  {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d9",
    "device": "Mobile",
    "revenue": 85000,
    "conversionRate": 0.08,
    "createdAt": "2022-07-15T00:00:00.000Z"
  }
]
```

### 📈 KPI Metrics

#### GET `/kpis`

Retrieves KPI metrics data.

**Query Parameters:**
- `startDate` (optional): Start date in YYYY-MM-DD format
- `endDate` (optional): End date in YYYY-MM-DD format

**Example Request:**
```bash
curl "http://localhost:5000/api/kpis?startDate=2022-01-01&endDate=2022-12-31"
```

**Example Response:**
```json
[
  {
    "_id": "64f8a1b2c3d4e5f6a7b8c9da",
    "date": "2022-01-01T00:00:00.000Z",
    "ecommerceRevenue": 250000,
    "newCustomers": 150,
    "averageOrderValue": 350,
    "ecommerceConversionRate": 1.2,
    "repeatPurchaseRate": 65
  },
  {
    "_id": "64f8a1b2c3d4e5f6a7b8c9db",
    "date": "2022-02-01T00:00:00.000Z",
    "ecommerceRevenue": 275000,
    "newCustomers": 165,
    "averageOrderValue": 375,
    "ecommerceConversionRate": 1.3,
    "repeatPurchaseRate": 67
  }
]
```

## Error Handling

### Error Response Format

```json
{
  "success": false,
  "error": "Error message",
  "statusCode": 400
}
```

### Common Error Codes

- `400` - Bad Request (invalid parameters)
- `404` - Not Found (endpoint doesn't exist)
- `500` - Internal Server Error (server error)

### Example Error Response

```json
{
  "success": false,
  "error": "Invalid date format. Use YYYY-MM-DD",
  "statusCode": 400
}
```

## Rate Limiting

Currently, there are no rate limits implemented. For production use, consider implementing rate limiting to prevent abuse.

## CORS

The API supports CORS for cross-origin requests. All origins are currently allowed for development.

## Data Filtering

### Date Filtering

All endpoints support date filtering using `startDate` and `endDate` parameters:

```bash
# Filter data for a specific month
GET /api/revenue?startDate=2022-01-01&endDate=2022-01-31

# Filter data for a specific quarter
GET /api/products?startDate=2022-01-01&endDate=2022-03-31

# Filter data for a specific year
GET /api/marketing?startDate=2022-01-01&endDate=2022-12-31
```

### Date Format

All dates must be in ISO 8601 format (YYYY-MM-DD):

- ✅ `2022-01-01`
- ✅ `2022-12-31`
- ❌ `01/01/2022`
- ❌ `2022-1-1`

## Pagination

Currently, pagination is not implemented. All data is returned in a single response. For large datasets, consider implementing pagination:

```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 1000,
    "pages": 20
  }
}
```

## Data Validation

### Required Fields

- All date fields must be valid ISO dates
- Revenue values must be positive numbers
- Conversion rates must be between 0 and 1
- State names must be valid US state names

### Data Types

- `revenue`: Number (positive)
- `conversionRate`: Number (0-1)
- `date`: Date (ISO format)
- `product`: String
- `channel`: String
- `state`: String
- `device`: String

## Testing the API

### Using curl

```bash
# Test revenue endpoint
curl "http://localhost:5000/api/revenue"

# Test with date filtering
curl "http://localhost:5000/api/products?startDate=2022-01-01&endDate=2022-12-31"

# Test error handling
curl "http://localhost:5000/api/revenue?startDate=invalid-date"
```

### Using Postman

1. Import the collection
2. Set the base URL to `http://localhost:5000/api`
3. Test each endpoint with different parameters

### Using JavaScript

```javascript
// Fetch revenue data
const response = await fetch('http://localhost:5000/api/revenue?startDate=2022-01-01&endDate=2022-12-31');
const data = await response.json();
console.log(data);

// Fetch product data
const productResponse = await fetch('http://localhost:5000/api/products');
const productData = await productResponse.json();
console.log(productData);
```

## Performance Considerations

### Database Indexing

Ensure proper indexing on date fields for optimal performance:

```javascript
// MongoDB indexes
db.revenueovertimes.createIndex({ "date": 1 });
db.products.createIndex({ "createdAt": 1 });
db.marketingchannels.createIndex({ "createdAt": 1 });
```

### Caching

Consider implementing caching for frequently accessed data:

```javascript
// Redis caching example
const cacheKey = `revenue:${startDate}:${endDate}`;
const cachedData = await redis.get(cacheKey);
if (cachedData) {
  return JSON.parse(cachedData);
}
```

## Security Considerations

### Input Validation

- Validate all input parameters
- Sanitize user inputs
- Use parameterized queries

### Rate Limiting

- Implement rate limiting per IP
- Use API keys for authentication
- Monitor API usage

### CORS Configuration

```javascript
// Production CORS configuration
app.use(cors({
  origin: ['https://yourdomain.com'],
  methods: ['GET'],
  allowedHeaders: ['Content-Type']
}));
```
