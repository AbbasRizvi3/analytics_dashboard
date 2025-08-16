# 🧩 Component Documentation

## Overview

The Analytics Dashboard is built with React components that provide modular, reusable UI elements for data visualization and user interaction.

## Component Architecture

```
src/
├── components/
│   ├── Header.jsx           # Dashboard header with filters
│   ├── KPICards.jsx         # KPI metrics display
│   ├── RevenueChart.jsx     # Revenue over time chart
│   ├── ProductChart.jsx     # Product performance chart
│   ├── MarketingChart.jsx   # Marketing channel chart
│   ├── StateMap.jsx         # Geographic revenue map
│   └── DeviceChart.jsx      # Device performance chart
├── services/
│   └── api.js              # API service functions
└── App.jsx                 # Main application component
```

## 📊 Chart Components

### RevenueChart

Displays revenue trends over time with a line chart.

**Props:**
```javascript
{
  data: Array,        // Revenue data array
  filters: Object     // Current filter state
}
```

**Data Format:**
```javascript
[
  {
    date: "2022-01-01",
    revenue: 25000,
    conversionRate: 0.12
  }
]
```

**Features:**
- Dual-axis line chart (revenue and conversion rate)
- Interactive tooltips
- Responsive design
- Smooth animations
- Custom date formatting

**Usage:**
```jsx
<RevenueChart 
  data={revenueData} 
  filters={currentFilters} 
/>
```

**Customization:**
```jsx
// Custom colors
<RevenueChart 
  data={data}
  filters={filters}
  revenueColor="#1e40af"
  conversionColor="#f97316"
/>

// Custom height
<div style={{ height: '400px' }}>
  <RevenueChart data={data} filters={filters} />
</div>
```

### ProductChart

Displays product performance with horizontal bar charts.

**Props:**
```javascript
{
  data: Array,        // Product data array
  filters: Object     // Current filter state
}
```

**Data Format:**
```javascript
[
  {
    product: "Premium Laptop",
    revenue: 45000,
    conversionRate: 0.08
  }
]
```

**Features:**
- Horizontal bar chart
- Dual metrics (revenue and conversion rate)
- Custom tooltips with currency formatting
- Legend with formatted labels
- Rounded bar corners

**Usage:**
```jsx
<ProductChart 
  data={productData} 
  filters={currentFilters} 
/>
```

**Customization:**
```jsx
// Custom colors
<ProductChart 
  data={data}
  filters={filters}
  revenueColor="#1e40af"
  conversionColor="#f97316"
/>

// Custom margins
<ProductChart 
  data={data}
  filters={filters}
  margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
/>
```

### MarketingChart

Displays marketing channel performance with horizontal bar charts.

**Props:**
```javascript
{
  data: Array,        // Marketing channel data array
  filters: Object     // Current filter state
}
```

**Data Format:**
```javascript
[
  {
    channel: "Google Ads",
    revenue: 55000,
    conversionRate: 0.09
  }
]
```

**Features:**
- Horizontal bar chart
- Dual metrics (revenue and conversion rate)
- Custom tooltips
- Legend with formatted labels
- Smooth animations

**Usage:**
```jsx
<MarketingChart 
  data={marketingData} 
  filters={currentFilters} 
/>
```

**Customization:**
```jsx
// Custom colors
<MarketingChart 
  data={data}
  filters={filters}
  revenueColor="#059669"
  conversionColor="#fbbf24"
/>
```

### StateMap

Displays geographic revenue distribution.

**Props:**
```javascript
{
  data: Array,        // State data array
  filters: Object     // Current filter state
}
```

**Data Format:**
```javascript
[
  {
    state: "California",
    revenue: 85000
  }
]
```

**Features:**
- Geographic visualization
- Color-coded revenue levels
- Interactive tooltips
- Responsive design
- State name display

**Usage:**
```jsx
<StateMap 
  data={stateData} 
  filters={currentFilters} 
/>
```

### DeviceChart

Displays device performance with horizontal bar charts.

**Props:**
```javascript
{
  data: Array,        // Device data array
  filters: Object     // Current filter state
}
```

**Data Format:**
```javascript
[
  {
    device: "Desktop",
    revenue: 120000,
    conversionRate: 0.11
  }
]
```

**Features:**
- Horizontal bar chart
- Device icons in axis labels
- Dual metrics (revenue and conversion rate)
- Custom tooltips
- Legend with formatted labels

**Usage:**
```jsx
<DeviceChart 
  data={deviceData} 
  filters={currentFilters} 
/>
```

## 🎛️ UI Components

### Header

Main dashboard header with filtering controls.

**Props:**
```javascript
{
  filters: Object,           // Current filter state
  onFilterChange: Function,  // Filter change handler
  isLoading: Boolean         // Loading state
}
```

**Filter Object Structure:**
```javascript
{
  startDate: "2022-01-01",
  endDate: "2022-12-31",
  comparisonPeriod: "Previous Year",
  primaryKPI: "ecommerceRevenue",
  breakdownBy: "time"
}
```

**Features:**
- Date range pickers
- KPI selection dropdown
- Breakdown options
- Comparison period selection
- Active filter display
- Loading indicators
- Action buttons

**Usage:**
```jsx
<Header 
  filters={filters}
  onFilterChange={handleFilterChange}
  isLoading={loading}
/>
```

**Event Handlers:**
```jsx
const handleFilterChange = (newFilters) => {
  setFilters(prev => ({ ...prev, ...newFilters }));
};

const handleDateChange = (field, date) => {
  const formattedDate = date ? date.toISOString().split('T')[0] : '';
  onFilterChange({ [field]: formattedDate });
};
```

### KPICards

Displays key performance indicators in card format.

**Props:**
```javascript
{
  data: Object,       // KPI data object
  filters: Object     // Current filter state
}
```

**Data Format:**
```javascript
{
  ecommerceRevenue: 250000,
  newCustomers: 150,
  averageOrderValue: 350,
  ecommerceConversionRate: 1.2,
  repeatPurchaseRate: 65
}
```

**Features:**
- 5 KPI cards in a row
- Currency formatting
- Percentage formatting
- Responsive grid layout
- Hover effects

**Usage:**
```jsx
<KPICards 
  data={kpiData} 
  filters={currentFilters} 
/>
```

**Customization:**
```jsx
// Custom card colors
<KPICards 
  data={data}
  filters={filters}
  cardColors={['#1e40af', '#059669', '#fbbf24', '#f97316', '#8b5cf6']}
/>
```

## 🔧 Service Components

### API Service

Handles all API communication with the backend.

**Functions:**
```javascript
// Fetch all data with filters
const fetchAllData = async (filters) => {
  // Returns: { revenue, products, marketing, states, devices, kpis }
};

// Fetch specific data
const fetchRevenue = async (filters) => { /* ... */ };
const fetchProducts = async (filters) => { /* ... */ };
const fetchMarketing = async (filters) => { /* ... */ };
const fetchStates = async (filters) => { /* ... */ };
const fetchDevices = async (filters) => { /* ... */ };
const fetchKPIs = async (filters) => { /* ... */ };
```

**Usage:**
```jsx
import { fetchAllData } from '../services/api';

const loadData = async () => {
  try {
    const data = await fetchAllData(filters);
    setData(data);
  } catch (error) {
    console.error('Error loading data:', error);
  }
};
```

## 🎨 Styling

### CSS Classes

**Chart Containers:**
```css
.chart-card          /* Main chart container */
.chart-header        /* Chart title section */
.chart-content       /* Chart area */
```

**Header Elements:**
```css
.dashboard-header    /* Main header container */
.header-filters      /* Filter section */
.filter-section      /* Individual filter group */
.filter-group        /* Filter input group */
```

**KPI Cards:**
```css
.kpi-grid           /* KPI cards container */
.kpi-card           /* Individual KPI card */
.kpi-value          /* KPI value display */
.kpi-label          /* KPI label */
```

### Customization

**Chart Colors:**
```css
/* Revenue chart colors */
.revenue-line { stroke: #1e40af; }
.conversion-line { stroke: #f97316; }

/* Bar chart colors */
.revenue-bar { fill: #1e40af; }
.conversion-bar { fill: #f97316; }
```

**Responsive Breakpoints:**
```css
/* Desktop */
@media (min-width: 1024px) { /* ... */ }

/* Tablet */
@media (max-width: 1023px) { /* ... */ }

/* Mobile */
@media (max-width: 768px) { /* ... */ }
```

## 🔄 State Management

### App State Structure

```javascript
const [data, setData] = useState({
  revenueOverTime: [],
  products: [],
  marketingChannels: [],
  states: [],
  devices: [],
  kpis: {}
});

const [filters, setFilters] = useState({
  startDate: '2022-01-01',
  endDate: '2022-12-31',
  comparisonPeriod: 'Previous Year',
  primaryKPI: 'ecommerceRevenue',
  breakdownBy: 'time'
});

const [loading, setLoading] = useState(false);
```

### State Updates

```jsx
// Update filters
const handleFilterChange = (newFilters) => {
  setFilters(prev => ({ ...prev, ...newFilters }));
};

// Load data with debouncing
useEffect(() => {
  const timeoutId = setTimeout(() => {
    loadData();
  }, 300);
  
  return () => clearTimeout(timeoutId);
}, [filters]);
```

## 🎯 Best Practices

### Component Design

1. **Props Validation:**
```jsx
import PropTypes from 'prop-types';

RevenueChart.propTypes = {
  data: PropTypes.array.isRequired,
  filters: PropTypes.object.isRequired
};
```

2. **Error Boundaries:**
```jsx
const ChartWithErrorBoundary = ({ data, filters }) => {
  if (!data || data.length === 0) {
    return <div>No data available</div>;
  }
  
  return <RevenueChart data={data} filters={filters} />;
};
```

3. **Performance Optimization:**
```jsx
// Memoize expensive calculations
const chartData = useMemo(() => {
  return data.map(item => ({
    name: item.product,
    revenue: Number(item.revenue),
    conversionRate: Number(item.conversionRate)
  }));
}, [data]);

// Use React.memo for pure components
const ProductChart = React.memo(({ data, filters }) => {
  // Component logic
});
```

### Data Handling

1. **Data Validation:**
```jsx
const validateData = (data) => {
  if (!Array.isArray(data)) return false;
  if (data.length === 0) return false;
  return data.every(item => item.revenue && item.conversionRate);
};
```

2. **Error Handling:**
```jsx
const handleApiError = (error) => {
  console.error('API Error:', error);
  // Show user-friendly error message
  setError('Failed to load data. Please try again.');
};
```

3. **Loading States:**
```jsx
const [loading, setLoading] = useState(false);

const loadData = async () => {
  setLoading(true);
  try {
    const data = await fetchAllData(filters);
    setData(data);
  } catch (error) {
    handleApiError(error);
  } finally {
    setLoading(false);
  }
};
```

## 🧪 Testing

### Component Testing

```jsx
import { render, screen } from '@testing-library/react';
import RevenueChart from './RevenueChart';

test('renders revenue chart with data', () => {
  const mockData = [
    { date: '2022-01-01', revenue: 25000, conversionRate: 0.12 }
  ];
  
  render(<RevenueChart data={mockData} filters={{}} />);
  
  expect(screen.getByText('Revenue Over Time')).toBeInTheDocument();
});
```

### API Testing

```jsx
import { fetchAllData } from '../services/api';

test('fetches all data successfully', async () => {
  const mockFilters = {
    startDate: '2022-01-01',
    endDate: '2022-12-31'
  };
  
  const data = await fetchAllData(mockFilters);
  
  expect(data).toHaveProperty('revenue');
  expect(data).toHaveProperty('products');
  expect(data).toHaveProperty('marketing');
});
```

## 📱 Responsive Design

### Breakpoint Strategy

```css
/* Mobile First Approach */
.chart-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

/* Tablet */
@media (min-width: 768px) {
  .chart-grid {
    grid-template-columns: 1fr 1fr;
    gap: 25px;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .chart-grid {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto auto auto;
    gap: 30px;
  }
  
  .chart-grid .chart-container:first-child {
    grid-column: 1 / -1;
  }
}
```

### Touch Interactions

```css
/* Touch-friendly buttons */
.filter-button {
  min-height: 44px;
  min-width: 44px;
  padding: 12px 16px;
}

/* Touch-friendly date picker */
.react-datepicker__input-container input {
  height: 44px;
  font-size: 16px; /* Prevents zoom on iOS */
}
```
