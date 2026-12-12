export const categories = [
  {
    id: "activated-carbon",
    name: "Activated Carbon",
    description: "High-grade liquid & vapor adsorption media including coconut shell, coal-based, granular, powder, and impregnated carbon."
  },
  {
    id: "filtration-media",
    name: "Filtration Media",
    description: "Granular, crushed and support media for multimedia filtration, iron oxidation, sand beds, and vessel underdrains."
  },
  {
    id: "water-treatment-components",
    name: "Water Treatment Components",
    description: "Essential equipment and vessel assemblies for industrial reverse osmosis, filtration systems, and water purification."
  },
  {
    id: "pumps-accessories",
    name: "Pumps & Accessories",
    description: "High-pressure, multistage, dewatering, and booster pumps designed for continuous water treatment duty."
  },
  {
    id: "industrial-filtration",
    name: "Industrial Filtration & Accessories",
    description: "Bag filters, housings, PP cartridges, carbon adsorption tanks, and automated chemical dosing systems."
  },
  {
    id: "air-gas-purification",
    name: "Air & Gas Purification Solution",
    description: "Specialized gas-phase carbons, odor control scrubbers, VOC abatement media, and industrial air filtration systems."
  }
];

export const products = [
  // --- Activated Carbon ---
  {
    id: "granular-activated-carbon",
    category: "Activated Carbon",
    name: "Granular Activated Carbon",
    subtitle: "High-Performance Adsorption for Water, Wastewater & Industrial Purification",
    description: "Granular Activated Carbon (GAC) is a highly porous carbonaceous filtration media engineered to remove a wide range of dissolved organic compounds, chlorine, taste, odor, color, and other contaminants through the process of adsorption. Unlike conventional filtration media that primarily capture particles, activated carbon works through its highly developed pore structure and large internal surface area.",
    tags: ["High Adsorption", "Water Treatment", "Granular Media", "Iodine 500-1000"],
    image: "./assets/granular-activated-carbon.jpg",
    advantages: [
      "High adsorption capacity",
      "Large internal surface area",
      "Excellent removal of organic contaminants",
      "Effective chlorine reduction",
      "Helps control taste and odor",
      "Suitable for continuous-flow filtration systems",
      "Available in different particle sizes",
      "Good mechanical strength and abrasion resistance",
      "Suitable for water and wastewater treatment",
      "Can be produced from coconut shell, coal, or other carbonaceous raw materials",
      "Suitable for fixed-bed adsorption systems",
      "Can be selected for specific contaminant-removal requirements",
      "Easy to handle, load, backwash, and replace",
      "Suitable for RO pre-treatment",
      "Long service life when properly selected and operated"
    ],
    applicationsDetail: [
      { title: "1. Drinking Water Treatment", desc: "Reduces free chlorine, taste, odor, dissolved organic compounds, color, pesticides, and trace contaminants in pressure and gravity filters." },
      { title: "2. Industrial Water Treatment", desc: "Process-water purification, RO pre-treatment, residual chlorine removal, and industrial water recycling systems." },
      { title: "3. Wastewater Treatment", desc: "Tertiary wastewater polishing, industrial effluent treatment, and residual organic pollutant reduction." },
      { title: "4. Dechlorination", desc: "Prevents free chlorine degradation of Reverse Osmosis (RO) membrane materials." },
      { title: "5. Food & Beverage", desc: "Purification and decolorization in sugar, beverage, food processing, and edible oil industries." },
      { title: "6. Pharmaceutical & Chemical", desc: "Removal of organic impurities and decolorization in chemical process streams." },
      { title: "7. Air & Gas Purification", desc: "Vapor-phase adsorption of odors, VOCs, and gas-stream contaminants." },
      { title: "8. Gold & Metal Recovery", desc: "Precious metal adsorption from cyanide leach solutions in CIP/CIL mining circuits." }
    ],
    gSeriesSpecs: [
      { property: "Appearance", g500: "Black Granular", g600: "Black Granular", g700: "Black Granular", g800: "Black Granular", g900: "Black Granular", g1000: "Black Granular" },
      { property: "Moisture (% Max.)", g500: "≤ 5", g600: "≤ 5", g700: "≤ 8", g800: "≤ 5", g900: "≤ 5", g1000: "≤ 5" },
      { property: "Hardness (% Min.)", g500: "≥ 85", g600: "≥ 85", g700: "≥ 95", g800: "≥ 95", g900: "≥ 95", g1000: "≥ 95" },
      { property: "pH", g500: "8–11", g600: "8–11", g700: "8–11", g800: "8–11", g900: "8–11", g1000: "8–11" },
      { property: "Iodine Adsorption (mg/g Min.)", g500: "≥ 500", g600: "≥ 600", g700: "≥ 700", g800: "≥ 800", g900: "≥ 900", g1000: "≥ 1000" },
      { property: "Bulk Density (g/cc)", g500: "0.50 ± 0.10", g600: "0.50 ± 0.10", g700: "~0.55", g800: "0.50 ± 0.10", g900: "0.50 ± 0.10", g1000: "0.50 ± 0.10" },
      { property: "Ash (% Max.)", g500: "≤ 5", g600: "≤ 5", g700: "≤ 5", g800: "≤ 5", g900: "≤ 5", g1000: "≤ 5" },
      { property: "Surface Area (m²/g)", g500: "~600", g600: "~700", g700: "≥ 700", g800: "~800", g900: "~1000", g1000: "~1000" },
      { property: "CTC Adsorption (% Min.)", g500: "≥ 25", g600: "≥ 45", g700: "≥ 35", g800: "≥ 45", g900: "≥ 60", g1000: "≥ 70" }
    ],
    meshSizes: ["4×8 mesh", "8×16 mesh", "8×30 mesh", "12×40 mesh"],
    gradeBreakdown: [
      { grade: "G-500", desc: "Suitable for standard adsorption and general water-treatment applications." },
      { grade: "G-600", desc: "Designed for enhanced adsorption performance compared with standard grades." },
      { grade: "G-700", desc: "Provides a higher adsorption capacity for applications requiring increased contaminant removal." },
      { grade: "G-800", desc: "Suitable for higher-performance water and industrial purification applications." },
      { grade: "G-900", desc: "Designed for demanding adsorption applications requiring high iodine value and increased surface area." },
      { grade: "G-1000", desc: "A high-adsorption grade intended for applications requiring very high adsorption capacity." }
    ],
    disclaimer: "Typical Specifications — Actual values may vary according to grade, particle size and application requirements."
  },
  {
    id: "coconut-shell-activated-carbon",
    category: "Activated Carbon",
    name: "Coconut Shell Activated Carbon",
    subtitle: "Natural Raw Material. Advanced Activation. High Adsorption Performance.",
    description: "Coconut Shell Activated Carbon is manufactured from coconut shells, a renewable carbon-rich raw material, using controlled carbonization and activation processes. The resulting carbon develops an extensive network of microscopic pores that provides a high internal surface area for adsorption. Its predominantly microporous structure makes coconut shell activated carbon particularly effective for the adsorption of small organic molecules, chlorine, taste, odor, and various dissolved contaminants.",
    tags: ["High Hardness", "Microporous", "Gold Recovery", "Potable Water"],
    image: "./assets/coconut-shell-activated-carbon.png",
    advantages: [
      "Produced from high-quality coconut shell raw material",
      "High microporosity",
      "High internal surface area",
      "Excellent adsorption of small organic molecules",
      "High iodine adsorption potential",
      "Good chlorine removal performance",
      "Effective taste and odor reduction",
      "High hardness and mechanical strength",
      "Low abrasion and low carbon attrition",
      "Generally low ash compared with many mineral-based carbons",
      "Good resistance to particle breakdown",
      "Suitable for granular and powdered applications",
      "Excellent choice for high-purity water treatment",
      "Suitable for drinking-water applications",
      "Suitable for RO pre-treatment",
      "Can also be used in air and gas-phase applications depending on grade"
    ],
    applicationsDetail: [
      { title: "1. Drinking Water Purification", desc: "Adsorbs free chlorine, taste, odor, dissolved organic contaminants, color, pesticides, and trace impurities in gravity/pressure filters and POE systems." },
      { title: "2. RO Pre-Treatment", desc: "Upstream protection for Reverse Osmosis membranes by eliminating free chlorine and organic foulants." },
      { title: "3. Wastewater Treatment", desc: "Polishing medium in tertiary wastewater, industrial effluent treatment, and water recovery systems." },
      { title: "4. Dechlorination", desc: "Rapid chlorine reduction via surface catalysis, protecting sensitive downstream processes." },
      { title: "5. Taste & Odor Removal", desc: "Highly developed micropores eliminate objectionable taste/odor in bottled water, beverages, and municipal supply." },
      { title: "6. Air & Gas Purification", desc: "Vapor-phase adsorption for odor control, VOC removal, solvent vapor recovery, and gas purification." },
      { title: "7. Gold Recovery", desc: "High-hardness microporous carbon engineered for CIP (Carbon-in-Pulp), CIL (Carbon-in-Leach), and CIC (Carbon-in-Column) precious metal recovery." },
      { title: "8. Food & Beverage Processing", desc: "Purification and decolorization in sugar refining, beverage polishing, edible oils, and food ingredients." },
      { title: "9. Pharmaceutical & Chemical", desc: "Removal of organic impurities and decolorization in pharmaceutical synthesis and chemical process streams." }
    ],
    whyCoconutShell: [
      { title: "High Microporosity", desc: "Develops a predominantly microporous structure, highly effective for adsorbing smaller organic molecules." },
      { title: "High Surface Area", desc: "Extensive internal pore network providing 800 to 1300+ m²/g of active surface area per gram." },
      { title: "Excellent Hardness", desc: "Offers 90–95% mechanical strength to resist attrition during hydraulic movement, backwashing, and transfer." },
      { title: "Low Ash Content", desc: "Low ash (≤ 3–8%) maintains a high proportion of active carbon and prevents water chemistry alteration." },
      { title: "Renewable Raw Material", desc: "Derived from agricultural biomass byproduct, promoting sustainable resource utilization." }
    ],
    technicalParams: [
      { property: "Raw Material", value: "Coconut Shell" },
      { property: "Appearance", value: "Black Granular / Powder" },
      { property: "Color", value: "Black" },
      { property: "Moisture", value: "Typically ≤ 5–10%" },
      { property: "Ash", value: "Typically ≤ 3–8%" },
      { property: "Hardness", value: "Typically ≥ 90–95%" },
      { property: "pH", value: "Typically 7–11" },
      { property: "Iodine Number", value: "Typically 500–1200+ mg/g" },
      { property: "Surface Area", value: "Typically 800–1300+ m²/g" },
      { property: "Bulk Density", value: "Typically 0.40–0.60 g/cc" },
      { property: "CTC Adsorption", value: "Grade dependent" },
      { property: "Particle Size", value: "Application dependent" },
      { property: "Mesh Size", value: "4×8, 8×16, 8×30, 12×40 and others" },
      { property: "Form", value: "Granular / Powdered / Application specific" }
    ],
    comparativeMatrix: [
      { char: "Typical Pore Structure", coconut: "Predominantly Microporous", coal: "Micro + Mesoporous", wood: "Predominantly Mesoporous/Macroporous" },
      { char: "Hardness", coconut: "High (≥90-95%)", coal: "High", wood: "Generally Lower" },
      { char: "Ash", coconut: "Generally Low (≤3-8%)", coconut: "Can be Higher", wood: "Variable" },
      { char: "Small Molecule Adsorption", coconut: "Excellent", coal: "Excellent", wood: "Moderate" },
      { char: "Chlorine Removal", coconut: "Excellent", coal: "Excellent", wood: "Good" },
      { char: "Taste & Odor", coconut: "Excellent", coal: "Excellent", wood: "Good" },
      { char: "Gold Recovery", coconut: "Excellent for CIP/CIL", coal: "Suitable", wood: "Less common" },
      { char: "Renewable Feedstock", coconut: "Yes (Biomass)", coal: "No (Mineral)", wood: "Yes (Biomass)" }
    ],
    coconutGrades: [
      { grade: "Standard Grade", desc: "For general water purification, dechlorination, taste and odor reduction." },
      { grade: "High-Iodine Grade", desc: "For applications requiring higher adsorption capacity and developed microporosity." },
      { grade: "High-Hardness Grade", desc: "For demanding water-treatment systems involving backwashing and extended operating cycles." },
      { grade: "Specialty Grade", desc: "For specific applications such as gold recovery (CIP/CIL), air purification, VOC adsorption, or industrial purification." }
    ],
    positioningNote: "Coconut Shell Activated Carbon — High-Performance Microporous Adsorption Media. Dynamic Carbon — Advanced Carbon Solutions for Cleaner Water, Air & Industrial Processes.",
    disclaimer: "Note: Indicative ranges only. Actual values vary significantly with activation method, grade, particle size, washing, and testing methodology. Dynamic Carbon publishes COA/specification values for each commercial grade."
  },
  {
    id: "coal-based-activated-carbon",
    category: "Activated Carbon",
    name: "Coal-Based Activated Carbon",
    subtitle: "Powerful Adsorption for Industrial Water & Purification Applications",
    description: "Coal-Based Activated Carbon is produced from selected grades of coal through controlled carbonization and activation. The activation process develops an extensive network of micro- and mesopores, providing a large internal surface area and strong adsorption capacity. Because of its balanced pore structure, coal-based activated carbon is particularly versatile for the removal of organic contaminants, color, taste, odor, chlorine, and other dissolved impurities from water and industrial process streams.",
    tags: ["Balanced Pores", "Wastewater Treatment", "ETP / STP", "Decolorization", "Iodine 500-1200+"],
    image: "./assets/coal-based-activated-carbon.png",
    advantages: [
      "Manufactured from selected coal-based raw materials",
      "Well-developed pore structure",
      "Balanced micro- and mesoporosity",
      "High adsorption capacity",
      "Effective for a broad range of organic contaminants",
      "Suitable for both liquid-phase and gas-phase applications",
      "Good performance in industrial water treatment",
      "Effective for chlorine, taste, odor, and organic contaminant reduction",
      "Good mechanical strength",
      "Available in multiple particle sizes",
      "Suitable for granular, powdered, and pelletized forms",
      "Can provide high surface area depending on activation process",
      "Suitable for demanding industrial applications",
      "Cost-effective for many large-scale treatment applications",
      "Can be engineered for specific adsorption requirements"
    ],
    applicationsDetail: [
      { title: "1. Drinking Water Treatment", desc: "Reduces taste, odor, organic contaminants, color, chlorine, and dissolved organic matter in gravity and pressure filters." },
      { title: "2. Industrial Water Treatment", desc: "Process-water treatment, RO pre-treatment, water polishing, cooling water, boiler feed, and chemical process purification." },
      { title: "3. Wastewater Treatment", desc: "Adsorption and polishing stage in industrial effluent treatment, tertiary treatment, ETP/STP, and water-reuse systems." },
      { title: "4. Color Removal", desc: "Reduces color-causing organic compounds in chemical, pharmaceutical, textile, and manufacturing process streams." },
      { title: "5. Taste & Odor Control", desc: "Adsorbs objectionable organic compounds in municipal and industrial water purification." },
      { title: "6. Air & Gas Purification", desc: "Vapor-phase adsorption for VOC removal, odor control, solvent recovery, and industrial gas treatment." }
    ],
    whyCoalBased: [
      { title: "Balanced Pore Structure", desc: "Contains a combination of micropores and mesopores, providing versatility for adsorption across a broad range of molecular sizes." },
      { title: "High Mechanical Strength", desc: "Granular coal carbon provides excellent resistance to attrition and breakage in fixed-bed filters and backwashing systems." },
      { title: "Versatile Industrial Performance", desc: "Ideal balance of adsorption capacity, pore distribution, hardness, and economy for municipal and industrial plants." }
    ],
    technicalParams: [
      { property: "Raw Material", value: "Selected Coal" },
      { property: "Appearance", value: "Black Granular" },
      { property: "Color", value: "Black" },
      { property: "Moisture", value: "Typically ≤ 5–10%" },
      { property: "Ash", value: "Typically ≤ 5–15%" },
      { property: "Hardness", value: "Typically ≥ 90%" },
      { property: "pH", value: "Typically 7–11" },
      { property: "Iodine Number", value: "Typically 500–1200+ mg/g" },
      { property: "Surface Area", value: "Typically 700–1200+ m²/g" },
      { property: "Bulk Density", value: "Typically 0.40–0.60 g/cc" },
      { property: "CTC Adsorption", value: "Grade dependent" },
      { property: "Particle Size", value: "Application dependent" },
      { property: "Common Mesh Sizes", value: "4×8, 8×16, 8×30, 12×40 and others" }
    ],
    recommendedUses: ["Water Treatment", "Wastewater Treatment", "RO Pre-Treatment", "Industrial Filtration", "Color Removal", "Taste & Odor Control", "Air Purification", "VOC Removal", "Process Water Purification"],
    positioningNote: "Dynamic Carbon Coal-Based Activated Carbon — Reliable adsorption. Strong performance. Versatile industrial purification.",
    disclaimer: "Note: Indicative ranges only. Actual values depend on coal source, activation process, washing, particle size and testing methodology. Dynamic Carbon uses its own technical specification and COA for each grade."
  },
  {
    id: "powdered-activated-carbon",
    category: "Activated Carbon",
    name: "Powdered Activated Carbon",
    subtitle: "Rapid Adsorption for Water, Wastewater & Industrial Treatment",
    description: "Powdered Activated Carbon (PAC) is a finely milled form of activated carbon designed to provide rapid adsorption and high contaminant-removal efficiency. Because PAC consists of very small carbon particles with a highly developed pore structure, it provides a large accessible surface area and rapidly adsorbs dissolved organic compounds, color, taste, odor and other contaminants. Unlike granular activated carbon, PAC is dosed directly into the process stream and separated via clarification or filtration.",
    tags: ["Rapid Kinetics", "Batch Dosing", "Taste & Odor", "Emergency Treatment", "Color Removal"],
    image: "./assets/powdered-activated-carbon.png",
    advantages: [
      "Very fine activated-carbon particles",
      "High available surface area",
      "Rapid adsorption kinetics",
      "Effective for short-contact-time applications",
      "Excellent adsorption of dissolved organic contaminants",
      "Effective for taste and odor control",
      "Suitable for chlorine and selected organic contaminant reduction",
      "Can be directly dosed into water",
      "Flexible dosage according to contaminant loading",
      "Suitable for batch and continuous treatment processes",
      "Does not require a permanent fixed carbon bed",
      "Easy to introduce into clarification and treatment processes",
      "Suitable for seasonal or variable contaminant loads",
      "Available in different adsorption capacities and particle sizes",
      "Can be selected according to specific treatment requirements"
    ],
    applicationsDetail: [
      { title: "1. Drinking Water Treatment", desc: "Dosed to rapidly reduce seasonal taste, odor, natural organic matter, pesticides, and trace organics." },
      { title: "2. Wastewater Treatment", desc: "Direct addition in municipal and industrial wastewater for tertiary polishing and difficult organic reduction." },
      { title: "3. Color Removal", desc: "Rapid decolorization in chemical synthesis, textile dye baths, pharmaceuticals, and food processing." },
      { title: "4. Taste & Odor Control", desc: "Fast adsorption of MIB, geosmin, and objectionable organic taste/odor compounds in municipal reservoirs." },
      { title: "5. Emergency Treatment", desc: "Instant dosing response to sudden chemical spills or seasonal algae blooms without capital bed installation." },
      { title: "6. Industrial Process Treatment", desc: "Batch purification in food & beverage, pharmaceutical API manufacturing, fine chemical, and textile plants." }
    ],
    treatmentSequence: [
      "1. PAC Dosing",
      "2. Rapid Mixing",
      "3. Contact / Reaction",
      "4. Flocculation or Clarification",
      "5. Filtration",
      "6. Treated Water"
    ],
    pacVsGacMatrix: [
      { char: "Physical Form", pac: "Fine Powder", gac: "Granules" },
      { char: "Typical Application", pac: "Direct Dosing", gac: "Fixed-Bed Filtration" },
      { char: "Adsorption Rate", pac: "Very Fast (Rapid Kinetics)", gac: "Controlled / Continuous" },
      { char: "Contact Method", pac: "Mixed into Water / Liquid", gac: "Water Passes Through Carbon Bed" },
      { char: "Regeneration", pac: "Generally Not Regenerated On-Site", gac: "Can be thermally regenerated" },
      { char: "Process Flexibility", pac: "Very High (Adjustable Dosage)", gac: "High" },
      { char: "Best Suited For", pac: "Rapid / Variable / Seasonal Loads", gac: "Continuous Flow Treatment" },
      { char: "Carbon Separation", pac: "Required After Treatment (Clarification/Filter)", gac: "Carbon Remains inside Filter Vessel" },
      { char: "Dosage", pac: "Adjustable (ppm basis)", gac: "Based on Bed Volume / Replacement Cycle" }
    ],
    technicalParams: [
      { property: "Raw Material", value: "Coconut Shell / Coal / Wood / Carbonaceous Precursors" },
      { property: "Appearance", value: "Fine Black Powder" },
      { property: "Color", value: "Black" },
      { property: "Moisture", value: "Typically ≤ 5–10%" },
      { property: "Ash", value: "Grade dependent" },
      { property: "pH", value: "Typically 6–11" },
      { property: "Iodine Number", value: "Typically 500–1200+ mg/g" },
      { property: "Surface Area", value: "Typically 500–1500+ m²/g" },
      { property: "Bulk Density", value: "Typically 0.25–0.60 g/cc" },
      { property: "Mesh / Particle Size", value: "Application dependent (typically -200 or -325 mesh)" },
      { property: "CTC Adsorption", value: "Grade dependent" }
    ],
    recommendedUses: ["Drinking Water", "Wastewater", "Color Removal", "Taste & Odor Control", "Industrial Effluent", "Pharmaceutical Processing", "Chemical Processing", "Food & Beverage", "Emergency Treatment", "Water Reuse"],
    positioningNote: "Dynamic Carbon Powdered Activated Carbon — Fast adsorption. Flexible dosing. Effective contaminant reduction.",
    disclaimer: "Note: PAC specifications vary depending on raw material precursor (coconut, coal, wood). Final Dynamic Carbon product specifications are based on actual grade Certificate of Analysis (COA)."
  },
  {
    id: "impregnated-activated-carbon",
    category: "Activated Carbon",
    name: "Impregnated Activated Carbon",
    subtitle: "Specialized Activated Carbon for Targeted Contaminant Removal",
    description: "Impregnated Activated Carbon is a specially engineered activated carbon in which the carbon surface is treated with selected chemical agents to enhance its ability to capture specific contaminants that may not be effectively removed by conventional activated carbon alone. The impregnation process introduces reactive or chemically active substances into the pore structure, combining physical adsorption with chemical adsorption or reaction.",
    tags: ["Specialty Impregnated", "H2S Removal", "Catalytic Carbon", "Toxic Gas Control", "Ammonia & Mercury"],
    image: "./assets/impregnated-activated-carbon.png",
    advantages: [
      "Enhanced adsorption capacity tailored for targeted gaseous contaminants",
      "Combines physical adsorption with chemical reaction (chemisorption)",
      "High internal surface area (~600–1000+ m²/g) & specialized pore structure",
      "Effective removal of H2S, ammonia, acid gases, mercury, and VOCs",
      "Available in granular, extrudate pelletized, and custom mesh sizes",
      "High mechanical hardness & application-specific impregnation formulations"
    ],
    mechanismSteps: [
      { title: "1. Physical Adsorption", desc: "Target gas molecules are physically trapped within the carbon's micropores." },
      { title: "2. Chemical Reaction", desc: "Impregnated chemical agents react with target pollutants (e.g. H2S, NH3, Acid gases)." },
      { title: "3. Pore Retention", desc: "Converted stable compounds remain securely bound inside the carbon matrix." }
    ],
    applicationsDetail: [
      { title: "1. Air Purification", desc: "Industrial air treatment, HVAC systems, municipal odor control, and exhaust-air scrubbers." },
      { title: "2. Gas Purification", desc: "Process gas purification, biogas desulfurization, natural gas treatment, and ventilation." },
      { title: "3. Odor Control", desc: "Sewage treatment plants, ETP facilities, chemical synthesis, food processing, and waste management." },
      { title: "4. VOC Removal", desc: "Adsorption of volatile organic compounds, solvent vapors, paint/coating exhaust, and industrial emissions." },
      { title: "5. Sulfur Compound Removal", desc: "Targeted capture of Hydrogen Sulfide (H2S), mercaptans, and organic sulfur gases." },
      { title: "6. Ammonia & Alkaline Gas Removal", desc: "Specialized acid-impregnated carbon for ammonia (NH3) and alkaline vapor neutralization." },
      { title: "7. Mercury & Specialty Gas Treatment", desc: "Formulated sulfur- or halide-impregnated carbon for mercury vapor and toxic gas abatement." }
    ],
    gSeriesSpecs: [
      { property: "Appearance", g500: "Black Granular", g600: "Black Granular", g700: "Black Granular", g800: "Black Granular", g900: "Black Granular", g1000: "Black Granular" },
      { property: "Moisture (% Max.)", g500: "≤ 5", g600: "≤ 5", g700: "≤ 5", g800: "≤ 5", g900: "≤ 5", g1000: "≤ 5" },
      { property: "Hardness (% Min.)", g500: "≥ 85", g600: "≥ 85", g700: "≥ 90", g800: "≥ 95", g900: "≥ 95", g1000: "≥ 95" },
      { property: "pH", g500: "8–11", g600: "8–11", g700: "8–11", g800: "8–11", g900: "8–11", g1000: "8–11" },
      { property: "Iodine Adsorption (mg/g Min.)", g500: "≥ 500", g600: "≥ 600", g700: "≥ 700", g800: "≥ 800", g900: "≥ 900", g1000: "≥ 1000" },
      { property: "Bulk Density (g/cc)", g500: "0.50 ± 0.10", g600: "0.50 ± 0.10", g700: "~0.50–0.60", g800: "0.50 ± 0.10", g900: "0.50 ± 0.10", g1000: "0.50 ± 0.10" },
      { property: "Ash (% Max.)", g500: "≤ 5", g600: "≤ 5", g700: "≤ 5", g800: "≤ 5", g900: "≤ 5", g1000: "≤ 5" },
      { property: "Surface Area (m²/g)", g500: "~600", g600: "~700", g700: "~700", g800: "~800", g900: "~1000", g1000: "~1000" },
      { property: "CTC Adsorption (% Min.)", g500: "≥ 25", g600: "≥ 45", g700: "~30–35", g800: "≥ 45", g900: "≥ 60", g1000: "≥ 70" }
    ],
    impregnants: ["Ammonia (NH3)", "Hydrogen Sulfide (H2S)", "Sulfur Compounds", "Mercury (Hg)", "Acid Gases", "Alkaline Gases", "VOCs", "Odor Compounds", "Specialty Industrial Gases"],
    meshSizes: ["4×8 mesh", "8×16 mesh", "8×30 mesh", "12×40 mesh", "3mm / 4mm Extrudate Pellets"],
    targetIndustries: ["Water & Wastewater", "Oil & Gas", "Chemical Industry", "Pharmaceutical Industry", "Food & Beverage", "Power & Energy", "Municipal Facilities", "Manufacturing"],
    positioningNote: "Dynamic Carbon Impregnated Activated Carbon — Targeted adsorption. Enhanced purification. Specialized protection.",
    disclaimer: "Note: G-series values are reference specifications for base carbon. Impregnated products should be specified separately according to impregnant, target contaminant, loading, and process conditions."
  },

  // --- Filtration Media ---
  {
    id: "silica-sand",
    category: "Filtration Media",
    name: "Silica Sand",
    subtitle: "High-Purity Filter Media for Water & Wastewater Treatment",
    description: "Silica Sand is a naturally occurring, high-purity filtration media widely used in water and wastewater treatment systems. Its carefully selected particle size, hardness, density, and chemical stability make it an effective medium for removing suspended solids, turbidity, and particulate matter from water. Commonly used as a supporting or primary filtration layer in pressure filters, multimedia filters, rapid sand filters, and pool systems.",
    tags: ["Quartz Sand", "SiO2 ≥ 95%", "Pretreatment", "Suspended Solids", "Graded Sizes"],
    image: "./assets/silica-sand.png",
    advantages: [
      "High silica content (SiO₂ ≥ 95%) with excellent chemical stability",
      "High mechanical hardness (6–7 Mohs) and low solubility in water",
      "Effective removal of suspended solids, turbidity, and fine particulate matter",
      "Suitable for pressure filters, gravity filters, and swimming pool filtration",
      "Available in multiple precisely graded particle sizes with long service life",
      "Suitable for single-layer, dual-layer, and multimedia filtration systems"
    ],
    applicationsDetail: [
      { title: "1. Water Filtration", desc: "Primary filtration to remove suspended solids, turbidity, and physical particulate matter." },
      { title: "2. Multimedia Filtration", desc: "Paired with anthracite and garnet to form high-capacity multimedia depth filter beds." },
      { title: "3. Drinking Water Treatment", desc: "Filtration layer for reducing suspended particles and turbidity after coagulation and flocculation." },
      { title: "4. Industrial Water Treatment", desc: "Process water, cooling water, boiler feed pre-treatment, RO pre-treatment, ETP/STP, and recycling." },
      { title: "5. Swimming Pool Filtration", desc: "Widely used as high-efficiency filtration media in commercial and residential pool systems." }
    ],
    technicalParams: [
      { property: "Material", value: "Natural Silica / Quartz" },
      { property: "Appearance", value: "White / Off-White / Light Beige Granules" },
      { property: "SiO₂ Content", value: "Typically ≥ 95%" },
      { property: "Specific Gravity", value: "Approximately 2.60–2.65" },
      { property: "Bulk Density", value: "Approximately 1.4–1.7 g/cc" },
      { property: "Hardness", value: "Approximately 6–7 Mohs" },
      { property: "Moisture", value: "Typically ≤ 1%" },
      { property: "Acid Solubility", value: "Low" },
      { property: "Uniformity Coefficient", value: "Application dependent" },
      { property: "Effective Size", value: "Application dependent" },
      { property: "pH", value: "Generally neutral / application dependent" }
    ],
    meshSizes: ["0.3–0.6 mm", "0.5–1.0 mm", "1.0–2.0 mm", "2.0–4.0 mm"],
    positioningNote: "Dynamic Carbon Silica Sand — Stable filtration. Consistent performance. Reliable water treatment.",
    disclaimer: "Note: Indicative specifications. Exact particle grading and effective size should be selected per filter vessel design and flow requirements."
  },
  {
    id: "anthracite",
    category: "Filtration Media",
    name: "Anthracite",
    subtitle: "Lightweight, High-Performance Media for Multimedia Filtration",
    description: "Anthracite is a lightweight, hard, carbon-rich filtration media used primarily as the upper layer of multimedia water filtration systems. Its lower density compared with conventional sand allows anthracite to be placed above heavier filtration media. The larger particle size and high surface area provide excellent depth filtration, allowing suspended solids to be distributed throughout the filter bed rather than concentrated only at the surface.",
    tags: ["Dual Media", "High Flow Rate", "Low Head Loss", "Turbidity Removal", "Depth Filtration"],
    image: "./assets/anthracite.png",
    advantages: [
      "Lightweight filtration media allowing placement above denser sand/garnet beds",
      "High mechanical strength (≥ 3 Mohs) and low abrasion rate during backwashing",
      "Excellent depth filtration with high dirt-holding capacity and low head loss",
      "High chemical resistance to acids, alkalis, and oxidative water chemistry",
      "Extends filter run times between backwash cycles and improves turbidity removal",
      "Suitable for municipal rapid gravity filters, industrial dual-media, and RO pre-treatment"
    ],
    multimediaConfiguration: [
      "Top Layer: Anthracite Filter Media",
      "Middle Layer: Silica Sand",
      "Dense Layer: Garnet / Supporting Media",
      "Bottom Support: Filter Gravel / Pebbles"
    ],
    applicationsDetail: [
      { title: "1. Multimedia Water Filtration", desc: "Installed as the top layer in dual and multi-layer filter beds for enhanced solids loading." },
      { title: "2. Drinking Water Treatment", desc: "Reduces turbidity, suspended solids, organic particulate matter, and fine particles." },
      { title: "3. Industrial Water Treatment", desc: "Process water filtration, cooling water, RO pre-treatment, wastewater, and water reuse." },
      { title: "4. Municipal Water Treatment", desc: "Improves solids-holding capacity and filtration cycle length in large-scale municipal plants." }
    ],
    technicalParams: [
      { property: "Material", value: "Anthracite Coal" },
      { property: "Appearance", value: "Black / Dark Grey Granules" },
      { property: "Carbon Content", value: "Typically high" },
      { property: "Specific Gravity", value: "Approximately 1.4–1.8" },
      { property: "Bulk Density", value: "Approximately 0.70–0.90 g/cc" },
      { property: "Hardness", value: "Typically ≥ 3 Mohs" },
      { property: "Moisture", value: "Typically ≤ 3%" },
      { property: "Acid Solubility", value: "Low" },
      { property: "Uniformity Coefficient", value: "Application dependent" }
    ],
    meshSizes: ["0.6–1.2 mm", "0.8–1.6 mm", "1.0–2.0 mm", "1.4–2.5 mm"],
    positioningNote: "Dynamic Carbon Anthracite — Lightweight media. Deeper filtration. Higher dirt-holding capacity.",
    disclaimer: "Note: Typical specifications. Particle size distribution is selected based on bed expansion and backwash velocity."
  },
  {
    id: "pebbles",
    category: "Filtration Media",
    name: "Pebbles",
    subtitle: "Reliable Support Media for Water Filtration Systems",
    description: "Filter Pebbles are carefully selected and graded natural stone media used primarily as a support layer at the bottom of water-filtration vessels. Their primary function is to support finer filtration media, prevent media migration into the underdrain system, and facilitate uniform water distribution during filtration and backwashing.",
    tags: ["Support Media", "Underdrain Bed", "Vessel Pebbles", "Hydraulic Flow"],
    image: "./assets/pebbles.png",
    advantages: [
      "High mechanical strength and excellent resistance to physical abrasion",
      "Chemically stable with low solubility across varied water pH conditions",
      "Supports finer sand/carbon media and prevents underdrain nozzle clogging",
      "Promotes uniform hydraulic flow distribution during filtration and backwashing",
      "Rounded and sub-rounded natural stone shape minimizes head loss",
      "Extremely long service life with zero degradation"
    ],
    applicationsDetail: [
      { title: "1. Filter Support Layer", desc: "Installed beneath sand, anthracite, and carbon in pressure vessels and gravity filters." },
      { title: "2. Water Treatment Plants", desc: "Used in pressure sand filters, multimedia filters, carbon tanks, and industrial filtration." },
      { title: "3. Underdrain Protection", desc: "Provides a stable transition layer preventing fine media migration into nozzles." },
      { title: "4. Flow Distribution", desc: "Graded stone layers ensure even water distribution across the vessel base." }
    ],
    technicalParams: [
      { property: "Material", value: "Natural Stone / Quartz / Gravel" },
      { property: "Appearance", value: "Grey / White / Brown / Mixed Natural" },
      { property: "Specific Gravity", value: "Approximately 2.5–2.7" },
      { property: "Bulk Density", value: "Approximately 1.4–1.7 g/cc" },
      { property: "Hardness", value: "Typically 6–7 Mohs" },
      { property: "Moisture", value: "Typically ≤ 2%" },
      { property: "Acid Solubility", value: "Low" },
      { property: "Abrasion Resistance", value: "High" },
      { property: "Shape", value: "Rounded / Sub-rounded / Graded" }
    ],
    meshSizes: ["2–5 mm", "5–10 mm", "10–20 mm", "20–40 mm"],
    positioningNote: "Dynamic Carbon Pebbles — High mechanical strength. Sub-rounded shape. Reliable underdrain bed protection.",
    disclaimer: "Note: Sizing selected according to underdrain nozzle slot size and media retention requirements."
  },
  {
    id: "gravel",
    category: "Filtration Media",
    name: "Gravel",
    subtitle: "Durable Filter Support Media for Water Treatment",
    description: "Filter Gravel is a durable, high-density filtration support media used in water and wastewater treatment systems. Its primary purpose is to support finer filtration media, protect the underdrain system, and provide stable hydraulic distribution throughout the filter bed.",
    tags: ["Support Layer", "Quartz Gravel", "Pressure Vessels", "Base Bed", "High Density"],
    image: "./assets/gravel.png",
    advantages: [
      "High bulk density (1.4–1.7 g/cc) and high mechanical strength",
      "Excellent abrasion resistance and low chemical solubility",
      "Supports finer sand and activated carbon media beds",
      "Protects underdrain nozzles from media blockage",
      "Promotes uniform hydraulic flow and effective backwash distribution",
      "Durable long-term service life for industrial pressure vessels"
    ],
    applicationsDetail: [
      { title: "1. Multimedia Filters", desc: "Bottom support layer in dual and multi-media industrial filtration vessels." },
      { title: "2. Pressure Filters", desc: "Used in commercial pressure sand filters and heavy-duty industrial tanks." },
      { title: "3. Activated Carbon Filters", desc: "Installed beneath carbon beds to prevent carbon fine migration." },
      { title: "4. Water & Wastewater", desc: "Drinking water plants, industrial effluent, process water, and RO pre-treatment." }
    ],
    technicalParams: [
      { property: "Material", value: "Natural Gravel / Quartz / Stone" },
      { property: "Appearance", value: "Grey / White / Brown / Mixed" },
      { property: "Specific Gravity", value: "Approximately 2.5–2.7" },
      { property: "Bulk Density", value: "Approximately 1.4–1.7 g/cc" },
      { property: "Hardness", value: "Approximately 6–7 Mohs" },
      { property: "Moisture", value: "Typically ≤ 2%" },
      { property: "Acid Solubility", value: "Low" },
      { property: "Abrasion Resistance", value: "High" },
      { property: "Shape", value: "Rounded / Sub-rounded / Angular" }
    ],
    meshSizes: ["2–4 mm", "4–8 mm", "8–16 mm", "16–30 mm", "30–50 mm"],
    positioningNote: "Dynamic Carbon Filter Gravel — Stable support. Strong protection. Consistent hydraulic performance.",
    disclaimer: "Note: Gravel sizing sequence selected according to vessel underdrain design."
  },
  {
    id: "manganese-sand",
    category: "Filtration Media",
    name: "Manganese Sand",
    subtitle: "Specialized Media for Iron & Manganese Removal",
    description: "Manganese Sand is a specialized filtration media used primarily for the removal of dissolved iron and manganese from groundwater and other water sources. The media provides a catalytic surface that promotes the oxidation and filtration of dissolved iron and manganese.",
    tags: ["Iron Removal", "Manganese Removal", "Catalytic Media", "Groundwater Treatment", "Borewell Media"],
    image: "./assets/manganese-sand.png",
    advantages: [
      "Highly effective catalytic removal of dissolved iron (Fe) and manganese (Mn)",
      "Converts soluble metals into insoluble precipitates for filtration bed capture",
      "High mechanical strength and long operating life when properly maintained",
      "Suitable for pressure filtration systems treating borewell and groundwater",
      "Helps eliminate metallic taste, brown staining, and pipe scaling",
      "Available in multiple particle sizes with high oxidation capacity"
    ],
    treatmentSequence: [
      "1. Aeration / Oxidation",
      "2. Manganese Media Catalytic Bed",
      "3. Precipitate Retention",
      "4. Periodic Backwashing",
      "5. Iron & Manganese Free Water"
    ],
    applicationsDetail: [
      { title: "1. Iron Removal", desc: "Converts soluble ferrous iron into insoluble ferric hydroxide retained within the bed." },
      { title: "2. Manganese Removal", desc: "Catalytic oxidation of dissolved manganese to insoluble manganese dioxide." },
      { title: "3. Groundwater Treatment", desc: "Treats borewell water with elevated iron, manganese, turbidity, and metallic taste." },
      { title: "4. Drinking Water Treatment", desc: "Incorporated into municipal and commercial potable water filtration systems." },
      { title: "5. Industrial Water Treatment", desc: "Boiler feed pre-treatment, cooling tower makeup, RO protection, and process water." }
    ],
    operatingFactors: [
      "Raw-water iron & manganese concentration",
      "Raw-water pH (optimal 6.8 - 8.5)",
      "Dissolved oxygen / oxidant dosing",
      "Linear flow rate & Empty Bed Contact Time (EBCT)",
      "Proper backwash expansion velocity"
    ],
    technicalParams: [
      { property: "Material", value: "Manganese Dioxide / Manganese Ore-Based Media" },
      { property: "Appearance", value: "Dark Brown / Black Granules" },
      { property: "Specific Gravity", value: "Approximately 2.0–4.0" },
      { property: "Bulk Density", value: "Approximately 1.2–1.8 g/cc" },
      { property: "Moisture", value: "Typically ≤ 5%" },
      { property: "Target Contaminants", value: "Dissolved Iron (Fe), Manganese (Mn), H2S" }
    ],
    meshSizes: ["0.3–0.6 mm", "0.5–1.0 mm", "0.8–1.6 mm", "1.0–2.0 mm"],
    positioningNote: "Dynamic Carbon Manganese Sand — Targeted iron & manganese removal. Reliable groundwater treatment. Consistent filtration performance.",
    disclaimer: "Note: Performance depends strongly on raw-water chemistry (pH, DO, Fe/Mn ratio). Complete water analysis recommended."
  },
  {
    id: "filter-sand",
    category: "Filtration Media",
    name: "Filter Sand",
    subtitle: "Reliable Depth Filtration for Water & Wastewater Treatment",
    description: "Filter Sand is a carefully graded filtration media used to remove suspended solids, turbidity, and particulate contaminants from water. Its controlled particle-size distribution, hardness, density, and chemical stability make it suitable for a wide range of filtration systems. Commonly used as a primary filtration layer in pressure sand filters, rapid gravity filters, multimedia filters, and industrial water-treatment systems.",
    tags: ["Filter Sand", "Depth Filtration", "STP / ETP", "RO Pretreatment", "Uniform Grain"],
    image: "./assets/filter-sand.png",
    advantages: [
      "Consistent particle-size distribution and high mechanical strength",
      "Good abrasion resistance and low solubility across water treatment pH ranges",
      "Effective depth filtration retaining suspended solids throughout the bed depth",
      "Extends filter cycle duration and reduces backwash frequency requirements",
      "Suitable for drinking water, industrial process water, and pool filtration",
      "Available in multiple precisely graded particle sizes and uniformity coefficients"
    ],
    applicationsDetail: [
      { title: "1. Drinking Water Treatment", desc: "Reduces suspended solids, turbidity, fine particulate matter, and flocculated contaminants." },
      { title: "2. Industrial Water Treatment", desc: "Process water filtration, cooling water, RO pre-treatment, boiler feed, ETP/STP, and water reuse." },
      { title: "3. Multimedia Filtration", desc: "Positioned below anthracite in dual-media filters to create a multi-layer depth filtration bed." },
      { title: "4. Swimming Pool Filtration", desc: "Continuous removal of suspended particles and organic flocs in commercial pool systems." }
    ],
    technicalParams: [
      { property: "Material", value: "Quartz / Silica-Based Sand" },
      { property: "Appearance", value: "White / Off-White / Beige Granules" },
      { property: "SiO₂ Content", value: "Typically ≥ 95%" },
      { property: "Specific Gravity", value: "Approx. 2.60–2.65" },
      { property: "Bulk Density", value: "Approx. 1.4–1.7 g/cc" },
      { property: "Hardness", value: "Approx. 6–7 Mohs" },
      { property: "Moisture", value: "Typically ≤ 1–2%" },
      { property: "Acid Solubility", value: "Low" },
      { property: "Effective Size", value: "Application dependent" },
      { property: "Uniformity Coefficient", value: "Application dependent" },
      { property: "pH", value: "Generally neutral" }
    ],
    meshSizes: ["0.3–0.6 mm", "0.5–1.0 mm", "0.6–1.2 mm", "1.0–2.0 mm"],
    positioningNote: "Dynamic Carbon Filter Sand — Consistent grading. Effective depth filtration. Reliable water treatment.",
    disclaimer: "Note: Indicative specifications. Sizing selected based on flow velocity, bed depth, and backwash expansion."
  },

  // --- Water Treatment Components ---
  {
    id: "ro-membranes",
    packaging: "Required Quantity",
    category: "Water Treatment Components",
    name: "RO Membranes",
    subtitle: "Advanced Membrane Technology for High-Purity Water",
    description: "Reverse Osmosis (RO) Membranes are high-performance separation membranes used to remove dissolved salts, ions, organic compounds, microorganisms, and other contaminants from water. RO operates by applying pressure to feed water and forcing it through a semi-permeable membrane. Water molecules pass through while a large proportion of dissolved contaminants are rejected.",
    tags: ["Reverse Osmosis", "High Rejection", "Industrial RO", "TFC Membrane", "Desalination"],
    image: "./assets/ro-membranes.png",
    advantages: [
      "High salt rejection (≥ 97–99.7%) for dissolved solids, heavy metals, and ions",
      "High purification efficiency and high permeate recovery potential",
      "Compact footprint suited for industrial, commercial, and municipal plants",
      "Suitable for continuous operation under brackish and seawater feed conditions",
      "Available in 4040, 8040, and custom industrial element configurations",
      "Designed for seamless integration with complete RO pre-treatment trains"
    ],
    treatmentSequence: [
      "1. Raw Water Feed",
      "2. Filter Sand Pre-treatment",
      "3. Activated Carbon Dechlorination",
      "4. Precision Cartridge Filter",
      "5. High-Pressure RO Membrane",
      "6. High-Purity Permeate Water"
    ],
    applicationsDetail: [
      { title: "1. Drinking Water", desc: "Reduces TDS, hardness ions, heavy metals, nitrates, fluoride, and dissolved salts." },
      { title: "2. Industrial Water Treatment", desc: "Process water, boiler feedwater, cooling towers, pharma, food & beverage, electronics, chemical processing." },
      { title: "3. Wastewater & Water Reuse", desc: "Advanced tertiary treatment for producing high-quality industrial reuse water." },
      { title: "4. Desalination", desc: "Desalting brackish groundwater and seawater for municipal and industrial supply." }
    ],
    technicalParams: [
      { property: "Membrane Type", value: "Thin-Film Composite (TFC)" },
      { property: "Membrane Form", value: "Spiral Wound" },
      { property: "Element Size Configuration", value: "4040 / 8040 / Application Specific" },
      { property: "Feed Water Compatibility", value: "Brackish Water / Seawater / Process Water" },
      { property: "Salt Rejection", value: "Typically ≥ 97–99.7% (grade dependent)" },
      { property: "Maximum Feed SDI", value: "< 5 (manufacturer dependent)" },
      { property: "Chlorine Tolerance", value: "Requires dechlorination (< 0.1 ppm)" }
    ],
    positioningNote: "Dynamic Carbon RO Membranes — High rejection. Reliable separation. Consistent high-purity water production.",
    disclaimer: "Note: Proper pre-treatment (antiscalant, dechlorination, cartridge filtration) is required for long membrane life."
  },
  {
    id: "pressure-vessels",
    packaging: "Required Quantity",
    category: "Water Treatment Components",
    name: "Pressure Vessels",
    subtitle: "High-Strength Vessels for Water Treatment & Filtration",
    description: "Pressure Vessels are engineered containers designed to safely house filtration media, membranes, and other water-treatment components under pressure. They form an essential part of sand filtration, activated-carbon filtration, multimedia filtration, softening, iron removal, and RO systems.",
    tags: ["ASME Rated", "Heavy Duty", "Media Vessels", "Softener Tanks", "Pressurized Filtration"],
    image: "./assets/pressure-vessel.png",
    advantages: [
      "Engineered for pressurized water treatment with high structural safety margins",
      "Robust construction with corrosion-resistant composite, FRP, or steel options",
      "Available in multiple capacities, diameters, heights, and volume configurations",
      "Compatible with filter sand, GAC, anthracite, manganese media, and ion-exchange resin",
      "Multiple inlet/outlet port arrangements for top/bottom distributor systems",
      "Suitable for automatic multiport valves or manual valve manifold arrangements"
    ],
    applicationsDetail: [
      { title: "1. Sand & Multimedia Filtration", desc: "Houses multi-layer sand and anthracite beds for high-rate turbidity reduction." },
      { title: "2. Activated Carbon Filtration", desc: "Houses GAC beds for chlorine removal, organic adsorption, and odor control." },
      { title: "3. Iron & Manganese Removal", desc: "Houses catalytic manganese media for groundwater metal oxidation and removal." },
      { title: "4. Water Softening & RO Pretreatment", desc: "Houses ion-exchange resin beds and serves as pre-filter tanks for RO plants." }
    ],
    technicalParams: [
      { property: "Construction Material", value: "FRP / Composite / Steel / Application Specific" },
      { property: "Appearance Color", value: "Black / Blue / Natural / Custom" },
      { property: "Vessel Type", value: "Vertical / Horizontal" },
      { property: "Operating Pressure", value: "Application dependent (typically 100–150 PSI)" },
      { property: "Inlet/Outlet Connections", value: "Threaded / Flanged / Multiport Valve" },
      { property: "Internal Distribution", value: "Top Hub & Bottom Lateral Distributor" }
    ],
    positioningNote: "Dynamic Carbon Pressure Vessels — Strong construction. Reliable containment. Engineered for demanding filtration systems.",
    disclaimer: "Note: Vessel design pressure and dimension selection depends on flow capacity and media bed height requirement."
  },
  {
    id: "cartridge-filter-and-housing",
    packaging: "Required Quantity",
    category: "Water Treatment Components",
    name: "Cartridge Filter and Housing",
    subtitle: "Precision Filtration for Water & Industrial Applications",
    description: "Cartridge Filters and Housings provide a compact and efficient method of removing suspended particles, sediments, and fine contaminants from water and process fluids. Typically installed as a final pre-treatment stage before sensitive equipment such as RO membranes to prevent particulate fouling.",
    tags: ["Cartridge Housing", "Particulate Trap", "Polishing Filter", "0.5-100 Micron", "Pre-RO Protection"],
    image: "./assets/cartridge-filter-housing.png",
    advantages: [
      "Fine precision particulate filtration across 0.5 to 100 micron ratings",
      "Compact design with quick-change element replacement and easy maintenance",
      "Wide range of housing materials (PP, FRP, 304/316 Stainless Steel)",
      "Essential pre-RO protection preventing membrane fouling from silt and rust",
      "Available in single and multi-cartridge configurations for high flow rates",
      "Compatible with PP melt-blown, string-wound, pleated, and carbon cartridges"
    ],
    cartridgeTypes: ["PP Melt-Blown", "String-Wound", "Pleated Media", "Activated Carbon Cartridges", "Membrane-Based Filters"],
    applicationsDetail: [
      { title: "1. RO Pre-Treatment", desc: "Installed immediately prior to RO high-pressure pumps to protect membranes from fine particulates." },
      { title: "2. Drinking Water Filtration", desc: "Polishing filter for removing fine sediment, rust, silt, and suspended particles." },
      { title: "3. Industrial & Commercial Filtration", desc: "Process water, chemical processing, food & beverage, pharma, and cooling water." }
    ],
    technicalParams: [
      { property: "Filter Cartridge Material", value: "PP / Cellulose / Activated Carbon / Specialty" },
      { property: "Micron Rating Range", value: "0.5 – 100 Micron (grade dependent)" },
      { property: "Cartridge Lengths", value: "10\" / 20\" / 30\" / 40\"" },
      { property: "Housing Construction", value: "Polypropylene / FRP / 304 & 316 Stainless Steel" },
      { property: "Housing Type", value: "Single-Cartridge / Multi-Cartridge Vessel" },
      { property: "End Cap Configuration", value: "DOE (Double Open End) / SOE (Single Open End 222/226)" }
    ],
    positioningNote: "Dynamic Carbon Cartridge Filters & Housings — Fine filtration. Easy maintenance. Reliable protection for downstream systems.",
    disclaimer: "Note: Micron rating and housing material selected according to liquid compatibility and required particulate cutoff."
  },
  {
    id: "frp-vessels",
    packaging: "Required Quantity",
    category: "Water Treatment Components",
    name: "FRP Vessels",
    subtitle: "Corrosion-Resistant Vessels for Water Treatment",
    description: "FRP (Fiber Reinforced Plastic) Vessels are lightweight, corrosion-resistant pressure vessels designed to house filtration media and water-treatment components. Their superior resistance to chemical attack makes them ideal for harsh water-treatment environments where metal vessels degrade.",
    tags: ["Fiberglass", "Corrosion Free", "Softener Vessel", "Commercial Filtration", "Lightweight"],
    image: "./assets/frp-vessels.png",
    advantages: [
      "100% corrosion-resistant fiberglass composite construction",
      "Lightweight with high strength-to-weight ratio for easy transport and positioning",
      "Low maintenance with zero external painting or rust prevention required",
      "High chemical resistance suitable for brackish water, acid/alkali dosing, and resins",
      "Compatible with sand, GAC, anthracite, manganese media, and ion-exchange resin",
      "Designed for top-mount or side-mount manual and automatic control valves"
    ],
    applicationsDetail: [
      { title: "1. Multimedia Filtration", desc: "Houses anthracite, filter sand, silica sand, and gravel for dual and multi-layer filtration." },
      { title: "2. Activated Carbon Treatment", desc: "Houses GAC for chlorine reduction, odor control, and organic adsorption." },
      { title: "3. Water Softening", desc: "Houses cation exchange resin beds for calcium and magnesium hardness removal." },
      { title: "4. Iron & Manganese Removal", desc: "Houses catalytic manganese media for groundwater iron and manganese oxidation." },
      { title: "5. Industrial Water Treatment", desc: "Process water, RO pre-treatment, commercial purification, and effluent polishing." }
    ],
    technicalParams: [
      { property: "Structural Material", value: "FRP Composite (Filament Wound Fiberglass)" },
      { property: "Inner Liner", value: "Seamless PE (Polyethylene) / PP" },
      { property: "Appearance Color", value: "Black / Blue / Natural / Custom" },
      { property: "Vessel Orientation", value: "Vertical / Horizontal" },
      { property: "Operating Pressure", value: "Up to 150 PSI (10.5 Bar)" },
      { property: "Temperature Range", value: "1°C to 49°C (34°F to 120°F)" }
    ],
    positioningNote: "Dynamic Carbon FRP Vessels — Corrosion resistance. Lightweight strength. Reliable water-treatment performance.",
    disclaimer: "Note: Tank sizing and inner liner selection should be matched with media type and chemical exposure."
  },
  {
    id: "water-filtration-system",
    packaging: "Required Quantity",
    category: "Water Treatment Components",
    name: "Water Filtration System",
    subtitle: "Complete Water Treatment Solutions Engineered Around Your Requirements",
    description: "Dynamic Carbon Water Filtration Systems are integrated treatment solutions designed to remove suspended solids, turbidity, organic contaminants, chlorine, hardness, dissolved salts, iron, manganese, and other impurities. Combining appropriate media, vessels, membranes, pumps, valves, and controls into a turnkey solution.",
    tags: ["Turnkey Plant", "Skid Mounted", "Industrial RO", "Custom Engineered"],
    image: "./assets/water-filtration-system.png",
    advantages: [
      "Fully integrated, skid-mounted or floor-mounted custom engineered treatment trains",
      "Combines media filtration, GAC adsorption, RO membranes, dosing, and UV disinfection",
      "Designed around customer's exact raw-water chemistry test analysis and target TDS",
      "Manual, semi-automatic, or fully automatic PLC/SCADA control panel integration",
      "High recovery efficiency, low energy consumption, and long membrane operating life",
      "Suitable for industrial plants, commercial complexes, institutions, and municipalities"
    ],
    treatmentSequence: [
      "1. Raw Water Feed",
      "2. Chemical Dosing / Pre-treatment",
      "3. Multimedia Filter",
      "4. Activated Carbon Bed",
      "5. Cartridge Polishing Filter",
      "6. Reverse Osmosis (RO)",
      "7. UV / Disinfection",
      "8. High-Purity Water Storage"
    ],
    roTrain: [
      "1. Pre-Filtration",
      "2. Activated Carbon",
      "3. Cartridge Filter",
      "4. High-Pressure Pump",
      "5. RO Membranes",
      "6. Permeate Storage"
    ],
    waterParametersTested: [
      "Total Dissolved Solids (TDS)",
      "pH & Alkalinity",
      "Turbidity & Suspended Solids",
      "Hardness (Ca²⁺ / Mg²⁺)",
      "Iron & Manganese Levels",
      "Free & Total Chlorine",
      "Organic Load (COD/BOD)",
      "Microbiological Quality"
    ],
    applicationsDetail: [
      { title: "1. Industrial Water Treatment", desc: "Manufacturing, chemical, pharma, food & beverage, textile, power, oil & gas." },
      { title: "2. Commercial Water Treatment", desc: "Hotels, hospitals, schools, commercial complexes, restaurants, and institutions." },
      { title: "3. Municipal & Community", desc: "Drinking water plants, community filtration, wastewater reuse, and tertiary filtration." },
      { title: "4. Integrated Turnkey RO Plants", desc: "Complete skid-mounted brackish water and process water reverse osmosis plants." }
    ],
    technicalParams: [
      { property: "System Configuration", value: "Skid-Mounted / Modular / Containerized / On-Site" },
      { property: "Application Focus", value: "Potable / Process / High-Purity Boiler / Reuse" },
      { property: "Treatment Capacity Range", value: "Custom engineered (500 LPH to 100+ m³/hr)" },
      { property: "Control System Options", value: "Manual Multiport / Automatic Solenoid / PLC & HMI" },
      { property: "Vessel & Piping Material", value: "FRP / Stainless Steel 304/316 / UPVC / High-Pressure SS" }
    ],
    positioningNote: "Dynamic Carbon Water Filtration Systems — From filtration media to complete treatment systems — integrated solutions for cleaner, safer and more reliable water.",
    disclaimer: "Note: Custom designed based on raw-water laboratory test parameters and required output water standard."
  },

  // --- Pumps & Accessories ---
  {
    id: "ro-high-pressure-pumps",
    packaging: "Required Quantity",
    category: "Pumps & Accessories",
    name: "RO High Pressure Pumps",
    subtitle: "Reliable High-Pressure Pumping for Reverse Osmosis Systems",
    description: "RO High Pressure Pumps are critical components of Reverse Osmosis systems, providing the pressure required to force feed water through the semi-permeable RO membranes. The pump must deliver required pressure and flow consistently while operating reliably under demanding water-treatment conditions.",
    tags: ["High Pressure", "Stainless Steel", "RO Feed Pump", "Continuous Duty"],
    image: "./assets/ro-high-pressure-pumps.png",
    advantages: [
      "Designed specifically for continuous high-pressure RO feed applications",
      "High hydraulic efficiency reducing specific energy consumption (kWh/m³)",
      "Corrosion-resistant wetted SS304/SS316/Duplex components",
      "Stable pressure delivery preventing membrane feed pressure fluctuations",
      "Available in vertical and horizontal multistage centrifugal configurations",
      "TEFC heavy-duty motors compliant with 50/60 Hz industrial electrical grids"
    ],
    applicationsDetail: [
      { title: "1. Industrial & Commercial RO", desc: "Feeds brackish and high-TDS process water across 4040/8040 membrane arrays." },
      { title: "2. Seawater RO Desalination", desc: "Delivers high pressure required for seawater desalting membranes." },
      { title: "3. Process Water & Reuse", desc: "Pharmaceutical pure water, food & beverage, and zero liquid discharge (ZLD) RO loops." }
    ],
    technicalParams: [
      { property: "Pump Type", value: "Multistage Centrifugal / High-Pressure Service" },
      { property: "Motor Speed", value: "Typically 2900 RPM (50Hz) / 3500 RPM (60Hz)" },
      { property: "Motor Protection", value: "TEFC, Class F Insulation, IP55" },
      { property: "Electrical Supply", value: "220–240 V 1-Ph / 380–415 V 3-Ph (50/60 Hz)" },
      { property: "Wetted Materials", value: "Stainless Steel SS304 / SS316 / Duplex" },
      { property: "Shaft Seal", value: "Cartridge Mechanical Seal (Silicon Carbide / Carbon / Viton)" },
      { property: "Duty Cycle", value: "24/7 Continuous Duty Operation" }
    ],
    positioningNote: "Dynamic Carbon RO High Pressure Pumps — Stable pressure. Reliable flow. Consistent RO performance.",
    disclaimer: "Note: Pump head and flow rate selection depends on feed water TDS, operating temperature, and RO system recovery target."
  },
  {
    id: "dewatering-pumps",
    packaging: "Required Quantity",
    category: "Pumps & Accessories",
    name: "Dewatering Pumps",
    subtitle: "Efficient Water Removal for Industrial & Construction Applications",
    description: "Dewatering Pumps are designed to remove accumulated, unwanted, or excess water from industrial sites, construction areas, tanks, sumps, pits, and excavation zones where water needs to be evacuated quickly and reliably.",
    tags: ["Submersible", "Dewatering", "Heavy Duty", "Sump Drainage"],
    image: "./assets/dewatering-pumps.png",
    advantages: [
      "High-volume water evacuation capability for clean, silted, or dirty water",
      "Heavy-duty construction with cast iron or stainless steel pump body and impeller",
      "Available in fully submersible and surface-mounted centrifugal options",
      "Thermal overload motor protection ensuring safe continuous operation in sumps",
      "Easy installation, quick hose connection, and low operational maintenance",
      "Designed for harsh excavation, mining, and industrial pit environments"
    ],
    applicationsDetail: [
      { title: "1. Construction Site & Mining", desc: "Pumping out groundwater seepage, pit flooding, and excavation runoff." },
      { title: "2. Industrial Sump & Drainage", desc: "Basement drainage, factory sump emptying, tank cleaning, and process area spill recovery." },
      { title: "3. Stormwater & Wastewater Transfer", desc: "Rapid evacuation during seasonal heavy rainfall, stormwater sumps, and utility pits." }
    ],
    technicalParams: [
      { property: "Pump Type", value: "Submersible Heavy-Duty Dewatering / Centrifugal" },
      { property: "Motor Configuration", value: "Submersible Oil-Filled / Dry Motor, IP68" },
      { property: "Voltage Options", value: "220–240V 1-Ph / 380–415V 3-Ph (50/60 Hz)" },
      { property: "Pump Body / Casing", value: "Cast Iron / SS304 / Abrasion Resistant Alloy" },
      { property: "Impeller Type", value: "Open / Semi-Open / Vortex Solids Handling" },
      { property: "Shaft Mechanical Seal", value: "Double Mechanical Seal in Oil Chamber" },
      { property: "Operating Mode", value: "Continuous Duty / Automatic Float Switch Control" }
    ],
    positioningNote: "Dynamic Carbon Dewatering Pumps — High-flow drainage. Robust operation. Reliable water removal.",
    disclaimer: "Note: Select model based on required total dynamic head (TDH), flow rate (m³/hr), and solid particle size allowance."
  },
  {
    id: "multistage-pumps",
    packaging: "Required Quantity",
    category: "Pumps & Accessories",
    name: "Multistage Pumps",
    subtitle: "High-Pressure Water Transfer for Demanding Applications",
    description: "Multistage Pumps are centrifugal pumps containing multiple impellers arranged in series. Each stage contributes additional pressure, allowing the pump to achieve higher heads than single-stage pumps. Widely used for RO feeding, boiler feed, pressure boosting, and industrial water treatment.",
    tags: ["Vertical Multistage", "High Head Pressure", "Boiler Feed", "Industrial Pump"],
    image: "./assets/multistage-pumps.png",
    advantages: [
      "Multi-impeller series construction delivering high pressure head up to 250+ meters",
      "High hydraulic efficiency ensuring minimal power consumption",
      "Available in vertical inline (space-saving) and horizontal arrangements",
      "Robust stainless steel impellers, diffusers, and intermediate chambers",
      "Ideal for clean water, boiler feedwater, pressure boosting, and RO feed systems",
      "Smooth, quiet operation with reliable mechanical shaft seal assembly"
    ],
    applicationsDetail: [
      { title: "1. RO Feed & High-Pressure Filtration", desc: "Supplies steady high pressure across membrane vessels and deep sand media beds." },
      { title: "2. Boiler Feedwater & Utility Supply", desc: "Feeds high-pressure steam boilers and industrial process water loops." },
      { title: "3. Water Boosting & Circulation", desc: "Pressure boosting in commercial complexes, industrial plants, and fire networks." }
    ],
    technicalParams: [
      { property: "Pump Type", value: "Vertical Inline Multistage / Horizontal Multistage" },
      { property: "Motor Speed", value: "1450 RPM / 2900 RPM" },
      { property: "Motor Type", value: "TEFC, Class F Insulation, IP55" },
      { property: "Electrical Grid", value: "220–240V 1-Ph / 380–415V 3-Ph (50/60 Hz)" },
      { property: "Wetted Materials", value: "Stainless Steel SS304 / SS316" },
      { property: "Seal Assembly", value: "Cartridge Mechanical Seal" },
      { property: "Duty Cycle", value: "Continuous 24/7 Service" }
    ],
    positioningNote: "Dynamic Carbon Multistage Pumps — High pressure. Efficient pumping. Reliable industrial performance.",
    disclaimer: "Note: Sizing should be matched to system hydraulic head curve and liquid operating temperature."
  },
  {
    id: "booster-pumps",
    packaging: "Required Quantity",
    category: "Pumps & Accessories",
    name: "Booster Pumps",
    subtitle: "Consistent Water Pressure for Commercial & Industrial Systems",
    description: "Booster Pumps are designed to increase and maintain water pressure when the available municipal or tank supply pressure is insufficient for system demand. Dynamic Carbon supplies booster solutions for water-treatment plants, commercial buildings, RO systems, and distribution networks.",
    tags: ["Pressure Boosting", "Constant Pressure", "Building Supply", "Commercial Duty"],
    image: "./assets/booster-pumps.png",
    advantages: [
      "Delivers constant water pressure under fluctuating commercial and industrial flow demand",
      "Available with smart Variable Frequency Drive (VFD) constant-pressure controllers",
      "Energy-efficient operation matching motor RPM directly to instant water usage",
      "Single-pump and multi-pump hydro-pneumatic skid configurations",
      "Integrated with pressure tanks and automatic pressure switch safeguards",
      "Quiet, smooth operation with corrosion-resistant SS pump internals"
    ],
    applicationsDetail: [
      { title: "1. Commercial Complexes & Hotels", desc: "Maintains constant pressure on top floors and commercial water supply lines." },
      { title: "2. Industrial & RO Systems", desc: "Boosts feed pressure into RO pretreatment filters and industrial process loops." },
      { title: "3. Water Distribution Networks", desc: "Pressure boosting for institutional campuses, residential complexes, and plants." }
    ],
    technicalParams: [
      { property: "Pump Type", value: "Centrifugal / Vertical Multistage Hydro-Pneumatic" },
      { property: "Control Configuration", value: "Manual Switch / Auto Pressure Switch / Smart VFD Drive" },
      { property: "Motor Speed", value: "1450 RPM / 2900 RPM" },
      { property: "Electrical Supply", value: "220–240V / 380–415V (50/60 Hz)" },
      { property: "Wetted Construction", value: "Stainless Steel SS304 / Cast Iron" },
      { property: "Pressure Accessories", value: "Pressure Tank, Pressure Transmitter / Switch, Gauge" }
    ],
    positioningNote: "Dynamic Carbon Booster Pumps — Stable pressure. Smart control. Reliable water delivery.",
    disclaimer: "Note: Specify peak demand flow rate (GPM/LPM) and required boost pressure (PSI/Bar) for system sizing."
  },

  // --- Industrial Filtration & Accessories ---
  {
    id: "bag-filters",
    packaging: "Required Quantity",
    category: "Industrial Filtration & Accessories",
    name: "Bag Filters",
    subtitle: "High-Capacity Filtration for Industrial Water & Process Fluids",
    description: "Bag Filters are depth-filtration systems designed to remove suspended solids and particulate contaminants from water and process fluids. A filter bag is installed inside a pressure housing; as fluid flows through, solids are retained inside the bag media, providing an economical high-flow solution.",
    tags: ["Liquid Filtration", "High Flow Rate", "Filter Bags", "1-1000 Micron"],
    image: "./assets/bag-filters.png",
    advantages: [
      "Exceptional dirt-holding capacity for high-volume solid-liquid separation",
      "High flow rates with low initial pressure drop across the housing",
      "Simple, rapid bag changeout minimizing maintenance downtime",
      "Available in 1 to 1000 micron rating options in needle felt or mesh",
      "Compatible with water, chemicals, paints, oils, and industrial process fluids",
      "Single-bag and multi-bag heavy-duty stainless steel or PP housing options"
    ],
    bagMaterials: ["Polypropylene (PP) Needle Felt", "Polyester (PE) Felt", "Nylon Monofilament Mesh", "Specialty High-Temperature Media"],
    applicationsDetail: [
      { title: "1. Industrial Water & Wastewater", desc: "Primary clarification, cooling tower side-stream, and industrial effluent polishing." },
      { title: "2. RO & Membrane Pre-Treatment", desc: "High-capacity particulate removal upstream of fine cartridge and RO stages." },
      { title: "3. Chemical, Paint & Process Fluids", desc: "Filtration of solvents, paints, coatings, food liquids, oils, and chemical slurries." }
    ],
    technicalParams: [
      { property: "Filter Type", value: "Bag / Depth Liquid Filtration" },
      { property: "Micron Rating Range", value: "1 – 1000 Micron (grade dependent)" },
      { property: "Standard Bag Sizes", value: "Size 1 (7\"x16.5\") / Size 2 (7\"x32\") / Size 3 / Size 4" },
      { property: "Bag Top Seal Ring", value: "PP Molded Ring / Steel Ring / Drawstring" },
      { property: "Housing Vessel Options", value: "SS304 / SS316 / Polypropylene / Carbon Steel" },
      { property: "Filtration Mode", value: "Inside-Out Liquid Flow" }
    ],
    positioningNote: "Dynamic Carbon Bag Filters — High dirt holding. High flow filtration. Easy maintenance.",
    disclaimer: "Note: Select bag material and micron rating based on fluid chemical compatibility and target particle size cutoff."
  },
  {
    id: "housing-filters",
    packaging: "Required Quantity",
    category: "Industrial Filtration & Accessories",
    name: "Housing Filters",
    subtitle: "Robust Filter Housings for Cartridge & Bag Filtration",
    description: "Housing Filters are heavy-duty protective pressure vessels designed to contain cartridge or bag filter elements while allowing contaminated fluid to pass through the filter media under controlled pressure. They provide a secure, leak-proof, and efficient filtration arrangement.",
    tags: ["SS316 Housing", "Multi-Bag Filter", "Industrial Process", "Leak-Proof Vessel"],
    image: "./assets/housing-filters.png",
    advantages: [
      "Heavy-duty construction rated for high operating pressures (100–150+ PSI)",
      "Corrosion-resistant options in Polypropylene, FRP, SS304, and SS316L",
      "Quick-opening lid closure mechanisms (swing bolts / v-clamp / davit arm)",
      "Available in single and multi-element (3, 5, 7, 12, 24+ elements) configurations",
      "Side entry / top entry with bottom drain and air vent ports",
      "Ensures zero fluid bypass with precision positive element sealing"
    ],
    applicationsDetail: [
      { title: "1. RO Pre-Treatment & Potable Water", desc: "Houses cartridge elements protecting high-pressure RO pumps and membranes." },
      { title: "2. Industrial & Chemical Process Streams", desc: "Clarifying process water, acids, alkalis, food liquids, and chemical reagents." },
      { title: "3. Wastewater & Cooling Water", desc: "Multi-bag housings for high flow rates in industrial cooling loops and ETP polishers." }
    ],
    technicalParams: [
      { property: "Housing Vessel Type", value: "Cartridge Housing / Bag Filter Housing" },
      { property: "Vessel Construction", value: "SS304 / SS316L / Polypropylene / FRP" },
      { property: "Element Capacity", value: "Single Element / Multi-Element (Up to 24+ Cartridges / Bags)" },
      { property: "Cartridge / Bag Lengths", value: "10\" / 20\" / 30\" / 40\" Cartridges | Size 1 / Size 2 Bags" },
      { property: "Operating Pressure Rating", value: "Standard 10 Bar (150 PSI) / Custom High Pressure" },
      { property: "Seal O-Rings", value: "EPDM / Silicone / Viton / PTFE" }
    ],
    positioningNote: "Dynamic Carbon Housing Filters — Secure filtration. Easy maintenance. Reliable protection for treatment systems.",
    disclaimer: "Note: Select vessel material grade (SS304 vs SS316L vs PP) based on fluid corrosiveness and operating temperature."
  },
  {
    id: "pp-filter-cartridges",
    packaging: "Required Quantity",
    category: "Industrial Filtration & Accessories",
    name: "PP Filter Cartridges",
    subtitle: "Fine Sediment Filtration for Water & Process Applications",
    description: "Polypropylene (PP) Filter Cartridges are depth-filtration elements designed to remove suspended particles, sediment, rust, silt, and fine contaminants from water and process fluids. Widely used as a pre-filtration and polishing stage upstream of RO membranes.",
    tags: ["Meltblown PP", "Chemical Resistant", "Pleated Cartridge", "Pre-filtration"],
    image: "./assets/pp-filter-cartridges.png",
    advantages: [
      "100% pure thermal bonded polypropylene construction with zero binders or resins",
      "Exceptional dirt-holding capacity with graded density depth filtration structure",
      "Broad chemical compatibility with acids, alkalis, and industrial process fluids",
      "Essential pre-RO protection extending expensive reverse osmosis membrane life",
      "Available in Melt-Blown PP (depth sediment) and Pleated PP (high surface area)",
      "Available in 0.5 to 100 micron ratings across 10\", 20\", 30\", and 40\" lengths"
    ],
    ppTypes: [
      { name: "Melt-Blown PP Cartridges", desc: "Graded density micro-fiber matrix for high depth sediment trapping." },
      { name: "Pleated PP Cartridges", desc: "High surface area pleated design for maximum flow rate and reusable cleaning." }
    ],
    applicationsDetail: [
      { title: "1. RO System Pre-Treatment", desc: "Traps fine silt, rust, and suspended particles immediately before high-pressure RO pumps." },
      { title: "2. Drinking Water Polishing", desc: "Point-of-use and commercial filtration for clear, sediment-free drinking water." },
      { title: "3. Industrial Process Fluids", desc: "Filtration of process water, chemical reagents, food & beverage, and pharmaceuticals." }
    ],
    technicalParams: [
      { property: "Filter Material", value: "100% Polypropylene (FDA Compliant)" },
      { property: "Cartridge Construction", value: "Melt-Blown Microfiber / Pleated Sheet" },
      { property: "Micron Rating Options", value: "0.5 / 1 / 5 / 10 / 20 / 50 / 100 Micron" },
      { property: "Cartridge Lengths", value: "10\" / 20\" / 30\" / 40\"" },
      { property: "Outer Diameter Options", value: "Standard 2.5\" / Big Blue 4.5\"" },
      { property: "End Cap Configurations", value: "DOE (Double Open End) / SOE (222/226 O-Ring with Fin/Flat)" },
      { property: "Max Operating Temp", value: "60°C – 80°C (model dependent)" }
    ],
    positioningNote: "Dynamic Carbon PP Filter Cartridges — Fine sediment removal. High dirt holding. Reliable RO protection.",
    disclaimer: "Note: Replace cartridges when differential pressure (ΔP) reaches 1.5 – 2.0 Bar (20–30 PSI)."
  },
  {
    id: "activated-carbon-tanks",
    packaging: "Required items",
    category: "Industrial Filtration & Accessories",
    name: "Activated Carbon Tanks",
    subtitle: "Efficient Carbon-Based Water Purification Systems",
    description: "Activated Carbon Tanks are filtration vessels specifically designed to contain granular activated carbon and provide controlled contact between water and the carbon media. As water passes through the carbon bed, dissolved organic compounds, chlorine, taste, odor, and color are reduced through adsorption.",
    tags: ["Adsorption Column", "Fixed Bed", "Decolorization", "Chlorine Removal"],
    image: "./assets/activated-carbon-tanks.png",
    advantages: [
      "Engineered specifically for optimal GAC fluidization and contact efficiency",
      "Reduces chlorine, chloramines, VOCs, taste, odor, and organic color",
      "Available in FRP, composite, 304/316 stainless steel, and carbon steel linings",
      "Manual multiport valves or automatic control valve backwashing arrangements",
      "Essential pre-treatment for RO systems protecting membranes from oxidation",
      "Suitable for continuous liquid-phase filtration in industrial and municipal plants"
    ],
    treatmentSequence: [
      "1. Raw Water Inlet",
      "2. Top Distribution Hub",
      "3. Granular Activated Carbon Bed Adsorption",
      "4. Bottom Underdrain Collection",
      "5. Purified Water Outlet"
    ],
    applicationsDetail: [
      { title: "1. Chlorine & Organics Removal", desc: "Dechlorination and TOC reduction upstream of RO membranes and boiler feed." },
      { title: "2. Taste, Odor & Color Decolorization", desc: "Purification of municipal water, food & beverage syrups, and process streams." },
      { title: "3. Wastewater Polishing & Reuse", desc: "Tertiary polishing of industrial ETP effluent for zero liquid discharge (ZLD)." }
    ],
    technicalParams: [
      { property: "Vessel Material Options", value: "FRP / Composite / SS304 / SS316 / Carbon Steel" },
      { property: "Vessel Orientation", value: "Vertical / Horizontal" },
      { property: "Underdrain System", value: "Hub & Laterals / Header Lateral / Screen Distributor" },
      { property: "Backwash Control", value: "Manual Multiport Valve / Automatic Solenoid Valve" },
      { property: "Recommended Carbon Grade", value: "Coconut Shell GAC / Coal-Based GAC (8x30 / 12x40 mesh)" },
      { property: "Carbon Surface Area", value: "Approx. 600–1300+ m²/g" },
      { property: "Iodine Adsorption Range", value: "500–1200+ mg/g" },
      { property: "Carbon Hardness", value: "≥ 85–95%" }
    ],
    positioningNote: "Dynamic Carbon Activated Carbon Tanks — Controlled contact. High adsorption efficiency. Reliable water purification.",
    disclaimer: "Note: Bed depth and Empty Bed Contact Time (EBCT typical 5–10 mins) depend on target contaminant loading."
  },
  {
    id: "dosing-system",
    packaging: "Required items",
    category: "Industrial Filtration & Accessories",
    name: "Dosing System",
    subtitle: "Precise Chemical Dosing for Water & Wastewater Treatment",
    description: "Dosing Systems are engineered systems used to accurately inject chemicals into water or process streams at controlled flow rates. Chemical dosing is essential for pH correction, coagulation, disinfection, antiscalant dosing, oxidation, and corrosion control.",
    tags: ["Chemical Dosing", "Metering Pump", "Antiscalant System", "pH Control"],
    image: "./assets/dosing-system.png",
    advantages: [
      "Precise digital metering pumps providing accurate chemical injection",
      "Chemical-resistant PE/PP/FRP storage tanks and PVDF/PTFE pump heads",
      "Antiscalant dosing upstream of RO membranes preventing inorganic scaling",
      "Chlorination and disinfectant dosing for water sterilization",
      "pH correction dosing (acid/alkali) with integrated pH/ORP sensors and PLC control",
      "Coagulant dosing facilitating rapid flocculation in clarifiers and media filters"
    ],
    applicationsDetail: [
      { title: "1. Antiscalant Dosing for RO", desc: "Injects anti-scalant chemistry into RO feed water to prevent calcium/sulfate fouling." },
      { title: "2. Chlorine & Disinfection", desc: "Controlled NaOCl dosing for microbial control in cooling towers and drinking water." },
      { title: "3. pH Adjustment & Coagulation", desc: "Acid/alkali injection for neutral pH and alum/polyelectrolyte dosing for ETP clarifiers." }
    ],
    technicalParams: [
      { property: "System Type", value: "Chemical Dosing Skid / Automated Metering Unit" },
      { property: "Metering Pump Type", value: "Solenoid Diaphragm / Motorized Plunger / Peristaltic" },
      { property: "Dosing Tank Material", value: "Linear High-Density PE / PP / FRP" },
      { property: "Wetted Pump Head Material", value: "Polypropylene / PVDF / Stainless Steel 316" },
      { property: "Diaphragm Material", value: "100% PTFE (Teflon)" },
      { property: "Control Options", value: "Manual Stroke Adjustment / 4-20mA Pulse / Digital PLC" },
      { property: "Optional Sensors", value: "Low Level Float Switch / pH Controller / Flow Switch" }
    ],
    positioningNote: "Dynamic Carbon Dosing Systems — Accurate dosing. Controlled chemistry. Reliable treatment performance.",
    disclaimer: "Note: Select dosing pump capacity and chemical compatibility based on peak water flow and chemical dosage PPM."
  },

  // --- Air & Gas Purification Solution ---
  {
    id: "gas-phase-activated-carbon",
    packaging: "Required items",
    category: "Air & Gas Purification Solution",
    name: "Gas Phase Activated Carbon",
    subtitle: "Advanced Adsorption for Air & Gas Purification",
    description: "Gas Phase Activated Carbon is specially selected or engineered activated carbon used to remove contaminants from air and gas streams through adsorption. Selected based on pore structure, vapor adsorption capacity, CTC value, and low air pressure drop across fixed beds.",
    tags: ["Gas Phase", "Pelletized Carbon", "High CTC Value", "Vapor Adsorption"],
    image: "./assets/gas-phase-activated-carbon.png",
    advantages: [
      "High CTC (Carbon Tetrachloride) adsorption value for superior vapor-phase capacity",
      "High internal surface area (700–1500+ m²/g) engineered for gas molecular trapping",
      "Available in 3mm/4mm extrudate pellets and coarse granules for low pressure drop",
      "Effective removal of VOCs, solvent vapors, industrial odors, and process gases",
      "High mechanical hardness (≥ 90%) preventing dust formation under high airflow",
      "Suitable for industrial fixed-bed adsorbers, HVAC banks, and exhaust scrubbers"
    ],
    applicationsDetail: [
      { title: "1. VOC Removal & Solvent Recovery", desc: "Adsorbs volatile organic solvents, hydrocarbons, and industrial exhaust vapors." },
      { title: "2. Odor Control Systems", desc: "Treats H2S, mercaptans, organic odors in sewage plants and chemical processing." },
      { title: "3. Process Gas & Air Purification", desc: "Biogas purification, natural gas treatment, cleanroom HVAC, and industrial ventilation." }
    ],
    technicalParams: [
      { property: "Raw Material Precursor", value: "Coconut Shell / Coal / Wood" },
      { property: "Physical Appearance", value: "Black Extruded Pellets (3mm, 4mm) / Granular" },
      { property: "Moisture Content", value: "Typically ≤ 5–10%" },
      { property: "Mechanical Hardness", value: "Typically ≥ 90%" },
      { property: "Iodine Adsorption", value: "700–1200+ mg/g" },
      { property: "Surface Area", value: "700–1500+ m²/g" },
      { property: "Bulk Density", value: "Approx. 0.40–0.60 g/cc" },
      { property: "CTC Adsorption", value: "High Grade (≥ 50–70%+)" }
    ],
    positioningNote: "Dynamic Carbon Gas Phase Activated Carbon — High-capacity vapor adsorption for cleaner air and purified industrial gases.",
    disclaimer: "Note: Selection depends on gas temperature, relative humidity (< 70% optimal), and linear superficial velocity."
  },
  {
    id: "odor-control-systems",
    packaging: "Required items",
    category: "Air & Gas Purification Solution",
    name: "Odor Control Systems",
    subtitle: "Advanced Odor Treatment for Wastewater & Industrial Facilities",
    description: "Dynamic Carbon Odor Control Systems are engineered treatment systems designed to capture and eliminate unpleasant, corrosive, and toxic odor-causing compounds from air and exhaust streams. Utilizing virgin GAC, impregnated carbon, or multi-stage filtration vessels.",
    tags: ["STP Odor Control", "H2S Scrubber", "Air Scrubbing", "Nuisance Odor"],
    image: "./assets/odor-control-systems.png",
    advantages: [
      "High removal efficiency for Hydrogen Sulfide (H2S), mercaptans, ammonia, and VOCs",
      "Combines physical GAC adsorption with chemical impregnated carbon chemisorption",
      "Heavy-duty corrosion-resistant FRP or Polypropylene vessel construction",
      "Modular system design with integrated centrifugal exhaust fan and ducting",
      "Low maintenance with zero chemical liquid hazardous waste generation",
      "Ideal for municipal sewage treatment plants (STP), ETP sumps, and food processing"
    ],
    targetContaminants: ["Hydrogen Sulfide (H2S)", "Sulfur Compounds / Mercaptans", "Ammonia (NH3)", "Volatile Organic Compounds (VOCs)", "Organic Nuisance Odors", "Solvent Vapors"],
    applicationsDetail: [
      { title: "1. Municipal Wastewater (STP)", desc: "Headworks, screening areas, equalization tanks, sludge dewatering, and pumping stations." },
      { title: "2. Industrial & Chemical Plants", desc: "Chemical synthesis exhaust, food processing, rendering, waste handling, and pharma." }
    ],
    technicalParams: [
      { property: "System Type", value: "Dry Bed Activated Carbon Odor Control Vessel" },
      { property: "Carbon Media Type", value: "Virgin GAC / H2S Impregnated Pelletized Carbon" },
      { property: "Vessel Material", value: "FRP / Polypropylene / Stainless Steel" },
      { property: "Empty Bed Contact Time (EBCT)", value: "Typically 1.5 to 4.0 seconds" },
      { property: "Carbon Surface Area", value: "Approx. 700–1500+ m²/g" },
      { property: "Carbon Hardness", value: "≥ 90%" },
      { property: "Blower Fan", value: "FRP Anti-Corrosive Centrifugal Fan with VFD" }
    ],
    positioningNote: "Dynamic Carbon Odor Control Systems — Capture the source. Control the odor. Improve the surrounding environment.",
    disclaimer: "Note: Custom sized based on CFM airflow rate, H2S PPM concentration, and target media replacement life."
  },
  {
    id: "voc-removal-carbon",
    packaging: "Required items",
    category: "Air & Gas Purification Solution",
    name: "VOC Removal Carbon",
    subtitle: "High-Performance Adsorption Media for Volatile Organic Compounds",
    description: "VOC Removal Carbon is activated carbon specifically selected for the high-efficiency adsorption of Volatile Organic Compounds (VOCs) from air and industrial gas streams. Originating from solvents, fuels, paints, coatings, and chemical process emissions.",
    tags: ["VOC Removal", "Solvent Recovery", "Emissions Control", "Air Abatement"],
    image: "./assets/voc-removal-carbon.png",
    advantages: [
      "Macroporous and mesoporous surface area (800–1500+ m²/g) optimized for organic solvent vapors",
      "High VOC adsorption capacity for benzene, toluene, xylene, ethanol, and chlorinated solvents",
      "High mechanical hardness (≥ 90%) suitable for high-flow fixed bed exhaust systems",
      "Available in 3mm/4mm extrudate pellets and granular forms for low pressure drop",
      "Enables environmental compliance with strict industrial VOC air emission standards",
      "Suitable for solvent recovery systems and non-regenerative exhaust abatement beds"
    ],
    treatmentSequence: [
      "1. Contaminated VOC Air Inlet",
      "2. Particulate Pre-Filter Stage",
      "3. VOC Carbon Fixed Bed Adsorption",
      "4. Purified Clean Air Outlet"
    ],
    applicationsDetail: [
      { title: "1. Solvent Vapor & Paint Operations", desc: "Paint booths, coating lines, solvent recovery, printing, and laminating exhaust." },
      { title: "2. Chemical & Pharma Manufacturing", desc: "Chemical reaction vessel vents, solvent storage tank breathing, and API synthesis." },
      { title: "3. Industrial Ventilation", desc: "Petrochemical exhaust, electronics manufacturing, and industrial workroom air scrubbing." }
    ],
    technicalParams: [
      { property: "Base Precursor", value: "Coconut Shell / Coal / Specialty Carbon" },
      { property: "Form", value: "Black Extruded Pellets (3mm / 4mm) / Granular" },
      { property: "Surface Area", value: "Approx. 800–1500+ m²/g" },
      { property: "Mechanical Hardness", value: "Typically ≥ 90%" },
      { property: "Iodine Adsorption", value: "Typically 500–1200+ mg/g" },
      { property: "Bulk Density", value: "Approx. 0.40–0.60 g/cc" },
      { property: "CTC Value", value: "High Grade (≥ 60–80%)" }
    ],
    positioningNote: "Dynamic Carbon VOC Removal Carbon — High adsorption capacity. Targeted VOC control. Cleaner industrial air.",
    disclaimer: "Note: VOC adsorption capacity is contaminant-specific. Operating temperature should be kept below 50°C."
  },
  {
    id: "air-filtration-systems",
    packaging: "Required items",
    category: "Air & Gas Purification Solution",
    name: "Air Filtration Systems",
    subtitle: "Engineered Air Purification for Industrial & Commercial Applications",
    description: "Dynamic Carbon Air Filtration Systems are engineered solutions designed to remove particulate matter, odors, VOCs, and gaseous contaminants from air streams. Combining pre-filters, HEPA filters, activated carbon, impregnated media, fans, and automated controls into an integrated unit.",
    tags: ["Air Filtration", "HEPA & Carbon", "Cleanroom Air", "Industrial Exhaust"],
    image: "./assets/air-filtration-systems.png",
    advantages: [
      "Multi-stage integrated purification combining particulate filtration and gas-phase carbon adsorption",
      "Removes fine dust (PM2.5/PM10), volatile organic compounds (VOCs), odors, and acid gases",
      "Available with HEPA filters (99.97% @ 0.3 micron) for sterile cleanroom and hospital air",
      "Heavy-duty housing in FRP, SS304, PP, or Galvanized Iron for long service life",
      "Integrated centrifugal fan with Variable Frequency Drive (VFD) for constant airflow",
      "Automatic differential pressure monitoring alert system for filter changeouts"
    ],
    treatmentSequence: [
      "1. Contaminated Air Stream",
      "2. Coarse Pre-Filter Stage",
      "3. Fine Particulate / HEPA Filter",
      "4. Deep-Bed Gas Phase Carbon Adsorption",
      "5. Clean Air Exhaust Blower"
    ],
    applicationsDetail: [
      { title: "1. Industrial Air & Exhaust Scrubbing", desc: "Chemical plants, pharma cleanrooms, food processing, electronics, oil & gas, waste handling." },
      { title: "2. Facility Odor & VOC Control", desc: "STP pumping stations, solvent operations, paint booths, and industrial ventilation." },
      { title: "3. Commercial & Institutional Air", desc: "Hospitals, laboratories, commercial complexes, and specialized indoor environments." }
    ],
    technicalParams: [
      { property: "System Configuration", value: "Multi-Stage Modular Air Filtration Skid / Unit" },
      { property: "Pre-Filter Stage", value: "Coarse Synthetic / PP Mesh (G4 / MERV 8)" },
      { property: "Fine Filter Stage", value: "HEPA Filter (H13 99.97% @ 0.3µm) / Pocket Filter" },
      { property: "Gas Adsorption Stage", value: "Deep Bed Virgin GAC / Impregnated Carbon Pellets" },
      { property: "Housing Construction", value: "FRP / Stainless Steel / PP / Heavy GI Powder Coated" },
      { property: "Blower / Fan", value: "Direct-Drive Centrifugal Fan with VFD Speed Control" },
      { property: "System Controls", value: "Manual Starter / Auto PLC Panel with ΔP Gauges" }
    ],
    positioningNote: "Dynamic Carbon Air Filtration Systems — Cleaner air. Controlled emissions. Engineered adsorption and filtration solutions.",
    disclaimer: "Note: Custom engineered according to air volumetric flow rate (CFM/m³/hr) and target pollutant analysis."
  }
];

export const applications = [
  ["Water Treatment", "Activated carbon and filtration media for drinking water and process purification.", ["Drinking Water", "RO Pretreatment", "Desalination", "Boiler Feed"]],
  ["Wastewater Treatment", "Media & equipment options for industrial ETP and municipal STP wastewater management.", ["STP", "ETP", "Process Water", "Slurry Dewatering"]],
  ["Air & Gas Purification", "Vapor-phase carbon, odor scrubbers, and VOC removal systems for industrial air treatment.", ["VOC Removal", "STP Odor", "Gas Phase", "Solvent Recovery"]],
  ["Industrial Filtration", "Bag filters, housings, cartridges, and pressure vessels for process fluid clarification.", ["Process Stream", "Utilities", "Fine Particulate", "Chemical Dosing"]],
  ["Gold Recovery", "High-hardness coconut shell activated carbon engineered for CIP/CIL gold extraction.", ["Mining", "CIP / CIL", "Gold Adsorption", "Bulk Supply"]],
  ["Food & Beverage", "Food-grade activated carbon and liquid filtration media for syrup, beverage, and water purification.", ["Food Grade", "Decolorization", "Water Softening", "Utilities"]],
  ["Pharmaceutical", "Ultra-pure carbon media and sterile cartridge filter housings for regulated process streams.", ["Sterile Water", "Pyrogen Removal", "Process Filtration", "High Purity"]],
  ["Chemical Process", "Specialty chemical-resistant filtration cartridges, dosing units, and carbon adsorbers.", ["Chemical Dosing", "Corrosion Resistant", "Effluent Treatment", "Catalytic Beds"]]
];

export const faqs = [
  ["What activated carbon categories do you supply?", "Dynamic Carmons supplies 5 major activated carbon types: Granular Activated Carbon, Coconut Shell Activated Carbon, Coal-Based Activated Carbon, Powdered Activated Carbon, and Impregnated Activated Carbon."],
  ["What filtration media products are available?", "Our filtration media range includes Silica Sand, Anthracite, Pebbles, Gravel, Manganese Sand, and Filter Sand for multi-layer and pressure filter beds."],
  ["Do you supply water treatment components and pumps?", "Yes, we supply RO Membranes, Pressure Vessels, Cartridge Filter and Housing, FRP Vessels, Water Filtration Systems, as well as RO High Pressure Pumps, Dewatering Pumps, Multistage Pumps, and Booster Pumps."],
  ["What industrial filtration and air purification products do you offer?", "We supply Industrial Filtration products (Bag Filters, Housing Filters, PP Filter Cartridges, Activated Carbon Tanks, Dosing Systems) and Air & Gas Purification Solutions (Gas Phase Activated Carbon, Odor Control Systems, VOC Removal Carbon, Air Filtration Systems)."],
  ["What quantity can I order?", "We accommodate orders from trial bags to multi-ton bulk container shipments. Share your quantity, application, and location for a custom quote."],
  ["Do you provide technical data sheets (TDS)?", "Technical data sheets and certificates of analysis are accessible after approval by our technical team."],
  ["How do I request a quotation?", "Select any product on the page or use our Quotation Request form to submit your requirement for immediate sales team evaluation."]
];

export const resources = [
  { title: "Dynamic Carbons Product Catalogue", type: "Catalogue", status: "Pending admin upload", approved: false },
  { title: "Activated Carbon Technical Specifications", type: "TDS", status: "Pending admin upload", approved: false },
  { title: "Filtration Media Application Manual", type: "Guide", status: "Pending admin upload", approved: false },
  { title: "Safety Data Sheet (SDS/MSDS)", type: "Safety", status: "Pending admin upload", approved: false }
];

export const pipelineStages = ["New Lead", "Qualified", "Technical Review", "Quotation", "Negotiation", "Converted"];

export const automationChannels = [
  { name: "Email Automation", status: "Mock interface", queue: 18 },
  { name: "WhatsApp Automation", status: "Mock interface", queue: 11 },
  { name: "AI Voice Calling", status: "Architecture stub", queue: 5 },
  { name: "Social Publishing", status: "Mock calendar", queue: 9 },
  { name: "Ads Assistant", status: "Campaign planner", queue: 4 },
  { name: "RAG Knowledge Base", status: "Approved-content only", queue: 7 }
];
