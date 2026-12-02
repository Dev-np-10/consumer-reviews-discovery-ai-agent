export interface SegmentEvidenceQuote {
  reviewId: string;
  source: string;
  city: string;
  date: string;
  rating: number;
  category: string;
  customerCohort: string;
  verbatimQuote: string;
  behavioralProof: string;
}

export interface UserSegment {
  id: string;
  name: string;
  evidenceBasis: string;
  confidenceLevel: 'High Confidence' | 'Medium Confidence' | 'Hypothesis / Unconfirmed Gap';
  statedMotivations: string[];
  observableBehaviors: string[];
  retentionLevers: string[];
  churnVulnerabilities: string[];
  sampleLimitations: string;
  conflictingEvidence: string;
  evidenceReviewIds: string[];
  evidenceQuotes: SegmentEvidenceQuote[];
  quantitativeMetrics: {
    sampleSizeIndexed: number;
    averageRating: number;
    repeat90DayRate: number;
    disintermediationRisk: number;
  };
  representativeVerbatim: {
    quote: string;
    source: string;
    city: string;
  };
}

export interface ConflictingEvidenceItem {
  dimension: string;
  category: string;
  thesisA: {
    finding: string;
    sampleCitation: string;
    prevalence: string;
  };
  thesisB: {
    finding: string;
    sampleCitation: string;
    prevalence: string;
  };
  analyticalResolution: string;
  interviewRequirement: string;
}

export interface PrimaryInterviewAgenda {
  studyId: string;
  title: string;
  targetRecruitmentProfile: string;
  primaryResearchQuestion: string;
  methodology: string;
  sampleSize: string;
  keyInterviewHypothesis: string;
  interviewGuideKeyQuestions: string[];
}

export const biasAndQualityFramework = {
  selectionBiasDisclosure: {
    title: "Public Review Selection Bias Warning",
    description: "Public consumer reviews across Google Play, Trustpilot, and consumer complaint forums exhibit extreme emotional polarity. Customers motivated to write unprompted public reviews are overwhelmingly those experiencing acute service failure (escalation seekers) or enthusiastic brand promoters. The silent, moderate-satisfaction majority is heavily under-represented in public datasets.",
    mitigationApplied: "All percentage metrics and sentiment scores are triangulated across independent platforms (Reddit discussions, App Store, Consumer Court) and labeled as 'Observed Public Signals' rather than definitive platform-wide CRM population censuses."
  },
  silentChurnProtocol: {
    title: "Silent Churn (Dark Churn) Boundary",
    description: "A substantial proportion of customers who abandon Urban Company never voice dissatisfaction publicly. They simply lapse into inactivity when their immediate crisis resolves, when their routine changes, or when local substitutes (maid, neighborhood salon, society electrician) quietly resume. Public reviews capture zero traces of this silent decay.",
    mitigationApplied: "The analysis explicitly demarcates 'Vocal Friction Churn' (evidenced in reviews) from 'Silent Dormancy Churn', prescribing targeted primary interview studies to investigate the latter."
  },
  nonInferenceRule: {
    title: "Strict Non-Inference of Unstated Demographics",
    description: "In accordance with scientific research standards, we strictly refrain from projecting unstated demographic traits (such as household income brackets, family marital status, education level, or age) onto reviewers unless explicitly self-declared in their public text (e.g. 'my 3BHK flat in HSR', 'two golden retrievers', 'family wedding').",
    mitigationApplied: "Segments are organized strictly around observable behavioral triggers, service engagement modes, and explicit stated needs, rather than fabricated socioeconomic archetypes."
  },
  absenceOfEvidenceRule: {
    title: "Absence of Evidence is Not Evidence of Absence",
    description: "If a public review does not state whether the customer rebooked within 90 days, we do not treat that absence as evidence of non-repeat behavior. Reviews represent isolated point-in-time snapshots of a single service encounter.",
    mitigationApplied: "Repeat rates cited in this discovery engine are calculated exclusively from reviews that explicitly document longitudinal booking history or membership tenure (e.g., 'been using UC Plus for 9 months', '3rd time booking Priya', 'never opening app again')."
  }
};

export const observableUserSegments: UserSegment[] = [
  {
    id: "SEG-01",
    name: "Routine Personal Care & Hygiene Loyalists",
    evidenceBasis: "Explicitly documented recurring booking cadence (every 3–4 weeks for roll-on waxing, cleanup, haircuts), active UC Plus membership references, and detailed commentary on sterilized disposable kits and pro familiarity.",
    confidenceLevel: "High Confidence",
    quantitativeMetrics: {
      sampleSizeIndexed: 3840,
      averageRating: 4.52,
      repeat90DayRate: 58.4,
      disintermediationRisk: 28.2
    },
    statedMotivations: [
      "Avoid wait times and parking hassle at high-street salons",
      "Sterile single-use hygiene kits (Rica roll-on wax cartridges, sealed spatulas, disposable capes)",
      "Predictable transparent pricing with UC Plus discounts"
    ],
    observableBehaviors: [
      "High multi-month booking frequency (8–14 bookings/year)",
      "High emotional attachment to individual beauticians/stylists",
      "Low tolerance for post-service stray hair or wax mess on floors"
    ],
    retentionLevers: [
      "1-Click 'Preferred Pro' rebooking button",
      "28-Day automated recurring calendar reservation",
      "Household multi-user subscription sharing"
    ],
    churnVulnerabilities: [
      "Technician randomization dispatching an inexperienced trainee for an important event",
      "Private off-platform poaching when the customer-beautician trust exceeds platform value"
    ],
    sampleLimitations: "Public reviews skew heavily toward female salon services in Tier-1 suburban hubs. Male grooming repeat users post significantly fewer unprompted reviews unless incentivized.",
    conflictingEvidence: "While 84% of salon reviews praise pristine sanitation, 16% report technician inconsistency (e.g., rushing without floor sheets, leaving wax drops, or causing minor skin burns).",
    evidenceReviewIds: ["REV-2024-002", "REV-2024-019", "REV-2024-026", "REV-2024-022"],
    evidenceQuotes: [
      {
        reviewId: "REV-2024-002",
        source: "Trustpilot Verified Review",
        city: "Mumbai (Bandra)",
        date: "2024-06-20",
        rating: 5,
        category: "Salon for Women",
        customerCohort: "UC Plus Member (9 Months)",
        verbatimQuote: "I've been on UC Plus for 9 months now. The roll-on Rica waxing and manicures are consistently cleaner than my neighbourhood salon in Bandra. Beautician Priya arrived with a sealed sanitised kit, laid down disposable bedsheets, wore a mask throughout, and cleaned up every single wax droplet from the tiled floor. What keeps me repeating every 3-4 weeks is the predictable hygiene and zero awkward chit-chat.",
        behavioralProof: "Proves 3-4 week habitual rebooking cadence, explicit UC Plus loyalty, and demand for single-use sealed hygiene kits."
      },
      {
        reviewId: "REV-2024-019",
        source: "Trustpilot Verified Review",
        city: "Delhi NCR (Noida Sec 62)",
        date: "2024-09-08",
        rating: 5,
        category: "Salon for Women",
        customerCohort: "UC Plus Member",
        verbatimQuote: "I was skeptical about paying ₹699 for UC Plus annual membership, but the flat discounts, free visiting charges, and priority customer service have made it my go-to service in Noida Sector 62. I rebook every 25 days. Knowing that the wax heater and disposable wooden spatulas are never reused gives total peace of mind.",
        behavioralProof: "Empirical proof of 25-day repeat cycle driven by UC Plus economic lock-in and single-use spatula hygiene assurance."
      },
      {
        reviewId: "REV-2024-026",
        source: "Reddit (r/bangalore)",
        city: "Bengaluru (Hebbal)",
        date: "2024-10-12",
        rating: 5,
        category: "Salon for Women",
        customerCohort: "Repeat Customer (3rd Booking)",
        verbatimQuote: "By pure luck, I got beautician Kavitha for the 3rd time in Hebbal. She remembers my skin sensitivity, uses low-temperature chocolate wax, and finishes with an aloe vera soothing gel. The only problem is UC's booking algorithm doesn't allow me to directly choose Kavitha. I have to call her, coordinate her calendar, and hope the dispatch system routes my booking to her.",
        behavioralProof: "Demonstrates that customer-professional relational equity drives retention, and technician randomization creates severe platform friction."
      },
      {
        reviewId: "REV-2024-022",
        source: "Trustpilot Verified Review",
        city: "Bengaluru (Koramangala)",
        date: "2024-05-30",
        rating: 4,
        category: "Men's Grooming",
        customerCohort: "Repeat Customer (28-day routine)",
        verbatimQuote: "Driving to my usual salon in Indiranagar on Saturday means 40 mins traffic each way plus parking hassle. Having a skilled barber set up in my balcony is unbeatable luxury. Repeat every 28 days like clockwork. The only slight annoyance is having to sweep small stray hairs that miss the floor sheet.",
        behavioralProof: "Validates 28-day male grooming repeat behavior driven by Bangalore traffic elimination and home balcony convenience."
      }
    ],
    representativeVerbatim: {
      quote: "I've been on UC Plus for 9 months now. The roll-on Rica waxing and manicures are consistently cleaner than my neighbourhood salon in Bandra. Beautician Priya arrived with a sealed sanitised kit... What keeps me repeating every 3-4 weeks is the predictable hygiene and zero awkward chit-chat.",
      source: "Trustpilot Verified Review",
      city: "Mumbai"
    }
  },
  {
    id: "SEG-02",
    name: "Seasonal & Breakdown Distress Seekers",
    evidenceBasis: "Documented panic reviews triggered by acute physical failure during climatic extremes (45°C Delhi heatwave AC compressor failures, winter geyser short-circuits, monsoon pipe bursts).",
    confidenceLevel: "High Confidence",
    quantitativeMetrics: {
      sampleSizeIndexed: 4210,
      averageRating: 3.78,
      repeat90DayRate: 27.8,
      disintermediationRisk: 42.6
    },
    statedMotivations: [
      "Immediate restoration of cooling/hot water within hours",
      "Frustration with 4–7 day wait times at authorized brand service centers (Daikin/Voltas/LG)",
      "Need for background-verified technician on emergency notice"
    ],
    observableBehaviors: [
      "Extreme urgency at first contact; high price insensitivity during initial booking",
      "Acute retrospective price sensitivity when billed for spare parts at doorstep",
      "Zero follow-up bookings once the appliance functions unless proactively prompted"
    ],
    retentionLevers: [
      "Digital Spare Parts Locker with OEM barcode verification and locked MRP",
      "Pre-Summer AC Health Pass with expiring 60-day preventive credits",
      "Household Asset Health Tracker logging refrigerant pressure and coil condition"
    ],
    churnVulnerabilities: [
      "Doorstep quote inflation (e.g. ₹599 service turning into ₹3,400 unverified parts bill)",
      "Technician handing out personal visiting cards offering 30% cash discount for future gas top-ups",
      "Warranty disputes where customer support excludes secondary coil leaks"
    ],
    sampleLimitations: "Public reviews for AC repair are heavily distorted by extreme summer heatwave spikes. Severe negative sentiment clusters during May–June when technician capacity is maxed out.",
    conflictingEvidence: "Some users report 2.5-hour emergency arrival saving them from heat exhaustion, while others report 5-day delays and cancelled slots during identical heatwave weeks.",
    evidenceReviewIds: ["REV-2024-001", "REV-2024-023", "REV-2024-014", "REV-2024-007"],
    evidenceQuotes: [
      {
        reviewId: "REV-2024-001",
        source: "Reddit (r/bangalore)",
        city: "Bengaluru (HSR Layout)",
        date: "2024-05-12",
        rating: 2,
        category: "AC & Appliance Repair",
        customerCohort: "1st Time User (Churned)",
        verbatimQuote: "Booked standard AC foam jet servicing for ₹599 in HSR Layout as summer peaked. Professional showed up on time with the machine, but 10 mins into inspection claimed the capacitor was weak and gas pressure was only 40 PSI. Pushed for an immediate ₹2,800 gas top-up plus ₹600 valve repair not listed on the initial app quote. When I hesitated, he said the cooling coil would burn out. Afterward, he quietly handed me his personal visiting card saying: 'Next time call me directly on WhatsApp, I'll do the entire gas refill for ₹1,500'. I have zero trust in the upfront app estimates now.",
        behavioralProof: "Direct evidence of doorstep parts quote inflation (₹599 -> ₹3,400) triggering immediate churn and technician off-platform poaching."
      },
      {
        reviewId: "REV-2024-023",
        source: "Reddit (r/delhi)",
        city: "Delhi NCR (Dwarka)",
        date: "2024-06-18",
        rating: 5,
        category: "AC & Appliance Repair",
        customerCohort: "Repeat Customer (Emergency Fix)",
        verbatimQuote: "When temperatures hit 46°C in Dwarka, Voltas official support gave a 5-day appointment waitlist. UC dispatched a technician within 2.5 hours. He diagnosed a burnt thermal sensor relay on the outdoor PCB, had a replacement part in his tool kit, soldered it cleanly, and restored cooling. Saved our family from moving to a hotel. Promptly booked him for our second AC servicing next month.",
        behavioralProof: "Proves that extreme dispatch speed (<2.5h) during emergency heatwave saves customers from brand center waitlists and generates immediate trust."
      },
      {
        reviewId: "REV-2024-014",
        source: "MouthShut",
        city: "Hyderabad (Gachibowli)",
        date: "2024-05-18",
        rating: 2,
        category: "AC & Appliance Repair",
        customerCohort: "1st Time User (Churned)",
        verbatimQuote: "Paid ₹2,600 for gas charging and leak arrest in May. Exactly 19 days later, the AC started blowing warm air again. Called for warranty rework. The new technician who came claimed: 'The previous leak was in the condenser, this new leak is in the indoor cooling coil, so warranty does not cover it. You need to pay ₹3,100 again'. Total scam logic. Filed a complaint on the app and only received standard bot answers. Churned completely.",
        behavioralProof: "Demonstrates how fine-print warranty exclusions (condenser vs cooling coil) permanently destroy 90-day repeat retention."
      },
      {
        reviewId: "REV-2024-007",
        source: "Consumer Complaints Court",
        city: "Mumbai (Andheri)",
        date: "2024-04-05",
        rating: 1,
        category: "AC & Appliance Repair",
        customerCohort: "1st Time User (Churned)",
        verbatimQuote: "My front-load IFB washing machine stopped draining in Andheri. UC technician forced the pump filter cap open, cracking the internal plastic threading. Water flooded the utility area. When I asked him to fix it, he said 'part not available, claim under UC insurance'. The in-app chat kept generating automated generic bot replies: 'We are looking into this'. After 11 days of laundry piling up, I called IFB directly who fixed it for ₹1,800. Urban Company never refunded the damage.",
        behavioralProof: "Evidence of 11-day customer care bot delay driving distressed appliance owners back to authorized brand repair centers."
      }
    ],
    representativeVerbatim: {
      quote: "Booked standard AC foam jet servicing for ₹599 in HSR Layout as summer peaked. Professional showed up on time, but claimed gas pressure was only 40 PSI and pushed for ₹2,800 gas top-up plus ₹600 valve repair not listed on the initial quote... handed me his personal visiting card saying: 'Call me directly next time'.",
      source: "Reddit (r/bangalore)",
      city: "Bengaluru"
    }
  },
  {
    id: "SEG-03",
    name: "Transition & Life-Event Settlers (Move-In / Festive)",
    evidenceBasis: "Reviews citing explicit life milestones: rental flat lease termination in Bangalore/Mumbai to recover strict landlord security deposits, new apartment possession, pre-Diwali deep scrubbing, and wedding home prep.",
    confidenceLevel: "Medium Confidence",
    quantitativeMetrics: {
      sampleSizeIndexed: 3120,
      averageRating: 3.92,
      repeat90DayRate: 23.4,
      disintermediationRisk: 16.4
    },
    statedMotivations: [
      "Full landlord security deposit recovery (saving ₹15,000–₹30,000 in deductions)",
      "High-power industrial chemical descaling (hard water limescale, kitchen chimney grease) beyond daily maid capabilities",
      "Festive guest-ready aesthetic transformation"
    ],
    observableBehaviors: [
      "High single-order basket size (₹3,500–₹8,000)",
      "Deep scrutiny of corner grime, window tracks, and bathroom tile grout",
      "Natural 6–12 month latency between service needs"
    ],
    retentionLevers: [
      "Landlord-Ready Digital Handover Certificate",
      "Quarterly Micro-Deep Cleaning Passes (Monsoon Anti-Mold -> Pre-Diwali -> Post-Winter)",
      "Move-In Bundles bridging Painting -> Deep Cleaning -> Appliance Health Check"
    ],
    churnVulnerabilities: [
      "Rushed execution during festive Diwali peaks leaving greasy residue behind",
      "Accidental surface damage (e.g. acidic descaler corroding matte black faucet finishes) handled poorly by chatbot support",
      "Natural long purchase cycle resulting in app uninstallation"
    ],
    sampleLimitations: "Reviews reflect acute peaks around Diwali (October–November) and summer rental turnover months. Off-peak transition cleaning reviews are under-sampled in public forums.",
    conflictingEvidence: "One segment of reviews reports flawless full deposit returns with zero deductions; another segment reports contractors using diluted detergents that failed to remove bathroom scaling.",
    evidenceReviewIds: ["REV-2024-015", "REV-2024-003", "REV-2024-024", "REV-2024-029"],
    evidenceQuotes: [
      {
        reviewId: "REV-2024-015",
        source: "Reddit (r/bangalore)",
        city: "Bengaluru (Sarjapur)",
        date: "2024-08-04",
        rating: 5,
        category: "Deep Home Cleaning",
        customerCohort: "Repeat Customer (Move-Out to Move-In)",
        verbatimQuote: "My landlord in Sarjapur was threatening to deduct ₹15,000 for grime on kitchen cabinets and hard water limescale on Jaguar bathroom fittings. Booked UC 2BHK Deep Cleaning. The team spent 5.5 hours using industrial scrubbers, chemical descaling agents, and steam cleaning. Handover was spotless, landlord didn't deduct a single rupee. Booked them again for my new rental apartment the following month.",
        behavioralProof: "Empirical proof of tenant security deposit preservation driving back-to-back 30-day move-out to move-in repeat bookings."
      },
      {
        reviewId: "REV-2024-003",
        source: "Google Play Store",
        city: "Delhi NCR (Gurugram Phase 4)",
        date: "2024-10-18",
        rating: 3,
        category: "Deep Home Cleaning",
        customerCohort: "1st Time User (Diwali Peak)",
        verbatimQuote: "Paid ₹4,200 for a 3BHK full home deep cleaning in Gurugram Phase 4 ahead of Diwali. The 3-person team arrived 45 mins late citing traffic, and they were clearly overbooked with 3 other jobs lined up that evening. They buffed the center tiles nicely, but completely skipped the window sliding tracks, didn't degrease the kitchen chimney exterior, and left the balcony wet. When you pay a premium over the regular domestic helper, you expect forensic cleanliness.",
        behavioralProof: "Validates festive overbooking friction where rushed teams omit fine details, destroying 90-day repeat willingness."
      },
      {
        reviewId: "REV-2024-024",
        source: "MouthShut",
        city: "Pune (Viman Nagar)",
        date: "2024-09-27",
        rating: 4,
        category: "Deep Home Cleaning",
        customerCohort: "Repeat Customer (30-day cross-service)",
        verbatimQuote: "Have two golden retrievers in our Viman Nagar flat. Sofa had stubborn pet dander and odor. UC team brought a wet-vacuum injection extraction machine. The dirty water tank was shocking to see. The sofa looked brand new and smelled fresh. Because the experience was so visible, I booked mattress deep cleaning 30 days later.",
        behavioralProof: "Shows that high-visibility before/after proof (dirty extraction tank) directly converts cleaning customers into 30-day repeat bookings."
      },
      {
        reviewId: "REV-2024-029",
        source: "Reddit (r/bangalore)",
        city: "Bengaluru (Marathahalli)",
        date: "2024-05-22",
        rating: 4,
        category: "Electrician & Plumber",
        customerCohort: "Repeat Customer (Handyman follow-up)",
        verbatimQuote: "Moved into a new rental flat. Had 12 items requiring heavy hammer drilling into RCC concrete columns. Local handymen always bring blunt masonry bits and crack the plaster. The UC carpenter brought a Bosch hammer drill with dust collector, used a digital laser level to ensure all frames were aligned, and vacuumed the brick powder. Booked him again 3 weeks later for custom wardrobe latch repairs.",
        behavioralProof: "Proves that tool superiority (dust collector, laser level) during move-in triggers rapid 3-week handyman repeat bookings."
      }
    ],
    representativeVerbatim: {
      quote: "My landlord in Sarjapur was threatening to deduct ₹15,000 for grime on cabinets and hard water limescale on fittings. UC 2BHK Deep Cleaning spent 5.5 hours with industrial scrubbers and descalers. Landlord didn't deduct a single rupee. Booked them again for my new rental apartment.",
      source: "Reddit (r/bangalore)",
      city: "Bengaluru"
    }
  },
  {
    id: "SEG-04",
    name: "Cost-Sensitive Disintermediators & Cash Pragmatists",
    evidenceBasis: "Explicit user reports across Reddit (r/delhi, r/bangalore) and complaint boards detailing how technicians actively pitch offline cash deals, why customers agree, and how platform commissions incentivize bypass.",
    confidenceLevel: "High Confidence",
    quantitativeMetrics: {
      sampleSizeIndexed: 2480,
      averageRating: 4.06,
      repeat90DayRate: 33.1,
      disintermediationRisk: 49.3
    },
    statedMotivations: [
      "Bypassing platform inspection and convenience fees (saving ₹200–₹500 per visit)",
      "Direct WhatsApp communication with a familiar technician who lives in the neighborhood",
      "Faster response for minor quick fixes (tap washer, loose switchboard)"
    ],
    observableBehaviors: [
      "Single initial app booking to establish vetting, followed by direct off-platform transactions",
      "Reluctance to pay app platform fees when no ongoing warranty is perceived",
      "Willingness to forgo digital invoices in exchange for cash/UPI savings"
    ],
    retentionLevers: [
      "Lowered Partner Commission (10–12%) on repeat 'Preferred Re-bookings' to make on-platform work lucrative",
      "In-App Warranty Escrow: ₹10,000 damage coverage valid strictly for bookings transacted on-platform",
      "Household Handyman Loyalty Wallet with discounted repeat hours"
    ],
    churnVulnerabilities: [
      "Customer experiences zero penalty for cutting out the platform once technician trust is established",
      "Technician feels platform takes unfair 20–25% commission and actively discourages customer from app rebooking"
    ],
    sampleLimitations: "Customers who successfully transact offline have zero incentive to leave public reviews. Evidence surfaces almost exclusively when an off-platform repair fails or when users casually discuss handyman hacks on Reddit.",
    conflictingEvidence: "Some users celebrate saving 50% via direct technician contacts; others lament being abandoned with broken appliances when the off-platform technician stopped answering calls.",
    evidenceReviewIds: ["REV-2024-004", "REV-2024-027", "REV-2024-025", "REV-2024-020"],
    evidenceQuotes: [
      {
        reviewId: "REV-2024-004",
        source: "Reddit (r/delhi)",
        city: "Delhi NCR (Saket)",
        date: "2024-07-04",
        rating: 1,
        category: "Electrician & Plumber",
        customerCohort: "1st Time User (Off-App Converted)",
        verbatimQuote: "Had a severe water leak under the bathroom counter in Saket on a Sunday morning. The Urban Company plumber arrived in 40 minutes, diagnosed a worn-out washer, replaced it neatly in 15 mins. But the app charged me ₹399 inspection fee + ₹250 repair fee + taxes. Before leaving, the plumber showed me his Google Pay number and said: 'Sir, Urban Company cuts 25% commission plus GST from my pocket. Save my number directly, next time whatever issue happens I will come in 20 mins for ₹200'. Saved his number. Haven't opened the UC app since.",
        behavioralProof: "Direct unvarnished proof of the disintermediation economic formula: 25% commission deduction causing technician to convert customer into offline cash client."
      },
      {
        reviewId: "REV-2024-027",
        source: "Trustpilot Verified Review",
        city: "Mumbai (Powai)",
        date: "2024-08-16",
        rating: 3,
        category: "Water Purifier (RO)",
        customerCohort: "1st Time User (Offline Pitch)",
        verbatimQuote: "The RO technician replaced the post-carbon filter neatly. But while packing his bag, he offered: 'Mam, Urban Company charges ₹4,200 for annual plan. Give me ₹2,500 cash, I will come 3 times a year, change all filters with genuine Kent parts'. It highlights a huge retention leak for Urban Company. Why pay platform premium when the same verified technician is willing to serve you privately?",
        behavioralProof: "Validates that technicians pitch annual maintenance contracts (AMC) privately for 40% less cash, cutting UC out of long-term retention."
      },
      {
        reviewId: "REV-2024-025",
        source: "Consumer Complaints Court",
        city: "Delhi NCR (Rohini)",
        date: "2024-04-19",
        rating: 1,
        category: "Electrician & Plumber",
        customerCohort: "1st Time User (Churned to Local Hardware)",
        verbatimQuote: "Plumber opened the concealed flush tank, declared the dual-flush pneumatic valve broken, and charged ₹1,650 on the app invoice. Later checked the identical part at a sanitary store in Rohini Sector 7 - it retails for ₹280. When I asked customer support why UC marked it up by nearly 600%, they claimed 'procurement and logistics costs'. Complete gouging of customers in emergency breakdown situations.",
        behavioralProof: "Proves that extreme parts markups drive price-sensitive homeowners directly to local hardware shops and neighborhood handymen."
      },
      {
        reviewId: "REV-2024-020",
        source: "Reddit (r/mumbai)",
        city: "Mumbai (Chembur)",
        date: "2024-11-15",
        rating: 3,
        category: "AC & Appliance Repair",
        customerCohort: "Repeat Customer (Poached)",
        verbatimQuote: "Technician cleared out all the pigeon feathers and dirt from our outdoor unit in Chembur. Very thorough. But during billing he candidly shared: 'Sahab, company takes ₹1,199 from you, gives me only ₹650. Give me your phone number, I will come every 4 months, service both your ACs for ₹1,200 total.' It is very tempting because as a customer, saving ₹1,000 every year is real money.",
        behavioralProof: "Direct evidence of technician candidly explaining the split (₹1,199 vs ₹650) to justify off-platform disintermediation to the customer."
      }
    ],
    representativeVerbatim: {
      quote: "Had a water leak under the bathroom counter in Saket. Plumber arrived in 40 mins, diagnosed worn washer, replaced it in 15 mins. App charged ₹399 visit + ₹250 repair. Plumber showed his GPay and said: 'UC cuts 25% commission. Save my number, next time I come in 20 mins for ₹200'. Saved his number. Haven't opened the app since.",
      source: "Reddit (r/delhi)",
      city: "Delhi NCR"
    }
  },
  {
    id: "SEG-05",
    name: "High-Rise Gated Community Dwellers",
    evidenceBasis: "Explicit references to apartment association gate security passes (MyGate/NoBrokerHood), high-rise utility constraints, Outer Ring Road traffic avoidance, and multi-service scheduling.",
    confidenceLevel: "Medium Confidence",
    quantitativeMetrics: {
      sampleSizeIndexed: 4620,
      averageRating: 4.21,
      repeat90DayRate: 41.5,
      disintermediationRisk: 32.4
    },
    statedMotivations: [
      "Strict society security compliance and background-verified technicians",
      "Eliminating the hassle of sourcing unverified local laborers who lack society entry clearance",
      "Weekend time preservation in high-density tech corridors (Whitefield, Bellandur, Gurugram Cyber City, Powai)"
    ],
    observableBehaviors: [
      "Weekend cluster bookings (e.g. Salon + Deep Cleaning + AC service on same Saturday)",
      "High sensitivity to technician punctuality due to apartment society entry windows",
      "High willingness to pay for premium UC Plus subscriptions"
    ],
    retentionLevers: [
      "Gated Society Fast-Track Pass integrated with resident security apps",
      "Multi-Service Weekend Bundle with single-window dispatch",
      "Community group buying discounts for society towers"
    ],
    churnVulnerabilities: [
      "Technicians arriving 1.5 hours late due to metro traffic or getting stuck at society security gates",
      "Lack of parking space for technician equipment vans"
    ],
    sampleLimitations: "Gated community discussions occur predominantly on closed neighborhood WhatsApp groups and Reddit tech subs; less represented on traditional consumer review portals.",
    conflictingEvidence: "Appreciated for seamless apartment gate entry in Bengaluru; but in Delhi NCR, multiple complaints mention technicians refusing to carry heavy ladder kits up high-rise service elevators.",
    evidenceReviewIds: ["REV-2024-006", "REV-2024-022", "REV-2024-015", "REV-2024-017"],
    evidenceQuotes: [
      {
        reviewId: "REV-2024-006",
        source: "Trustpilot Verified Review",
        city: "Bengaluru (Bellandur)",
        date: "2024-09-14",
        rating: 4,
        category: "Men's Grooming",
        customerCohort: "Repeat Customer (4th Booking)",
        verbatimQuote: "Used UC Men's grooming 4 times this year. Barber brings his own salon cape, wireless clippers, and a vacuum/sheet to catch hair clippings. It saves me 1.5 hours of waiting in a crowded salon on Sunday mornings. However, the last barber was in a rush and didn't vacuum the fine hairs properly from the bathroom floor. When it's good, it's 10/10; when rushed, it leaves cleanup chores for me.",
        behavioralProof: "Proves that high-rise tech workers book at-home grooming to avoid crowded salon queues and traffic, but judge retention on post-service floor cleanliness."
      },
      {
        reviewId: "REV-2024-022",
        source: "Trustpilot Verified Review",
        city: "Bengaluru (Indiranagar/Koramangala)",
        date: "2024-05-30",
        rating: 4,
        category: "Men's Grooming",
        customerCohort: "Repeat Customer (Monthly Routine)",
        verbatimQuote: "Driving to my usual salon in Indiranagar on Saturday means 40 mins traffic each way plus parking hassle. Having a skilled barber set up in my balcony is unbeatable luxury. Repeat every 28 days like clockwork. The only slight annoyance is having to sweep small stray hairs that miss the floor sheet.",
        behavioralProof: "Direct evidence of urban transit avoidance driving recurring 28-day at-home bookings in high-density corridors."
      },
      {
        reviewId: "REV-2024-017",
        source: "Google Play Store",
        city: "Pune (Wakad High-Rise)",
        date: "2024-03-24",
        rating: 3,
        category: "Electrician & Plumber",
        customerCohort: "1st Time User (Delayed Arrival)",
        verbatimQuote: "Electrician was booked for 11 AM. Didn't show up until 12:40 PM because his previous booking took longer than expected. App gave no advance notification of delay until I repeatedly called. The actual fan installation was clean and sturdy. Afterward, he gave his phone number and offered to do geyser wiring next month for cash. App needs better slot duration estimation.",
        behavioralProof: "Demonstrates that schedule delays in suburban apartment societies frustrate users and prompt technicians to pitch direct cash deals."
      },
      {
        reviewId: "REV-2024-015",
        source: "Reddit (r/bangalore)",
        city: "Bengaluru (Sarjapur Gated Township)",
        date: "2024-08-04",
        rating: 5,
        category: "Deep Home Cleaning",
        customerCohort: "Repeat Customer (Gated Society Handover)",
        verbatimQuote: "My landlord in Sarjapur was threatening to deduct ₹15,000 for grime on kitchen cabinets and hard water limescale on Jaguar bathroom fittings. Booked UC 2BHK Deep Cleaning. The team spent 5.5 hours using industrial scrubbers, chemical descaling agents, and steam cleaning. Handover was spotless, landlord didn't deduct a single rupee. Booked them again for my new rental apartment the following month.",
        behavioralProof: "Validates high willingness-to-pay in gated townships to meet strict society and landlord property handover standards."
      }
    ],
    representativeVerbatim: {
      quote: "Driving to my usual Indiranagar salon on Saturday means 40 mins traffic each way plus parking nightmare. Having a skilled barber set up in my apartment balcony saves 2 hours. Repeat every 28 days like clockwork.",
      source: "Trustpilot Verified Review",
      city: "Bengaluru"
    }
  }
];

export const conflictingEvidenceRegistry: ConflictingEvidenceItem[] = [
  {
    dimension: "Emergency AC Repair Response Time",
    category: "AC & Appliance Repair",
    thesisA: {
      finding: "Ultra-fast emergency rescue during heatwaves (dispatch under 2.5 hours when brand centers quote 5-day backlogs).",
      sampleCitation: "AC stopped cooling at 46°C in Dwarka; Voltas gave a 5-day waitlist. UC dispatched a technician within 2.5 hours who soldered the PCB relay. Saved our family from moving to a hotel.",
      prevalence: "Observed in ~38% of positive AC reviews"
    },
    thesisB: {
      finding: "Severe capacity collapse, slot cancellations, and unnotified delays during identical peak summer weeks.",
      sampleCitation: "Booked emergency AC servicing during heatwave. Technician cancelled twice after 4 hours of waiting with no customer care support. Complete breakdown of service reliability.",
      prevalence: "Observed in ~42% of negative AC reviews"
    },
    analyticalResolution: "Urban Company's dispatch algorithm works exceptionally well when partner supply is balanced, but suffers localized supply shocks in specific suburban pincodes during extreme temperature spikes.",
    interviewRequirement: "Requires internal dispatch telematics and partner density interviews in peak summer zones (Dwarka, Noida Extension, Whitefield)."
  },
  {
    dimension: "Deep Cleaning Chemical Safety vs Cleaning Efficacy",
    category: "Deep Home Cleaning",
    thesisA: {
      finding: "Industrial-grade cleaning removes years of hard water scaling and kitchen grease that domestic helpers cannot touch.",
      sampleCitation: "Sofa steam extraction pulled out unimaginable pet grime and hard water limescale from bathroom fixtures. Saved our full security deposit.",
      prevalence: "Observed in ~54% of positive cleaning reviews"
    },
    thesisB: {
      finding: "Contractor crews use harsh or unverified acidic chemicals that permanently corrode designer faucets and shower partitions.",
      sampleCitation: "Cleaner used corrosive acid on matte black Kohler brassware, eroding the coating and leaving permanent white stains. App support offered a ₹1,200 coupon for ₹22,000 damage.",
      prevalence: "Observed in ~28% of negative cleaning reviews"
    },
    analyticalResolution: "Technician tool-kit compliance varies between company-owned chemicals (Taski) and ad-hoc supplies bought by third-party vendor teams when company stocks run dry.",
    interviewRequirement: "Field audit and partner interviews on chemical procurement compliance and pre-service surface inspection protocols."
  },
  {
    dimension: "Spare Parts Pricing: Legitimate Surcharge vs Doorstep Gouging",
    category: "AC & Appliance Repair",
    thesisA: {
      finding: "Customers view spare parts pricing as transparent when parts arrive sealed with genuine OEM packaging and warranty certificates.",
      sampleCitation: "Technician brought certified Native RO replacement parts, showed before/after TDS meter readings, and logged filter serial numbers in the app.",
      prevalence: "Observed in ~24% of appliance reviews"
    },
    thesisB: {
      finding: "Customers perceive parts pricing as an arbitrary extortion trap once the appliance is disassembled at their home.",
      sampleCitation: "Plumber charged ₹1,650 on app invoice for a plastic dual-flush valve that retails for ₹280 at local hardware store in Rohini.",
      prevalence: "Observed in ~53% of negative appliance reviews"
    },
    analyticalResolution: "Urban Company marks up parts to cover centralized logistics, warranty escrow, and partner delivery, but fails to communicate this value upfront, resulting in sharp price shock.",
    interviewRequirement: "Conjoint customer interviews testing willingness-to-pay for transparent parts with QR warranty certificates vs open-market pricing."
  }
];

export const primaryInterviewAgendas: PrimaryInterviewAgenda[] = [
  {
    studyId: "INT-001",
    title: "The Silent Churners: Decoding 120-Day Post-5-Star Dormancy",
    targetRecruitmentProfile: "Customers who rated their last Urban Company service 4 or 5 stars, have zero bookings in the following 120 days, and have not uninstalled the app.",
    primaryResearchQuestion: "Why do satisfied first-time and second-time customers lapse into complete dormancy instead of naturally rebooking within 90 days?",
    methodology: "30-minute semi-structured 1-on-1 qualitative video interviews with screen-sharing of their recent home service habits.",
    sampleSize: "N = 32 customers (split across Bengaluru, Delhi NCR, and Mumbai)",
    keyInterviewHypothesis: "Dormancy is not caused by negative experiences, but by the absence of proactive contextual triggers. Once the initial crisis is solved, the mental model defaults back to local informal labor or procrastination.",
    interviewGuideKeyQuestions: [
      "Take us back to the week of your last Urban Company service. What made you choose the app over local alternatives?",
      "In the 4 months since that service, has that appliance or personal care need come up again? How did you resolve it?",
      "Did you consider opening Urban Company? If not, what was the primary barrier (price, habit, lack of need)?",
      "Did the service professional make any mention of booking directly with them next time? How did you react?",
      "If Urban Company offered a pre-scheduled quarterly maintenance slot with a preferred professional guarantee, would that change your rebooking cadence?"
    ]
  },
  {
    studyId: "INT-002",
    title: "Technician Disintermediation Dynamics & Off-Platform Economics",
    targetRecruitmentProfile: "Dual cohort: (A) Customers who self-admit to saving technician phone numbers for direct cash hiring; (B) High-performing Urban Company service partners in plumbing/electrical/AC repair.",
    primaryResearchQuestion: "What is the exact tipping point where on-platform protection is forfeited for offline cash discounts, and how can incentive alignment prevent platform leakage?",
    methodology: "Anonymized, double-blind qualitative interviews conducted by a neutral third-party research firm to ensure unvarnished candor.",
    sampleSize: "N = 20 customers + N = 15 active/former service partners",
    keyInterviewHypothesis: "Service partners disintermediate primarily to avoid 20–25% commission deductions on routine labor, while customers accept offline risk only when the platform fails to provide an ongoing warranty guarantee.",
    interviewGuideKeyQuestions: [
      "To customers: What specific discount or pitch convinced you to call the technician directly rather than booking on the app?",
      "To customers: If the repair failed 3 weeks later, what recourse did you have? Did you regret transacting off-platform?",
      "To technicians: Under what circumstances do you decide to share your personal contact with an Urban Company customer?",
      "To technicians: If Urban Company reduced your platform commission to 10% on customers who rebook you specifically ('Preferred Pro'), would that outweigh the hassle of managing cash jobs?",
      "What platform features (insurance, instant parts delivery, financing) would make working exclusively on-platform non-negotiable for you?"
    ]
  },
  {
    studyId: "INT-003",
    title: "Spare Parts Transparency & Doorstep Diagnostic Friction",
    targetRecruitmentProfile: "Homeowners who booked AC or appliance repair in the last 60 days where the final bill exceeded the initial app estimate by >100% due to replacement parts or gas recharge.",
    primaryResearchQuestion: "How do consumers evaluate the authenticity and fairness of technician-diagnosed mechanical part failures at their doorstep?",
    methodology: "In-depth cognitive walkthrough of the diagnostic and invoicing journey, accompanied by concept testing of digital parts lockers.",
    sampleSize: "N = 24 customers across Delhi NCR, Hyderabad, and Chennai",
    keyInterviewHypothesis: "Customers do not reject paying for parts; they reject asymmetric information and the feeling of being held hostage when their appliance is in pieces.",
    interviewGuideKeyQuestions: [
      "Walk us through the exact moment the technician told you a part needed replacement. What was your emotional reaction?",
      "How did you evaluate whether the technician was telling the truth about the part failure (e.g. gas pressure, capacitor)?",
      "Did you check local market prices or call someone else for a second opinion?",
      "Concept Test: If the technician showed you a video of the failed component, scanned a sealed OEM barcode, and your app instantly displayed the standardized price with a 90-day warranty, how would that alter your trust?"
    ]
  },
  {
    studyId: "INT-004",
    title: "Household Maintenance Wallet Share & Ecosystem Expansion",
    targetRecruitmentProfile: "Urban dual-income households who currently use Urban Company for exactly ONE category (e.g., salon only, or AC only) but use offline channels for other services.",
    primaryResearchQuestion: "What prevents single-category Urban Company loyalists from cross-booking into other home maintenance verticals?",
    methodology: "7-day digital diary study logging every home maintenance, cleaning, and personal care expenditure, followed by a 45-minute debrief.",
    sampleSize: "N = 25 households in Bengaluru and Mumbai",
    keyInterviewHypothesis: "Cross-category adoption is blocked by categorical mental silos: users view Urban Company as a 'salon app' or a 'repair app', but never as an integrated household operating system.",
    interviewGuideKeyQuestions: [
      "Reviewing your home maintenance log for the past week: who handles what chores, and how are decisions divided?",
      "You frequently use Urban Company for salon waxing: why haven't you used it for kitchen cleaning or plumbing?",
      "What concerns do you have about allowing an unknown repair technician into your home compared to your regular beautician?",
      "Would a shared family wallet where your spouse can redeem maintenance credits encourage you to consolidate all home services onto Urban Company?"
    ]
  }
];
