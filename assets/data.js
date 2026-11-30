// Content for the site. Edit here; both pages read from this file.

window.SITE = {
  calendly: "https://calendly.com/sajikazemi/30min",
  linkedin: "https://www.linkedin.com/in/saji-kazemi/",
  email: "sajikazemi@outlook.com",
  resume: "./Saji%20Kazemi-Resume.pdf",
};

window.INTENTS = [
  {
    label: "Hiring manager",
    title: "You're hiring.",
    em: "Good — let's skip the fluff.",
    body: "Start with the problems I solve, then read what people I've worked with say about me.",
    actions: [
      { text: "Problems I solve", href: "#problems", primary: true },
      { text: "What others say", href: "#proof" },
    ],
  },
  {
    label: "Recruiter",
    title: "You want to interview me.",
    em: "Here's everything in one place.",
    body: "The full portfolio has every role, project, certification and award. The résumé is one click away.",
    actions: [
      { text: "Open portfolio", href: "./portfolio.html", primary: true },
      { text: "Download résumé", href: "./Saji%20Kazemi-Resume.pdf", external: true },
    ],
  },
  {
    label: "Just curious",
    title: "You want to know who I really am.",
    em: "Fair.",
    body: "Basketball, civil engineering, an MBA and a few startups. Here's how they add up.",
    actions: [{ text: "Read my story", href: "#story", primary: true }],
  },
  {
    label: "Marketing problem",
    title: "You have a marketing problem.",
    em: "Let's talk about it.",
    body: "Book 30 minutes. Bring the messy version — that's the useful one.",
    actions: [
      { text: "Book a 30-min call", href: "https://calendly.com/sajikazemi/30min", primary: true, external: true },
    ],
  },
];

window.PROBLEMS = [
  { stage: "growth", tag: "Growth · 50–500", q: "Your positioning made sense at Series A. Now it doesn't.", a: "I rebuild positioning from customer interviews up.", eg: "At Impono, I ran 14 customer interviews, rewrote the homepage and three product pages, and demo requests went up 35% in the next quarter." },
  { stage: "growth", tag: "Growth · 50–500", q: "Sales and product are telling different stories.", a: "I write the shared narrative both teams actually use.", eg: "I've built messaging frameworks that survived contact with sellers — short enough to memorize, specific enough to repeat in a discovery call." },
  { stage: "growth", tag: "Growth · 50–500", q: "Competitors are in every deal, and you're guessing why you lose.", a: "I build competitive intel your sales team will actually open.", eg: "At Werfen, I built a competitor dashboard reps used live on calls. Battlecards, objection handling, win/loss patterns — all in one place, updated weekly." },
  { stage: "growth", tag: "Growth · 50–500", q: "Launches keep slipping or landing flat.", a: "I run GTM end-to-end on a real timeline.", eg: "At Northeastern's health-tech initiative, I shipped a launch from research through measurement: positioning doc, channel plan, enablement, and a metrics dashboard. CSPO-certified, so I run it like a sprint." },
  { stage: "early", tag: "Early · <50", q: "You're the founder still writing the website at midnight.", a: "I take messaging off your plate so you can ship product.", eg: "I co-founded Rekindle and lived this exact problem. I move in days, not weeks — rough drafts on Monday, tested copy by Friday." },
  { stage: "early", tag: "Early · <50", q: "You don't know if you have a real market yet.", a: "I run lean validation before you burn the runway.", eg: "My background is analytics before marketing. Customer interviews, landing page tests, signal tracking — and I'll tell you straight what the data says, even when it's not what you wanted to hear." },
];

window.TESTIMONIALS = [
  { name: "Dr. Christa Dhimo, DBA, MBA", role: "Senior Advisor: Strategy, Innovation & Performance", company: "Impono Partners", photo: "christadhimo.jpeg", quote: "It was a pleasure to watch Saji run with our market positioning and competitive strategy work — and do some of the best work I've seen in a decade. He takes direction and feedback equally well, unencumbered by ego.", highlight: "best work I've seen in a decade" },
  { name: "Kristin Kostka, MPH", role: "Senior Clinical Scientist in AI", company: "Guy's and St Thomas' NHS Foundation Trust", photo: "kristinkostka.jpeg", quote: "Saji is an exceptional analyst — sharp as a tack, incredibly meticulous and well-spoken. He's a dream to work with. You'll only wish you could find more projects for him to contribute to.", highlight: "sharp as a tack, incredibly meticulous" },
  { name: "Justin Manjourides", role: "Associate Professor of Biostatistics", company: "Northeastern University", photo: "justin-manjourides.jpeg", quote: "Saji demonstrated an extraordinary ability to distill complex data into actionable business insights. He will elevate any team he works with — I would strongly recommend him for any role requiring analytical acumen and strategic thinking.", highlight: "distill complex data into actionable business insights" },
  { name: "Diwi Dhir", role: "VP — Analytics Solutions Manager", company: "JPMorganChase", photo: "diwidhir.jpeg", quote: "Saji has a knack for problem-solving in high-pressure situations. He knows how to find clarity even when directions aren't clear — any team would be fortunate to have him on board.", highlight: "find clarity even when directions aren't clear" },
  { name: "Ben Brink", role: "Founder", company: "Flux Forward", photo: "Ben Brink.png", quote: "Saji was great at creating promotional materials and managing media tasks for over 50 events. His creativity, teamwork, and positive attitude made him a key part of our team. I highly recommend him for any marketing role.", highlight: "creativity, teamwork, and positive attitude" },
  { name: "Allison Hogan", role: "Director, Student Services & Operations", company: "Northeastern University", photo: "allisonhogan.jpeg", quote: "Saji successfully managed projects including rebuilding department reporting through Tableau dashboards and a student lifecycle mapping project. He is incredibly reliable, hardworking, and dedicated — a valuable employee for any employer.", highlight: "incredibly reliable, hardworking, and dedicated" },
  { name: "Leah Boccaccio", role: "Senior Advisor", company: "Harvard International Office", photo: "leah-boccaccio.jpeg", quote: "Saji is a gifted problem solver and analytical thinker. He excels at special projects because of his attention to detail, conscientiousness, and efficiency — he will be such an asset to any office he joins.", highlight: "gifted problem solver and analytical thinker" },
  { name: "Peter Buschkopf", role: "Senior International Student Advisor", company: "Boston University", photo: "Peter Buschkopf.jpeg", quote: "Saji demonstrated an aptitude for quickly identifying areas for improvement and making workflows more efficient. His innovation and dedication to perpetual improvement evoke admiration from his colleagues and superiors.", highlight: "innovation and dedication to perpetual improvement" },
  { name: "Sahal Ahmad", role: "Data Scientist", company: "Amazon Web Services (AWS)", photo: "sahalahmad.jpeg", quote: "Saji singlehandedly conceptualized and productionized a student data dashboard that changed how we looked at our process. His data-centric skills with business outcome-driven thinking will be a win for any team.", highlight: "data-centric skills with business outcome-driven thinking" },
  { name: "Jad El Rez", role: "Senior Consultant — AI & Data", company: "Deloitte", photo: "jad-elrez.jpeg", quote: "Saji has impeccable attention to detail and is a strong team player. He has a strong background in business analytics and is able to effectively communicate technical concepts to non-technical audiences.", highlight: "impeccable attention to detail" },
  { name: "Dr. Roopa Rawjee", role: "Executive Director, Office of International Engagement", company: "Illinois State University", photo: "Dr. Roopa Rawjee.png", quote: "Saji is a leader — he takes initiative and presents creative solutions to opportunities and challenges. His calm, positive, and resilient approach was incredibly impressive. He is a joy to work with and will be an asset to any organization.", highlight: "calm, positive, and resilient" },
  { name: "Sabina Muccigrosso", role: "International Student Services Associate", company: "Northeastern University", photo: "sabina-muccigrosso.jpeg", quote: "Saji is an amazing coworker who always gives his best to his work. He is extremely thoughtful, full of a variety of knowledge, and while at OGS he worked on a variety of projects, vastly improving how the office functioned.", highlight: "vastly improving how the office functioned" },
  { name: "Annie Lopatin", role: "Senior Product Manager, Hemostasis Instruments", company: "Werfen North America", photo: "Annie Lopatin.jpeg", quote: "Saji played a huge role in our MBA group projects, jumping in to lead and develop key elements. He was highly dependable and easy to work with throughout — a genuine team player.", highlight: "highly dependable and easy to work with" },
  { name: "Nima Pourkhodabakhsh", role: "Business Analyst", company: "Aviense", photo: "Nima Pourkhodabakhsh.jpeg", quote: "Saji is highly skilled at conveying complex ideas in a clear and concise manner, making him an invaluable resource to his colleagues and clients. His passion, exceptional skills, and dedication to excellence make him a precious asset to any organization.", highlight: "conveying complex ideas in a clear and concise manner" },
  { name: "Mojtaba Noghabaei", role: "Principal Research Scientist Engineer", company: "Autodesk", photo: "Mojtaba Noghabaei.jpeg", quote: "Saji is one of the best people to have as a partner. I highly recommend him for data analytics — he is very detail-oriented, meticulous, and passionate about his work.", highlight: "one of the best people to have as a partner" },
  { name: "Sepide Tabatabaei", role: "Partner", company: "Iran Headhunting Community", photo: "sepideh-tabatabaie.jpeg", quote: "Saji is creative, smart, and has excellent communication skills. His ability to focus helped him become the business expert he is now. He is one of the best in his field and always willing to share best practices.", highlight: "one of the best in his field" },
  { name: "Majid Jalilian", role: "Back End Developer", company: "Takhfifan", photo: "Majid Jalilian.png", quote: "Saji's important feature, in addition to his management skills, is the motivation and effort he puts into the success of the work. He has played a significant role in the first sales and marketing of Kelasend.", highlight: "motivation and effort he puts into the success of the work" },
  { name: "Sina Sedaghat Baghbani", role: "Operations and Automation Specialist", company: "3S Network Inc.", photo: "Sina Sedaghat.png", quote: "Saji's tenacity and kindness are qualities that were very apparent to me. He bravely accepts his mistakes and works hard toward learning and progress. I recommend him for business-based projects — his passion and talent are clear.", highlight: "tenacity and kindness" },
  { name: "Reza Mokhtarpour", role: "Head of Talent Acquisition", company: "Ofogh Koorosh Chain Stores", photo: "reza-mokhtarpour.jpeg", quote: "Saji's knowledge in marketing is exceptional. He is creative, smart, has excellent communication skills, and is willing to help when you need it — the kind of person who does anything for the group's benefit.", highlight: "knowledge in marketing is exceptional" },
  { name: "Morteza Mosafer", role: "Senior Sales and Supply Planning Specialist", company: "Snappmarket", photo: "mortezamosafer.jpeg", quote: "Saji faces reality very well and tries to reduce job stress for the whole team. He is quick, thoughtful, and very interested in comprehensive research. I hope no one loses the experience of working with Saji.", highlight: "quick, thoughtful, and very interested in comprehensive research" },
  { name: "MohammadAli Milanisadr", role: "Senior Product Manager", company: "Private Company", photo: "MohammadAli Milanisadr.jpeg", quote: "Saji is conscientious — he also encourages others to take action and be optimistic. The kind of teammate who lifts the energy of everyone around him.", highlight: "encourages others to take action and be optimistic" },
];

window.DIMENSIONS = [
  { label: "Analytical", desc: "I dig into the data, find patterns, and turn insights into action. Numbers tell stories — I just know how to listen.", caseTitle: "Market analysis for an EdTech platform", caseBody: "Competitive landscape analysis and user research that identified a $2B market gap. The insights shaped the entire product roadmap and go-to-market strategy.", skills: [["Market & Competitive", 5], ["Excel & Modeling", 5], ["Data Viz & Tableau", 4], ["SQL & Data Analysis", 4], ["Experimentation & A/B", 3]] },
  { label: "Narrative", desc: "Great marketing connects needs with stories. I translate features into feelings and data into narratives that stick.", caseTitle: "Positioning for a creator platform", caseBody: "A messaging framework for nationally recognized creators that increased conversion by 40%. Turned “tool for making content” into “platform for building your legacy.”", skills: [["Storytelling", 5], ["Positioning", 5], ["Messaging Frameworks", 5], ["Copywriting", 4], ["Content Creation", 4]] },
  { label: "Strategic", desc: "I see the big picture, prioritize ruthlessly, and align stakeholders around what actually moves the needle.", caseTitle: "Go-to-market for a SaaS launch", caseBody: "A multi-channel launch that drove 35% user growth in Q1. Built from scratch: customer segmentation, pricing, channel mix, and success metrics.", skills: [["GTM Strategy", 5], ["Business Acumen", 5], ["Stakeholder Alignment", 5], ["Execution & Roadmapping", 4], ["Prioritization", 4]] },
];

window.STORIES = [
  { title: "Basketball", meta: "Teamwork", body: "Basketball taught me everything about teamwork, resilience, and reading the room. Winning isn't just about individual talent — it's about understanding roles, adapting to pressure, and executing when it counts. Those late-game moments where you need to stay calm and make the right call? That's basically every product launch." },
  { title: "Civil engineering", meta: "Systems", body: "Started in civil engineering thinking I'd build bridges and roads. Turns out, I was more interested in building systems and solving structural problems at a strategic level. Engineering taught me to think in frameworks, validate assumptions with data, and never trust a solution until you've stress-tested it." },
  { title: "MBA at Northeastern", meta: "Synthesis", body: "My MBA in Marketing and Business Analytics is where everything clicked. I combined analytical rigor from engineering with storytelling and business strategy. Also became a Certified Scrum Product Owner (CSPO) — because shipping fast beats planning forever." },
  { title: "Startups", meta: "Ownership", body: "Startups showed me what it means to move fast and own outcomes. No bureaucracy, no endless approvals — just: here's the problem, figure it out, ship it. I've helped launch platforms, grow user bases, and position products in crowded markets." },
];

window.ITEMS = [
  { type: "Work Experience", title: "Co-Founder", org: "Rekindle", date: "Aug 2025 – Present", short: "2025 – Now", location: "Boston, MA", summary: "Defined positioning, messaging, and GTM strategy for a hobby-rediscovery platform. Designed and launched a landing page informed by 70+ survey responses and 10 in-depth user interviews. Recruited and onboarded 5 founding buddies to validate the community layer.", tags: ["Community Platform", "Product Strategy", "GTM", "User Research"] },
  { type: "Work Experience", title: "Career transition", org: "", date: "Jun 2024 – Feb 2025", short: "2024 – 2025", location: "Boston, MA", summary: "Work authorization processing and preparation for the next US-based role.", tags: ["Career Break"] },
  { type: "Work Experience", title: "Senior Program & Product Marketing Manager", org: "Northeastern University", date: "Jan 2024 – Jun 2024", short: "2024", location: "Boston, MA", summary: "Worked on RWHN, Northeastern University's largest startup impact initiative ($1.3M). Conducted quantitative and qualitative market research, competitive analysis, and vendor evaluation, helping drive a mission pivot and shape the business plan.", tags: ["GTM", "Market Research", "Competitive Analysis", "Health Tech"] },
  { type: "Work Experience", title: "Product Marketing Consultant", org: "Impono LLC", date: "Jan 2023 – Jan 2024", short: "2023", location: "Boston, MA", summary: "Led GTM strategy, product positioning, and buyer persona development for an early-stage B2B client. Increased demo requests by 35% and lead generation by 25%.", tags: ["Positioning", "Buyer Personas", "B2B", "Lead Generation"] },
  { type: "Work Experience", title: "Strategic Insights", org: "Werfen North America", date: "Jul 2022 – Dec 2022", short: "2022", location: "Bedford, MA", summary: "Built an interactive competitor intelligence dashboard that reduced analysis time by one week per quarter. Developed a 12-pillar evaluation framework for 80+ drugs through 50+ hours of stakeholder interviews and research.", tags: ["Competitive Intel", "Dashboards", "Market Research"] },
  { type: "Work Experience", title: "Business Analyst", org: "Northeastern University", date: "Jan 2021 – Jul 2022", short: "2021 – 2022", location: "Boston, MA", summary: "Built 10+ live dashboards with Tableau, SQL, and Python across 25+ sources. Reduced ad hoc reporting by 30% and analyzed 500K+ data points to improve operational planning.", tags: ["Tableau", "SQL", "Python", "Reporting"] },
  { type: "Work Experience", title: "Product Marketing Specialist", org: "Shaparak.Blue Consulting", date: "Jan 2020 – Jul 2020", short: "2020", location: "Tehran, Iran", summary: "Led multi-channel content and advertising across Instagram, LinkedIn, and Twitter. Attracted 500+ attendees, generated 150+ applications, and contributed $200K+ revenue.", tags: ["B2C", "Content Strategy", "Social Media", "Campaigns"] },
  { type: "Work Experience", title: "Product Marketing Manager", org: "Kelasend", date: "May 2018 – Nov 2019", short: "2018 – 2019", location: "Tehran, Iran", summary: "Launched RadioKelasend and led GTM for mobile and web platforms. Drove 35% customer growth, 40% MAU growth, and 10% revenue lift in six months.", tags: ["Product Marketing", "Mobile", "GTM", "Growth"] },
  { type: "Work Experience", title: "Media & Event Marketing Coordinator", org: "20TA30", date: "Feb 2017 – May 2018", short: "2017 – 2018", location: "Tehran, Iran", summary: "Co-led marketing for 150+ events, producing 100+ targeted assets and videos that drove a 20% boost in engagement, an 8% rise in attendance, and growth of a 20,000+ member community.", tags: ["Event Marketing", "Community", "Content Production"] },
  { type: "Work Experience", title: "Co-Founder", org: "TNK", date: "Feb 2017 – Mar 2018", short: "2017 – 2018", location: "Tehran, Iran", summary: "Led product ideation, development, and launch of a platform connecting 100+ athletes with coaches. Drove 140%+ sales increase in the first year.", tags: ["Startup", "Product Launch", "Marketplace"] },

  { type: "Education", title: "MBA — Marketing & Business Analytics", org: "D'Amore-McKim School of Business, Northeastern University", date: "2021 – 2023", short: "2021 – 2023", location: "Boston, MA", summary: "Recipient of MBA Achiever Scholarship. Global Student Mentor. Focused on advanced marketing, analytics, strategy, and operations coursework.", tags: ["Marketing Strategy", "Business Analytics"] },
  { type: "Education", title: "B.A. — Business Administration", org: "University of Tehran", date: "Transferred from Civil Engineering", short: "Bachelor's", location: "Tehran, Iran", summary: "Completed 99 credits in Business Administration after transferring from Civil Engineering (89 credits completed).", tags: ["Business Administration", "Civil Engineering"] },

  { type: "Projects", title: "Algorithmic vs. human decision-making in recruitment", org: "Northeastern University", date: "Jan 2023 – Apr 2023", short: "2023", location: "", summary: "Co-authored with Dr. Mary Steffel. Survey-based study on fairness, trust, and perceived evaluator ability in AI vs. human hiring decisions.", tags: ["Academic Research", "AI", "Behavioral Economics"] },
  { type: "Projects", title: "Matiloos (4-Do) franchising & marketing plan", org: "Client work", date: "Oct 2019 – Dec 2019", short: "2019", location: "", summary: "Assessed franchising viability and readiness. Proposed a suitable franchising model where viable and internal capability improvements where prerequisites were missing.", tags: ["Franchising", "Strategy Consulting"] },

  { type: "Certifications", title: "Certified Scrum Product Owner (CSPO)", org: "Scrum Alliance", date: "Nov 2024 – Nov 2026", short: "2024", location: "", summary: "Certified Scrum Product Owner credential.", tags: ["Agile", "Scrum"] },
  { type: "Certifications", title: "Advanced Product Marketing", org: "LinkedIn Learning", date: "Aug 2025", short: "2025", location: "", summary: "Advanced product marketing training focused on messaging and go-to-market execution.", tags: ["Product Marketing", "GTM"] },
  { type: "Certifications", title: "Adobe Analytics Essential Training", org: "LinkedIn Learning", date: "Jul 2023", short: "2023", location: "", summary: "Professional training in Adobe Analytics fundamentals.", tags: ["Analytics"] },
  { type: "Certifications", title: "Google Analytics 4 Essential Training", org: "LinkedIn Learning", date: "Jul 2023", short: "2023", location: "", summary: "Training in GA4 fundamentals and measurement.", tags: ["Analytics", "GA4"] },
  { type: "Certifications", title: "CS50's Computer Science for Business Professionals", org: "edX", date: "Jan 2020", short: "2020", location: "", summary: "Business-focused computer science fundamentals.", tags: ["Computer Science"] },
  { type: "Certifications", title: "Decision-Making in High-Stress Situations", org: "LinkedIn Learning", date: "Sep 2020", short: "2020", location: "", summary: "Training in decision-making under pressure.", tags: ["Leadership"] },
  { type: "Certifications", title: "SQL Course Certificate", org: "SoloLearn", date: "Nov 2020", short: "2020", location: "", summary: "SQL training certificate focused on querying and data handling.", tags: ["SQL"] },
  { type: "Certifications", title: "Complete Python Bootcamp", org: "Udemy", date: "Dec 2019", short: "2019", location: "", summary: "Hands-on Python foundations for analysis and automation.", tags: ["Python"] },

  { type: "Volunteering", title: "Executive Team", org: "CreativeMornings Tehran", date: "May 2018 – Dec 2020", short: "2018 – 2020", location: "Tehran, Iran", summary: "Arts and culture community leadership and event support.", tags: ["Community", "Events"] },
  { type: "Volunteering", title: "Research & Executive Team", org: "Job Fair, University of Tehran", date: "Feb 2019 – Nov 2019", short: "2019", location: "Tehran, Iran", summary: "Organized the first-ever job fair at the University of Tehran.", tags: ["Event Management", "Research"] },
  { type: "Volunteering", title: "Executive Team", org: "Silk Road Startup", date: "May 2019 – Jun 2019", short: "2019", location: "Tehran, Iran", summary: "Supported science and technology startup community initiatives.", tags: ["Startup Community"] },
  { type: "Volunteering", title: "Executive Team", org: "5th International Conference on Strategic Management", date: "Feb 2019 – Mar 2019", short: "2019", location: "Tehran, Iran", summary: "Contributed to planning and execution of an international academic conference at the University of Tehran.", tags: ["Conference", "Strategic Management"] },

  { type: "Honors & Awards", title: "MBA Achiever Scholarship", org: "Northeastern University", date: "Jan 2020", short: "2020", location: "", summary: "Awarded MBA Achiever Scholarship.", tags: ["Scholarship"] },
  { type: "Honors & Awards", title: "Shaparak Consulting School — Full Scholarship", org: "Shaparak", date: "Jun 2019", short: "2019", location: "", summary: "Full scholarship recipient.", tags: ["Scholarship"] },
  { type: "Honors & Awards", title: "4th Place — MellatIdea Competition", org: "MellatIdea", date: "Dec 2018", short: "2018", location: "", summary: "Placed fourth in the MellatIdea competition.", tags: ["Innovation"] },
  { type: "Honors & Awards", title: "2nd Place — Unilever Ideatrophy", org: "Unilever", date: "Dec 2017", short: "2017", location: "", summary: "Led a campaign strategy to raise Clear brand awareness in Iran using a World Cup-driven communication strategy.", tags: ["Brand Strategy"] },
  { type: "Honors & Awards", title: "Champion — Tehran Men's Basketball League", org: "", date: "Jun 2016", short: "2016", location: "", summary: "League champion.", tags: ["Basketball"] },
  { type: "Honors & Awards", title: "Champion — 3-Point Shooting Contest", org: "", date: "Feb 2016", short: "2016", location: "", summary: "Won the 3-point shooting contest.", tags: ["Basketball"] },

  { type: "Skills", title: "Product marketing", org: "", date: "", short: "Skills", location: "", summary: "Positioning, GTM, market research, buyer personas, competitive strategy, launch execution, KPIs, cross-functional collaboration, customer segmentation, and content strategy.", tags: ["Positioning", "GTM", "Segmentation", "Launches"] },
  { type: "Skills", title: "Data & analytics", org: "", date: "", short: "Skills", location: "", summary: "SQL, Python, Tableau, Power BI, Google Analytics, Adobe Analytics, data visualization, business intelligence, and Smartsheet.", tags: ["SQL", "Python", "Tableau", "Power BI"] },
  { type: "Skills", title: "Tools", org: "", date: "", short: "Skills", location: "", summary: "Advanced Excel, SEMrush, Adobe Suite, Miro, Canva, PowerPoint, and Gen AI.", tags: ["Excel", "SEMrush", "Miro", "Gen AI"] },

  { type: "Languages", title: "Languages", org: "", date: "", short: "Languages", location: "", summary: "Persian (native), English (full professional), Mandarin Chinese (limited working), Arabic (elementary).", tags: ["Persian", "English", "Mandarin", "Arabic"] },
  { type: "Memberships", title: "Project Management Institute (PMI)", org: "PMI", date: "Nov 2024 – Present", short: "2024 – Now", location: "", summary: "Active professional membership.", tags: ["Project Management"] },
  { type: "Memberships", title: "Scrum Alliance", org: "Scrum Alliance", date: "Nov 2024 – Present", short: "2024 – Now", location: "", summary: "Active professional membership.", tags: ["Agile"] },
];
