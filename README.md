# Promises and Error Handling Challenge

## Overview
This is a TypeScript project built for a Per Scholas lab (Lab 6.2: Promises and Error Handling Challenge). I completed this project independently to simulate an e-commerce dashboard that handles asynchronous API calls using Promises, custom error classes, and error handling strategies.

## What I Built
- **API Simulator (`apiSimulator.ts`):** Functions that return Promises with mock data, delays, and random rejections to simulate network or data issues:
  - `fetchProductCatalog()` — resolves with mock product data (`id`, `name`, `price`) after 1 second, or rejects randomly.
  - `fetchProductReviews(productId)` — resolves with mock product reviews after 1.5 seconds, or rejects randomly.
  - `fetchSalesReport()` — resolves with a mock sales report (`totalSales`, `unitsSold`, `averagePrice`) after 1 second, or rejects randomly.
- **Custom Error Classes:** `NetworkError` for network-related issues and `DataError` for data-related issues, used when rejecting Promises in the API simulator.
- **Main Application (`index.ts`):** Fetches the product catalog, retrieves reviews for each product, and fetches the sales report. Uses `.catch()` to handle and log errors for each call and `.finally()` to log when all API calls have been attempted.
- **Retry Mechanism (Optional Challenge):** A `retryPromise` utility using `setTimeout` and recursion to retry failed API calls up to three times before giving up.

## Tools Used
- TypeScript
- npm
- npx
- Node.js

## How to Run
1. Compile the TypeScript code:
   ```bash
   npx tsc
   ```
2. Run the compiled JavaScript:
   ```bash
   node dist/index.js
   ```
