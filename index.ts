import {
  fetchProductCatalog,
  fetchProductReviews,
  fetchSalesReport,
} from "./apiSimulator";
import { NetworkError, DataError } from "./errors";

console.log("Starting API requests...");

fetchProductCatalog()
  .then((products) => {
    console.log("Product Catalog:");
    products.forEach((product) => {
      console.log(`- ${product.name} ($${product.price}) [ID: ${product.id}]`);
    });

    const reviewPromises = products.map((product) =>
      fetchProductReviews(product.id).then((reviews) => {
        console.log(`Reviews for ${product.name}:`, reviews);
        return reviews;
      })
    );

    return Promise.all(reviewPromises);
  })
  .then(() => {
    return fetchSalesReport();
  })
  .then((report) => {
    console.log("Sales Report:", report);
  })
  .catch((error: unknown) => {
    if (error instanceof NetworkError) {
      console.error(`[NetworkError] ${error.message}`);
    } else if (error instanceof DataError) {
      console.error(`[DataError] ${error.message}`);
    } else {
      console.error("[Unexpected Error]", error);
    }
  })
  .finally(() => {
    console.log("All API requests have been attempted.");
  });