import { products, resources } from "../data/catalog.js";

export const cms = {
  editableCollections: [
    "Products",
    "Applications",
    "Technical Resources",
    "Quality Statements",
    "Manufacturing Process",
    "Countries & Regions",
    "Delivery Capabilities",
    "Verified Testimonials",
    "AI Knowledge Base"
  ],
  products,
  resources,
  testimonials: [],
  regions: [
    { name: "India", type: "Domestic", status: "Editable delivery capability" },
    { name: "Export Destinations", type: "International", status: "Admin-managed only" }
  ],
  qualityFields: [
    "Approved quality statement",
    "Verified testing capability",
    "Uploaded certificates",
    "Approved process notes"
  ]
};
