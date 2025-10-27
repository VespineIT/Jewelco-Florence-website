"use client";

// Helper component to set page title and description
// This is an alternative to `generateMetadata` for client pages
// or for pages where we want to set it dynamically on the client.
// For Server Components, `generateMetadata` is preferred.
export default function Meta({ title, description }) {
  if (typeof window !== "undefined") {
    document.title = title || "Jewelco Florence";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription && description) {
      metaDescription.setAttribute("content", description);
    }
  }

  return null;
}