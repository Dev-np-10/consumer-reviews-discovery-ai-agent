export interface ProductOpportunity {
  id: string;
  title: string;
  tagline: string;
  targetCategory: string;
  targetCities: string;
  expectedRepeatUplift: string; // e.g. "+8.4%"
  disintermediationReduction: string; // e.g. "-38%"
  implementationComplexity: 'Low' | 'Medium' | 'High';
  timeToImpactWeeks: number;
  problemStatement: string;
  consumerInsight: string;
  proposedSolution: {
    coreFeature: string;
    customerWorkflow: string[];
    partnerIncentive: string;
    trustEnabler: string;
  };
  metricsToTrack: string[];
  sampleCustomerQuote: {
    quote: string;
    attribution: string;
  };
}

export const productOpportunities: ProductOpportunity[] = [
  {
    id: "OPP-001",
    title: "Preferred Pro Squad & Dedicated Rebook Lock",
    tagline: "Directly solves the #1 churn driver in personal care and maintenance by enabling seamless customer-stylist bonding on-platform.",
    targetCategory: "Salon for Women, Men's Grooming, Electrician & Plumber",
    targetCities: "Bengaluru, Mumbai, Delhi NCR, Hyderabad",
    expectedRepeatUplift: "+8.6%",
    disintermediationReduction: "-42%",
    implementationComplexity: "Medium",
    timeToImpactWeeks: 6,
    problemStatement: "Customers experience high anxiety over technician skill variance. When they discover an exceptional 5-star professional, the dispatch algorithm randomizes the next appointment. To regain predictability, customers and technicians exchange WhatsApp numbers, causing massive off-platform leakage.",
    consumerInsight: "Personal services require intimate physical trust inside homes. Once trust is established with an individual service provider, the platform becomes an obstacle unless it facilitates that exact human relationship.",
    proposedSolution: {
      coreFeature: "1-Click 'Rebook Preferred Pro' button on home screen and post-service confirmation. Dynamic calendar matching locks the technician's upcoming schedule.",
      customerWorkflow: [
        "Customer rates service 5-stars -> Prompted: 'Add Sunita to your Preferred Squad?'",
        "At day 21, automated nudge: 'Sunita is in your neighborhood this Saturday at 10 AM. Reserve your slot?'",
        "Booking is confirmed with priority dispatch and guaranteed pro arrival."
      ],
      partnerIncentive: "Technicians receive lower platform commission (reduced from 22% to 12%) for all bookings generated through customer 'Preferred' re-bookings, making on-platform retention far more lucrative than illegal cash jobs.",
      trustEnabler: "Full ₹10,000 in-home liability protection, digital invoicing, and cashless UPI payment remain active only on-platform."
    },
    metricsToTrack: [
      "90-day repeat booking rate of 'Squad-enabled' users vs control",
      "Off-platform phone number exchange flagged in chat/calls",
      "Average Net Promoter Score (NPS) for preferred vs randomized bookings",
      "Technician 30-day retention and platform earnings"
    ],
    sampleCustomerQuote: {
      quote: "By pure luck, I got beautician Kavitha for the 3rd time in Hebbal. She remembers my skin sensitivity. The only problem is UC's booking algorithm doesn't allow me to directly choose Kavitha. If I can't book her on the app, I will just call her directly.",
      attribution: "Verified Review · Bengaluru (Reddit r/bangalore)"
    }
  },
  {
    id: "OPP-002",
    title: "Digital Parts Locker & OEM Price Transparency Escrow",
    tagline: "Eradicates the 'surprise billing trap' in AC and appliance repair through standardized catalog prices and digital pre-approval.",
    targetCategory: "AC & Appliance Repair, Water Purifier (RO)",
    targetCities: "Delhi NCR, Bengaluru, Mumbai, Chennai",
    expectedRepeatUplift: "+9.4%",
    disintermediationReduction: "-51%",
    implementationComplexity: "Medium",
    timeToImpactWeeks: 8,
    problemStatement: "53% of AC churn is caused by post-inspection price inflation (technicians quoting ₹2,500+ for capacitors, gas top-ups, or PCB relays after quoting ₹599 for basic service). Customers feel cornered and mistrust the platform.",
    consumerInsight: "Indian homeowners understand that mechanical parts fail, but they despise asymmetrical information where a technician exploits urgency during heatwaves to inflate charges arbitrarily.",
    proposedSolution: {
      coreFeature: "In-App Digital Parts Locker with barcode scanning, OEM price guarantee, and customer photo/video verification before work begins.",
      customerWorkflow: [
        "Technician identifies faulty part (e.g. 50uF dual capacitor).",
        "Technician scans the genuine sealed UC/OEM barcode package using the Partner App.",
        "Customer's phone rings with an interactive authorization screen: photo of worn part vs new part, exact MRP (₹780), and 90-day warranty tag.",
        "Customer taps 'Approve & Pay into Warranty Escrow'. Work is performed with zero cash friction."
      ],
      partnerIncentive: "Technicians receive fixed, fair installation labor fees and zero penalty for transparent parts logging.",
      trustEnabler: "90-Day Unconditional Parts & Cooling Guarantee backed by automated free re-inspection if cooling drops."
    },
    metricsToTrack: [
      "Customer quote dispute and complaint rate (-65% target)",
      "90-day repeat service booking for appliance repairs",
      "Adherence to in-app parts catalog barcode scans",
      "First-time appliance repair customer NPS uplift"
    ],
    sampleCustomerQuote: {
      quote: "Booked standard AC foam jet for ₹599. Technician pushed for ₹2,800 gas top-up plus ₹600 valve repair not listed on the initial quote. I have zero trust in the upfront app estimates now.",
      attribution: "Verified Review · Bengaluru (Reddit r/bangalore)"
    }
  },
  {
    id: "OPP-003",
    title: "Predictive Seasonal Maintenance Pass & Automated Care Calendar",
    tagline: "Transforms episodic panic bookings into high-retention quarterly household subscriptions.",
    targetCategory: "Deep Home Cleaning, AC Repair, Water Purifier (RO)",
    targetCities: "Delhi NCR, Mumbai, Bengaluru, Hyderabad, Pune, Chennai",
    expectedRepeatUplift: "+12.1%",
    disintermediationReduction: "-28%",
    implementationComplexity: "Low",
    timeToImpactWeeks: 4,
    problemStatement: "Deep cleaning and AC servicing have abysmal natural 90-day repeat rates (22-28%) because customers perceive them as annual festival chores or summer emergency rescues rather than ongoing hygiene investments.",
    consumerInsight: "Urban dual-income households procrastinate home maintenance until visible damage or health risks occur (black mold in monsoons, foul AC smell, festive panic). They want the platform to manage the mental checklist.",
    proposedSolution: {
      coreFeature: "Quarterly 'Seasonal Home Pass' synced with local metro climatic triggers (Pre-Summer AC Tune-up -> Monsoon Anti-Mold -> Pre-Diwali Deep Clean -> Winter Geyser/RO Health).",
      customerWorkflow: [
        "Upon completing any cleaning or AC service, customer is enrolled in the Smart Home Calendar.",
        "At Day 60, customer receives a personalized predictive briefing: 'Mumbai monsoon starts in 3 weeks. Your wardrobe mold defense is ready. Use your ₹400 seasonal pass credit before Day 90.'",
        "1-click calendar reservation locks in slots before festive rush surges."
      ],
      partnerIncentive: "Guaranteed off-peak booking volume for service professionals during typically dry months (July, August, January).",
      trustEnabler: "Rollover credits and free cancellation up to 2 hours before scheduled slot."
    },
    metricsToTrack: [
      "90-day multi-category cross-booking rate (+15% target)",
      "Redemption rate of expiring seasonal credits",
      "Off-peak partner utilization rate"
    ],
    sampleCustomerQuote: {
      quote: "In Mumbai monsoons, black mold grows on walls within 2 weeks. UC anti-fungal clean worked wonders, but once monsoon ended, I had no reason to book them again. Unless they offer seasonal plans, I only book once a year.",
      attribution: "Verified Review · Mumbai (Reddit r/mumbai)"
    }
  },
  {
    id: "OPP-004",
    title: "Household Asset Digital Passport & Health Tracker",
    tagline: "Provides homeowners with a unified digital ledger of all home appliances, warranties, and maintenance milestones.",
    targetCategory: "AC & Appliance Repair, Water Purifier (RO), Electrician & Plumber",
    targetCities: "All Metros",
    expectedRepeatUplift: "+7.9%",
    disintermediationReduction: "-31%",
    implementationComplexity: "Medium",
    timeToImpactWeeks: 7,
    problemStatement: "Homeowners have no record of when their AC gas was last refilled, what water TDS was measured 6 months ago, or when the geyser anode rod was inspected. This lack of visibility delays repeat maintenance.",
    consumerInsight: "Consumers value organized records. Similar to how car service apps log odometer readings and engine oil health, home appliances require preventive health telemetry.",
    proposedSolution: {
      coreFeature: "Dedicated 'Home Asset Passport' tab in the Urban Company app that tracks every appliance's make, age, service history, filter lifespan, and warranty countdown.",
      customerWorkflow: [
        "During any service visit, technician records appliance model, serial number, and operating parameters (e.g. Inflow TDS: 460 PPM, Outflow TDS: 38 PPM, AC delta T: 14°C).",
        "App generates an Asset Health Score (e.g. 'Living Room Daikin 1.5T: 92% Health - Next Filter Clean in 75 Days').",
        "Proactive notification when filter life or refrigerant pressure is expected to dip below threshold."
      ],
      partnerIncentive: "Standardized diagnostics save technicians 15 minutes of investigation during subsequent visits.",
      trustEnabler: "Exportable 'Appliance Health Report' valuable for rental handovers or home resale."
    },
    metricsToTrack: [
      "Adoption rate of Home Asset Passport feature",
      "Repeat maintenance frequency per registered appliance",
      "Reduction in catastrophic appliance replacement incidents"
    ],
    sampleCustomerQuote: {
      quote: "The tech brought a digital TDS tester, showed incoming water at 480 PPM and 38 PPM post-service. Impressed that they track filter health, but wish they notified me automatically when the cartridge was due.",
      attribution: "Verified Review · Hyderabad (MouthShut)"
    }
  },
  {
    id: "OPP-005",
    title: "Instant 2-Hour Rework Escrow & Zero-Friction Quality Guarantee",
    tagline: "Rescues dissatisfied first-time users by eliminating customer support bureaucracy and offering automated same-day rework.",
    targetCategory: "Deep Home Cleaning, Salon for Women, AC Repair",
    targetCities: "All Metros",
    expectedRepeatUplift: "+6.8%",
    disintermediationReduction: "-22%",
    implementationComplexity: "Low",
    timeToImpactWeeks: 3,
    problemStatement: "When a service is rushed or substandard (e.g. greasy kitchen chimney missed, uneven haircut, leaking AC drainage), customer support takes 5-11 days of automated chatbot back-and-forth, resulting in 100% customer churn.",
    consumerInsight: "Dissatisfied customers don't want a ₹100 apology wallet coupon; they want the promised job completed properly without being forced to plead with customer support.",
    proposedSolution: {
      coreFeature: "1-Click 'Instant Quality Rework' available on order completion screen for 48 hours. Photo upload triggers automated priority slot dispatch within 2 hours.",
      customerWorkflow: [
        "Customer notices missed bathroom limescale -> Taps 'Rework Request' -> Snaps photo.",
        "AI computer vision / fast validation flags valid rework -> Priority dispatch assigns a Senior Quality Auditor technician for the same afternoon.",
        "Technician re-cleans affected area at zero cost.",
        "Final payment release is unlocked only after customer confirms satisfaction."
      ],
      partnerIncentive: "Partners who complete rework promptly with 5-star resolution have their quality penalty canceled.",
      trustEnabler: "Guaranteed ₹5,000 instant escrow insurance for any accidental surface damage."
    },
    metricsToTrack: [
      "Turnaround time from complaint to rework completion (< 3 hours target)",
      "90-day retention of customers who received a successful rework (target > 40%)",
      "App store 1-star negative review reduction"
    ],
    sampleCustomerQuote: {
      quote: "Contracted team brought cheap chemicals and broke a bathroom shower glass. Spent 3 weeks arguing on customer support email. They offered a ₹500 app coupon for a ₹8,000 glass replacement. Unacceptable.",
      attribution: "Verified Review · Chennai (Google Play Store)"
    }
  },
  {
    id: "OPP-006",
    title: "UC Plus Household Shared Hub & Milestone Repeat Credits",
    tagline: "Unlocks multi-user household retention by sharing membership perks and introducing expiring quarterly maintenance credits.",
    targetCategory: "All Service Categories",
    targetCities: "Bengaluru, Mumbai, Delhi NCR, Hyderabad, Pune, Chennai",
    expectedRepeatUplift: "+14.2%",
    disintermediationReduction: "-36%",
    implementationComplexity: "Medium",
    timeToImpactWeeks: 5,
    problemStatement: "UC Plus membership is currently siloed to an individual's phone number. Spouses, roommates, or elderly parents frequently book outside the subscription or hire local unorganized workers.",
    consumerInsight: "Household decisions are collective. If a husband needs a haircut, the wife needs salon waxing, and the kitchen sink is leaking, a shared family wallet creates a formidable ecosystem lock-in.",
    proposedSolution: {
      coreFeature: "UC Plus Household Hub: Link up to 3 phone numbers to one primary membership with shared booking discounts and quarterly milestone credits.",
      customerWorkflow: [
        "Primary account holder invites spouse/partner via WhatsApp invite link.",
        "Family dashboard displays combined savings, upcoming scheduled appointments, and shared credit wallet.",
        "Every 90 days, family receives a ₹300 'Quarterly Home Care Bonus' that expires in 21 days if unutilized, gamifying timely repeat bookings."
      ],
      partnerIncentive: "Partners can bundle multiple family services in a single home visit, drastically cutting travel time and fuel costs.",
      trustEnabler: "Shared live safety tracking and pro ID verification visible to all family members."
    },
    metricsToTrack: [
      "Total household bookings per active UC Plus subscription",
      "90-day repeat rate across secondary family accounts",
      "Annual UC Plus subscription renewal rate"
    ],
    sampleCustomerQuote: {
      quote: "UC Plus paid for itself in 3 months of waxing appointments. But my husband still calls a local barber because he can't access my subscription discounts from his phone.",
      attribution: "Verified Review · Delhi NCR (Trustpilot)"
    }
  }
];
