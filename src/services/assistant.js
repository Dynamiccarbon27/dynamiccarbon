import { dynamicCarbonKnowledgeBase } from "../data/knowledgeBase.js";
import { products as catalogProducts } from "../data/catalog.js";

export { dynamicCarbonKnowledgeBase };

export function assistantReply(input = "") {
  const text = input.toLowerCase().trim();
  if (!text) return "How can I assist you with Dynamic Carbon's activated carbon, filtration media, water treatment, pumps, or gas purification solutions today?";

  // 1. Strict Rule: Refuse invented claims or unapproved specs (iodine, mesh size, CTC, prices, certifications)
  if (/(exact price|discount|payment term|guarantee delivery|guarantee performance|iodine value|mesh size|ctc value|ash content|moisture level|ph specification|certificate|coa|tds|sds|msds)/i.test(text)) {
    return `${dynamicCarbonKnowledgeBase.aiRules.technicalReviewResponse} ${dynamicCarbonKnowledgeBase.fallbackResponses.unsupportedClaim}`;
  }

  // 2. Pricing Enquiries
  if (/(price|pricing|cost|how much|rate|quote|quotation)/i.test(text)) {
    return `${dynamicCarbonKnowledgeBase.fallbackResponses.priceRequest} You can call our sales department at +91 9071719993 / +91 9071719991 or email sales@dynamiccarbon.in.`;
  }

  // 3. Document Requests
  if (/(document|datasheet|catalogue|catalog|tds|msds|sds|coa|certificate)/i.test(text)) {
    return dynamicCarbonKnowledgeBase.fallbackResponses.documentRequest;
  }

  // 4. Contact Details
  if (/(contact|phone|email|call|number|reach|sales|location|website)/i.test(text)) {
    const { salesDepartment, email, website } = dynamicCarbonKnowledgeBase.contactDetails;
    return `You can reach Dynamic Carbon Sales Department at ${salesDepartment.join(" or ")}, email us at ${email}, or visit ${website}.`;
  }

  // 5. Company Info / About / Industries
  if (/(about|who is|dynamic carbon|industries|company|portfolio)/i.test(text)) {
    const { summary } = dynamicCarbonKnowledgeBase.companyInformation.about;
    const industries = dynamicCarbonKnowledgeBase.companyInformation.industriesServed.join(", ");
    return `${summary} We serve key industries including: ${industries}.`;
  }

  // 6. Matched FAQs
  const matchedFaq = dynamicCarbonKnowledgeBase.faqs.find((faq) =>
    text.includes(faq.question.toLowerCase().replace("?", "").slice(0, 18)) ||
    faq.question.toLowerCase().split(" ").some((word) => word.length > 4 && text.includes(word))
  );
  if (matchedFaq) {
    return matchedFaq.answer;
  }

  // 7. Product Category Match
  const matchedCategory = dynamicCarbonKnowledgeBase.products.find((cat) =>
    text.includes(cat.category.toLowerCase()) || cat.products.some((p) => text.includes(p.toLowerCase()))
  );
  if (matchedCategory) {
    const prodsList = matchedCategory.products.join(", ");
    return `${matchedCategory.category}: ${matchedCategory.approvedDescription} Available products include: ${prodsList}. Common applications: ${matchedCategory.commonApplications.join(", ")}.`;
  }

  // 8. Application Guidance
  const matchedApp = dynamicCarbonKnowledgeBase.applications.find((app) => text.includes(app.name.toLowerCase()));
  if (matchedApp) {
    return `${matchedApp.name} Solutions: ${matchedApp.description} Share your flow rate, raw water quality, required quantity, and location for sales and technical review!`;
  }

  // 9. Lead Capture Prompt
  if (/(buy|purchase|order|requirement|supply|inquiry|enquiry|bulk)/i.test(text)) {
    return "Thank you for your interest in Dynamic Carbon Private Limited! To help our team provide a accurate recommendation and quote, please share: 1) Your Name & Company, 2) Phone/WhatsApp & Email, 3) Product or Application, 4) Quantity & Delivery Location, 5) Requirement Timeline.";
  }

  return "Dynamic Carbon Private Limited supplies Activated Carbon, Filtration Media, Water Treatment Components, Industrial Filtration, Pumps & Accessories, and Air & Gas Purification Solutions. What product or application can I help you with?";
}

export function recommendProduct(requirement = {}) {
  const values = Object.values(requirement).join(" ").toLowerCase();
  if (!values.trim()) {
    return { title: "Technical review needed", message: dynamicCarbonKnowledgeBase.aiRules.technicalReviewResponse, confidence: "Needs details" };
  }

  if (/air|voc|odor|gas|purification/.test(values)) {
    return {
      title: "Potential fit: Air & Gas Purification Solution",
      message: "Gas Phase Activated Carbon, VOC Removal Carbon, or Odour Control Systems may be suitable. Exact grade selection requires technical review.",
      confidence: "Preliminary"
    };
  }

  if (/pump|dewatering|booster|multistage|pressure pump/.test(values)) {
    return {
      title: "Potential fit: Pumps & Accessories",
      message: "RO High Pressure Pumps, Multistage Pumps, Dewatering Pumps, or Booster Pumps match this scope.",
      confidence: "Preliminary"
    };
  }

  if (/bag|housing|pp cartridge|dosing|carbon tank/.test(values)) {
    return {
      title: "Potential fit: Industrial Filtration & Accessories",
      message: "Bag Filters, Housing Filters, PP Filter Cartridges, or Dosing Systems suit this process requirement.",
      confidence: "Preliminary"
    };
  }

  if (/membrane|vessel|cartridge|frp|system/.test(values)) {
    return {
      title: "Potential fit: Water Treatment Solutions",
      message: "RO Membranes, Pressure Vessels, FRP Vessels, Cartridge Filter Housings, or integrated Water Filtration Systems fit this scope.",
      confidence: "Preliminary"
    };
  }

  if (/sand|anthracite|pebble|gravel|manganese/.test(values)) {
    return {
      title: "Potential fit: Filtration Media",
      message: "Silica Sand, Anthracite, Filter Sand, Pebbles, Gravel, or Manganese Sand are available for multi-layer filter beds.",
      confidence: "Preliminary"
    };
  }

  if (/water|ro|stp|etp|wastewater|drinking|carbon|gac|pac|coconut|coal|gold|food|pharma|chemical/.test(values)) {
    return {
      title: "Potential fit: Activated Carbon",
      message: "Granular, Coconut Shell, Coal-Based, Powdered, or Impregnated Activated Carbon offer targeted adsorption. Please share exact application details for technical review.",
      confidence: "Preliminary"
    };
  }

  return { title: "Technical review needed", message: dynamicCarbonKnowledgeBase.aiRules.technicalReviewResponse, confidence: "Needs details" };
}
