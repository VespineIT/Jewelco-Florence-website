// This file acts as our "database" access layer.
// By importing the JSON directly, Next.js can bundle it
// and Server Components can access it without a fetch call.

import data from "@/../public/data.json";

export function getSettings() {
  return data.settings;
}

export function getProducts() {
  return data.products;
}

export function getProductBySlug(slug) {
  return data.products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category) {
  return data.products.filter((p) => p.category === category);
}

export function getServices() {
  return data.services;
}

export function getTestimonials() {
  return data.testimonials;
}