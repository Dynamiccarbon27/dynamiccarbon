import { scoreLead } from "./leadScoring.js";

const seedLeads = [
  {
    name: "Procurement Lead",
    company: "Municipal Water Buyer",
    product: "Activated Carbon",
    application: "Water Treatment",
    quantity: "10 MT",
    location: "India",
    timeline: "Immediate",
    intent: "Request quotation",
    chatEngaged: true,
    whatsappResponse: true
  },
  {
    name: "Engineering Manager",
    company: "Industrial Filtration OEM",
    product: "Filter Sand",
    application: "Industrial Filtration",
    quantity: "Bulk",
    location: "South India",
    timeline: "30 days",
    intent: "Technical consultation"
  }
];

class MockCrmStore {
  constructor() {
    this.leads = seedLeads.map((lead, index) => this.decorate(lead, index + 1));
  }

  decorate(lead, index = this.leads.length + 1) {
    const scoring = scoreLead(lead);
    return {
      id: `DC-${String(index).padStart(4, "0")}`,
      createdAt: new Date().toISOString(),
      stage: scoring.classification === "HOT" ? "Qualified" : "New Lead",
      ...lead,
      scoring
    };
  }

  createLead(lead) {
    const record = this.decorate(lead);
    this.leads.unshift(record);
    return record;
  }

  listLeads() {
    return [...this.leads];
  }

  updateStage(id, stage) {
    const lead = this.leads.find((item) => item.id === id);
    if (lead) lead.stage = stage;
    return lead;
  }
}

export const crm = new MockCrmStore();
