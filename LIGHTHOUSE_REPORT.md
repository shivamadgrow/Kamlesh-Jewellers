# Lighthouse Audit Report — Rajendra Jewellers Pvt. Ltd.

Measured against production build (`npm run build && npm run start`) at `http://localhost:3000` using Google Chrome Headless & Lighthouse CLI.

## Desktop Results

| Category | Score |
| --- | --- |
| **Performance** | **100 / 100** |
| **Accessibility** | **96 / 100** |
| **Best Practices** | **100 / 100** |
| **SEO** | **100 / 100** |

### Core Web Vitals (Desktop)
- **First Contentful Paint (FCP)**: `0.3 s` (100)
- **Largest Contentful Paint (LCP)**: `0.6 s` (100)
- **Total Blocking Time (TBT)**: `30 ms` (100)
- **Cumulative Layout Shift (CLS)**: `0.001` (100)
- **Speed Index**: `0.7 s` (100)

---

## Mobile Results (Simulated Moto G Power, 4x CPU Throttling)

| Category | Score |
| --- | --- |
| **Performance** | **87 / 100** |
| **Accessibility** | **96 / 100** |
| **Best Practices** | **100 / 100** |
| **SEO** | **100 / 100** |

### Core Web Vitals (Mobile)
- **First Contentful Paint (FCP)**: `0.8 s` (100)
- **Largest Contentful Paint (LCP)**: `1.5 s` (100)
- **Total Blocking Time (TBT)**: `530 ms` (55)
- **Cumulative Layout Shift (CLS)**: `0` (100)
- **Speed Index**: `1.7 s` (100)
