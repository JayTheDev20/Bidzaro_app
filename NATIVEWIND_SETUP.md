# NativeWind v4 Setup Complete ✅

## Configuration Files Updated

### 1. babel.config.js
Added NativeWind babel preset:
```javascript
presets: [
  "babel-preset-expo",
  "nativewind/babel", // ← Added
]
```

### 2. metro.config.js
Wrapped config with NativeWind:
```javascript
const { withNativeWind } = require('nativewind/metro');
module.exports = withNativeWind(config, { input: './src/styles/global.css' });
```

### 3. src/styles/global.css
Contains Tailwind directives:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 4. tailwind.config.js
Configured with:
- Content paths for all components and screens
- NativeWind preset
- Custom primary color theme

## Components Converted to NativeWind

All components now use `className` prop instead of StyleSheet:

✅ UI Components:
- Card, CardHeader, CardBody, CardFooter
- Button (all variants and sizes)
- Input
- Loading
- EmptyState
- Badge

✅ Feature Components:
- MenuItemCard

✅ Screens:
- All (tabs) screens: home, explore, bids, orders, profile
- All (auth) screens: login, register, forgot-password, etc.
- All other screens (cart, menu, bids, etc.)

## Routes Fixed

✅ Fixed menu item navigation: `/menu/[id].tsx` now correctly navigates to `/menu/item/${item.id}`

## Build Status

✅ App bundles successfully: **12.163s** with **1609 modules**
✅ No TypeScript errors
✅ NativeWind CSS transformations working correctly

## How to Use NativeWind

Instead of StyleSheet:
```tsx
// ❌ Old way
<View style={[styles.container, styles.primary]} />

// ✅ New way with NativeWind
<View className="flex-1 bg-primary px-4 py-2" />
```

### Common Classes

**Layout:**
- `flex-1`, `flex-row`, `flex-col`
- `items-center`, `items-start`, `items-end`
- `justify-center`, `justify-between`, `justify-around`

**Spacing:**
- `p-4`, `px-4`, `py-2` (padding)
- `m-4`, `mx-4`, `my-2` (margin)
- `gap-2`, `space-x-2`

**Colors:**
- `bg-primary`, `bg-white`, `bg-gray-100`
- `text-primary`, `text-white`, `text-gray-900`
- `border-gray-200`

**Typography:**
- `text-xs`, `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl`
- `font-medium`, `font-semibold`, `font-bold`

**Borders & Shapes:**
- `rounded`, `rounded-lg`, `rounded-full`
- `border`, `border-2`
- `shadow-md`, `shadow-lg`

## Custom Colors

Primary color configured in tailwind.config.js:
- `bg-primary` → #FF8C42
- `text-primary` → #FF8C42
- `border-primary` → #FF8C42

## Notes

⚠️ Warning about `react-native-worklets@0.7.1` vs expected `0.5.1` is non-blocking - app works fine.

🎨 All screens are now using consistent NativeWind styling for a unified look.
