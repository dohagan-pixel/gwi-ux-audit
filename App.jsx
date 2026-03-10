import { useState, useRef, useEffect } from "react";

const C = {
  pink:"#FF0077",white:"#FFFFFF",black:"#101720",offBlack:"#2A3447",
  grey8:"#526482",grey7:"#7989A6",grey6:"#ABB8CF",grey5:"#CED9EB",
  grey4:"#DFE7F5",grey3:"#EBF1FB",grey2:"#F7FAFF",
  violetDark:"#333688",violet:"#5461C8",violetLight:"#9BA0E2",violetBg:"#BFBFEF",
  blueDark:"#003C71",blueMed:"#007CB6",blueLight:"#7BCCF1",blueBg:"#B9E1F9",
  purpleDark:"#512179",purple:"#963CBD",purpleLight:"#C693DC",purpleBg:"#DEBEEB",
  tealDark:"#154B5B",teal:"#008291",tealLight:"#78D5E1",tealBg:"#B9E9ED",
};

const DEFAULT_PERSONA_COLORS = [
  {bg:C.purpleBg,border:C.purple,text:C.purpleDark,tag:{bg:C.purpleBg,text:C.purpleDark}},
  {bg:C.tealBg,border:C.teal,text:C.tealDark,tag:{bg:C.tealBg,text:C.tealDark}},
  {bg:C.blueBg,border:C.blueMed,text:C.blueDark,tag:{bg:C.blueBg,text:C.blueDark}},
  {bg:C.violetBg,border:C.violet,text:C.violetDark,tag:{bg:C.violetBg,text:C.violetDark}},
  {bg:"#FFEEF6",border:C.pink,text:"#880040",tag:{bg:"#FFEEF6",text:"#880040"}},
  {bg:C.tealBg,border:C.teal,text:C.tealDark,tag:{bg:C.tealBg,text:C.tealDark}},
];

const STAGE_COLORS = {
  "Awareness":{bg:C.grey3,text:C.grey8,border:C.grey5},
  "Evaluation":{bg:C.grey3,text:C.grey8,border:C.grey5},
  "Consideration":{bg:C.grey3,text:C.grey8,border:C.grey5},
  "Acquisition":{bg:C.grey3,text:C.grey8,border:C.grey5},
  "Purchase":{bg:C.grey3,text:C.grey8,border:C.grey5},
  "First User Adoption":{bg:C.white,text:C.pink,border:C.pink},
  "Retention":{bg:"#FFF8E6",text:"#7A4F00",border:"#F5C842"},
  "Expansion":{bg:"#FFF0E6",text:"#7A3A00",border:"#F5A06A"},
  "Advocacy":{bg:C.violetBg,text:C.violetDark,border:C.violetLight},
};

const signupRoleConfig = {
  owned:{label:"Website owns this",bg:"#E6F9F2",border:"#00A86B",text:"#005C3B",pill:{bg:C.black,text:"#fff"}},
  bridge:{label:"Website sets expectation",bg:"#FFF8E6",border:"#F5A623",text:"#7A4F00",pill:{bg:C.pink,text:"#fff"}},
  handoff:{label:"Website hands off",bg:"#FFF0E6",border:"#E07B2A",text:"#7A3A00",pill:{bg:C.offBlack,text:"#fff"}},
  none:{label:"Outside website funnel",bg:C.grey3,border:C.grey5,text:C.grey7,pill:{bg:C.grey5,text:C.grey8}},
};

const INIT_STAGES = [
  {id:"awareness",label:"Awareness",highlight:false,signupRole:"owned",signupNote:"The website is the only tool here. SEO, paid, social — all roads lead to a landing page.",gwi_goal:"Attract prospects to the website.",hmw:"How might we support professionals in their search for affordable alternatives to custom or industry reports?",push:"A need to understand their market",pull:"Globally significant answers on demand",habit:"Grabbing free data from existing reports",anxiety:"Cost is prohibitive"},
  {id:"evaluation",label:"Evaluation",highlight:false,signupRole:"owned",signupNote:"The website must answer 'is this legit and relevant to me?' fast.",gwi_goal:"Agree to a Demo with a member of GWI staff.",hmw:"How might we show professionals that quarterly syndicated data has the coverage and depth they need?",push:"Need to understand what strategy to choose",pull:"Industry and coverage is right, more up to date than others",habit:"Overcoming grabbing something from existing sources during time pressure",anxiety:"Cost will be prohibitive and the sales person might waste my time"},
  {id:"consideration",label:"Consideration",highlight:false,signupRole:"owned",signupNote:"This is the click. The website needs to reduce every anxiety blocking 'Sign up for free.'",gwi_goal:"Agree to a trial or skip to purchase.",hmw:"How might we support a professional in diving deeply into the pros and cons of GWI?",push:"Need for a new solution to drive their business",pull:"Promise of fresh, accurate data",habit:"Fitting the task into existing workload while under time pressure",anxiety:"This service won't cater to my needs; sceptical of syndicated data"},
  {id:"acquisition",label:"Acquisition",highlight:false,signupRole:"handoff",signupNote:"For free sign-up, this is the product's job — not the website's.",gwi_goal:"Agree to move to purchase and contract negotiation.",hmw:"How might we help a new team get the most out of the short period of time they have?",push:"Need for a solution that gives answers to ongoing, niche questions",pull:"Promise of an easy to use, on-demand complete data set",habit:"Need to continue everything they already do; no time to learn a new tool",anxiety:"Cost will be high — will we use it enough to get value for money?"},
  {id:"purchase",label:"Purchase",highlight:false,signupRole:"none",signupNote:"Outside the free sign-up funnel entirely. This is a sales-led motion.",gwi_goal:"All conditions in place to allow GWI to switch on the platform for the new client.",hmw:"How might we support the contract signing process by ensuring clear, honest communication?",push:"The business can see how this tool will support its success",pull:"GWI is a trustworthy company; at every point I've seen what I needed and it was 'easy'",habit:"Company's due diligence process was not aligned with GWI's contract process",anxiety:"The cost is still too much; my organisation did not see the benefit"},
  {id:"first-user-adoption",label:"First User Adoption",highlight:true,signupRole:"bridge",signupNote:"The website indirectly owns this. What the website promised shapes what the user expects when they log in.",gwi_goal:"User generates initial value from the data via the platform without a large interaction with GWI staff.",hmw:"How might we support a user in getting an audience and understanding their behaviour into their company's presentation tool?",push:"Need the strategy they are working on to be solid and convincing",pull:"GWI will show that their strategy is based on fact and is clever",habit:"They need to work at speed and can't spend time learning a new tool",anxiety:"The way this tool works is overwhelming and I can't get my head around it"},
  {id:"retention",label:"Retention",highlight:false,signupRole:"none",signupNote:"Outside the free sign-up funnel. Owned by product and CS.",gwi_goal:"The close relationship with GWI is evidenced through the client buying more datasets and/or seats.",hmw:"How might we continuously enable users to expand their understanding of people?",push:"Continuous need for new ideas requires a place to go for answers",pull:"GWI's data is the most up-to-date and robust of its kind",habit:"Too busy to actively find out what's new",anxiety:"Hard to use everything I'm paying for together"},
  {id:"expansion",label:"Expansion",highlight:false,signupRole:"none",signupNote:"Outside the free sign-up funnel. Owned by sales and CS.",gwi_goal:"New contract with increased value signed and healthy ongoing relationship.",hmw:"How might we show our users that they can stay powerful while reducing the load on them?",push:"Too many people or reasons to use GWI but not enough time to meet that need",pull:"The interface lets colleagues answer their own questions without unhelpful scepticism",habit:"It's easier to be a gatekeeper as it slows the rate of demand on me",anxiety:"Colleagues don't have the experience to use the tool and I don't have time to teach them"},
  {id:"advocacy",label:"Advocacy",highlight:false,signupRole:"none",signupNote:"Outside the free sign-up funnel. Owned by marketing and CS.",gwi_goal:"User is happy to speak publicly about the value they receive from GWI.",hmw:"How might we enable our users to show their skills and the value their organisation brings?",push:"Speaking openly about GWI brings attention and status for them",pull:"GWI's worldwide reputation increases their own reputation",habit:"Daily tasks don't include advocacy; GWI not well-known enough as a partner",anxiety:"Worried clients or employers see value as coming from the tool rather than their own skills"},
];

const INIT_PERSONAS = [
  {id:"insight-guru",label:"Insight Guru",tagline:"The ones who translate data into actionable insights",traits:["Obsessive","Rigorous","Accurate","Expert","Validator","Storyteller","Pioneer"],website:"Proof before commitment. They want to validate GWI's data quality and methodology rigorously before talking to anyone. Clear, detailed answers on data coverage, sample sizes, and robustness. A way to self-serve the platform — trial access without needing a sales call. Technical depth on RLD, API, and data fusions. Case studies from research/insights teams, not just marketing.",who:"Skilled experts working in data, research and insights roles. Obsessed with data accuracy and data value. Proven ability to mine and exploit information. Highly number literate — a table of data speaks to them. Often have a background in math or market research.",what:"Find the 'so what?' in data, mining information for meaning. Leverage data to support better business decision-making. Act as gatekeepers, supplying the rest of their organisation with insights from data partners like GWI.",drives:"Understanding how audiences are changing — and why. Making absolutely sure the advice they give or conclusions they draw are accurate and reliable. An insight guru's biggest buzz is when they spot a change before anyone else.",bugs:"Data partners who don't offer services exactly when, how and where they need them. 'Quality in, quality out'. Non-research colleagues jumping on the first relevant stat. Colleagues expecting too much — a never-ending conveyor belt of analysis.",grabs:"The sheer accuracy, value, quality, and trustworthiness of GWI data. On-demand insights to highly-specific business questions. How GWI helps find the 'so what' in any situation.",concerns:"Data trustworthiness — if the data's wrong, they're wrong. Balancing depth and useability. Speed to insights.",whyUs:"Deep audience research and trend analysis — to drive new business, marketing strategy, product development and competitive advantage.",platform:"Creates audiences and charts for colleagues. Uses crosstabs and flips between the audience builder and chart builder to double-check audiences. Exports data to build into their own templates.",entry:"Organic search — methodology, data quality, audience analysis tools",colorIndex:0},
  {id:"inspiration-hunter",label:"Inspiration Hunter",tagline:"The ones who need to fuel or validate strategic thinking",traits:["Practical","Creative","Driven","Firestarter","Commercial","Challenger","Disruptor","Seeker"],website:"Instant inspiration — they want to land on the site and immediately see something surprising or exciting. Bold, visual, fast-loading content like trend reports, Zeitgeist, and Spark demos. Clear signposting to ready-made reports they can take straight into a pitch.",who:"An ideas person who does their own analysis to inform their thinking. Not obsessed with accuracy; 'good enough' probably is good enough. Interested in platform usability and speed to insight.",what:"Bring an inspiring, challenger perspective to situations. Kick-start creative thinking and deliver commercial breakthroughs. Often heavily involved in new business pitches.",drives:"Opportunities for innovative thinking. Working with creative teams. Big thinking from asking questions no one has asked before.",bugs:"Dry data sources and platforms. Data resources that take forever to find. Lack of speed. Unnecessary friction in their workflows.",grabs:"How GWI fuels and/or validates strategic thinking. The sheer accessibility of insights. How GWI sparks creative ideas and makes discovery easy.",concerns:"Platform usability and speed to insight. Ability to find surprising insights fast. Category relevance of data.",whyUs:"Audience profiling and trends analysis — to drive marketing strategy and competitive advantage.",platform:"Pulls insights together to tell stories — letting the data guide them. Qualifies research questions, finds matching survey data, analyses via visualisations.",entry:"Social share, newsletter, or colleague forwards a trend report",colorIndex:1},
  {id:"commercial-closer",label:"Commercial Closer",tagline:"The ones who need to identify and nail opportunities fast",traits:["Pragmatic","Flexible","Motivated","Proactive","Strategic","Methodical","Commercial","Busy"],website:"Fast proof of ROI — a recognisable client name or a strong ROI stat within seconds of landing. Ready-made reports and case studies they can take straight into a client meeting or pitch.",who:"Commercially focussed, external facing business people. Want to improve their understanding of audiences to raise awareness, drive consideration and inspire growth.",what:"Take an evidence-based approach. Cross-check everything to understand what's working, what's not and what's next.",drives:"ROI, ROI, and more ROI. Nothing matters as much as delivering demonstrable returns for their internal and external customers.",bugs:"Siloed insights teams. Lack of time. Working with insights that aren't up to date.",grabs:"How GWI helps them identify and nail opportunities fast. Easy access to insights and pre-made reports.",concerns:"Trustworthiness of their data source. Platform coverage and geographic reach.",whyUs:"Audience research — to define marketing strategy and drive competitive advantage.",entry:"Paid search, LinkedIn ad, sales outreach email",colorIndex:2},
  {id:"strategic-leader",label:"Strategic Leader",tagline:"The ones who drive business growth and disruption",traits:["Commercial","Customer-Centric","Ambitious","Savvy","Analytical","Senior","Future-Focused"],website:"Instant credibility signals — recognisable logos, impressive scale stats, and industry authority within seconds of landing. No noise, no clutter: they're scanning, not reading.",who:"Very senior, future-focused, savvy business partners. Strong on business strategy and analytics. NOT direct users of GWI — their minions do that. Make up GWI's CAB in New York.",what:"Assess and reassess the value of the platform. Make budgetary decisions on which partners to use. Create insights that transform, disrupt, and grab market share.",drives:"Customer-centricity. Shaping strategic direction. Being unique and setting themselves apart from competition.",bugs:"Unrealistic expectations around time. Inability to integrate data sources. Underutilised tools that sit on the shelf.",grabs:"Rock-solid, data-driven strategic decisions. Enhancing their existing data ecosystem. GWI as an enabler for true customer-centricity.",concerns:"Trustworthiness of their data source. One version of the truth. Geographic reach. Licensing and ROI.",whyUs:"Marketing strategy, product development, and competitive advantage.",entry:"Word of mouth, event, CAB referral — rarely cold website traffic",colorIndex:3},
  {id:"data-integrator",label:"Data Integrator",tagline:"The ones who influence how data flows through a business",traits:["Analytical","Strategic","Technical","Innovative","Collaborative","Efficiency-Driven","Security-Conscious"],website:"A dedicated technical destination — they need an /api page that actually answers questions about endpoints, data schema, authentication, and rate limits without contacting sales.",who:"Data integrators lead or influence how data flows through a business. Job titles: heads of data products, developers, CTOs, VPs of data, AI leads.",what:"Embed human understanding directly into systems, tools, and AI workflows, so that data becomes the high-octane fuel that drives every team.",drives:"Efficiency and eliminating manual reporting. Enabling AI tools with real human context. Connecting data sources to action faster.",bugs:"Siloed data access that slows teams down. AI agents lacking real-world human context. Manual reporting draining resources.",grabs:"GWI API integrates directly into internal tools, CRMs, dashboards, and AI systems. GWI supports REST APIs and MCPs for natural language queries.",concerns:"Security, compliance, and data governance. GDPR and ISO certification. API reliability and uptime.",whyUs:"To embed reliable, continuously-updated consumer data directly into their organisation's tools and AI workflows.",entry:"Search for API docs, MCP integrations, or consumer data pipeline tools",colorIndex:4},
];

const INIT_PAGES = [
  {url:"/platform",label:"Platform",section:"Products",hidden:false},
  {url:"/platform/spark",label:"Agent Spark",section:"Products",hidden:false},
  {url:"/api",label:"Integrations / API",section:"Products",hidden:false},
  {url:"/data",label:"Learn About Our Data",section:"Products",hidden:false},
  {url:"/services",label:"Services",section:"Services",hidden:false},
  {url:"/services/brand-tracking",label:"Brand Tracking",section:"Services",hidden:false},
  {url:"/services/market-segmentation",label:"Market Segmentation",section:"Services",hidden:false},
  {url:"/services/audience-profiling",label:"Audience Profiling",section:"Services",hidden:false},
  {url:"/services/analysis-and-reporting-services",label:"Analyst Hours",section:"Services",hidden:false},
  {url:"/teams",label:"Teams (hub)",section:"Solutions – Teams",hidden:false},
  {url:"/teams/marketing",label:"Marketing Team",section:"Solutions – Teams",hidden:false},
  {url:"/teams/sales",label:"Sales Team",section:"Solutions – Teams",hidden:false},
  {url:"/teams/product-development",label:"Product Team",section:"Solutions – Teams",hidden:false},
  {url:"/teams/research",label:"Research Team",section:"Solutions – Teams",hidden:false},
  {url:"/use-cases",label:"Use Cases (hub)",section:"Solutions – Use Cases",hidden:false},
  {url:"/use-cases/agency-pitching",label:"Agency Pitching",section:"Solutions – Use Cases",hidden:false},
  {url:"/use-cases/media-planning-data",label:"Media Planning",section:"Solutions – Use Cases",hidden:false},
  {url:"/use-cases/content-strategy",label:"Content Strategy",section:"Solutions – Use Cases",hidden:false},
  {url:"/use-cases/sponsorship-partnership",label:"Sponsorship & Partnerships",section:"Solutions – Use Cases",hidden:false},
  {url:"/retail-media",label:"Retail Media",section:"Solutions – Use Cases",hidden:false},
  {url:"https://gwi.ai",label:"Gen AI (gwi.ai)",section:"Solutions – Use Cases",hidden:false},
  {url:"/industries",label:"Industries (hub)",section:"Solutions – Industries",hidden:false},
  {url:"/industries/agencies",label:"Agencies",section:"Solutions – Industries",hidden:false},
  {url:"/industries/media",label:"Media",section:"Solutions – Industries",hidden:false},
  {url:"/industries/sports",label:"Sports",section:"Solutions – Industries",hidden:false},
  {url:"/industries/gaming",label:"Gaming",section:"Solutions – Industries",hidden:false},
  {url:"/industries/finance",label:"Finance",section:"Solutions – Industries",hidden:false},
  {url:"/industries/retail",label:"Retail",section:"Solutions – Industries",hidden:false},
  {url:"/blog",label:"Blog",section:"Resources",hidden:false},
  {url:"/reports",label:"Reports",section:"Resources",hidden:false},
  {url:"/webinars",label:"Webinars & Events",section:"Resources",hidden:false},
  {url:"/case-studies",label:"Case Studies",section:"Resources",hidden:false},
  {url:"/connecting-the-dots",label:"2026 Consumer Trends",section:"Resources",hidden:false},
  {url:"/on-the-dot-subscribe",label:"Newsletter",section:"Resources",hidden:false},
  {url:"/pricing",label:"Pricing",section:"Pricing",hidden:false},
  {url:"/respondent-level-data",label:"Respondent Level Data",section:"Footer – Solutions",hidden:false},
  {url:"/audience-activation",label:"Audience Activation",section:"Footer – Solutions",hidden:false},
  {url:"/fusions",label:"Data Partnerships (Fusions)",section:"Footer – Solutions",hidden:false},
  {url:"/partners",label:"Become a Partner",section:"Footer – Solutions",hidden:false},
  {url:"/about-us",label:"About Us",section:"Footer – Company",hidden:false},
  {url:"/careers",label:"Careers",section:"Footer – Company",hidden:false},
  {url:"/press-center",label:"Press",section:"Footer – Company",hidden:false},
  {url:"/contact",label:"Contact",section:"Footer – Company",hidden:false},
  {url:"https://trust.gwi.com",label:"Trust Center",section:"Footer – Company",hidden:false},
];

const INIT_JOURNEYS = {
  "insight-guru":[
    {stage:"Awareness",pages:["/data","/blog","/reports"],note:"Searches for data quality/methodology comparisons. Lands on /data or a report."},
    {stage:"Evaluation",pages:["/data","/platform","/respondent-level-data","/fusions"],note:"Deep dives on methodology, RLD, and data depth before agreeing to anything."},
    {stage:"Consideration",pages:["/platform","/pricing","/case-studies","/teams/research"],note:"Tests platform rigorously. Reads research team page to see if GWI 'gets them'."},
    {stage:"Acquisition",pages:["/platform","/api","/respondent-level-data"],note:"Leads platform trial for the team. Pushes into technical corners of the product."},
    {stage:"First User Adoption",pages:["/platform","/platform/spark","/respondent-level-data"],note:"First hands-on user. Anxiety: overwhelmed by breadth. Needs to export a chart fast."},
    {stage:"Retention",pages:["/reports","/connecting-the-dots","/webinars"],note:"Returns for new datasets, trend reports. Needs GWI to keep surprising them."},
    {stage:"Expansion",pages:["/teams/research","/api","/fusions"],note:"Gatekeeper. May push for API access or data fusions to expand team use."},
    {stage:"Advocacy",pages:["/case-studies","/partners"],note:"Quiet advocate. May contribute to a case study or refer peers."},
  ],
  "inspiration-hunter":[
    {stage:"Awareness",pages:["/connecting-the-dots","/reports","/blog","/on-the-dot-subscribe"],note:"Arrives via a shared trend piece. Immediately engaged if content is bold and visual."},
    {stage:"Evaluation",pages:["/platform/spark","/platform","/use-cases/content-strategy","/use-cases/agency-pitching"],note:"Speed-evaluates. If Spark doesn't deliver instant value they move on."},
    {stage:"Consideration",pages:["/platform/spark","/services/audience-profiling","/pricing"],note:"'Good enough' threshold is low. Needs one 'wow' moment to proceed."},
    {stage:"Acquisition",pages:["/platform/spark","/platform"],note:"Trial driven by creative exploration. Needs to see something shareable in session 1."},
    {stage:"First User Adoption",pages:["/platform/spark","/platform"],note:"Highest churn risk stage. If they can't create something useful in 10 mins, they're gone."},
    {stage:"Retention",pages:["/connecting-the-dots","/reports","/webinars","/on-the-dot-subscribe","/blog"],note:"Retained by content. Newsletter and trend reports are their re-engagement hook."},
    {stage:"Advocacy",pages:["/case-studies","/on-the-dot-subscribe"],note:"Natural sharers. Most likely to post a GWI stat or report on LinkedIn unprompted."},
  ],
  "commercial-closer":[
    {stage:"Awareness",pages:["/","/use-cases/agency-pitching","/industries/agencies","/case-studies"],note:"Responds to ROI-focused ads. Scans homepage for credibility, then hunts for case studies."},
    {stage:"Evaluation",pages:["/case-studies","/use-cases/agency-pitching","/teams/sales","/reports"],note:"Needs a recognisable brand name + an ROI stat within 30 seconds."},
    {stage:"Consideration",pages:["/pricing","/platform/spark","/services/analysis-and-reporting-services"],note:"Checks pricing and whether Spark gives fast answers."},
    {stage:"Acquisition",pages:["/platform","/platform/spark","/use-cases"],note:"Drives internal buy-in. Uses platform trial to show stakeholders a quick win."},
    {stage:"Purchase",pages:["/pricing","/contact","/about-us"],note:"Negotiating value. Needs to justify spend."},
    {stage:"First User Adoption",pages:["/platform/spark","/reports","/use-cases/agency-pitching"],note:"Uses GWI for pitch prep and audience snapshots. Spark is their go-to tool."},
    {stage:"Retention",pages:["/case-studies","/reports","/webinars"],note:"Retained if they keep winning pitches."},
    {stage:"Advocacy",pages:["/case-studies","/partners"],note:"Advocates loudly after a big win."},
  ],
  "strategic-leader":[
    {stage:"Evaluation",pages:["/","/about-us","/press-center","/case-studies"],note:"Homepage is a credibility gate. If logos + numbers don't impress in 5 seconds, they're out."},
    {stage:"Acquisition",pages:["/industries","/fusions","/partners","/services"],note:"Checks ecosystem fit. Does GWI integrate with existing data stack?"},
    {stage:"Purchase",pages:["/pricing","/contact","/about-us","https://trust.gwi.com"],note:"Budget holder. Legal/procurement team checks Trust Center."},
    {stage:"Expansion",pages:["/fusions","/api","/services","/partners"],note:"Signs off on expanded contracts."},
    {stage:"Advocacy",pages:["/case-studies","/press-center","/partners"],note:"Highest-value advocate. CAB participation, speaking at events."},
  ],
  "data-integrator":[
    {stage:"Awareness",pages:["/api","https://gwi.ai","/platform/spark"],note:"Arrives via technical search. /api is their homepage."},
    {stage:"Evaluation",pages:["/api","/data","/respondent-level-data","/fusions"],note:"Technical evaluation: REST endpoints, data schema, delivery format."},
    {stage:"Consideration",pages:["/api","https://trust.gwi.com","/pricing","/respondent-level-data"],note:"Runs POC. Checks GDPR/ISO compliance before raising internally."},
    {stage:"Acquisition",pages:["/api","/platform","/fusions"],note:"Builds a proof-of-concept integration."},
    {stage:"Purchase",pages:["https://trust.gwi.com","/pricing","/contact"],note:"Supports due diligence with security/compliance evidence."},
    {stage:"First User Adoption",pages:["/api","https://gwi.ai","/platform/spark"],note:"First adoption IS the integration build. API setup, pipeline config, Spark MCP connection."},
    {stage:"Retention",pages:["/api","/fusions","/audience-activation"],note:"Retained by reliability of the data feed and API stability."},
    {stage:"Expansion",pages:["/audience-activation","/fusions","/partners"],note:"Expands by enabling more internal teams to consume GWI data via their pipelines."},
  ],
};

const INIT_AUDIT = [
  {id:"aa-1",url:"/",label:"Homepage",priority:"Critical",personas:["insight-guru","inspiration-hunter","commercial-closer","strategic-leader"],stage:"Evaluation",issue:"Primary CTA is 'Book a demo' — wrong ask for self-serve personas. No self-selection path. Generic messaging serves no one optimally.",actions:[
    {id:"a1",text:"Add self-selection entry point (3 persona paths)",description:"The homepage currently treats all visitors the same. Adding a self-selection mechanism — even a simple 'I am a...' prompt or three distinct content paths — would allow Insight Gurus, Inspiration Hunters, and Commercial Closers to route themselves to the most relevant messaging and CTA. This reduces bounce rate and increases relevance without requiring a logged-in state.",status:"todo",metric:"",source:"",before:"",beforeDate:"",after:"",afterDate:""},
    {id:"a2",text:"Flip primary CTA to 'Sign up for free'",description:"The current dominant CTA is 'Book a demo', which creates friction for self-serve personas who want to explore before committing to a sales conversation. Moving 'Sign up for free' to the primary position aligns with how Inspiration Hunters and Commercial Closers actually want to engage.",status:"todo",metric:"Homepage sign-up CTA click rate",source:"GA4",before:"",beforeDate:"",after:"",afterDate:""},
    {id:"a3",text:"Add 'You'll get value in 10 minutes' proof point above fold",description:"Anxiety around time investment is one of the biggest blockers at the Awareness and Consideration stages. Adding a specific, credible time-to-value claim directly above the fold reduces that anxiety immediately.",status:"todo",metric:"",source:"",before:"",beforeDate:"",after:"",afterDate:""},
  ]},
  {id:"aa-2",url:"/platform",label:"Platform",priority:"Critical",personas:["insight-guru","inspiration-hunter","commercial-closer","data-integrator"],stage:"First User Adoption",issue:"No persona-specific framing. Doesn't prepare users for what they'll do in their first 10 minutes.",actions:[
    {id:"b1",text:"Add 'Start here' section per persona type",description:"Without a clear starting point, new users face blank-canvas anxiety. A 'Start here' section that branches by persona type gives each user a clear, relevant first action.",status:"todo",metric:"",source:"",before:"",beforeDate:"",after:"",afterDate:""},
    {id:"b2",text:"Include first-session use case walkthroughs",description:"First-session drop-off is highest when users don't know what to do next. Embedding short, persona-relevant walkthroughs keeps users in motion.",status:"todo",metric:"Scroll depth on /platform",source:"Hotjar",before:"",beforeDate:"",after:"",afterDate:""},
    {id:"b3",text:"Link directly to free sign-up with persona-specific copy",description:"The free sign-up CTA on /platform is currently generic. Tailoring the CTA copy to match each persona's primary motivation increases perceived relevance.",status:"todo",metric:"Free sign-up CTR from /platform",source:"GA4",before:"",beforeDate:"",after:"",afterDate:""},
  ]},
  {id:"aa-3",url:"/platform/spark",label:"Agent Spark",priority:"High",personas:["inspiration-hunter","commercial-closer","data-integrator"],stage:"Evaluation",issue:"Big AI promise with no example prompts. Blank canvas anxiety before they even log in.",actions:[
    {id:"c1",text:"Add 3–5 example prompts per persona",description:"Spark's value proposition is entirely dependent on users knowing what to ask. Without example prompts, visitors face a blank canvas.",status:"todo",metric:"",source:"",before:"",beforeDate:"",after:"",afterDate:""},
    {id:"c2",text:"Show sample output for each prompt",description:"Example prompts alone aren't enough — showing the actual output creates a 'this is what I'd get' moment.",status:"todo",metric:"Time on page /platform/spark",source:"GA4",before:"",beforeDate:"",after:"",afterDate:""},
    {id:"c3",text:"Reduce friction to 'Try it free' CTA",description:"The path from landing on /platform/spark to actually trying Spark should be as short as possible.",status:"todo",metric:"Sign-up CTR from /platform/spark",source:"GA4",before:"",beforeDate:"",after:"",afterDate:""},
  ]},
  {id:"aa-4",url:"/pricing",label:"Pricing",priority:"High",personas:["insight-guru","inspiration-hunter","commercial-closer","strategic-leader"],stage:"Consideration",issue:"Currently answers 'how much' but not 'is it worth it'. Creates anxiety rather than resolving it.",actions:[
    {id:"d1",text:"Add value framing per persona type",description:"Pricing pages that only show numbers create anxiety. Adding a short value frame per persona type shifts the page from 'cost' to 'return on investment'.",status:"todo",metric:"",source:"",before:"",beforeDate:"",after:"",afterDate:""},
    {id:"d2",text:"Include 'what you get in your first month' section",description:"First-month expectations are a major source of anxiety at the Consideration stage. A concrete section makes the investment feel tangible.",status:"todo",metric:"Scroll depth on /pricing",source:"Hotjar",before:"",beforeDate:"",after:"",afterDate:""},
    {id:"d3",text:"Make free trial CTA more prominent than demo CTA",description:"On the current pricing page, the demo CTA dominates. For self-serve personas, this creates a mismatch.",status:"todo",metric:"Free trial vs demo CTA ratio clicks",source:"GA4",before:"",beforeDate:"",after:"",afterDate:""},
  ]},
  {id:"aa-5",url:"/data",label:"Learn About Our Data",priority:"High",personas:["insight-guru","data-integrator"],stage:"Evaluation",issue:"Make-or-break page for Insight Guru and Data Integrator. If methodology detail isn't sufficient here they won't proceed.",actions:[
    {id:"e1",text:"Add sample size and wave frequency detail",description:"Insight Gurus need to validate GWI's data before they'll consider it credible. Sample size, geographic coverage, and wave frequency are the specific data points they look for.",status:"todo",metric:"",source:"",before:"",beforeDate:"",after:"",afterDate:""},
    {id:"e2",text:"Include data schema documentation for Data Integrators",description:"Data Integrators treat /data as a technical reference page. They need to understand the structure of GWI's data before they can assess integration feasibility.",status:"todo",metric:"Bounce rate on /data",source:"GA4",before:"",beforeDate:"",after:"",afterDate:""},
    {id:"e3",text:"Add independent validation/benchmarking references",description:"Both Insight Gurus and Data Integrators are sceptical by nature. Third-party validation provides the external credibility that GWI's own claims cannot.",status:"todo",metric:"",source:"",before:"",beforeDate:"",after:"",afterDate:""},
  ]},
];

const getPersonaColor = p => DEFAULT_PERSONA_COLORS[p.colorIndex % DEFAULT_PERSONA_COLORS.length];

// ── SHARED UI ─────────────────────────────────────────────────────────────────
function Dropdown({label,items,activeView,setView}){
  const [open,setOpen]=useState(false);
  const ref=useRef(null);
  const isActive=items.some(i=>i.id===activeView);
  useEffect(()=>{
    const h=e=>{if(ref.current&&!ref.current.contains(e.target))setOpen(false);};
    document.addEventListener("mousedown",h);
    return()=>document.removeEventListener("mousedown",h);
  },[]);
  return(
    <div ref={ref} style={{position:"relative"}}>
      <button onClick={()=>setOpen(v=>!v)} style={{padding:"6px 12px",borderRadius:8,fontSize:13,fontWeight:600,border:"none",cursor:"pointer",background:isActive?C.pink:open?C.grey3:"transparent",color:isActive?C.white:C.grey7,display:"flex",alignItems:"center",gap:4}}>
        {label}<span style={{fontSize:10,opacity:0.7}}>{open?"▲":"▼"}</span>
      </button>
      {open&&(
        <div style={{position:"absolute",top:"calc(100% + 6px)",left:0,background:C.white,border:`1px solid ${C.grey4}`,borderRadius:10,boxShadow:"0 8px 24px rgba(0,0,0,0.1)",zIndex:100,minWidth:200,overflow:"hidden",whiteSpace:"nowrap"}}>
          {items.map(item=>(
            <button key={item.id} onClick={()=>{setView(item.id);setOpen(false);}} style={{display:"block",width:"100%",textAlign:"left",padding:"10px 16px",fontSize:13,fontWeight:600,background:activeView===item.id?C.grey3:"transparent",color:activeView===item.id?C.black:C.grey8,border:"none",cursor:"pointer"}}
              onMouseEnter={e=>{if(activeView!==item.id)e.currentTarget.style.background=C.grey3;}}
              onMouseLeave={e=>{if(activeView!==item.id)e.currentTarget.style.background="transparent";}}>
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Arrow({label,isHighlight,isActive,onClick,wide,first,bgColor,textColor}){
  const bg=isActive?C.pink:isHighlight?C.white:bgColor||C.offBlack;
  const text=isActive?C.white:isHighlight?C.pink:C.white;
  const w=wide?180:120; const h=52;
  const cp="polygon(0 0,calc(100% - 18px) 0,100% 50%,calc(100% - 18px) 100%,0 100%,18px 50%)";
  return(
    <div onClick={onClick} style={{position:"relative",width:w,height:h,flexShrink:0,marginLeft:first?0:"-16px",zIndex:isActive?10:isHighlight?2:1,cursor:"pointer"}}>
      <div style={{position:"absolute",inset:0,clipPath:cp,background:bg,transition:"all 0.15s"}}/>
      <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",paddingLeft:"36px",paddingRight:"28px"}}>
        <span style={{fontSize:"11px",fontWeight:700,textAlign:"center",lineHeight:1.2,color:text}}>{label}</span>
      </div>
    </div>
  );
}

// ── JOURNEY SUMMARY PANEL ─────────────────────────────────────────────────────
function JourneySummaryPanel({personaId,journeys,setView,setActivePersonaForJourney}){
  const journey=journeys[personaId]||[];
  const [open,setOpen]=useState(null);
  if(!journey.length) return <div style={{background:"rgba(255,255,255,0.1)",borderRadius:12,padding:16,textAlign:"center"}}><p style={{color:"rgba(255,255,255,0.6)",fontSize:13,margin:0}}>No journey steps yet.</p></div>;
  return(
    <div>
      <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:16}}>
        {journey.map(j=>{const isOpen=open===j.stage;return(
          <button key={j.stage} onClick={()=>setOpen(isOpen?null:j.stage)} style={{background:isOpen?C.white:"transparent",color:isOpen?C.black:C.white,border:`1.5px solid ${C.white}`,fontSize:11,fontWeight:600,padding:"4px 12px",borderRadius:99,cursor:"pointer",transition:"all 0.15s"}}>{j.stage}</button>
        );})}
      </div>
      {open&&(()=>{
        const step=journey.find(j=>j.stage===open); if(!step) return null;
        const sc=STAGE_COLORS[open]||{};
        return(
          <div style={{background:sc.bg||C.grey3,border:`1px solid ${sc.border||C.grey5}`,borderRadius:10,padding:14,marginBottom:8}}>
            <p style={{fontSize:13,color:C.offBlack,margin:"0 0 10px"}}>{step.note}</p>
            <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
              {step.pages.map(url=><span key={url} style={{background:C.white,border:`1px solid ${C.grey5}`,fontSize:11,color:C.grey8,padding:"3px 8px",borderRadius:6,fontFamily:"monospace"}}>{url.replace("https://gwi.ai","gwi.ai").replace("https://trust.gwi.com","trust.gwi.com")}</span>)}
            </div>
          </div>
        );
      })()}
      <div style={{display:"flex",justifyContent:"flex-end",marginTop:4}}>
        <button onClick={()=>{setActivePersonaForJourney(personaId);setView("journey");}} style={{background:"transparent",border:"none",color:C.white,padding:"7px 0",fontSize:12,fontWeight:600,cursor:"pointer"}}>View full journey map →</button>
      </div>
    </div>
  );
}

// ── PERSONAS PAGE ─────────────────────────────────────────────────────────────
function PersonasPage({personas,journeys,setView,setActivePersonaForJourney}){
  const [active,setActive]=useState(personas[0]?.id);
  const p=personas.find(x=>x.id===active)||personas[0];
  if(!p) return <div style={{padding:32,color:C.grey7}}>No personas yet.</div>;
  const col=getPersonaColor(p);
  const cards=[
    {key:"website",title:"What they want from our website",content:p.website,span:true,dark:true},
    {key:"who",title:"Who they are",content:p.who},
    {key:"what",title:"What they do",content:p.what},
    {key:"drives",title:"What drives them",content:p.drives},
    {key:"bugs",title:"What bugs them",content:p.bugs},
    {key:"grabs",title:"What grabs their attention",content:p.grabs,span:true},
    ...(p.concerns?[{key:"concerns",title:"What concerns them",content:p.concerns,span:true}]:[]),
    ...(p.whyUs?[{key:"whyUs",title:"Why they use us",content:p.whyUs}]:[]),
    ...(p.platform?[{key:"platform",title:"How they use the platform",content:p.platform}]:[]),
  ].filter(c=>c.content);
  return(
    <div style={{display:"flex",height:"100%",background:C.grey2}}>
      <div style={{width:192,background:C.white,borderRight:`1px solid ${C.grey4}`,flexShrink:0,display:"flex",flexDirection:"column"}}>
        <div style={{padding:"12px 16px",fontSize:11,fontWeight:700,color:C.grey7,textTransform:"uppercase",letterSpacing:"0.05em",borderBottom:`1px solid ${C.grey4}`}}>Personas</div>
        {personas.map(persona=>{const isActive=active===persona.id;const pc=getPersonaColor(persona);return(
          <button key={persona.id} onClick={()=>setActive(persona.id)} style={{textAlign:"left",padding:"14px 16px",fontSize:13,fontWeight:600,borderLeft:`4px solid ${isActive?pc.border:"transparent"}`,background:isActive?pc.bg:"transparent",color:isActive?pc.text:C.grey8,border:"none",cursor:"pointer",transition:"all 0.15s"}}>{persona.label}</button>
        );})}
      </div>
      <div style={{flex:1,overflow:"auto",padding:24}}>
        <div style={{background:col.bg,border:`1px solid ${col.border}`,borderRadius:16,padding:24,marginBottom:24,display:"flex",alignItems:"flex-start",gap:24}}>
          <div style={{flexShrink:0,width:150,height:150}}>
            {p.id==="insight-guru"&&<svg width="150" height="150" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M180.2 24.8C188.68 24.8 197.193 31.5902 199.551 40.2658L199.659 40.6799C201.481 48.262 199.025 57.2071 193.194 63.8849L190.428 67.051L194.63 67.1984C200.001 67.3869 205.167 68.8938 209.666 71.6115L209.674 71.6174L209.684 71.6223C213.331 73.7728 215.93 76.4181 217.422 79.3156L217.434 79.3391C219.652 83.5077 220.046 88.8302 218.306 93.9572L218.302 93.967L218.299 93.9777C216.551 99.3145 212.767 104.021 207.89 106.873L207.839 106.904L207.791 106.936C207.709 106.99 207.598 107.055 207.408 107.163C207.272 107.241 207.081 107.353 206.892 107.473C206.37 107.778 205.662 108.164 205.071 108.549C204.472 108.939 203.805 109.442 203.264 110.119H203.263C202.473 111.068 202.082 112.22 201.853 113.192C201.738 113.681 201.652 114.183 201.584 114.656L201.417 115.941L198.617 137.341L198.6 137.47V138.947C198.549 140.461 198.448 142.093 198.033 143.39C197.652 144.578 197.168 145.049 196.588 145.2H196.2C195.472 145.2 194.594 144.859 193.48 144.031C192.404 143.232 191.32 142.143 190.146 140.922C189.945 140.644 189.749 140.427 189.588 140.261L189.415 140.086L171.926 122.298C169.187 119.461 165.671 115.887 161.347 114.407L161.322 114.399L161.296 114.391C159.499 113.829 157.497 113.5 155.2 113.5C154.186 113.5 153.602 113.499 153.133 113.529C152.644 113.561 152.266 113.627 151.742 113.715C139.851 114.756 128.532 118.953 117.775 123.136L115.918 123.859L116.633 125.718C117.881 128.961 119.103 132.204 120.329 135.455C121.544 138.68 122.763 141.911 124.005 145.144L112.564 147.327C112.138 147.384 111.694 147.469 111.421 147.515C111.084 147.571 110.836 147.6 110.6 147.6H109.771L109.603 147.767C109.394 147.711 109.267 147.648 109.132 147.603L108.855 147.497C107.507 146.918 106.674 145.561 106.039 144.112C105.001 141.691 104.899 139.629 104.799 137.341C104.796 135.976 104.69 134.471 104.367 132.94C103.557 128.286 102.447 123.344 101.349 118.553C99.7433 111.326 98.0728 103.944 97.2877 96.9758L97.2838 96.9484C96.3737 89.7687 95.4981 81.6709 98.8912 74.6887C102.039 68.499 109.125 64.2005 116.5 64.2004C117.232 64.2004 117.846 64.2003 118.356 64.2004C118.591 64.2638 118.708 64.2789 118.752 64.2844L118.876 64.3H119.2C119.457 64.3 119.707 64.2746 119.95 64.2277C120.17 64.2219 120.385 64.216 120.539 64.2121C120.973 64.1799 121.003 64.175 121.096 64.1591 121.212 64.1252C121.275 64.1054 121.437 64.0445 121.533 64.0002C121.697 63.9092 122.129 63.5526 122.353 63.2541C122.477 62.6174C122.862 62.1066 123.137 61.5158 123.261 60.8918L123.272 60.8381L123.28 60.7824C123.976 55.9078 125.219 50.3097 129.114 46.4142C133.112 42.4162 138.664 41.2864 144.793 40.0607L144.803 40.0588C148.152 39.3694 151.858 38.6345 155.173 37.2443L155.184 37.2394L155.195 37.2355C158.411 35.8419 161.362 33.8264 164.272 31.7189C168.401 28.799 172.366 26.0699 177.08 25.0637C178.162 24.8856 179.138 24.8 180.2 24.8Z" fill="#FF0077" stroke="black" strokeWidth="4"/><path d="M177.5 175.5H124.6V210.5H177.5V175.5Z" fill="black" stroke="black" strokeWidth="4"/><path d="M142.5 190.2L178.1 198V179.4L142.5 190.2Z" fill="black"/><path d="M244.3 272.2C247.4 272.2 248.6 268.2 246.1 266.3C226.7 252.4 179.1 218.4 177.5 218.4H124.6L54.4 266.2C51.8 268 53 272.1 56.1 272.1H244.2L244.3 272.2Z" fill="white" stroke="black" strokeWidth="4"/><path d="M151.6 189.1C129.3 189.3 111.1 171.2 111.1 148.8V108.3C111.1 105.5 113.3 103.3 116.1 103.3H186.8C189.6 103.3 191.8 105.6 191.8 108.3L191.6 149C191.5 171 173.7 188.8 151.7 189L151.6 189.1Z" fill="black" stroke="black" strokeWidth="4"/><path d="M111.1 153C105 153 100 148 100 141.9C100 135.8 105 130.8 111.1 130.8V153Z" fill="black" stroke="black" strokeWidth="4"/><path d="M191.6 130.8C197.7 130.8 202.7 135.8 202.7 141.9C202.7 148 197.7 153 191.6 153V130.8Z" fill="black" stroke="black" strokeWidth="4"/><path d="M150 211.4V272.2" stroke="black" strokeWidth="4"/><path d="M177.5 198H124.6V218.5H177.5V198Z" fill="white" stroke="black" strokeWidth="4"/><path d="M150 235.9H162.1" stroke="black" strokeWidth="4" strokeLinecap="round"/><path d="M128.9 158.3C138.731 158.3 146.7 150.331 146.7 140.5C146.7 130.669 138.731 122.7 128.9 122.7C119.069 122.7 111.1 130.669 111.1 140.5C111.1 150.331 119.069 158.3 128.9 158.3Z" stroke="white" strokeWidth="4" strokeMiterlimit="10"/><path d="M173.9 158.3C183.731 158.3 191.7 150.331 191.7 140.5C191.7 130.669 183.731 122.7 173.9 122.7C164.069 122.7 156.1 130.669 156.1 140.5C156.1 150.331 164.069 158.3 173.9 158.3Z" stroke="white" strokeWidth="4" strokeMiterlimit="10"/><path d="M146.7 140.5H156.1" stroke="white" strokeWidth="4" strokeMiterlimit="10"/></svg>}
            {p.id==="inspiration-hunter"&&<svg width="150" height="150" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M150.6 211.4C140.5 211.4 130.4 209.5 120.9 205.6C111.4 201.7 102.5 196 94.8 188.3C87.1 180.6 72 159.5 68.2 150L75.6 139.9C83.6 129 90.5 117.4 96.1 105.1L105.1 83.3C117 57 140.5 53.7 150.6 53.7" fill="#FF0077"/><path d="M152 211.4C162.1 211.4 172.2 209.5 181.7 205.6C191.2 201.7 200.1 196 207.8 188.3C215.5 180.6 230.6 159.5 234.4 150L227 139.9C219 129 212.1 117.4 206.5 105.1L197.5 83.3C185.6 57 162.1 53.7 152 53.7" fill="#FF0077"/><path d="M177.8 175.5H124.9V272.2H177.8V175.5Z" fill="white" stroke="black" strokeWidth="4"/><path d="M142.3 190.2L177.8 198V179.4L142.3 190.2Z" fill="black"/><path d="M245.8 275L235.9 244.5C232.9 236.1 225.9 229.9 217.2 227.8C201.5 224 178 218.4 177.2 218.4H124.3L84.1999 228C75.9999 230 69.2 235.8 66 243.6L54.2 275H245.9H245.8Z" fill="black"/><path d="M151.3 153.1C178.749 153.1 201 130.849 201 103.4C201 75.9515 178.749 53.7 151.3 53.7C123.851 53.7 101.6 75.9515 101.6 103.4C101.6 130.849 123.851 153.1 151.3 153.1Z" fill="#FF0077"/><path d="M151.5 189.1C129.2 189.3 111 171.2 111 148.8V108.3C111 105.5 113.2 103.3 116 103.3H186.7C189.5 103.3 191.7 105.6 191.7 108.3L191.5 149C191.4 171 173.6 188.8 151.6 189L151.5 189.1Z" fill="white" stroke="black" strokeWidth="4"/><path d="M151.2 105.6C151.2 117 140.1 126.3 126.4 126.3C112.7 126.3 101.6 117 101.6 105.6C101.6 94.2 137.7 84.9 151.4 84.9C151.4 84.9 151.2 94.2 151.2 105.6Z" fill="#FF0077"/><path d="M150.9 105.6C150.9 117 162 126.3 175.7 126.3C189.4 126.3 200.5 117 200.5 105.6C200.5 94.2 164.4 84.9 150.7 84.9C150.7 84.9 150.9 94.2 150.9 105.6Z" fill="#FF0077"/><path d="M191.6 120.5C187.3 123.5 181.7 126.3 175.7 126.3C162 126.3 150.9 117 150.9 105.6H150.7C150.7 117 139.6 126.3 125.9 126.3C112.2 126.3 115 123.7 110.9 121.1" stroke="black" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/><path d="M110.8 153C104.7 153 99.7 148 99.7 141.9C99.7 135.8 104.7 130.8 110.8 130.8V153Z" fill="white" stroke="black" strokeWidth="4"/><path d="M191.7 130.8C197.8 130.8 202.8 135.8 202.8 141.9C202.8 148 197.8 153 191.7 153V130.8Z" fill="white" stroke="black" strokeWidth="4"/><path d="M177.9 204.2H124.9V233.9H177.9V204.2Z" fill="black"/><path d="M152 211.4C162.1 211.4 172.2 209.5 181.7 205.6C191.2 201.7 200.1 196 207.8 188.3C214.3 181.8 226 165.8 231.8 155.2C233.5 152.1 233.2 148.4 231.2 145.6L227 139.9C219 129 212.1 117.4 206.5 105.1L197.5 83.3C185.6 57 162.1 53.7 152 53.7H150.6C140.5 53.7 117 57 105.1 83.3L96.1 105.1C90.5 117.4 83.6 129.1 75.6 139.9L71.4 145.6C69.3 148.4 69.1 152.2 70.8 155.2C76.6 165.8 88.4 181.8 94.8 188.3C102.5 196 111.4 201.8 120.9 205.6C130.4 209.4 140.5 211.4 150.6 211.4" stroke="black" strokeWidth="4" strokeMiterlimit="10"/></svg>}
            {p.id==="commercial-closer"&&<svg width="150" height="150" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M256.7 272.2C256.7 232.1 224.2 199.6 184.1 199.6H120.8C80.7 199.6 48.2 232.1 48.2 272.2H256.7Z" fill="#FF0077" stroke="black" strokeWidth="4"/><path d="M124.8 210.5L152.4 238.5L180 210.5" fill="white"/><path d="M124.8 210.5L152.4 238.5L180 210.5" stroke="black" strokeWidth="4" strokeLinecap="round"/><path d="M211.5 88C205.8 72.4 188.7 67.6 185.9 69.2C186.4 57.9 180 46.1 164.3 44.2C132.2 21.2 95.2 42.2 99.7 65.6C75 66.4 97 88.8 102.3 91.7C90.9 99.5 112.2 139 112.1 140.5L199.7 136.8C199.7 136.8 218.1 106.1 211.5 88Z" fill="black"/><path d="M180.1 92.4C174.9 92.4 130 92.4 124.8 92.4H120.3C115.8 92.4 112.1 96 112.1 100.5V202.3C112.1 207.8 116.5 212.3 122 212.3H182.3C187.8 212.3 192.3 207.9 192.3 202.3L192.7 100.4C192.7 95.9 189 92.2 184.5 92.3H180.1V92.4Z" fill="white" stroke="black" strokeWidth="4"/><path d="M112.1 145.3C106 145.3 101 140.3 101 134.2C101 128.1 106 123.1 112.1 123.1V145.3Z" fill="white" stroke="black" strokeWidth="4"/><path d="M192.7 123C198.8 123 203.8 128 203.8 134.1C203.8 140.2 198.8 145.2 192.7 145.2V123Z" fill="white" stroke="black" strokeWidth="4"/><path d="M129.8 152C139.631 152 147.6 144.031 147.6 134.2C147.6 124.369 139.631 116.4 129.8 116.4C119.969 116.4 112 124.369 112 134.2C112 144.031 119.969 152 129.8 152Z" stroke="black" strokeWidth="4" strokeMiterlimit="10"/><path d="M174.8 152C184.631 152 192.6 144.031 192.6 134.2C192.6 124.369 184.631 116.4 174.8 116.4C164.969 116.4 157 124.369 157 134.2C157 144.031 164.969 152 174.8 152Z" stroke="black" strokeWidth="4" strokeMiterlimit="10"/><path d="M147.6 134.2H157.1" stroke="black" strokeWidth="4" strokeMiterlimit="10"/><path d="M152.4 235.9V272.2" stroke="black" strokeWidth="4"/><path d="M192.7 206.4C192.7 209.2 190.5 211.4 187.7 211.4H117.1C114.3 211.4 112.1 209.2 112.1 206.4V152.4L113.5 153.6C120.9 160.2 132.1 161.8 141.3 157.5H141.5C148.5 154.2 156.5 154.2 163.4 157.5C172.6 161.8 183.7 160.3 191.1 153.8L192.8 152.3V206.3L192.7 206.4Z" fill="black"/><path d="M152.4 272.2L125.1 257.9L133.1 232.7L116.6 226.7L122.6 212.4H126.7L152.4 238.5V272.2Z" stroke="black" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/><path d="M152.4 272.2L179.7 257.9L171.7 232.7L188.2 226.7L182.1 212.4H178.1L152.4 238.5V272.2Z" stroke="black" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/></svg>}
            {p.id==="strategic-leader"&&<svg width="150" height="150" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#sl)"><path d="M111.59 179.71C106.09 181.75 97.94 181.34 95.06 175.37C93.63 172.41 93.73 168.65 91.41 166.31C89.05 163.94 84.71 163.64 83.44 160.54C82.06 157.16 85.49 152.67 82.54 150.04C82.03 149.59 81.4 149.3 80.75 149.1C77.52 148.09 73.95 148.68 70.8 147.32C69.14 146.6 67.66 145.21 67.3 143.44C66.77 140.8 68.86 138.13 69.98 135.89C70.23 135.07C70.21 134.52 69.71 134.13 69.26 133.82C62.62 129.26 56.38 123.19 59.77 114.42C61.42 110.16 64.9 106.89 69.09 105.09C71.54 104.04 74.12 103.41 76.7 103.43C77.13 102.19C74.36 100.24 71.91 97.85 70.16 94.97C67.45 90.54 66.9 85.47 68.25 80.5C71.54 68.39 81.65 67.49 94.59 74.22C96.88 75.42 99.15 76.08 101.34 76.45C103.65 74.75C105.77 60.67 119.86 63.27 125.71 64.99C128.23 63.16C128.35 59.53 129.04 52.95 132.29 48.1C136.93 41.19 148.85 43.29 157.92 34.15C169.63 22.38 180.92 19.87 188.67 31.87C196 43.21 190.92 53.05 187.23 57.92C188.47 60.03C191.28 59.62 195.28 59.67 199.7 61.68C208.69 65.77 212.04 73.22 210.7 80.95C210.33 83.11 209.35 85.19 208.21 86.99C210.1 90.89C213.87 91.35 218.66 91.93 218.66 91.93C234.34 93.07 251.7 99.09 248.23 116.59C246.85 123.57 243.19 129.85 237.23 133.86C234.71 135.56 231.9 136.8 228.99 137.66C223.11 142.09C227.76 145.69 231.69 149.18 233.32 155.89C235.33 164.18 232.67 173.82 225.9 179.2C220.6 183.41 213.08 184.67 206.74 182.49C204.57 184.44C205.07 186.95 204.7 189.65 203.42 191.88C201.85 194.62 198.83 196.51 195.72 197.11C192.99 197.63 190.43 196.21 188.85 195.02C186.11 195.44C178.91 205.43 156.47 205.23 150.96 190.07L125.14 176.48L111.61 179.73" fill="white" stroke="black" strokeWidth="4" strokeLinecap="round"/><path d="M114.88 123.25C110.78 123.25 107.45 126.56 107.45 130.66V164.11C107.45 186.33 125.49 204.33 147.72 204.28H147.93C170.08 204.23 188 186.26 188 164.11V130.78C188 126.69 184.69 123.37 180.6 123.37L117 123.24L114.88 123.25Z" fill="black" stroke="black" strokeWidth="4"/><path d="M243.56 268.64L233.62 238.15C230.62 229.79 223.6 223.5 214.96 221.44C199.26 217.68 173.06 212.08 173.06 212.08H122.06L81.91 221.64C73.68 223.6 66.89 229.39 63.67 237.21L51.87 268.6L243.54 268.65L243.56 268.64Z" fill="#FF0077" stroke="black" strokeWidth="4"/><path d="M171.26 167.38H124.18V215.79H171.26V167.38Z" fill="black" stroke="black" strokeWidth="4"/><path d="M157.96 268.61H138.37C122.88 268.61 118.33 268.61 118.33 268.61L110.33 215.09L148.12 208.08L186 214.88L178 268.62H157.96V268.61Z" fill="black" stroke="black" strokeWidth="4"/><path d="M176.8 214.13C176.8 233.27 163.78 248.79 147.72 248.79C131.66 248.79 118.64 233.27 118.64 214.13" stroke="white" strokeWidth="4" strokeLinecap="round"/></g><defs><clipPath id="sl"><rect width="201.68" height="248.64" fill="white" transform="translate(49 22)"/></clipPath></defs></svg>}
            {p.id==="data-integrator"&&<svg width="150" height="150" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#di)"><path d="M181.18 80.97C181.18 80.97 204.83 70.25 187.67 58.37C166.91 45.72 102.26 59.62 101.58 85.65C101.08 104.69 101.58 129.71 101.58 129.71L198.93 130.34V101.26C198.93 91.94 194.02 83.47 181.18 80.96V80.97Z" fill="black"/><path d="M261.27 248.74L249.74 215.49C246.26 206.37 238.12 199.52 228.1 197.27C209.89 193.17 181.39 187.07 180.5 187.07H120.36L73.8 197.49C64.26 199.63 56.38 205.94 52.64 214.47L38.96 248.69L253.5 248.74H261.27Z" fill="#FF0077" stroke="black" strokeWidth="4"/><path d="M150.11 227.11C150.11 227.11 123.66 210.47 123.66 195.86V169.41H176.56V195.86C176.56 210.47 150.11 227.11 150.11 227.11Z" fill="white" stroke="black" strokeWidth="4"/><path d="M141.06 184.11L176.62 191.88V173.26L141.06 184.11Z" fill="black"/><path d="M109.6 146.91C103.46 146.91 98.48 141.93 98.48 135.79C98.48 129.65 103.46 124.67 109.6 124.67V146.91Z" fill="white" stroke="black" strokeWidth="4"/><path d="M190.45 124.67C196.59 124.66 201.58 129.63 201.59 135.77C201.6 141.91 196.63 146.9 190.49 146.91L190.45 124.67Z" fill="white" stroke="black" strokeWidth="4"/><path d="M109.8 111.01C109.8 92.29 127.85 83.87 150.11 83.87C172.37 83.87 190.42 92.29 190.42 111.01L190.24 143.19C190.11 165.2 172.31 183.01 150.3 183.17C127.96 183.32 109.77 165.24 109.8 142.9V111.02V111.01Z" fill="white" stroke="black" strokeWidth="4"/><path d="M109.86 130.35H190.37" stroke="black" strokeWidth="4" strokeMiterlimit="10"/><path d="M131.89 144.8C139.87 144.8 146.34 138.331 146.34 130.35C146.34 122.369 139.87 115.9 131.89 115.9C123.909 115.9 117.44 122.369 117.44 130.35C117.44 138.331 123.909 144.8 131.89 144.8Z" fill="white" stroke="black" strokeWidth="4" strokeMiterlimit="10"/><path d="M168.45 144.8C176.431 144.8 182.9 138.331 182.9 130.35C182.9 122.369 176.431 115.9 168.45 115.9C160.469 115.9 154 122.369 154 130.35C154 138.331 160.469 144.8 168.45 144.8Z" fill="white" stroke="black" strokeWidth="4" strokeMiterlimit="10"/><path d="M164.27 149.21H135.96C132.43 149.21 129.58 152.07 129.58 155.59V161.42H143.74C147.27 161.42 150.12 158.56 150.12 155.04C150.12 158.57 152.98 161.42 156.5 161.42H170.66V155.59C170.66 152.06 167.8 149.21 164.28 149.21H164.27Z" fill="black"/><path d="M150.11 227.11V248.71" stroke="black" strokeWidth="4"/><path d="M150.11 227.11L131.89 219.36L118.25 234.83L112.914 201.856C112.519 199.412 113.043 196.909 114.387 194.831L122.31 182.57L122.87 186.29C124.46 196.89 129.44 206.69 137.07 214.23L150.11 227.11Z" fill="#FF0077" stroke="black" strokeWidth="4"/><path d="M149.55 227.11L167.77 219.36L181.41 234.83L186.746 201.856C187.141 199.412 186.616 196.909 185.273 194.831L177.35 182.57L176.79 186.29C175.2 196.89 170.22 206.69 162.59 214.23L149.55 227.11Z" fill="#FF0077" stroke="black" strokeWidth="4"/></g><defs><clipPath id="di"><rect width="228.08" height="203.74" fill="white" transform="translate(36 47)"/></clipPath></defs></svg>}
          </div>
          <div style={{flex:1}}>
            <h2 style={{color:C.black,fontSize:24,fontWeight:700,margin:0}}>{p.label}</h2>
            <p style={{color:C.black,marginTop:8,fontSize:18,fontWeight:600,lineHeight:1.3}}>{p.tagline}</p>
            <p style={{color:C.black,marginTop:4,fontSize:15,fontWeight:500}}>{p.entry}</p>
            <div style={{display:"flex",flexWrap:"wrap",gap:8,marginTop:16}}>
              {p.traits.map(t=><span key={t} style={{background:col.tag.bg,color:col.tag.text,border:`1px solid ${col.border}`,fontSize:12,fontWeight:600,padding:"4px 10px",borderRadius:99}}>{t}</span>)}
            </div>
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
          {cards.map(card=>(
            <div key={card.key} style={{gridColumn:card.span?"1 / -1":"auto",background:card.dark?C.black:C.white,border:`1px solid ${card.dark?C.black:C.grey4}`,borderRadius:12,padding:16}}>
              <h3 style={{fontSize:13,fontWeight:700,marginBottom:8,color:card.dark?C.white:C.black}}>{card.title}</h3>
              <p style={{fontSize:13,lineHeight:1.6,color:card.dark?C.grey5:C.grey8,margin:0}}>{card.content}</p>
              {card.key==="website"&&(
                <div style={{marginTop:16,paddingTop:16,borderTop:"1px solid rgba(255,255,255,0.1)"}}>
                  <h4 style={{fontSize:12,fontWeight:700,color:C.white,marginBottom:4}}>Website Journey</h4>
                  <p style={{fontSize:12,color:C.grey6,marginBottom:12}}>Click any stage to see which pages this persona visits and why.</p>
                  <JourneySummaryPanel personaId={p.id} journeys={journeys} setView={setView} setActivePersonaForJourney={setActivePersonaForJourney}/>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── CUSTOMER MAPPING ──────────────────────────────────────────────────────────
function CustomerMappingPage({stages,personas,journeys}){
  const [activeStage,setActiveStage]=useState("awareness");
  const [signupMode,setSignupMode]=useState(true);
  const stage=stages.find(s=>s.id===activeStage);
  const visibleStages=signupMode?stages.filter(s=>s.signupRole!=="none"):stages;
  const arrowBg=s=>{
    if(signupMode){
      if(s.signupRole==="owned") return{bg:C.black,text:C.white};
      if(s.signupRole==="bridge") return{bg:C.white,text:C.pink,highlight:true};
      if(s.signupRole==="handoff") return{bg:C.offBlack,text:C.white};
      return{bg:C.grey5,text:C.grey8};
    }
    if(s.highlight) return{bg:C.white,text:C.pink,highlight:true};
    return{bg:C.offBlack,text:C.white};
  };
  return(
    <div style={{background:C.grey2,display:"flex",flexDirection:"column",height:"100%",overflow:"auto"}}>
      <div style={{padding:"32px 32px 16px",display:"flex",alignItems:"flex-start",justifyContent:"space-between"}}>
        <div>
          <h1 style={{color:C.black,fontSize:24,fontWeight:800,margin:0}}>Customer Lifecycle Map</h1>
          <p style={{color:C.grey7,fontSize:14,marginTop:6}}>Click any stage to explore the HMW, GWI goal, and user Push / Pull / Habit / Anxiety</p>
        </div>
        <div style={{background:C.grey4,borderRadius:8,padding:4,display:"flex",gap:4,flexShrink:0,marginTop:4}}>
          <button onClick={()=>{setSignupMode(true);setActiveStage("awareness");}} style={{background:signupMode?C.black:"transparent",color:signupMode?C.white:C.grey7,borderRadius:6,padding:"6px 14px",fontSize:12,fontWeight:600,border:"none",cursor:"pointer"}}>Free Sign-up Journey</button>
          <button onClick={()=>{setSignupMode(false);setActiveStage("awareness");}} style={{background:!signupMode?C.offBlack:"transparent",color:!signupMode?C.white:C.grey7,borderRadius:6,padding:"6px 14px",fontSize:12,fontWeight:600,border:"none",cursor:"pointer"}}>Full Lifecycle</button>
        </div>
      </div>
      <div style={{padding:"0 32px 24px"}}>
        <div style={{display:"flex",alignItems:"stretch"}}>
          {visibleStages.map((s,i)=>{const arb=arrowBg(s);return(<Arrow key={s.id} label={s.label} isHighlight={!!arb.highlight} isActive={activeStage===s.id} onClick={()=>setActiveStage(activeStage===s.id?null:s.id)} wide={s.id==="first-user-adoption"} first={i===0} bgColor={arb.bg} textColor={arb.text}/>);})}
        </div>
        {signupMode&&(
          <div style={{display:"flex",gap:20,marginTop:12}}>
            {[["#101720","Website owns this"],[C.pink,"Website sets expectation"],["#2A3447","Website hands off"]].map(([col,lbl])=>(
              <div key={lbl} style={{display:"flex",alignItems:"center",gap:6}}><div style={{width:10,height:10,borderRadius:"50%",background:col}}/><span style={{fontSize:12,color:C.grey7}}>{lbl}</span></div>
            ))}
          </div>
        )}
      </div>
      {stage&&(
        <div style={{padding:"0 32px 32px",flex:1}}>
          <div style={{background:C.white,borderRadius:16,border:`1px solid ${C.grey4}`,padding:24}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:20,flexWrap:"wrap"}}>
              {stage.highlight&&!signupMode&&<span style={{background:C.pink,color:C.white,fontSize:11,fontWeight:700,padding:"4px 10px",borderRadius:99}}>Focus Stage</span>}
              <h2 style={{color:C.black,fontSize:20,fontWeight:700,margin:0}}>{stage.label}</h2>
              {signupMode&&<span style={{background:signupRoleConfig[stage.signupRole].pill.bg,color:signupRoleConfig[stage.signupRole].pill.text,fontSize:11,fontWeight:700,padding:"4px 10px",borderRadius:99}}>{signupRoleConfig[stage.signupRole].label}</span>}
            </div>
            {signupMode&&(
              <div style={{background:C.grey3,border:`1px solid ${C.grey5}`,borderRadius:12,padding:16,marginBottom:16}}>
                <div style={{fontSize:11,fontWeight:700,color:C.black,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:8}}>Website's Role in Free Sign-up</div>
                <p style={{color:C.offBlack,fontSize:13,lineHeight:1.6,margin:0,marginBottom:14}}>{stage.signupNote}</p>
                <div style={{fontSize:11,fontWeight:700,color:C.black,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:8}}>Personas most active at this stage</div>
                <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                  {personas.filter(p=>(journeys[p.id]||[]).some(j=>j.stage===stage.label)).map(p=>(<span key={p.id} style={{background:"transparent",color:C.black,border:`1px solid ${C.black}`,fontSize:12,fontWeight:600,padding:"5px 12px",borderRadius:99}}>{p.label}</span>))}
                </div>
              </div>
            )}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <div style={{background:C.grey3,border:`1px solid ${C.grey5}`,borderRadius:12,padding:"24px 28px",display:"flex",flexDirection:"column"}}>
                <div style={{fontSize:11,fontWeight:700,color:C.black,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:12}}>How Might We</div>
                <p style={{color:C.offBlack,fontSize:26,fontWeight:100,lineHeight:1.4,fontStyle:"italic",margin:0}}>"{stage.hmw}"</p>
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:12}}>
                <div style={{background:C.white,border:`1px solid ${C.grey4}`,borderRadius:12,padding:16}}>
                  <div style={{fontSize:11,fontWeight:700,color:C.black,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:8}}>GWI Goal</div>
                  <p style={{color:C.offBlack,fontSize:13,margin:0}}>{stage.gwi_goal}</p>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                  {[["Push",stage.push],["Pull",stage.pull],["Habit",stage.habit],["Anxiety",stage.anxiety]].map(([label,content])=>(
                    <div key={label} style={{background:C.white,border:`1px solid ${C.grey4}`,borderRadius:12,padding:16}}>
                      <div style={{fontSize:11,fontWeight:700,color:C.black,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:8}}>{label}</div>
                      <p style={{color:C.grey8,fontSize:13,lineHeight:1.6,margin:0}}>{content}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {!signupMode&&(
              <div style={{marginTop:20}}>
                <div style={{fontSize:11,fontWeight:700,color:C.black,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:8}}>Personas most active at this stage</div>
                <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                  {personas.filter(p=>(journeys[p.id]||[]).some(j=>j.stage===stage.label)).map(p=>(<span key={p.id} style={{background:"transparent",color:C.black,border:`1px solid ${C.black}`,fontSize:12,fontWeight:600,padding:"5px 12px",borderRadius:99}}>{p.label}</span>))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ── AFFINITY MAP ──────────────────────────────────────────────────────────────
function AffinityPage({personas,stages}){
  const INIT_CLUSTERS = [
    {
      id:"cost-anxiety",name:"Cost & Value Anxiety",color:"#E07B2A",
      theme:"Across every stage, cost is the single most persistent blocker — but the anxiety isn't just about price, it's about whether the return will justify the risk.",
      insight:"The website needs to reframe spend as investment at every touchpoint. 'How much does it cost?' must always be answered alongside 'what will you get back?' — particularly on /pricing, the homepage, and in CTAs. Time-to-value messaging directly counters this cluster.",
      signals:[
        {text:"Cost is prohibitive",type:"anxiety",stage:"Awareness",personas:["insight-guru","inspiration-hunter","commercial-closer"]},
        {text:"Cost will be prohibitive and the sales person might waste my time",type:"anxiety",stage:"Evaluation",personas:["insight-guru","strategic-leader"]},
        {text:"This service won't cater to my needs; sceptical of syndicated data",type:"anxiety",stage:"Consideration",personas:["insight-guru"]},
        {text:"Cost will be high — will we use it enough to get value for money?",type:"anxiety",stage:"Acquisition",personas:["commercial-closer","strategic-leader"]},
        {text:"The cost is still too much; my organisation did not see the benefit",type:"anxiety",stage:"Purchase",personas:["strategic-leader"]},
        {text:"ROI, ROI, and more ROI. Nothing matters as much as delivering demonstrable returns",type:"drives",stage:"Cross-stage",personas:["commercial-closer"]},
        {text:"Licensing and ROI",type:"concerns",stage:"Cross-stage",personas:["strategic-leader"]},
      ]
    },
    {
      id:"speed-friction",name:"Speed & Friction",color:"#5461C8",
      theme:"Time pressure is a constant across all personas — they need answers fast, and any friction in getting there is a reason to abandon.",
      insight:"The website must eliminate unnecessary steps between intent and value. Every page should ask: can someone get what they need in under 30 seconds? Spark demos, pre-built reports, and fast CTAs directly address this cluster.",
      signals:[
        {text:"Fitting the task into existing workload while under time pressure",type:"habit",stage:"Consideration",personas:["insight-guru","inspiration-hunter"]},
        {text:"Lack of speed. Unnecessary friction in their workflows",type:"bugs",stage:"Cross-stage",personas:["inspiration-hunter"]},
        {text:"Need to continue everything they already do; no time to learn a new tool",type:"habit",stage:"Acquisition",personas:["inspiration-hunter","commercial-closer"]},
        {text:"They need to work at speed and can't spend time learning a new tool",type:"habit",stage:"First User Adoption",personas:["inspiration-hunter","commercial-closer"]},
        {text:"Too busy to actively find out what's new",type:"habit",stage:"Retention",personas:["inspiration-hunter","commercial-closer"]},
        {text:"Platform usability and speed to insight",type:"concerns",stage:"Cross-stage",personas:["inspiration-hunter"]},
        {text:"How GWI fuels and/or validates strategic thinking. The sheer accessibility of insights",type:"grabs",stage:"Cross-stage",personas:["inspiration-hunter"]},
      ]
    },
    {
      id:"trust-credibility",name:"Trust & Credibility",color:"#154B5B",
      theme:"Before committing, every persona needs proof that GWI is credible — whether that's data quality, client logos, or compliance certification.",
      insight:"Credibility signals must be front-loaded. The homepage, /data, and /case-studies pages are the primary trust-building surfaces. Each persona needs a different type of proof: Insight Gurus want methodology, Strategic Leaders want logos, Data Integrators want compliance.",
      signals:[
        {text:"Making absolutely sure the advice they give or conclusions they draw are accurate and reliable",type:"drives",stage:"Cross-stage",personas:["insight-guru"]},
        {text:"Data trustworthiness — if the data's wrong, they're wrong",type:"concerns",stage:"Cross-stage",personas:["insight-guru"]},
        {text:"Trustworthiness of their data source. One version of the truth",type:"concerns",stage:"Cross-stage",personas:["strategic-leader"]},
        {text:"Security, compliance, and data governance. GDPR and ISO certification",type:"concerns",stage:"Cross-stage",personas:["data-integrator"]},
        {text:"GWI is a trustworthy company; at every point I've seen what I needed and it was 'easy'",type:"pull",stage:"Purchase",personas:["strategic-leader","commercial-closer"]},
        {text:"Proof before commitment. They want to validate GWI's data quality and methodology rigorously",type:"website",stage:"Cross-stage",personas:["insight-guru"]},
        {text:"Instant credibility signals — recognisable logos, impressive scale stats",type:"website",stage:"Cross-stage",personas:["strategic-leader"]},
      ]
    },
    {
      id:"self-serve-vs-sales",name:"Self-Serve vs Sales Friction",color:"#FF0077",
      theme:"Self-serve personas don't want to talk to a salesperson — being forced into a sales conversation is a conversion killer.",
      insight:"The website's primary CTA needs to be 'Sign up for free', not 'Book a demo'. Every persona except Strategic Leader wants to evaluate independently before engaging with sales. The website should make self-service the path of least resistance.",
      signals:[
        {text:"A way to self-serve the platform — trial access without needing a sales call",type:"website",stage:"Cross-stage",personas:["insight-guru"]},
        {text:"The sales person might waste my time",type:"anxiety",stage:"Evaluation",personas:["insight-guru","inspiration-hunter"]},
        {text:"Clear signposting to ready-made reports they can take straight into a pitch",type:"website",stage:"Cross-stage",personas:["inspiration-hunter"]},
        {text:"Fast proof of ROI — a recognisable client name or a strong ROI stat within seconds",type:"website",stage:"Cross-stage",personas:["commercial-closer"]},
        {text:"Word of mouth, event, CAB referral — rarely cold website traffic",type:"drives",stage:"Cross-stage",personas:["strategic-leader"]},
        {text:"Overcoming grabbing something from existing sources during time pressure",type:"habit",stage:"Evaluation",personas:["insight-guru","inspiration-hunter"]},
      ]
    },
    {
      id:"blank-canvas-anxiety",name:"Blank Canvas Anxiety",color:"#963CBD",
      theme:"When users don't know where to start, they don't start at all — the fear of a new, complex tool causes drop-off before any value is experienced.",
      insight:"First User Adoption is the highest-risk stage. The website sets expectations that shape the first login experience. Pages like /platform and /platform/spark need to show users exactly what they'll do in their first 10 minutes — with real examples, not vague promises.",
      signals:[
        {text:"The way this tool works is overwhelming and I can't get my head around it",type:"anxiety",stage:"First User Adoption",personas:["insight-guru","inspiration-hunter","commercial-closer"]},
        {text:"If they can't create something useful in 10 mins, they're gone",type:"anxiety",stage:"First User Adoption",personas:["inspiration-hunter"]},
        {text:"Balancing depth and useability",type:"concerns",stage:"Cross-stage",personas:["insight-guru"]},
        {text:"Dry data sources and platforms. Data resources that take forever to find",type:"bugs",stage:"Cross-stage",personas:["inspiration-hunter"]},
        {text:"A dedicated technical destination — need an /api page that actually answers questions",type:"website",stage:"Cross-stage",personas:["data-integrator"]},
        {text:"How GWI sparks creative ideas and makes discovery easy",type:"grabs",stage:"Cross-stage",personas:["inspiration-hunter"]},
      ]
    },
    {
      id:"gatekeeper-tension",name:"Gatekeeper Tension",color:"#007CB6",
      theme:"Power users become bottlenecks — they control data access and resist sharing tools, creating internal friction that limits GWI's expansion within organisations.",
      insight:"The website should address multi-user and team use cases directly. Pages like /teams and the expansion journey need to show how GWI reduces the burden on gatekeepers rather than creating more demand on them.",
      signals:[
        {text:"It's easier to be a gatekeeper as it slows the rate of demand on me",type:"habit",stage:"Expansion",personas:["insight-guru","commercial-closer"]},
        {text:"Colleagues don't have the experience to use the tool and I don't have time to teach them",type:"anxiety",stage:"Expansion",personas:["insight-guru"]},
        {text:"Non-research colleagues jumping on the first relevant stat",type:"bugs",stage:"Cross-stage",personas:["insight-guru"]},
        {text:"Colleagues expecting too much — a never-ending conveyor belt of analysis",type:"bugs",stage:"Cross-stage",personas:["insight-guru"]},
        {text:"The interface lets colleagues answer their own questions without unhelpful scepticism",type:"pull",stage:"Expansion",personas:["insight-guru","commercial-closer"]},
        {text:"Too many people or reasons to use GWI but not enough time to meet that need",type:"push",stage:"Expansion",personas:["insight-guru","commercial-closer"]},
      ]
    },
    {
      id:"status-reputation",name:"Status & Reputation",color:"#333688",
      theme:"Using GWI is partly about professional identity — personas want tools that make them look smart, current, and ahead of the curve.",
      insight:"GWI's brand positioning should lean into professional status, not just data utility. Case studies, advocacy paths, and thought leadership content directly feed this motivation. The website should make users feel like GWI users are the smartest people in the room.",
      signals:[
        {text:"An insight guru's biggest buzz is when they spot a change before anyone else",type:"drives",stage:"Cross-stage",personas:["insight-guru"]},
        {text:"Speaking openly about GWI brings attention and status for them",type:"push",stage:"Advocacy",personas:["insight-guru","commercial-closer"]},
        {text:"GWI's worldwide reputation increases their own reputation",type:"pull",stage:"Advocacy",personas:["insight-guru","commercial-closer"]},
        {text:"Worried clients or employers see value as coming from the tool rather than their own skills",type:"anxiety",stage:"Advocacy",personas:["insight-guru"]},
        {text:"Being unique and setting themselves apart from competition",type:"drives",stage:"Cross-stage",personas:["strategic-leader"]},
        {text:"Opportunities for innovative thinking. Big thinking from asking questions no one has asked before",type:"drives",stage:"Cross-stage",personas:["inspiration-hunter"]},
      ]
    },
  ];

  const [clusters,setClusters]=useState(INIT_CLUSTERS);
  const [loading,setLoading]=useState(false);
  const [activeCluster,setActiveCluster]=useState(INIT_CLUSTERS[0].id);

  const typeColors={
    push:{bg:"#E8F5E9",text:"#2E7D32",label:"Push"},
    pull:{bg:"#E3F2FD",text:"#1565C0",label:"Pull"},
    habit:{bg:"#FFF8E1",text:"#F57F17",label:"Habit"},
    anxiety:{bg:"#FCE4EC",text:"#880E4F",label:"Anxiety"},
    drives:{bg:C.purpleBg,text:C.purpleDark,label:"Drives"},
    bugs:{bg:"#FFF0E6",text:"#7A3A00",label:"Bugs"},
    grabs:{bg:C.tealBg,text:C.tealDark,label:"Grabs"},
    concerns:{bg:C.grey3,text:C.grey8,label:"Concerns"},
    website:{bg:C.blueBg,text:C.blueDark,label:"Website need"},
  };

  const personaLabel=id=>personas.find(p=>p.id===id)?.label||id;

  const generate=async()=>{
    setLoading(true); setClusters(null); setActiveCluster(null);
    const signals=[];
    stages.forEach(stage=>{
      ["push","pull","habit","anxiety"].forEach(type=>{
        if(stage[type]) signals.push({text:stage[type],type,stage:stage.label,personas:personas.slice(0,3).map(p=>p.id)});
      });
    });
    personas.forEach(p=>{
      [["drives",p.drives],["bugs",p.bugs],["grabs",p.grabs],["concerns",p.concerns||""],["website",p.website]].forEach(([type,text])=>{
        if(text) signals.push({text,type,stage:"Cross-stage",personas:[p.id]});
      });
    });
    const signalText=signals.map((s,i)=>`${i+1}. [${s.type.toUpperCase()}] [${s.stage}] ${s.text}`).join("\n");
    try{
      const resp=await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          model:"claude-sonnet-4-20250514",max_tokens:1000,
          messages:[{role:"user",content:`You are a UX researcher performing affinity mapping on qualitative research signals from GWI's user research. GWI is a market research SaaS. Personas: Insight Guru, Inspiration Hunter, Commercial Closer, Strategic Leader, Data Integrator.

Raw signals:
${signalText}

Group into 6-8 affinity clusters revealing patterns across personas and lifecycle stages. Respond ONLY with valid JSON, no markdown:
{"clusters":[{"id":"slug","name":"Cluster Name","theme":"One sentence human truth","color":"#hexcode","signals":[{"text":"signal text","type":"push|pull|habit|anxiety|drives|bugs|grabs|concerns|website","stage":"stage or Cross-stage","personas":["persona-id"]}],"insight":"2-3 sentence synthesis for GWI website conversion"}]}`}]
        })
      });
      const data=await resp.json();
      const raw=data.content?.map(c=>c.text||"").join("").replace(/```json|```/g,"").trim();
      const parsed=JSON.parse(raw);
      setClusters(parsed.clusters||[]);
    }catch(e){console.error(e);}
    setLoading(false);
  };

  const active=clusters?.find(c=>c.id===activeCluster);

  return(
    <div style={{background:C.grey2,height:"100%",overflow:"auto",display:"flex",flexDirection:"column"}}>
      <div style={{padding:"32px 32px 24px",display:"flex",alignItems:"flex-start",justifyContent:"space-between",flexShrink:0}}>
        <div>
          <h1 style={{color:C.black,fontSize:24,fontWeight:800,margin:0}}>Affinity Map</h1>
          <p style={{color:C.grey7,fontSize:14,marginTop:6}}>AI-clustered patterns from across all persona research and lifecycle signals.</p>
        </div>

      </div>

      {loading&&(
        <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:16}}>
          <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
          <div style={{width:40,height:40,border:`3px solid ${C.grey4}`,borderTop:`3px solid ${C.pink}`,borderRadius:"50%",animation:"spin 1s linear infinite"}}/>
          <p style={{color:C.grey7,fontSize:14,margin:0}}>Clustering signals into themes…</p>
        </div>
      )}

      {!loading&&clusters&&(
        <div style={{flex:1,overflow:"hidden",display:"flex",flexDirection:"column"}}>
          <div style={{padding:"0 32px 20px",display:"flex",flexWrap:"wrap",gap:8,flexShrink:0}}>
            {clusters.map(c=>(
              <button key={c.id} onClick={()=>setActiveCluster(c.id)}
                style={{background:activeCluster===c.id?c.color||C.black:"transparent",color:activeCluster===c.id?C.white:C.black,border:`1.5px solid ${activeCluster===c.id?c.color||C.black:C.black}`,fontSize:12,fontWeight:700,padding:"6px 16px",borderRadius:99,cursor:"pointer",transition:"all 0.15s"}}>
                {c.name} <span style={{marginLeft:6,opacity:0.6,fontWeight:400}}>{c.signals?.length||0}</span>
              </button>
            ))}
          </div>
          {active&&(
            <div style={{flex:1,overflow:"auto",padding:"0 32px 32px",display:"grid",gridTemplateColumns:"1fr 2fr",gap:20,alignContent:"start"}}>
              <div>
                <div style={{background:active.color||C.black,borderRadius:16,padding:24,marginBottom:16}}>
                  <div style={{fontSize:11,fontWeight:700,color:"rgba(255,255,255,0.6)",textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:8}}>Theme</div>
                  <h2 style={{color:C.white,fontSize:22,fontWeight:800,margin:"0 0 12px",lineHeight:1.2}}>{active.name}</h2>
                  <p style={{color:"rgba(255,255,255,0.8)",fontSize:13,lineHeight:1.6,fontStyle:"italic",margin:0}}>"{active.theme}"</p>
                </div>
                <div style={{background:C.white,border:`1px solid ${C.grey4}`,borderRadius:12,padding:20,marginBottom:16}}>
                  <div style={{fontSize:11,fontWeight:700,color:C.black,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:10}}>What this means for GWI</div>
                  <p style={{fontSize:13,color:C.grey8,lineHeight:1.7,margin:0}}>{active.insight}</p>
                </div>
                <div style={{background:C.white,border:`1px solid ${C.grey4}`,borderRadius:12,padding:20}}>
                  <div style={{fontSize:11,fontWeight:700,color:C.black,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:8}}>Signal count</div>
                  <div style={{fontSize:40,fontWeight:800,color:active.color||C.black,lineHeight:1}}>{active.signals?.length||0}</div>
                  <div style={{fontSize:13,color:C.grey7,marginTop:4}}>signals in this cluster</div>
                </div>
              </div>
              <div>
                <div style={{fontSize:11,fontWeight:700,color:C.grey7,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:12}}>Signals in this cluster</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                  {(active.signals||[]).map((sig,i)=>{
                    const tc=typeColors[sig.type]||{bg:C.grey3,text:C.grey8,label:sig.type};
                    return(
                      <div key={i} style={{background:C.white,border:`1px solid ${C.grey4}`,borderRadius:10,padding:14}}>
                        <div style={{display:"flex",gap:6,marginBottom:8,flexWrap:"wrap"}}>
                          <span style={{background:tc.bg,color:tc.text,fontSize:10,fontWeight:700,padding:"2px 7px",borderRadius:99}}>{tc.label}</span>
                          <span style={{background:C.grey3,color:C.grey8,fontSize:10,fontWeight:600,padding:"2px 7px",borderRadius:99}}>{sig.stage}</span>
                        </div>
                        <p style={{fontSize:12,color:C.offBlack,lineHeight:1.6,margin:"0 0 10px"}}>{sig.text}</p>
                        {sig.personas?.length>0&&(
                          <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                            {sig.personas.map(pid=><span key={pid} style={{background:"transparent",border:`1px solid ${C.grey5}`,color:C.grey7,fontSize:10,padding:"1px 6px",borderRadius:99}}>{personaLabel(pid)}</span>)}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ── JOURNEY MAPPER ────────────────────────────────────────────────────────────
function JourneyPage({pages,personas,journeys,initialPersonaId}){
  const firstId=initialPersonaId||(personas[0]?.id)||null;
  const [activePersona,setActivePersona]=useState(firstId);
  const [activeStage,setActiveStage]=useState(null);
  useEffect(()=>{if(initialPersonaId){setActivePersona(initialPersonaId);setActiveStage(null);}},[initialPersonaId]);
  const persona=personas.find(p=>p.id===activePersona)||personas[0];
  if(!persona) return <div style={{padding:32,color:C.grey7}}>No personas yet.</div>;
  const col=getPersonaColor(persona);
  const journey=journeys[persona.id]||[];
  const visiblePages=pages.filter(p=>!p.hidden);
  const sections=[...new Set(visiblePages.map(p=>p.section))];
  const pageStageMap={};
  journey.forEach(j=>j.pages.forEach(url=>{if(!pageStageMap[url])pageStageMap[url]=[];pageStageMap[url].push(j.stage);}));
  return(
    <div style={{display:"flex",height:"100%",background:C.grey2}}>
      <div style={{width:192,background:C.white,borderRight:`1px solid ${C.grey4}`,flexShrink:0,display:"flex",flexDirection:"column"}}>
        <div style={{padding:"12px 16px",fontSize:11,fontWeight:700,color:C.grey7,textTransform:"uppercase",letterSpacing:"0.05em",borderBottom:`1px solid ${C.grey4}`}}>Personas</div>
        {personas.map(p=>{const isActive=p.id===(activePersona||personas[0]?.id);const pc=getPersonaColor(p);return(
          <button key={p.id} onClick={()=>{setActivePersona(p.id);setActiveStage(null);}} style={{textAlign:"left",padding:"14px 16px",fontSize:13,fontWeight:600,borderLeft:`4px solid ${isActive?pc.border:"transparent"}`,background:isActive?pc.bg:"transparent",color:isActive?pc.text:C.grey8,border:"none",cursor:"pointer",transition:"all 0.15s"}}>{p.label}</button>
        );})}
      </div>
      <div style={{flex:1,overflow:"auto",padding:20}}>
        <div style={{background:col.bg,border:`1px solid ${col.border}`,borderRadius:12,padding:16,marginBottom:16}}>
          <div style={{fontWeight:700,color:C.black,fontSize:15}}>{persona.label}</div>
          <div style={{fontSize:13,color:C.black,marginTop:4}}>{persona.entry}</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:6,marginTop:12}}>
            {journey.map(j=>{const isActive=activeStage===j.stage;return(
              <button key={j.stage} onClick={()=>setActiveStage(activeStage===j.stage?null:j.stage)} style={{background:isActive?C.pink:"transparent",color:isActive?C.white:C.black,border:`1px solid ${isActive?C.pink:C.black}`,fontSize:11,fontWeight:600,padding:"4px 10px",borderRadius:99,cursor:"pointer"}}>{j.stage}</button>
            );})}
          </div>
        </div>
        {activeStage&&(()=>{
          const s=journey.find(j=>j.stage===activeStage);const sc=STAGE_COLORS[activeStage]||{};
          if(!s) return null;
          return(
            <div style={{background:sc.bg||C.grey3,border:`1px solid ${sc.border||C.grey5}`,borderRadius:12,padding:16,marginBottom:16}}>
              <div style={{fontSize:11,fontWeight:700,color:C.grey7,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:6}}>What they do during this stage</div>
              <p style={{fontSize:13,color:C.offBlack,margin:"0 0 16px"}}>{s.note}</p>
              <div style={{fontSize:11,fontWeight:700,color:C.grey7,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:8}}>Pages of interest</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
                {s.pages.map(url=><span key={url} style={{background:C.white,border:`1px solid ${C.grey5}`,fontSize:12,color:C.grey8,padding:"4px 8px",borderRadius:6,fontFamily:"monospace"}}>{url.replace("https://gwi.ai","gwi.ai").replace("https://trust.gwi.com","trust.gwi.com")}</span>)}
              </div>
            </div>
          );
        })()}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:20}}>
          <div style={{background:C.black,borderRadius:12,padding:24}}><div style={{fontSize:56,fontWeight:800,color:C.white,lineHeight:1}}>{journey.length}</div><div style={{fontSize:14,fontWeight:600,color:C.grey6,marginTop:8}}>Lifecycle stages</div></div>
          <div style={{background:C.black,borderRadius:12,padding:24}}><div style={{fontSize:56,fontWeight:800,color:C.white,lineHeight:1}}>{journey.reduce((a,j)=>a+j.pages.length,0)}</div><div style={{fontSize:14,fontWeight:600,color:C.grey6,marginTop:8}}>Page touchpoints</div></div>
        </div>
        <div style={{marginBottom:20}}>
          <div style={{fontSize:11,fontWeight:700,color:C.grey7,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:8}}>Full Journey</div>
          <div style={{display:"flex",flexDirection:"column",gap:6}}>
            {journey.map((j,i)=>{const sc=STAGE_COLORS[j.stage]||{};const isActive=activeStage===j.stage;return(
              <div key={i} onClick={()=>setActiveStage(activeStage===j.stage?null:j.stage)} style={{background:isActive?sc.bg||C.grey3:C.white,border:`1px solid ${isActive?sc.border||C.grey5:C.grey4}`,borderRadius:10,cursor:"pointer"}}>
                <div style={{display:"flex",alignItems:"flex-start",gap:12,padding:12}}>
                  <div style={{width:20,height:20,borderRadius:"50%",background:C.grey3,color:C.grey7,fontSize:11,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{i+1}</div>
                  <span style={{background:sc.bg||C.grey3,color:sc.text||C.grey8,border:`1px solid ${sc.border||C.grey5}`,fontSize:11,fontWeight:600,padding:"2px 8px",borderRadius:99,flexShrink:0,whiteSpace:"nowrap"}}>{j.stage}</span>
                  <p style={{fontSize:12,color:C.grey7,flex:1,margin:0}}>{j.note}</p>
                  <div style={{display:"flex",flexWrap:"wrap",gap:4,width:200,flexShrink:0,justifyContent:"flex-end"}}>
                    {j.pages.map(url=><span key={url} style={{background:C.grey3,color:C.grey8,fontSize:11,padding:"2px 6px",borderRadius:4,fontFamily:"monospace"}}>{url.replace("https://gwi.ai","gwi.ai").replace("https://trust.gwi.com","trust.gwi.com")}</span>)}
                  </div>
                </div>
              </div>
            );})}
          </div>
        </div>
        <div>
          <div style={{fontSize:11,fontWeight:700,color:C.grey7,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:8}}>All GWI.com Pages — Coverage</div>
          {sections.map(section=>(
            <div key={section} style={{marginBottom:16}}>
              <div style={{fontSize:11,fontWeight:700,color:C.grey6,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:6}}>{section}</div>
              <div style={{display:"flex",flexDirection:"column",gap:4}}>
                {visiblePages.filter(p=>p.section===section).map(page=>{
                  const stgs=pageStageMap[page.url]||[];const visited=stgs.length>0;
                  return(
                    <div key={page.url} style={{display:"flex",alignItems:"center",gap:12,background:visited?C.white:C.grey3,border:`1px solid ${visited?col.border:C.grey4}`,borderRadius:8,padding:"8px 12px",opacity:visited?1:0.45,fontSize:12}}>
                      <span style={{fontFamily:"monospace",color:C.pink,width:240,flexShrink:0}}>{page.url.replace("https://gwi.ai","gwi.ai").replace("https://trust.gwi.com","trust.gwi.com")}</span>
                      <span style={{color:C.grey7,flex:1}}>{page.label}</span>
                      <div style={{display:"flex",gap:4,flexWrap:"wrap",justifyContent:"flex-end"}}>
                        {visited?stgs.map(s=>{const sc=STAGE_COLORS[s]||{};return(<span key={s} style={{background:sc.bg||C.grey3,color:sc.text||C.grey8,border:`1px solid ${sc.border||C.grey5}`,fontSize:11,fontWeight:600,padding:"2px 8px",borderRadius:99}}>{s}</span>);}):
                        <span style={{color:C.grey6,fontStyle:"italic"}}>not in journey</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── AUDIT ─────────────────────────────────────────────────────────────────────
function GA4UploadModal({pages,onClose,onSave,saved}){
  const [data,setData]=useState(saved||{});
  const [activeUrl,setActiveUrl]=useState(pages.filter(p=>!p.hidden)[0]?.url||"");
  const fileRef=useRef(null);
  const auditable=pages.filter(p=>!p.hidden);
  const handleFile=async e=>{const f=e.target.files[0];if(!f)return;const t=await f.text();setData(d=>({...d,[activeUrl]:{...d[activeUrl],ga4:t,ga4name:f.name}}));};
  return(
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.6)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{background:C.white,borderRadius:16,width:700,maxHeight:"80vh",display:"flex",flexDirection:"column",overflow:"hidden"}}>
        <div style={{padding:"20px 24px",borderBottom:`1px solid ${C.grey4}`,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div><h2 style={{margin:0,fontSize:18,fontWeight:700,color:C.black}}>GA4 CSV Data</h2><p style={{margin:"4px 0 0",fontSize:13,color:C.grey7}}>Upload GA4 CSV exports per page.</p></div>
          <button onClick={()=>{onSave(data);onClose();}} style={{background:C.pink,color:C.white,border:"none",borderRadius:8,padding:"8px 20px",fontSize:13,fontWeight:700,cursor:"pointer"}}>Save & Close</button>
        </div>
        <div style={{display:"flex",flex:1,overflow:"hidden"}}>
          <div style={{width:220,borderRight:`1px solid ${C.grey4}`,overflow:"auto",flexShrink:0}}>
            {auditable.map(p=>{const has=!!data[p.url]?.ga4;return(
              <button key={p.url} onClick={()=>setActiveUrl(p.url)} style={{display:"block",width:"100%",textAlign:"left",padding:"10px 16px",fontSize:12,fontWeight:600,background:activeUrl===p.url?C.grey3:"transparent",color:C.offBlack,border:"none",borderLeft:`3px solid ${activeUrl===p.url?C.pink:"transparent"}`,cursor:"pointer"}}>
                <div style={{display:"flex",alignItems:"center",gap:6}}><span style={{width:6,height:6,borderRadius:"50%",background:has?"#00A86B":C.grey5,flexShrink:0}}/>{p.label}</div>
                <div style={{fontFamily:"monospace",fontSize:10,color:C.grey7,marginTop:2}}>{p.url.replace("https://","")}</div>
              </button>
            );})}
          </div>
          <div style={{flex:1,padding:24,overflow:"auto"}}>
            {activeUrl&&(()=>{const d=data[activeUrl]||{};const page=auditable.find(p=>p.url===activeUrl);return(
              <div>
                <div style={{fontWeight:700,fontSize:14,color:C.black,marginBottom:4}}>{page?.label}</div>
                <div style={{fontFamily:"monospace",fontSize:11,color:C.pink,marginBottom:20}}>{activeUrl}</div>
                <div style={{border:`2px dashed ${C.grey4}`,borderRadius:12,padding:24,textAlign:"center",background:C.grey3,cursor:"pointer"}} onClick={()=>fileRef.current?.click()}>
                  <input ref={fileRef} type="file" accept=".csv" style={{display:"none"}} onChange={handleFile}/>
                  {d.ga4?<div><div style={{fontSize:13,fontWeight:700,color:"#005C3B",marginBottom:4}}>{d.ga4name}</div><div style={{fontSize:12,color:C.grey7}}>Click to replace</div></div>
                  :<div><div style={{fontSize:13,fontWeight:600,color:C.grey7}}>Click to upload GA4 CSV</div><div style={{fontSize:11,color:C.grey6,marginTop:4}}>Export from GA4 → Reports → Pages and Screens</div></div>}
                </div>
                {d.ga4&&<div style={{marginTop:16,background:C.grey3,borderRadius:8,padding:12}}><pre style={{fontSize:11,color:C.offBlack,margin:0,overflow:"auto",maxHeight:160,fontFamily:"monospace"}}>{d.ga4.slice(0,400)}…</pre></div>}
              </div>
            );})()}
          </div>
        </div>
      </div>
    </div>
  );
}

function HeatmapUploadModal({pages,onClose,onSave,saved}){
  const [data,setData]=useState(saved||{});
  const [activeUrl,setActiveUrl]=useState(pages.filter(p=>!p.hidden)[0]?.url||"");
  const fileRef=useRef(null);
  const auditable=pages.filter(p=>!p.hidden);
  const handleFile=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>setData(d=>({...d,[activeUrl]:{...d[activeUrl],heatmap:ev.target.result,heatmapName:f.name}}));r.readAsDataURL(f);};
  return(
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.6)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{background:C.white,borderRadius:16,width:700,maxHeight:"80vh",display:"flex",flexDirection:"column",overflow:"hidden"}}>
        <div style={{padding:"20px 24px",borderBottom:`1px solid ${C.grey4}`,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div><h2 style={{margin:0,fontSize:18,fontWeight:700,color:C.black}}>Heatmap Images</h2><p style={{margin:"4px 0 0",fontSize:13,color:C.grey7}}>Upload Hotjar heatmap screenshots per page.</p></div>
          <button onClick={()=>{onSave(data);onClose();}} style={{background:C.pink,color:C.white,border:"none",borderRadius:8,padding:"8px 20px",fontSize:13,fontWeight:700,cursor:"pointer"}}>Save & Close</button>
        </div>
        <div style={{display:"flex",flex:1,overflow:"hidden"}}>
          <div style={{width:220,borderRight:`1px solid ${C.grey4}`,overflow:"auto",flexShrink:0}}>
            {auditable.map(p=>{const has=!!data[p.url]?.heatmap;return(
              <button key={p.url} onClick={()=>setActiveUrl(p.url)} style={{display:"block",width:"100%",textAlign:"left",padding:"10px 16px",fontSize:12,fontWeight:600,background:activeUrl===p.url?C.grey3:"transparent",color:C.offBlack,border:"none",borderLeft:`3px solid ${activeUrl===p.url?C.pink:"transparent"}`,cursor:"pointer"}}>
                <div style={{display:"flex",alignItems:"center",gap:6}}><span style={{width:6,height:6,borderRadius:"50%",background:has?"#00A86B":C.grey5,flexShrink:0}}/>{p.label}</div>
                <div style={{fontFamily:"monospace",fontSize:10,color:C.grey7,marginTop:2}}>{p.url.replace("https://","")}</div>
              </button>
            );})}
          </div>
          <div style={{flex:1,padding:24,overflow:"auto"}}>
            {activeUrl&&(()=>{const d=data[activeUrl]||{};const page=auditable.find(p=>p.url===activeUrl);return(
              <div>
                <div style={{fontWeight:700,fontSize:14,color:C.black,marginBottom:4}}>{page?.label}</div>
                <div style={{fontFamily:"monospace",fontSize:11,color:C.pink,marginBottom:20}}>{activeUrl}</div>
                <div style={{border:`2px dashed ${C.grey4}`,borderRadius:12,padding:24,textAlign:"center",background:C.grey3,cursor:"pointer"}} onClick={()=>fileRef.current?.click()}>
                  <input ref={fileRef} type="file" accept="image/*" style={{display:"none"}} onChange={handleFile}/>
                  {d.heatmap?<div><img src={d.heatmap} alt="heatmap" style={{maxWidth:"100%",maxHeight:200,borderRadius:8,marginBottom:8}}/><div style={{fontSize:12,color:C.grey7}}>Click to replace</div></div>
                  :<div><div style={{fontSize:13,fontWeight:600,color:C.grey7}}>Click to upload heatmap image</div><div style={{fontSize:11,color:C.grey6,marginTop:4}}>PNG, JPG or WebP — export from Hotjar</div></div>}
                </div>
              </div>
            );})()}
          </div>
        </div>
      </div>
    </div>
  );
}

function AuditPage({personas,pages}){
  const [auditData,setAuditData]=useState(INIT_AUDIT);
  const [ga4Data,setGa4Data]=useState({});
  const [heatmapData,setHeatmapData]=useState({});
  const [showGA4,setShowGA4]=useState(false);
  const [showHeatmap,setShowHeatmap]=useState(false);
  const [openPage,setOpenPage]=useState(null);
  const [openAction,setOpenAction]=useState(null);
  const [genLoading,setGenLoading]=useState(false);
  const [genProgress,setGenProgress]=useState({current:0,total:0,page:""});

  const statusCfg={todo:{label:"To do",bg:C.grey3,text:C.grey8,border:C.grey5},inprogress:{label:"In progress",bg:C.blueBg,text:C.blueDark,border:C.blueLight},done:{label:"Done",bg:"#E6F9F2",text:"#005C3B",border:"#80D4B0"}};
  const pCfg={Critical:{bg:"#FFEEF6",text:"#880040",border:"#FF80BB"},High:{bg:C.blueBg,text:C.blueDark,border:C.blueLight},Medium:{bg:C.grey3,text:C.grey8,border:C.grey5},Low:{bg:C.grey3,text:C.grey8,border:C.grey5}};

  const updateAction=(pageId,actionId,field,value)=>setAuditData(prev=>prev.map(p=>p.id!==pageId?p:{...p,actions:p.actions.map(a=>a.id!==actionId?a:{...a,[field]:value})}));
  const setActionStatus=(pageId,actionId,status)=>{
    const today=new Date().toISOString().split("T")[0];
    setAuditData(prev=>prev.map(p=>p.id!==pageId?p:{...p,actions:p.actions.map(a=>a.id!==actionId?a:{...a,status,...(status==="inprogress"&&!a.beforeDate?{beforeDate:today}:{})})}));
  };
  const totalActions=auditData.reduce((s,p)=>s+p.actions.length,0);
  const doneActions=auditData.reduce((s,p)=>s+p.actions.filter(a=>a.status==="done").length,0);
  const inProgActions=auditData.reduce((s,p)=>s+p.actions.filter(a=>a.status==="inprogress").length,0);
  const calcDelta=(before,after)=>{const b=parseFloat(before);const a=parseFloat(after);if(isNaN(b)||isNaN(a)||b===0)return null;return{pct:((a-b)/b*100).toFixed(1),positive:a>=b};};
  const inp=(val,onChange,placeholder="")=>(
    <input value={val||""} onChange={e=>onChange(e.target.value)} placeholder={placeholder} style={{width:"100%",padding:"6px 8px",border:`1px solid ${C.grey4}`,borderRadius:6,fontSize:12,color:C.offBlack,background:C.white,boxSizing:"border-box"}}/>
  );

  const generateAudit=async()=>{
    setGenLoading(true);
    const auditable=pages.filter(p=>!p.hidden&&!p.url.startsWith("https://gwi.ai")&&!p.url.startsWith("https://trust.gwi.com")).slice(0,15);
    setGenProgress({current:0,total:auditable.length,page:""});
    const results=[];
    for(let i=0;i<auditable.length;i++){
      const page=auditable[i];
      setGenProgress({current:i+1,total:auditable.length,page:page.label});
      try{
        const resp=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
          model:"claude-sonnet-4-20250514",max_tokens:1000,
          messages:[{role:"user",content:`You are a senior UX and CRO expert analysing GWI's website (gwi.com). GWI is a market research SaaS. Primary goal: increase free sign-ups. Personas: Insight Guru (researchers), Inspiration Hunter (strategists), Commercial Closer (agency/sales), Strategic Leader (executives), Data Integrator (technical/API).

Page: ${page.label} | URL: ${page.url} | Section: ${page.section}
${ga4Data[page.url]?.ga4?`GA4 data:\n${ga4Data[page.url].ga4.slice(0,600)}`:""}

Provide a thorough UX audit. Respond ONLY with valid JSON, no markdown:
{"priority":"Critical|High|Medium|Low","stage":"Awareness|Evaluation|Consideration|Acquisition|Purchase|First User Adoption|Retention|Expansion|Advocacy","personas":["insight-guru","inspiration-hunter","commercial-closer","strategic-leader","data-integrator"],"issue":"2-3 sentence core UX problem","actions":[{"text":"Short action title","description":"2-3 paragraph detailed explanation","metric":"GA4/Hotjar metric","source":"GA4 or Hotjar"}]}
Include 5-8 actions. Be specific to this page and GWI's business context.`}]
        })});
        const data=await resp.json();
        const raw=data.content?.map(c=>c.text||"").join("").replace(/```json|```/g,"").trim();
        const parsed=JSON.parse(raw);
        const aid=page.url.replace(/[^a-z0-9]/gi,"").slice(0,4);
        results.push({id:`ai-${i}`,url:page.url,label:page.label,priority:parsed.priority||"Medium",personas:parsed.personas||[],stage:parsed.stage||"Evaluation",issue:parsed.issue||"",
          actions:(parsed.actions||[]).map((a,j)=>({id:`${aid}-${j}`,text:a.text||"",description:a.description||"",status:"todo",metric:a.metric||"",source:a.source||"",before:"",beforeDate:"",after:"",afterDate:""}))});
      }catch(e){
        results.push({id:`ai-${i}`,url:page.url,label:page.label,priority:"Medium",personas:[],stage:"Evaluation",issue:"Could not generate audit for this page.",actions:[]});
      }
    }
    setGenLoading(false);
    setAuditData(results);
  };

  const ga4Count=Object.values(ga4Data).filter(d=>d?.ga4).length;
  const hmCount=Object.values(heatmapData).filter(d=>d?.heatmap).length;

  return(
    <div style={{background:C.grey2,height:"100%",overflow:"auto",padding:32}}>
      {showGA4&&<GA4UploadModal pages={pages} onClose={()=>setShowGA4(false)} onSave={d=>setGa4Data(d)} saved={ga4Data}/>}
      {showHeatmap&&<HeatmapUploadModal pages={pages} onClose={()=>setShowHeatmap(false)} onSave={d=>setHeatmapData(d)} saved={heatmapData}/>}
      <div style={{maxWidth:920,margin:"0 auto"}}>
        <div style={{marginBottom:28}}>
          <h1 style={{fontSize:28,fontWeight:800,color:C.black,marginBottom:4}}>Audit & Actions</h1>
          <p style={{fontSize:14,color:C.grey7,marginTop:0}}>Diagnose page issues, track UX actions, and measure before/after impact.</p>
        </div>
        {/* AI Generator panel */}
        <div style={{background:C.black,borderRadius:16,padding:28,marginBottom:28}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:20,flexWrap:"wrap"}}>
            <div>
              <h2 style={{color:C.white,fontSize:18,fontWeight:700,margin:0,marginBottom:6}}>AI-Powered UX Audit</h2>
              <p style={{color:C.grey6,fontSize:13,margin:0}}>Claude will analyse each page URL in context of GWI's personas and generate comprehensive UX actions.</p>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
              <button onClick={()=>setShowGA4(true)} style={{background:"transparent",color:C.white,border:`1px solid ${C.grey7}`,borderRadius:8,padding:"10px 18px",fontSize:13,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:8}}>
                Add GA4 CSV files{ga4Count>0&&<span style={{background:C.pink,color:C.white,fontSize:10,fontWeight:700,padding:"2px 7px",borderRadius:99}}>{ga4Count}</span>}
              </button>
              <button onClick={()=>setShowHeatmap(true)} style={{background:"transparent",color:C.white,border:`1px solid ${C.grey7}`,borderRadius:8,padding:"10px 18px",fontSize:13,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:8}}>
                Upload Heatmaps{hmCount>0&&<span style={{background:C.pink,color:C.white,fontSize:10,fontWeight:700,padding:"2px 7px",borderRadius:99}}>{hmCount}</span>}
              </button>
              {!genLoading?(
                <button onClick={generateAudit} style={{background:C.pink,color:C.white,border:"none",borderRadius:10,padding:"10px 24px",fontSize:14,fontWeight:700,cursor:"pointer"}}>Generate Full Audit</button>
              ):(
                <div style={{textAlign:"right"}}>
                  <div style={{color:C.white,fontSize:13,fontWeight:600,marginBottom:6}}>Analysing {genProgress.page}…</div>
                  <div style={{background:C.offBlack,borderRadius:99,height:6,width:200,overflow:"hidden"}}><div style={{width:`${(genProgress.current/genProgress.total)*100}%`,background:C.pink,height:"100%",borderRadius:99,transition:"width 0.4s"}}/></div>
                  <div style={{color:C.grey7,fontSize:11,marginTop:4}}>{genProgress.current} of {genProgress.total} pages</div>
                </div>
              )}
            </div>
          </div>
        </div>
        {/* Stats */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:28}}>
          {[[String(auditData.length),"Pages audited",C.black,C.white],[String(totalActions),"Total actions",C.grey3,C.grey8],[String(inProgActions),"In progress",C.blueBg,C.blueDark],[String(doneActions),"Completed","#E6F9F2","#005C3B"]].map(([n,l,bg,text])=>(
            <div key={l} style={{background:bg,borderRadius:12,padding:"16px 20px"}}><div style={{fontSize:36,fontWeight:800,color:text,lineHeight:1}}>{n}</div><div style={{fontSize:13,fontWeight:600,color:text,opacity:0.7,marginTop:6}}>{l}</div></div>
          ))}
        </div>
        <div style={{background:C.white,border:`1px solid ${C.grey4}`,borderRadius:12,padding:"14px 20px",marginBottom:24,display:"flex",alignItems:"center",gap:16}}>
          <div style={{fontSize:13,fontWeight:600,color:C.offBlack,flexShrink:0}}>Overall progress</div>
          <div style={{flex:1,background:C.grey3,borderRadius:99,height:8,overflow:"hidden"}}><div style={{width:`${totalActions?Math.round(doneActions/totalActions*100):0}%`,background:C.pink,height:"100%",borderRadius:99,transition:"width 0.4s"}}/></div>
          <div style={{fontSize:13,fontWeight:700,color:C.pink,flexShrink:0}}>{totalActions?Math.round(doneActions/totalActions*100):0}%</div>
        </div>
        {/* Audit items */}
        {auditData.map(page=>{
          const pcfg=pCfg[page.priority]||pCfg.Medium;const isOpen=openPage===page.id;
          const sc=STAGE_COLORS[page.stage]||{};const pageDone=page.actions.filter(a=>a.status==="done").length;
          return(
            <div key={page.id} style={{background:C.white,border:`1px solid ${isOpen?C.pink:C.grey4}`,borderRadius:14,marginBottom:12,overflow:"hidden",transition:"border-color 0.15s"}}>
              <button onClick={()=>setOpenPage(isOpen?null:page.id)} style={{width:"100%",background:"none",border:"none",cursor:"pointer",padding:"16px 20px",display:"flex",alignItems:"center",gap:12,textAlign:"left"}}>
                <span style={{background:pcfg.bg,color:pcfg.text,border:`1px solid ${pcfg.border}`,fontSize:11,fontWeight:700,padding:"2px 8px",borderRadius:99,flexShrink:0}}>{page.priority}</span>
                <span style={{fontWeight:700,color:C.black,fontSize:15,flex:1}}>{page.label}</span>
                <span style={{fontFamily:"monospace",color:C.pink,fontSize:12,flexShrink:0}}>{page.url.replace("https://trust.gwi.com","trust.gwi.com")}</span>
                <div style={{width:80,background:C.grey3,borderRadius:99,height:6,flexShrink:0}}><div style={{width:`${page.actions.length?Math.round(pageDone/page.actions.length*100):0}%`,background:"#00A86B",height:"100%",borderRadius:99}}/></div>
                <span style={{fontSize:11,color:C.grey7,width:40,flexShrink:0}}>{pageDone}/{page.actions.length}</span>
                <span style={{color:C.grey6,fontSize:14,flexShrink:0}}>{isOpen?"▲":"▼"}</span>
              </button>
              {isOpen&&(
                <div style={{borderTop:`1px solid ${C.grey4}`}}>
                  <div style={{padding:"16px 20px",background:C.grey3,display:"grid",gridTemplateColumns:"1fr auto",gap:16,alignItems:"start"}}>
                    <div><div style={{fontSize:11,fontWeight:700,color:C.grey7,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:6}}>Issue</div><p style={{fontSize:13,color:C.offBlack,lineHeight:1.6,margin:0}}>{page.issue}</p></div>
                    <div style={{display:"flex",flexDirection:"column",gap:8,alignItems:"flex-end"}}>
                      <span style={{background:sc.bg||C.grey3,color:sc.text||C.grey8,border:`1px solid ${sc.border||C.grey5}`,fontSize:11,fontWeight:600,padding:"3px 10px",borderRadius:99,whiteSpace:"nowrap"}}>{page.stage}</span>
                      <div style={{display:"flex",flexWrap:"wrap",gap:4,justifyContent:"flex-end"}}>
                        {(page.personas||[]).map(pid=>{const p=personas.find(x=>x.id===pid);if(!p)return null;const col=getPersonaColor(p);return(<span key={pid} style={{background:col.bg,color:col.text,border:`1px solid ${col.border}`,fontSize:11,fontWeight:600,padding:"2px 8px",borderRadius:99}}>{p.label}</span>);})}
                      </div>
                    </div>
                  </div>
                  <div style={{padding:"16px 20px"}}>
                    <div style={{fontSize:11,fontWeight:700,color:C.grey7,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:12}}>Actions</div>
                    {page.actions.map(action=>{
                      const isOpenAction=openAction===`${page.id}-${action.id}`;
                      const delta=calcDelta(action.before,action.after);
                      const needsBaseline=action.status==="inprogress"&&!action.before;
                      return(
                        <div key={action.id} style={{border:`1px solid ${isOpenAction?C.pink:needsBaseline?"#F5A623":C.grey4}`,borderRadius:10,marginBottom:8,overflow:"hidden",background:action.status==="done"?"#F8FFFB":C.white}}>
                          <div style={{padding:"12px 16px",display:"flex",alignItems:"center",gap:10}}>
                            <div style={{display:"flex",gap:4,flexShrink:0}}>
                              {Object.entries(statusCfg).map(([s,cfg])=>(
                                <button key={s} onClick={()=>setActionStatus(page.id,action.id,s)} style={{background:action.status===s?cfg.bg:"transparent",color:action.status===s?cfg.text:C.grey6,border:`1px solid ${action.status===s?cfg.border:C.grey4}`,fontSize:10,fontWeight:600,padding:"2px 7px",borderRadius:99,cursor:"pointer"}}>{cfg.label}</button>
                              ))}
                            </div>
                            <span style={{fontSize:13,fontWeight:700,color:action.status==="done"?C.grey7:C.offBlack,flex:1,textDecoration:action.status==="done"?"line-through":"none"}}>{action.text}</span>
                            {delta&&<span style={{background:delta.positive?"#E6F9F2":"#FFF0F0",color:delta.positive?"#005C3B":"#CC0000",border:`1px solid ${delta.positive?"#80D4B0":"#FFAAAA"}`,fontSize:11,fontWeight:700,padding:"2px 8px",borderRadius:99,flexShrink:0}}>{delta.positive?"+":""}{delta.pct}%</span>}
                            {needsBaseline&&<span style={{background:"#FFF8E6",color:"#7A4F00",border:"1px solid #F5C842",fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:99,flexShrink:0}}>Record baseline</span>}
                            <button onClick={()=>setOpenAction(isOpenAction?null:`${page.id}-${action.id}`)} style={{background:isOpenAction?C.pink:C.black,color:C.white,border:"none",borderRadius:6,padding:"4px 12px",fontSize:11,fontWeight:600,cursor:"pointer",flexShrink:0}}>{isOpenAction?"Close":"Open"}</button>
                          </div>
                          {isOpenAction&&(
                            <div style={{borderTop:`1px solid ${C.grey4}`,padding:"16px 16px",background:C.grey3}}>
                              <p style={{fontSize:13,color:C.offBlack,lineHeight:1.7,margin:"0 0 20px"}}>{action.description}</p>
                              <div style={{fontSize:11,fontWeight:700,color:C.grey7,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:10}}>Before / After Tracking</div>
                              <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:10,marginBottom:10}}>
                                <div><div style={{fontSize:11,fontWeight:600,color:C.grey7,marginBottom:4}}>Metric being tracked</div>{inp(action.metric,v=>updateAction(page.id,action.id,"metric",v),"e.g. Sign-up CTR on homepage")}</div>
                                <div><div style={{fontSize:11,fontWeight:600,color:C.grey7,marginBottom:4}}>Data source</div>{inp(action.source,v=>updateAction(page.id,action.id,"source",v),"GA4, Hotjar...")}</div>
                              </div>
                              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12}}>
                                <div style={{background:C.white,border:`1px solid ${C.grey5}`,borderRadius:8,padding:12}}>
                                  <div style={{fontSize:11,fontWeight:700,color:C.offBlack,marginBottom:8}}>Before</div>
                                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
                                    <div><div style={{fontSize:10,color:C.grey7,marginBottom:3}}>Value</div>{inp(action.before,v=>updateAction(page.id,action.id,"before",v),"e.g. 0.89%")}</div>
                                    <div><div style={{fontSize:10,color:C.grey7,marginBottom:3}}>Date</div>{inp(action.beforeDate,v=>updateAction(page.id,action.id,"beforeDate",v),"YYYY-MM-DD")}</div>
                                  </div>
                                </div>
                                <div style={{background:C.white,border:`1px solid ${C.grey5}`,borderRadius:8,padding:12,opacity:action.status==="done"?1:0.5}}>
                                  <div style={{fontSize:11,fontWeight:700,color:C.offBlack,marginBottom:8}}>After</div>
                                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
                                    <div><div style={{fontSize:10,color:C.grey7,marginBottom:3}}>Value</div>{inp(action.after,v=>updateAction(page.id,action.id,"after",v),"e.g. 1.4%")}</div>
                                    <div><div style={{fontSize:10,color:C.grey7,marginBottom:3}}>Date</div>{inp(action.afterDate,v=>updateAction(page.id,action.id,"afterDate",v),"YYYY-MM-DD")}</div>
                                  </div>
                                </div>
                              </div>
                              {delta&&(<div style={{background:delta.positive?"#E6F9F2":"#FFF0F0",border:`1px solid ${delta.positive?"#80D4B0":"#FFAAAA"}`,borderRadius:8,padding:"10px 14px"}}><div style={{fontSize:13,fontWeight:700,color:delta.positive?"#005C3B":"#CC0000"}}>{delta.positive?"Improved":"Declined"} by {Math.abs(delta.pct)}%</div><div style={{fontSize:12,color:C.grey7}}>{action.before} → {action.after} · via {action.source||"unknown"}</div></div>)}
                              {!delta&&action.before&&!action.after&&(<div style={{background:"#FFF8E6",border:"1px solid #F5C842",borderRadius:8,padding:"10px 14px"}}><div style={{fontSize:12,color:"#7A4F00",fontWeight:600}}>Baseline captured. Add 'After' value once the change has settled (2–4 weeks).</div></div>)}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── SETTINGS ──────────────────────────────────────────────────────────────────
function SettingsPage({pages,setPages,personas,setPersonas,stages,setStages,journeys,setJourneys}){
  const [tab,setTab]=useState("pages");
  const [newPage,setNewPage]=useState({url:"",label:"",section:"Products"});
  const [editingPersona,setEditingPersona]=useState(null);
  const [personaDraft,setPersonaDraft]=useState({});
  const [editingStage,setEditingStage]=useState(null);
  const [stageDraft,setStageDraft]=useState({});
  const [editingJourney,setEditingJourney]=useState(null);
  const [editingJourneyStep,setEditingJourneyStep]=useState(null);
  const [stepDraft,setStepDraft]=useState({});
  const [showNewPersona,setShowNewPersona]=useState(false);
  const [newPersona,setNewPersona]=useState({label:"",tagline:"",entry:"",traits:"",who:"",what:"",drives:"",bugs:"",grabs:"",website:""});
  const sections=[...new Set(pages.map(p=>p.section))];
  const inp=(val,onChange,multi=false,rows=2)=>multi
    ?<textarea value={val||""} onChange={e=>onChange(e.target.value)} rows={rows} style={{width:"100%",padding:"8px 10px",border:`1px solid ${C.grey4}`,borderRadius:8,fontSize:12,color:C.offBlack,background:C.white,resize:"vertical",fontFamily:"inherit",boxSizing:"border-box"}}/>
    :<input value={val||""} onChange={e=>onChange(e.target.value)} style={{width:"100%",padding:"8px 10px",border:`1px solid ${C.grey4}`,borderRadius:8,fontSize:12,color:C.offBlack,background:C.white,boxSizing:"border-box"}}/>;
  const tabBtn=(id,label)=>(<button key={id} onClick={()=>setTab(id)} style={{padding:"8px 16px",borderRadius:8,fontSize:13,fontWeight:600,border:"none",cursor:"pointer",background:tab===id?C.pink:"transparent",color:tab===id?C.white:C.grey7}}>{label}</button>);
  return(
    <div style={{background:C.grey2,height:"100%",overflow:"auto",padding:32}}>
      <div style={{maxWidth:920,margin:"0 auto"}}>
        <h1 style={{fontSize:28,fontWeight:800,color:C.black,marginBottom:4}}>Settings</h1>
        <p style={{fontSize:14,color:C.grey7,marginBottom:24}}>Edit pages, personas, lifecycle stages, and journey steps across the app.</p>
        <div style={{display:"flex",gap:4,marginBottom:28,background:C.grey4,borderRadius:10,padding:4,width:"fit-content"}}>
          {[["pages","Pages"],["personas","Personas"],["stages","Lifecycle Stages"],["journeys","Journey Steps"]].map(([id,lbl])=>tabBtn(id,lbl))}
        </div>
        {tab==="pages"&&(<div>
          <div style={{background:C.white,border:`1px solid ${C.grey4}`,borderRadius:12,padding:20,marginBottom:20}}>
            <h3 style={{fontWeight:700,color:C.black,fontSize:15,marginBottom:16}}>Add New Page</h3>
            <div style={{display:"grid",gridTemplateColumns:"2fr 2fr 1fr",gap:10,marginBottom:10}}>
              <div><div style={{fontSize:11,fontWeight:700,color:C.grey7,marginBottom:4}}>URL</div>{inp(newPage.url,v=>setNewPage(p=>({...p,url:v})))}</div>
              <div><div style={{fontSize:11,fontWeight:700,color:C.grey7,marginBottom:4}}>Label</div>{inp(newPage.label,v=>setNewPage(p=>({...p,label:v})))}</div>
              <div><div style={{fontSize:11,fontWeight:700,color:C.grey7,marginBottom:4}}>Section</div>
                <select value={newPage.section} onChange={e=>setNewPage(p=>({...p,section:e.target.value}))} style={{width:"100%",padding:"8px 10px",border:`1px solid ${C.grey4}`,borderRadius:8,fontSize:12,background:C.white}}>{sections.map(s=><option key={s}>{s}</option>)}</select>
              </div>
            </div>
            <button onClick={()=>{if(newPage.url&&newPage.label){setPages(prev=>[...prev,{...newPage,hidden:false}]);setNewPage({url:"",label:"",section:"Products"});}}} style={{background:C.pink,color:C.white,border:"none",borderRadius:8,padding:"8px 20px",fontSize:13,fontWeight:700,cursor:"pointer"}}>Add Page</button>
          </div>
          {sections.map(section=>(<div key={section} style={{marginBottom:20}}>
            <div style={{fontSize:11,fontWeight:700,color:C.grey7,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:8}}>{section}</div>
            <div style={{background:C.white,border:`1px solid ${C.grey4}`,borderRadius:12,overflow:"hidden"}}>
              {pages.filter(p=>p.section===section).map((page,i,arr)=>(
                <div key={page.url} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 16px",borderBottom:i<arr.length-1?`1px solid ${C.grey3}`:"none",background:page.hidden?"#FFF8F8":C.white,opacity:page.hidden?0.6:1}}>
                  <span style={{fontFamily:"monospace",color:page.hidden?C.grey6:C.pink,fontSize:12,width:220,flexShrink:0}}>{page.url.replace("https://gwi.ai","gwi.ai").replace("https://trust.gwi.com","trust.gwi.com")}</span>
                  <span style={{color:C.offBlack,fontSize:13,flex:1}}>{page.label}</span>
                  <button onClick={()=>setPages(prev=>prev.map(p=>p.url===page.url?{...p,hidden:!p.hidden}:p))} style={{background:page.hidden?"#FFEEF6":C.grey3,color:page.hidden?"#880040":C.grey8,border:`1px solid ${page.hidden?"#FF80BB":C.grey5}`,borderRadius:6,padding:"4px 10px",fontSize:11,fontWeight:600,cursor:"pointer"}}>{page.hidden?"Hidden — Show":"Visible — Hide"}</button>
                  <button onClick={()=>setPages(prev=>prev.filter(p=>p.url!==page.url))} style={{background:"#FFF0F0",color:"#CC0000",border:"1px solid #FFAAAA",borderRadius:6,padding:"4px 10px",fontSize:11,fontWeight:600,cursor:"pointer"}}>Delete</button>
                </div>
              ))}
            </div>
          </div>))}
        </div>)}
        {tab==="personas"&&(<div>
          <button onClick={()=>setShowNewPersona(v=>!v)} style={{background:C.pink,color:C.white,border:"none",borderRadius:8,padding:"10px 20px",fontSize:13,fontWeight:700,cursor:"pointer",marginBottom:20}}>{showNewPersona?"Cancel":"+ Add New Persona"}</button>
          {showNewPersona&&(<div style={{background:C.white,border:`1px solid ${C.grey4}`,borderRadius:12,padding:20,marginBottom:20}}>
            <h3 style={{fontWeight:700,color:C.black,fontSize:15,marginBottom:16}}>New Persona</h3>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
              <div><div style={{fontSize:11,fontWeight:700,color:C.grey7,marginBottom:4}}>Label</div>{inp(newPersona.label,v=>setNewPersona(p=>({...p,label:v})))}</div>
              {[["Tagline","tagline"],["Entry point","entry"],["Traits (comma separated)","traits"]].map(([lbl,key])=>(<div key={key} style={{gridColumn:"1 / -1"}}><div style={{fontSize:11,fontWeight:700,color:C.grey7,marginBottom:4}}>{lbl}</div>{inp(newPersona[key],v=>setNewPersona(p=>({...p,[key]:v})))}</div>))}
            </div>
            {[["Who they are","who"],["What they do","what"],["What drives them","drives"],["What bugs them","bugs"],["What grabs their attention","grabs"],["What they want from our website","website"]].map(([lbl,key])=>(<div key={key} style={{marginBottom:10}}><div style={{fontSize:11,fontWeight:700,color:C.grey7,marginBottom:4}}>{lbl}</div>{inp(newPersona[key],v=>setNewPersona(p=>({...p,[key]:v})),true,3)}</div>))}
            <button onClick={()=>{if(!newPersona.label)return;const id=newPersona.label.toLowerCase().replace(/\s+/g,"-").replace(/[^a-z0-9-]/g,"");const traits=newPersona.traits.split(",").map(t=>t.trim()).filter(Boolean);setPersonas(prev=>[...prev,{...newPersona,id,traits,colorIndex:personas.length%DEFAULT_PERSONA_COLORS.length}]);setJourneys(prev=>({...prev,[id]:[]}));setNewPersona({label:"",tagline:"",entry:"",traits:"",who:"",what:"",drives:"",bugs:"",grabs:"",website:""});setShowNewPersona(false);}} style={{background:C.pink,color:C.white,border:"none",borderRadius:8,padding:"10px 24px",fontSize:13,fontWeight:700,cursor:"pointer"}}>Save Persona</button>
          </div>)}
          {personas.map(p=>{const col=getPersonaColor(p);const isEditing=editingPersona===p.id;return(<div key={p.id} style={{background:C.white,border:`1px solid ${isEditing?col.border:C.grey4}`,borderRadius:12,marginBottom:12,overflow:"hidden"}}>
            <div style={{background:col.bg,padding:"14px 20px",display:"flex",alignItems:"center",gap:10}}>
              <div style={{flex:1}}><div style={{fontWeight:700,fontSize:15,color:C.black}}>{p.label}</div><div style={{fontSize:12,color:C.grey7}}>{p.tagline}</div></div>
              <button onClick={()=>{if(isEditing){setEditingPersona(null);}else{setEditingPersona(p.id);setPersonaDraft({...p,traits:p.traits.join(", ")});}}} style={{background:isEditing?C.pink:C.grey3,color:isEditing?C.white:C.grey8,border:"none",borderRadius:6,padding:"6px 14px",fontSize:12,fontWeight:600,cursor:"pointer"}}>{isEditing?"Close":"Edit"}</button>
              <button onClick={()=>{setPersonas(prev=>prev.filter(x=>x.id!==p.id));setJourneys(prev=>{const j={...prev};delete j[p.id];return j;});}} style={{background:"#FFF0F0",color:"#CC0000",border:"1px solid #FFAAAA",borderRadius:6,padding:"6px 14px",fontSize:12,fontWeight:600,cursor:"pointer"}}>Delete</button>
            </div>
            {isEditing&&(<div style={{padding:20}}>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
                <div><div style={{fontSize:11,fontWeight:700,color:C.grey7,marginBottom:4}}>Label</div>{inp(personaDraft.label,v=>setPersonaDraft(d=>({...d,label:v})))}</div>
                {[["Tagline","tagline"],["Entry point","entry"],["Traits (comma separated)","traits"]].map(([lbl,key])=>(<div key={key} style={{gridColumn:"1 / -1"}}><div style={{fontSize:11,fontWeight:700,color:C.grey7,marginBottom:4}}>{lbl}</div>{inp(personaDraft[key],v=>setPersonaDraft(d=>({...d,[key]:v})))}</div>))}
              </div>
              {[["Who they are","who"],["What they do","what"],["What drives them","drives"],["What bugs them","bugs"],["What grabs their attention","grabs"],["What concerns them","concerns"],["Why they use us","whyUs"],["How they use the platform","platform"],["What they want from our website","website"]].map(([lbl,key])=>(<div key={key} style={{marginBottom:10}}><div style={{fontSize:11,fontWeight:700,color:C.grey7,marginBottom:4}}>{lbl}</div>{inp(personaDraft[key],v=>setPersonaDraft(d=>({...d,[key]:v})),true,3)}</div>))}
              <button onClick={()=>{const traits=personaDraft.traits.split(",").map(t=>t.trim()).filter(Boolean);setPersonas(prev=>prev.map(x=>x.id===p.id?{...personaDraft,traits,id:p.id,colorIndex:p.colorIndex}:x));setEditingPersona(null);}} style={{background:C.pink,color:C.white,border:"none",borderRadius:8,padding:"10px 24px",fontSize:13,fontWeight:700,cursor:"pointer"}}>Save Changes</button>
            </div>)}
          </div>);})}
        </div>)}
        {tab==="stages"&&(<div>
          {stages.map(s=>{const isEditing=editingStage===s.id;return(<div key={s.id} style={{background:C.white,border:`1px solid ${isEditing?C.pink:C.grey4}`,borderRadius:12,marginBottom:12,overflow:"hidden"}}>
            <div style={{padding:"14px 20px",display:"flex",alignItems:"center",gap:10}}>
              {s.highlight&&<span style={{background:C.pink,color:C.white,fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:99}}>Focus</span>}
              <span style={{background:signupRoleConfig[s.signupRole].pill.bg,color:signupRoleConfig[s.signupRole].pill.text,fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:99}}>{signupRoleConfig[s.signupRole].label}</span>
              <span style={{fontWeight:700,fontSize:15,color:C.black,flex:1}}>{s.label}</span>
              <button onClick={()=>{if(isEditing){setEditingStage(null);}else{setEditingStage(s.id);setStageDraft({...s});}}} style={{background:isEditing?C.pink:C.grey3,color:isEditing?C.white:C.grey8,border:"none",borderRadius:6,padding:"6px 14px",fontSize:12,fontWeight:600,cursor:"pointer"}}>{isEditing?"Close":"Edit"}</button>
            </div>
            {isEditing&&(<div style={{padding:20}}>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
                <div><div style={{fontSize:11,fontWeight:700,color:C.grey7,marginBottom:4}}>Label</div>{inp(stageDraft.label,v=>setStageDraft(d=>({...d,label:v})))}</div>
                <div><div style={{fontSize:11,fontWeight:700,color:C.grey7,marginBottom:4}}>Website role</div>
                  <select value={stageDraft.signupRole||"none"} onChange={e=>setStageDraft(d=>({...d,signupRole:e.target.value}))} style={{width:"100%",padding:"8px 10px",border:`1px solid ${C.grey4}`,borderRadius:8,fontSize:12,background:C.white}}>{Object.entries(signupRoleConfig).map(([k,v])=><option key={k} value={k}>{v.label}</option>)}</select>
                </div>
                <div style={{gridColumn:"1 / -1",display:"flex",alignItems:"center",gap:8}}>
                  <input type="checkbox" checked={!!stageDraft.highlight} onChange={e=>setStageDraft(d=>({...d,highlight:e.target.checked}))} id={`hl-${s.id}`}/>
                  <label htmlFor={`hl-${s.id}`} style={{fontSize:13,color:C.offBlack,fontWeight:600}}>Mark as Focus Stage</label>
                </div>
              </div>
              {[["GWI Goal","gwi_goal"],["How Might We","hmw"],["Website role note","signupNote"],["Push","push"],["Pull","pull"],["Habit","habit"],["Anxiety","anxiety"]].map(([lbl,key])=>(<div key={key} style={{marginBottom:10}}><div style={{fontSize:11,fontWeight:700,color:C.grey7,marginBottom:4}}>{lbl}</div>{inp(stageDraft[key],v=>setStageDraft(d=>({...d,[key]:v})),true,2)}</div>))}
              <button onClick={()=>{setStages(prev=>prev.map(x=>x.id===s.id?{...stageDraft,id:s.id}:x));setEditingStage(null);}} style={{background:C.pink,color:C.white,border:"none",borderRadius:8,padding:"10px 24px",fontSize:13,fontWeight:700,cursor:"pointer"}}>Save Changes</button>
            </div>)}
          </div>);})}
        </div>)}
        {tab==="journeys"&&(<div>
          {personas.map(p=>{const col=getPersonaColor(p);const isOpen=editingJourney===p.id;const pJourney=journeys[p.id]||[];return(<div key={p.id} style={{background:C.white,border:`1px solid ${isOpen?col.border:C.grey4}`,borderRadius:12,marginBottom:16,overflow:"hidden"}}>
            <div style={{background:col.bg,padding:"14px 20px",display:"flex",alignItems:"center",gap:10}}>
              <span style={{fontWeight:700,fontSize:15,color:C.black,flex:1}}>{p.label}</span>
              <span style={{fontSize:12,color:C.grey7,marginRight:8}}>{pJourney.length} steps</span>
              <button onClick={()=>setEditingJourney(isOpen?null:p.id)} style={{background:isOpen?C.pink:C.grey3,color:isOpen?C.white:C.grey8,border:"none",borderRadius:6,padding:"6px 14px",fontSize:12,fontWeight:600,cursor:"pointer"}}>{isOpen?"Close":"Edit Journey"}</button>
            </div>
            {isOpen&&(<div style={{padding:20}}>
              {pJourney.map((step,idx)=>{const isEditingStep=editingJourneyStep?.personaId===p.id&&editingJourneyStep?.index===idx;const sc=STAGE_COLORS[step.stage]||{};return(<div key={idx} style={{background:C.grey3,border:`1px solid ${C.grey5}`,borderRadius:10,marginBottom:10,overflow:"hidden"}}>
                <div style={{padding:"10px 14px",display:"flex",alignItems:"center",gap:8}}>
                  <span style={{background:sc.bg||C.grey3,color:sc.text||C.grey8,border:`1px solid ${sc.border||C.grey5}`,fontSize:11,fontWeight:700,padding:"2px 8px",borderRadius:99}}>{step.stage}</span>
                  <span style={{fontSize:12,color:C.grey7,flex:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{step.note}</span>
                  <button onClick={()=>{if(isEditingStep){setEditingJourneyStep(null);}else{setEditingJourneyStep({personaId:p.id,index:idx});setStepDraft({...step,pages:step.pages.join(", ")});}}} style={{background:isEditingStep?C.pink:C.white,color:isEditingStep?C.white:C.grey8,border:`1px solid ${C.grey4}`,borderRadius:6,padding:"4px 10px",fontSize:11,fontWeight:600,cursor:"pointer",flexShrink:0}}>{isEditingStep?"Close":"Edit"}</button>
                  <button onClick={()=>setJourneys(prev=>({...prev,[p.id]:prev[p.id].filter((_,i)=>i!==idx)}))} style={{background:"#FFF0F0",color:"#CC0000",border:"1px solid #FFAAAA",borderRadius:6,padding:"4px 10px",fontSize:11,fontWeight:600,cursor:"pointer",flexShrink:0}}>Remove</button>
                </div>
                {isEditingStep&&(<div style={{padding:"0 14px 14px",background:C.white,borderTop:`1px solid ${C.grey4}`}}>
                  <div style={{marginBottom:8,marginTop:12}}><div style={{fontSize:11,fontWeight:700,color:C.grey7,marginBottom:4}}>Stage</div>
                    <select value={stepDraft.stage||""} onChange={e=>setStepDraft(d=>({...d,stage:e.target.value}))} style={{width:"100%",padding:"8px 10px",border:`1px solid ${C.grey4}`,borderRadius:8,fontSize:12,background:C.white}}>{stages.map(s=><option key={s.id}>{s.label}</option>)}</select>
                  </div>
                  <div style={{marginBottom:8}}><div style={{fontSize:11,fontWeight:700,color:C.grey7,marginBottom:4}}>Note</div>{inp(stepDraft.note,v=>setStepDraft(d=>({...d,note:v})),true,2)}</div>
                  <div style={{marginBottom:12}}><div style={{fontSize:11,fontWeight:700,color:C.grey7,marginBottom:4}}>Pages (comma separated URLs)</div>{inp(stepDraft.pages,v=>setStepDraft(d=>({...d,pages:v})))}</div>
                  <button onClick={()=>{const pgs=stepDraft.pages.split(",").map(u=>u.trim()).filter(Boolean);setJourneys(prev=>({...prev,[p.id]:prev[p.id].map((s,i)=>i===idx?{stage:stepDraft.stage,note:stepDraft.note,pages:pgs}:s)}));setEditingJourneyStep(null);}} style={{background:C.pink,color:C.white,border:"none",borderRadius:6,padding:"7px 18px",fontSize:12,fontWeight:700,cursor:"pointer"}}>Save Step</button>
                </div>)}
              </div>);})}
              <button onClick={()=>setJourneys(prev=>({...prev,[p.id]:[...(prev[p.id]||[]),{stage:stages[0]?.label||"Awareness",note:"",pages:[]}]}))} style={{background:C.grey3,color:C.grey8,border:`1px solid ${C.grey5}`,borderRadius:8,padding:"8px 16px",fontSize:12,fontWeight:600,cursor:"pointer",marginTop:4}}>+ Add Step</button>
            </div>)}
          </div>);})}
        </div>)}
      </div>
    </div>
  );
}

// ── SUMMARY ───────────────────────────────────────────────────────────────────
function SummaryPage({personas,stages,pages,journeys}){
  const [copied,setCopied]=useState(false);
  const visiblePages=pages.filter(p=>!p.hidden);
  const sections=[...new Set(visiblePages.map(p=>p.section))];
  const text=["GWI UX AUDITING — FULL SUMMARY","=".repeat(80),"","OVERVIEW","Primary goal: Increase free sign-ups","","=".repeat(80),"SECTION 1 — PERSONAS","=".repeat(80),
    ...personas.map(p=>[`\n${p.label.toUpperCase()}`,p.tagline,`Entry: ${p.entry}`,`Traits: ${p.traits.join(", ")}`,`\nWebsite: ${p.website}`,`Who: ${p.who}`,`Drives: ${p.drives}`,`Bugs: ${p.bugs}`]).flat(),
    "","=".repeat(80),"SECTION 2 — LIFECYCLE","=".repeat(80),
    ...stages.map(s=>[`\n${s.label.toUpperCase()}`,`Goal: ${s.gwi_goal}`,`Push: ${s.push}`,`Pull: ${s.pull}`,`Habit: ${s.habit}`,`Anxiety: ${s.anxiety}`]).flat(),
    "","=".repeat(80),"SECTION 3 — ALL PAGES","=".repeat(80),
    ...sections.map(s=>[`\n${s}`,...visiblePages.filter(p=>p.section===s).map(p=>`• ${p.url} — ${p.label}`)]).flat(),
  ].join("\n");
  const handleCopy=()=>{navigator.clipboard.writeText(text).then(()=>{setCopied(true);setTimeout(()=>setCopied(false),2500);});};
  return(
    <div style={{background:C.grey2,display:"flex",height:"100%",overflow:"hidden"}}>
      <div style={{width:192,background:C.white,borderRight:`1px solid ${C.grey4}`,flexShrink:0,display:"flex",flexDirection:"column"}}>
        <div style={{padding:"12px 16px",fontSize:11,fontWeight:700,color:C.grey7,textTransform:"uppercase",letterSpacing:"0.05em",borderBottom:`1px solid ${C.grey4}`}}>Sections</div>
        {[["sum-overview","Overview"],["sum-personas","1. Personas"],["sum-lifecycle","2. Lifecycle"],["sum-pages","3. All Pages"]].map(([id,lbl])=>(
          <button key={id} onClick={()=>{const el=document.getElementById(id);if(el)el.scrollIntoView({behavior:"smooth",block:"start"});}}
            style={{display:"block",width:"100%",textAlign:"left",padding:"12px 16px",fontSize:13,fontWeight:500,color:C.grey8,background:"transparent",border:"none",borderLeft:"4px solid transparent",cursor:"pointer"}}
            onMouseEnter={e=>{e.currentTarget.style.background=C.grey3;e.currentTarget.style.borderLeft=`4px solid ${C.pink}`;}}
            onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.borderLeft="4px solid transparent";}}>{lbl}</button>
        ))}
        <div style={{flex:1}}/>
        <div style={{padding:16,borderTop:`1px solid ${C.grey4}`}}>
          <button onClick={handleCopy} style={{width:"100%",background:copied?"#00A86B":C.pink,color:C.white,border:"none",borderRadius:8,padding:"10px 0",fontSize:13,fontWeight:700,cursor:"pointer",transition:"all 0.2s"}}>{copied?"Copied!":"Copy All Text"}</button>
        </div>
      </div>
      <div style={{flex:1,overflow:"auto",padding:32}}>
        <div style={{maxWidth:860,margin:"0 auto"}}>
          <h1 style={{color:C.black,fontSize:28,fontWeight:800,marginBottom:4}}>GWI UX Auditing</h1>
          <p style={{color:C.grey7,fontSize:14,marginBottom:32}}>Full summary — copy to clipboard to paste into any document.</p>
          <div id="sum-overview" style={{background:C.black,borderRadius:16,padding:24,marginBottom:24}}>
            <h2 style={{color:C.white,fontSize:18,fontWeight:700,marginBottom:12}}>Overview</h2>
            <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
              {[["Primary goal","Increase free sign-ups"],["Total personas",String(personas.length)],["Visible pages",String(visiblePages.length)]].map(([k,v])=>(
                <div key={k} style={{background:"rgba(255,255,255,0.08)",borderRadius:10,padding:"12px 16px",flex:1,minWidth:160}}>
                  <div style={{color:C.pink,fontSize:11,fontWeight:700,textTransform:"uppercase",marginBottom:4}}>{k}</div>
                  <div style={{color:C.white,fontSize:14,fontWeight:600}}>{v}</div>
                </div>
              ))}
            </div>
          </div>
          <div id="sum-personas" style={{marginBottom:32}}>
            <h2 style={{color:C.black,fontSize:20,fontWeight:700,marginBottom:16}}>1. Personas</h2>
            {personas.map(p=>(
              <div key={p.id} style={{background:C.white,border:`1px solid ${C.grey4}`,borderRadius:12,marginBottom:12,overflow:"hidden"}}>
                <div style={{background:C.black,borderBottom:`1px solid ${C.offBlack}`,padding:"14px 20px",display:"flex",alignItems:"center",gap:12}}>
                  <div style={{flex:1}}><div style={{fontWeight:700,fontSize:15,color:C.white}}>{p.label}</div><div style={{fontSize:12,color:C.grey6}}>{p.entry}</div></div>
                  <div style={{display:"flex",flexWrap:"wrap",gap:4,justifyContent:"flex-end",maxWidth:260}}>
                    {p.traits.map(t=><span key={t} style={{background:C.offBlack,color:C.grey5,border:`1px solid ${C.grey8}`,fontSize:11,fontWeight:600,padding:"2px 6px",borderRadius:99}}>{t}</span>)}
                  </div>
                </div>
                <div style={{padding:"14px 20px"}}>
                  <div style={{background:C.white,border:`1px solid ${C.grey4}`,borderRadius:8,padding:12,marginBottom:10}}>
                    <div style={{fontSize:11,fontWeight:700,color:C.pink,textTransform:"uppercase",marginBottom:6}}>What they want from our website</div>
                    <p style={{color:C.offBlack,fontSize:12,lineHeight:1.6,margin:0}}>{p.website}</p>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                    {[["Who they are",p.who],["What drives them",p.drives],["What bugs them",p.bugs],["What grabs their attention",p.grabs]].filter(([,v])=>v).map(([title,content])=>(
                      <div key={title} style={{background:C.white,border:`1px solid ${C.grey4}`,borderRadius:8,padding:10}}>
                        <div style={{fontSize:10,fontWeight:700,color:C.grey8,textTransform:"uppercase",marginBottom:4}}>{title}</div>
                        <p style={{color:C.offBlack,fontSize:12,lineHeight:1.5,margin:0}}>{content}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div id="sum-lifecycle" style={{marginBottom:32}}>
            <h2 style={{color:C.black,fontSize:20,fontWeight:700,marginBottom:16}}>2. Lifecycle Stages</h2>
            {stages.map(s=>{const rc=signupRoleConfig[s.signupRole];return(
              <div key={s.id} style={{background:C.white,border:`1px solid ${C.grey4}`,borderRadius:10,marginBottom:10,overflow:"hidden"}}>
                <div style={{padding:"12px 20px",borderBottom:`1px solid ${C.grey4}`,display:"flex",alignItems:"center",gap:8}}>
                  {s.highlight&&<span style={{background:C.pink,color:C.white,fontSize:10,fontWeight:700,padding:"2px 6px",borderRadius:99}}>Focus</span>}
                  <span style={{background:rc.pill.bg,color:rc.pill.text,fontSize:10,fontWeight:700,padding:"2px 6px",borderRadius:99}}>{rc.label}</span>
                  <span style={{fontWeight:700,fontSize:14,color:C.black}}>{s.label}</span>
                </div>
                <div style={{padding:"12px 20px"}}>
                  <p style={{fontSize:12,color:C.grey7,marginBottom:8}}><strong style={{color:C.offBlack}}>GWI Goal:</strong> {s.gwi_goal}</p>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
                    {[["Push",s.push],["Pull",s.pull],["Habit",s.habit],["Anxiety",s.anxiety]].map(([l,v])=>(
                      <div key={l} style={{background:C.grey3,borderRadius:6,padding:8}}><div style={{fontSize:10,fontWeight:700,color:C.offBlack,marginBottom:2}}>{l}</div><div style={{fontSize:11,color:C.grey7}}>{v}</div></div>
                    ))}
                  </div>
                </div>
              </div>
            );})}
          </div>
          <div id="sum-pages" style={{marginBottom:32}}>
            <h2 style={{color:C.black,fontSize:20,fontWeight:700,marginBottom:16}}>3. All Pages ({visiblePages.length} visible)</h2>
            {sections.map(section=>(
              <div key={section} style={{marginBottom:14}}>
                <div style={{fontSize:11,fontWeight:700,color:C.grey7,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:6}}>{section}</div>
                <div style={{background:C.white,border:`1px solid ${C.grey4}`,borderRadius:10,overflow:"hidden"}}>
                  {visiblePages.filter(p=>p.section===section).map((page,i,arr)=>(
                    <div key={page.url} style={{display:"flex",gap:14,padding:"9px 16px",borderBottom:i<arr.length-1?`1px solid ${C.grey3}`:"none",alignItems:"center"}}>
                      <span style={{fontFamily:"monospace",color:C.pink,fontSize:12,width:240,flexShrink:0}}>{page.url.replace("https://gwi.ai","gwi.ai").replace("https://trust.gwi.com","trust.gwi.com")}</span>
                      <span style={{color:C.offBlack,fontSize:13}}>{page.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── HOME ──────────────────────────────────────────────────────────────────────
function HomePage({setView}){
  const cards=[
    {id:"personas",label:"Personas",desc:"Explore all user personas — who they are, what drives them, what they want from the website, and their journey summary.",stat:"5 personas",wide:true},
    {id:"mapping",label:"Customer Mapping",desc:"The full customer lifecycle from Awareness to Advocacy. Toggle between the free sign-up journey and the full lifecycle.",stat:"9 lifecycle stages",wide:false},
    {id:"journey",label:"Journey Mapper",desc:"See exactly which gwi.com pages each persona visits, at which lifecycle stage, and why.",stat:"43 pages mapped",wide:false},
    {id:"audit",label:"Audit & Actions",desc:"Diagnose page issues, track UX actions, and measure before/after impact. With live progress tracking.",stat:"10 pages audited",wide:false},
    {id:"summary",label:"Summary",desc:"Everything in one place — personas, lifecycle, page journeys. Copy to clipboard for sharing.",stat:"Copy-ready doc",wide:false},
    {id:"settings",label:"Settings",desc:"Edit pages, personas, lifecycle stages, and journey steps. Add, hide, or delete anything in the app.",stat:"Full editor",wide:false},
  ];
  return(
    <div style={{background:C.grey2,height:"100%",overflow:"auto"}}>
      <div style={{maxWidth:960,margin:"0 auto",padding:"64px 32px"}}>
        <div style={{marginBottom:48}}>
          <h1 style={{fontSize:48,fontWeight:800,color:C.black,lineHeight:1.1,margin:0}}>Persona-to-Signup<br/>UX Auditing</h1>
          <p style={{fontSize:16,color:C.grey7,marginTop:16,maxWidth:560,lineHeight:1.7}}>A dynamic guide to GWI's five core personas, mapping their full customer lifecycle and website journeys — with clear, actionable UX recommendations designed to drive more free sign-ups.</p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16}}>
          {cards.map(card=>(
            <button key={card.id} onClick={()=>setView(card.id)} style={{background:card.wide?C.black:C.white,border:card.wide?"none":`1px solid ${C.grey4}`,borderRadius:16,padding:28,textAlign:"left",cursor:"pointer",transition:"transform 0.15s, box-shadow 0.15s",gridColumn:card.wide?"1 / -1":"auto"}}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow=card.wide?"0 12px 40px rgba(0,0,0,0.2)":"0 8px 24px rgba(0,0,0,0.08)";}}
              onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none";}}>
              <div style={{display:"flex",justifyContent:"flex-end",marginBottom:16}}>
                <span style={{background:"transparent",color:card.wide?C.grey6:C.grey7,border:`1px solid ${card.wide?C.grey8:C.grey5}`,fontSize:11,fontWeight:400,padding:"3px 10px",borderRadius:99}}>{card.stat}</span>
              </div>
              <div style={{fontSize:card.wide?24:18,fontWeight:800,color:card.wide?C.white:C.black,marginBottom:8,lineHeight:1.2}}>{card.label}</div>
              <p style={{fontSize:13,color:card.wide?C.grey6:C.grey7,lineHeight:1.6,margin:0}}>{card.desc}</p>
              <div style={{marginTop:20}}><span style={{fontSize:13,fontWeight:600,color:C.pink}}>Open →</span></div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── APP ───────────────────────────────────────────────────────────────────────
export default function App(){
  const [view,setView]=useState("home");
  const [pages,setPages]=useState(INIT_PAGES);
  const [personas,setPersonas]=useState(INIT_PERSONAS);
  const [stages,setStages]=useState(INIT_STAGES);
  const [journeys,setJourneys]=useState(INIT_JOURNEYS);
  const [activePersonaForJourney,setActivePersonaForJourney]=useState(null);
  return(
    <div style={{display:"flex",flexDirection:"column",height:"100vh",fontFamily:"'Poppins', sans-serif",background:C.grey2}}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@100;400;500;600;700;800&display=swap'); *{box-sizing:border-box;} button{font-family:inherit;}`}</style>
      <div style={{background:C.white,borderBottom:`1px solid ${C.grey4}`,flexShrink:0}}>
        <div style={{display:"flex",alignItems:"center",padding:"0 24px",height:52,gap:4}}>
          <button onClick={()=>setView("home")} style={{fontWeight:800,fontSize:16,marginRight:20,color:C.black,background:"none",border:"none",cursor:"pointer",padding:0,flexShrink:0}}>
            <span style={{color:C.pink}}>GWI</span> UX Auditing
          </button>
          <button onClick={()=>setView("personas")} style={{padding:"6px 12px",borderRadius:8,fontSize:13,fontWeight:600,border:"none",cursor:"pointer",background:view==="personas"?C.pink:"transparent",color:view==="personas"?C.white:C.grey7}}
            onMouseEnter={e=>{if(view!=="personas")e.currentTarget.style.background=C.grey3;}}
            onMouseLeave={e=>{if(view!=="personas")e.currentTarget.style.background="transparent";}}>Personas</button>
          <Dropdown label="Mapping" activeView={view} setView={setView} items={[{id:"journey",label:"Journey Mapper"},{id:"mapping",label:"Customer Mapping"},{id:"affinity",label:"Affinity Map"}]}/>
          {["audit","summary"].map(id=>{
            const labels={audit:"Audit & Actions",summary:"Summary"};
            return(
              <button key={id} onClick={()=>setView(id)} style={{padding:"6px 12px",borderRadius:8,fontSize:13,fontWeight:600,border:"none",cursor:"pointer",background:view===id?C.pink:"transparent",color:view===id?C.white:C.grey7}}
                onMouseEnter={e=>{if(view!==id)e.currentTarget.style.background=C.grey3;}}
                onMouseLeave={e=>{if(view!==id)e.currentTarget.style.background="transparent";}}>{labels[id]}</button>
            );
          })}
          <button onClick={()=>setView("settings")} style={{padding:"6px 12px",borderRadius:8,fontSize:13,fontWeight:600,border:"none",cursor:"pointer",background:view==="settings"?C.offBlack:"transparent",color:view==="settings"?C.white:C.grey7,marginLeft:"auto"}}
            onMouseEnter={e=>{if(view!=="settings")e.currentTarget.style.background=C.grey3;}}
            onMouseLeave={e=>{if(view!=="settings")e.currentTarget.style.background="transparent";}}>Settings</button>
        </div>
      </div>
      <div style={{flex:1,overflow:"hidden"}}>
        {view==="home"&&<HomePage setView={setView}/>}
        {view==="personas"&&<PersonasPage personas={personas} journeys={journeys} setView={setView} setActivePersonaForJourney={setActivePersonaForJourney}/>}
        {view==="mapping"&&<CustomerMappingPage stages={stages} personas={personas} journeys={journeys}/>}
        {view==="affinity"&&<AffinityPage personas={personas} stages={stages}/>}
        {view==="journey"&&<JourneyPage pages={pages} personas={personas} journeys={journeys} initialPersonaId={activePersonaForJourney}/>}
        {view==="audit"&&<AuditPage personas={personas} pages={pages}/>}
        {view==="summary"&&<SummaryPage personas={personas} stages={stages} pages={pages} journeys={journeys}/>}
        {view==="settings"&&<SettingsPage pages={pages} setPages={setPages} personas={personas} setPersonas={setPersonas} stages={stages} setStages={setStages} journeys={journeys} setJourneys={setJourneys}/>}
      </div>
    </div>
  );
}