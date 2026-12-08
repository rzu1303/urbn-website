/* ==========================================================================
   URB.N — SITE CONTENT
   --------------------------------------------------------------------------
   Almost everything that changes over time lives in THIS file:
   people, projects, publications, news, partners and contact details.
   Edit the text between the quotes, save, and refresh the page.

   Two flags mark content that is not final yet. Both show a small badge on
   the site so nothing unfinished goes unnoticed:
     placeholder: true  → invented sample text, must be replaced
     confirm: true      → real information that Carla still needs to check
   Delete the flag once the entry is final.

   Photos: put image files in the /images folder and write the path, e.g.
     photo: "images/jannatul-arzu.jpg"
   ========================================================================== */

window.URBN = {

  /* ── Lab details ───────────────────────────────────────────────────────── */
  site: {
    name: "URB.N",
    fullName: "Nexus for Urbanism & Urban Design",
    founded: 2025,
    email: "c.brisotto@ufl.edu",
    phone: "",            // e.g. "(352) 000-0000" — leave empty to show a placeholder
    office: "",           // e.g. "Architecture Building, Room 000"
    address: [
      "College of Design, Construction & Planning",
      "University of Florida",
      "Gainesville, FL"
    ],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=College+of+Design+Construction+and+Planning+University+of+Florida",
    social: {
      instagram: "",      // full URL
      linkedin: "",
      x: ""
    }
  },

  /* ── The three Nexus themes ────────────────────────────────────────────── */
  themes: [
    {
      id: "risk",
      number: "01",
      title: "Nexus of Risk",
      short: "Cities concentrate layered vulnerabilities. We map how urban form exposes or protects the communities that live within it.",
      intro: "Urban spaces concentrate systemic vulnerabilities. We use spatial analysis, environmental data and design scenarios to understand how the form of a city prepares, or exposes, its communities when pressures arrive.",
      seed: "risk",
      points: [
        { title: "Climate & hydrological hazards", text: "Examining localized flooding, extreme urban heat and sea-level rise, and how block, street and building patterns shape who is exposed." },
        { title: "Health & environmental injustice", text: "Identifying how pollution, toxic hotspots and a lack of resources fall disproportionately on marginalized neighborhoods." },
        { title: "Built-environment volatility", text: "Understanding infrastructure stress, energy instability and the pressures of rapid, high-density growth." }
      ]
    },
    {
      id: "opportunity",
      number: "02",
      title: "Nexus of Opportunity",
      short: "Cities are our best problem-solving organisms. We treat neighborhoods as testing grounds for durable, shared solutions.",
      intro: "Cities are among humanity's most powerful problem-solving systems. We work with residents, students and local governments to test design ideas in real places and learn what makes them last.",
      seed: "opportunity",
      points: [
        { title: "Living testbeds", text: "Co-design workshops, tactical interventions and public–private pilots that let communities try ideas safely before committing to them." },
        { title: "Resource circularity", text: "Urban agriculture, rainwater harvesting and closed-loop models that strengthen local food, energy and water networks." },
        { title: "Social & economic mobility", text: "Collaborative frameworks that give residents, and especially young people, a direct voice in how their communities change." }
      ]
    },
    {
      id: "beauty",
      number: "03",
      title: "Nexus of Beauty",
      short: "Beauty is not a luxury. We study how aesthetics, identity and nature shape well-being and attachment to place.",
      intro: "Beauty in urban design is not a superficial extra. It is a driver of well-being, identity and belonging, and a design question that deserves the same rigor as risk.",
      seed: "beauty",
      points: [
        { title: "Biophilic & restorative design", text: "Nature-based strategies such as parks, green walls and planted edges that reduce stress and make everyday environments more livable." },
        { title: "Place attachment", text: "How cohesive, culturally expressive public spaces build attachment to place and support local economies." },
        { title: "Against “urban ugliness”", text: "Diagnosing the emotional cost of neglect, repetition and placeless development, and questioning the beauty norms that design inherits." }
      ]
    }
  ],

  /* ── The four original focus areas ─────────────────────────────────────── */
  focusAreas: [
    { title: "Urban Morphology", theme: "risk", text: "The spatial logic of cities: how blocks, parcels, streets and building types accumulate over time into distinct urban characters and neighborhood identities." },
    { title: "Neighborhood Structure & Change", theme: "opportunity", text: "How neighborhoods evolve through growth, densification and transformation, and which design frameworks can guide change while keeping communities whole." },
    { title: "Land Use & Mixed-Use Urbanism", theme: "beauty", text: "The relationship between land-use patterns and urban vitality, questioning single-use zoning and exploring the conditions for mixed, active and inclusive places." },
    { title: "Urban Form & Environmental Stress", theme: "risk", text: "How density, connectivity, land-use mix and building type determine how communities experience and absorb environmental pressures. Hazard is a lens on urban form, not an end in itself." }
  ],

  /* ── Projects ──────────────────────────────────────────────────────────── */
  projects: [
    {
      id: "lead-r",
      title: "LEAD-R",
      subtitle: "Learning to Evaluate, Act, and Design for Resilience",
      themes: ["risk", "opportunity"],
      status: "Ongoing",
      years: "",
      role: "Lead researcher",
      funding: "",
      partners: [],
      image: "",
      confirm: true,
      summary: "How participatory, place-based inquiry builds disaster-resilience literacy and civic agency in middle-school students.",
      description: [
        "LEAD-R investigates how young people come to understand the built environment as something that shapes their exposure to disaster, and how they can act on it.",
        "Working with middle-school students, the project combines vulnerability assessments, spatial mapping and co-designed serious games. The game-design process is both the learning experience and the research method, generating evidence about how resilience education works.",
        "The goal is a replicable educational model for communities at risk."
      ],
      methods: ["Vulnerability assessment", "Spatial mapping", "Co-designed serious games", "Design-based research"]
    },
    {
      id: "create",
      title: "CREATE",
      subtitle: "Resilience education for adults in coastal communities",
      themes: ["risk", "opportunity"],
      status: "Ongoing",
      years: "",
      role: "Co-PI",
      funding: "National Academies of Sciences, Engineering, and Medicine (NASEM), Environmental Literacy program",
      partners: [],
      image: "",
      confirm: true,
      summary: "How residents and local officials in small coastal towns build the literacy and tools to act on climate risk.",
      description: [
        "CREATE studies how adult residents and local officials in small coastal communities develop Earth-systems literacy, participatory-modeling skills and knowledge they can act on.",
        "The research contributes to national conversations on science communication and on the role of neighborhood-scale knowledge in climate adaptation."
      ],
      methods: ["Participatory modeling", "Community workshops", "Case-study research"]
    },
    {
      id: "rebuilding-ground",
      title: "Rebuilding Ground",
      subtitle: "Participatory modeling and a Living Atlas of Solutions",
      themes: ["risk", "opportunity"],
      status: "Ongoing",
      years: "",
      role: "Lead",
      funding: "",
      partners: [],
      image: "",
      confirm: true,
      summary: "A shared, growing atlas of local resilience strategies, built with the people who will use it.",
      description: [
        "Rebuilding Ground works with coastal residents to model their environment together and to translate scientific data into local knowledge.",
        "Its main output is a Living Atlas of Solutions: a research artifact and transferable tool that collects place-based strategies other communities can adapt."
      ],
      methods: ["Participatory modeling", "Mapping", "Knowledge translation"]
    },
    {
      id: "small-cities",
      title: "Small-City Futures",
      subtitle: "Perry, Florida and the Gram's Legacy redevelopment",
      themes: ["opportunity", "beauty"],
      status: "Ongoing",
      years: "",
      role: "Lead researcher",
      funding: "Duke Energy Foundation (through FIBER's Urban Futures program)",
      partners: ["City of Perry, FL", "UF FIBER — Urban Futures"],
      image: "",
      confirm: true,
      summary: "Case-study knowledge on economic transition, brownfield redevelopment and housing for Florida's small cities.",
      description: [
        "Florida has hundreds of small cities facing economic transition with limited planning capacity. This project develops case-study knowledge on brownfield redevelopment, workforce housing and green infrastructure in under-resourced municipalities.",
        "The approach combines GIS analysis, oral histories, environmental data and design scenarios to produce frameworks that are grounded locally and can be scaled across the state."
      ],
      methods: ["GIS analysis", "Oral histories", "Environmental data", "Design scenarios"]
    },
    {
      id: "un-beauty",
      title: "UN.Beauty",
      subtitle: "Resilience as disobedience in design education",
      themes: ["beauty"],
      status: "Ongoing",
      years: "",
      role: "Author",
      funding: "",
      partners: [],
      image: "",
      confirm: true,
      summary: "A theory of resilience as the capacity to work productively through uncertainty, applied to how architecture is taught.",
      description: [
        "UN.Beauty argues that resilience is not stability or resolution, but the capacity to operate productively through uncertainty, fragmentation and disturbance.",
        "Drawing on evolutionary theory and architectural critique, the work challenges inherited beauty norms in architectural education and proposes disobedience as a rigorous, generative design method."
      ],
      methods: ["Design theory", "Pedagogy", "Studio teaching"]
    },
    {
      id: "placeholder-project",
      title: "Project title",
      subtitle: "One-line description of the project",
      themes: ["opportunity"],
      status: "Upcoming",
      years: "2026–",
      role: "",
      funding: "",
      partners: [],
      image: "",
      placeholder: true,
      summary: "Sample entry. Replace with a real project, or delete this block in js/data.js.",
      description: ["Sample entry. Replace with one or two paragraphs about the project: the question, the place, the people involved and what the lab learned."],
      methods: []
    }
  ],

  /* ── People ────────────────────────────────────────────────────────────── */
  /* group must be one of: "Director", "PhD Students", "Research Assistants", "Alumni" */
  people: [
    {
      id: "carla-brisotto",
      name: "Carla Brisotto",
      role: "Director",
      group: "Director",
      title: "Assistant Professor, School of Architecture, University of Florida",
      photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop",
      email: "c.brisotto@ufl.edu",
      links: [],
      confirm: true,
      bio: [
        "Carla Brisotto is an Assistant Professor in the School of Architecture at the University of Florida and directs URB.N.",
        "Her research looks at resilience as a capacity that is learned, designed and theorized, from architectural education to municipal planning. Her work spans design theory, place-based disaster-resilience education and research with small and coastal communities in Florida."
      ],
      interests: ["Climate resilience", "Design theory", "Resilience pedagogy", "Place-based education", "Small cities", "Participatory modeling"]
    },
    {
      id: "anonnya-islam",
      name: "Anonnya Islam",
      role: "PhD Student",
      group: "PhD Students",
      title: "",
      photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&auto=format&fit=crop",
      email: "",
      links: [],
      placeholder: true,
      bio: ["Bio coming soon: two to four sentences on research focus, background and current project."],
      interests: []
    },
    {
      id: "jannatul-arzu",
      name: "Jannatul Arzu",
      role: "PhD Student",
      group: "PhD Students",
      title: "",
      photo: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=600&auto=format&fit=crop",
      email: "",
      links: [],
      placeholder: true,
      bio: ["Bio coming soon: two to four sentences on research focus, background and current project."],
      interests: []
    },
    {
      id: "david-outerbridge",
      name: "David Outerbridge",
      role: "PhD Student",
      group: "PhD Students",
      title: "",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop",
      email: "",
      links: [],
      placeholder: true,
      bio: ["Bio coming soon: two to four sentences on research focus, background and current project."],
      interests: []
    },
    {
      id: "evelyn-calle",
      name: "Evelyn Calle",
      role: "Research Assistant",
      group: "Research Assistants",
      title: "",
      photo: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&auto=format&fit=crop",
      email: "",
      links: [],
      placeholder: true,
      bio: ["Bio coming soon: two to four sentences on research focus, background and current project."],
      interests: []
    }
  ],

  /* ── Publications ──────────────────────────────────────────────────────── */
  /* type: "Journal article", "Conference paper", "Book chapter", "Report", "Presentation" */
  publications: [
    {
      authors: "Brisotto, C.",
      year: 2025,
      title: "UN.Beauty as a Framework of Resilient Disobedience",
      venue: "National Conference on the Beginning Design Student (NCBDS 41)",
      type: "Conference paper",
      themes: ["beauty"],
      url: "",
      confirm: true
    },
    {
      authors: "Author, A., & Author, B.",
      year: 2025,
      title: "Sample journal article title",
      venue: "Journal name, volume(issue), pages",
      type: "Journal article",
      themes: ["risk"],
      url: "",
      placeholder: true
    },
    {
      authors: "Author, A.",
      year: 2024,
      title: "Sample report or book chapter title",
      venue: "Publisher or book title",
      type: "Report",
      themes: ["opportunity"],
      url: "",
      placeholder: true
    }
  ],

  /* ── News & events ─────────────────────────────────────────────────────── */
  /* date: "YYYY-MM-DD". category: "News", "Event", "Award", "Publication" */
  news: [
    {
      date: "2025-01-01",
      category: "News",
      title: "URB.N launches at the University of Florida",
      text: "The Nexus for Urbanism & Urban Design is founded in the College of Design, Construction & Planning to study how urban form shapes community.",
      url: "",
      confirm: true
    },
    {
      date: "2026-01-15",
      category: "Event",
      title: "Sample event title",
      text: "Short description of a talk, workshop, conference presentation or community event.",
      url: "",
      placeholder: true
    },
    {
      date: "2026-03-01",
      category: "Award",
      title: "Sample news item",
      text: "Short description of a grant, award, new publication or new team member.",
      url: "",
      placeholder: true
    }
  ],

  /* ── Partners & collaborators ──────────────────────────────────────────── */
  partners: [
    { name: "UF FIBER", url: "https://dcp.ufl.edu/fiber/" },
    { name: "UF College of Design, Construction & Planning", url: "https://dcp.ufl.edu/" },
    { name: "Partner name", url: "", placeholder: true },
    { name: "Partner name", url: "", placeholder: true },
    { name: "Partner name", url: "", placeholder: true }
  ]
};
