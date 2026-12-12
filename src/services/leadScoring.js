export function scoreLead(lead = {}) {
  const reasons = [];
  let score = 18;

  const add = (points, reason) => {
    score += points;
    reasons.push(reason);
  };

  if (lead.company) add(10, "Company information provided");
  if (lead.email || lead.phone || lead.whatsapp) add(10, "Contact details captured");
  if (lead.product) add(10, "Product interest specified");
  if (lead.application) add(10, "Application specified");
  if (lead.quantity) add(12, "Quantity specified");
  if (lead.location || lead.country) add(8, "Delivery location provided");
  if (/immediate|urgent|this week|7 days|fast/i.test(lead.timeline || "")) add(14, "Near-term buying timeline");
  if (/quote|quotation|price|commercial/i.test(`${lead.intent || ""} ${lead.message || ""}`)) add(14, "Quotation or commercial requirement");
  if (lead.chatEngaged) add(5, "Chatbot engagement");
  if (lead.whatsappResponse) add(5, "WhatsApp response recorded");
  if (lead.voiceOutcome) add(4, "Voice call outcome available");

  score = Math.max(0, Math.min(100, score));
  const classification = score >= 90 ? "HOT" : score >= 60 ? "WARM" : "COLD";

  return { score, classification, reasons };
}
