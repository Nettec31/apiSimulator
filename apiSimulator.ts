import { NetworkError, DataError } from "./errors";

export const fetchProductCatalog = (): Promise<{ id: number; name: string; price: number }[]> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.8) {
        const products = [
          { id: 1, name: "Laptop", price: 1200 },
          { id: 2, name: "Headphones", price: 200 },
        ];

        const hasInvalidProduct = products.some(
          (p) => typeof p.id !== "number" || !p.name || typeof p.price !== "number"
        );
        if (hasInvalidProduct) {
          reject(new DataError("Invalid product data in catalog response"));
          return;
        }

        resolve(products);
      } else {
        reject(new NetworkError("Failed to fetch product catalog"));
      }
    }, 1000);
  });
};

export const fetchProductReviews = (
  productId: number
): Promise<{ id: number; reviewer: string; rating: number; comment: string }[]> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.8) {
        const reviews = [
          { id: 1, reviewer: "Alex", rating: 5, comment: "Great performance!" },
          { id: 2, reviewer: "Sam", rating: 4, comment: "Solid value for the price." },
        ];

        const hasInvalidReview = reviews.some(
          (r) => typeof r.rating !== "number" || !r.comment
        );
        if (hasInvalidReview) {
          reject(new DataError(`Invalid review data for product ID ${productId}`));
          return;
        }

        resolve(reviews);
      } else {
        reject(new NetworkError(`Failed to fetch reviews for product ID ${productId}`));
      }
    }, 1500);
  });
};

export const fetchSalesReport = (): Promise<{
  totalSales: number;
  unitsSold: number;
  averagePrice: number;
}> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.8) {
        const report = {
          totalSales: 50000,
          unitsSold: 120,
          averagePrice: 416.67,
        };

        if (
          typeof report.totalSales !== "number" ||
          typeof report.unitsSold !== "number" ||
          typeof report.averagePrice !== "number"
        ) {
          reject(new DataError("Sales report is missing required numeric fields"));
          return;
        }

        resolve(report);
      } else {
        reject(new NetworkError("Failed to fetch sales report"));
      }
    }, 1000);
  });
};