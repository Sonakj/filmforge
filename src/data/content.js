/* Editable copy for the content sections. */

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Portfolio' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
];

export const services = [
  { title: 'Corporate Brand Films', scene: 'towers', tags: ['Vision films', 'Culture', 'Leadership'],
    text: 'Polished narrative films that articulate who you are, what you stand for and why it matters to clients, investors and talent.' },
  { title: 'Real Estate Promotional Videos', scene: 'skyline', tags: ['Aerial', 'Walkthroughs', 'Launches'],
    text: 'Aerial reveals, architectural light studies and lifestyle storytelling that sell the space before the first site visit.' },
  { title: 'Product Commercials', scene: 'product', tags: ['Hero spots', 'Macro', 'E-commerce'],
    text: 'Sculpted lighting, macro detail and precise motion that make every product feel premium and desirable.' },
  { title: 'AI-Powered Video Production', scene: 'aperture', tags: ['Generative', 'Concepting', 'Scale'],
    text: 'Intelligent workflows that accelerate concepting, visualisation and versioning — directed by people, refined frame by frame.' },
  { title: '3D Motion Graphics', scene: 'rings', tags: ['CGI', 'Explainers', 'Abstract'],
    text: 'Dimensional animation that turns complex ideas, systems and products into clear, striking visual sequences.' },
  { title: 'Startup Promotional Films', scene: 'ascent', tags: ['Launch', 'Pitch', 'Product'],
    text: 'Launch films and pitch stories that give early-stage companies the presence of an established brand.' },
  { title: 'Travel and Tourism Films', scene: 'horizon', tags: ['Destinations', 'Hospitality', 'Culture'],
    text: 'Immersive destination storytelling that captures light, place and atmosphere — and makes people want to go.' },
  { title: 'Automobile Commercials', scene: 'car', tags: ['Performance', 'Launch', 'Dealer'],
    text: 'Light trails, stance and speed. Cinematic automotive spots built on rhythm, reflection and engineering detail.' },
  { title: 'Social Media Advertising Videos', scene: 'vertical', tags: ['Reels', 'Shorts', 'Paid ads'],
    text: 'Platform-native vertical edits engineered for the first three seconds and built to convert.' },
  { title: 'Event and Campaign Films', scene: 'stage', tags: ['Highlights', 'Openers', 'Campaigns'],
    text: 'Event openers, highlight films and campaign anthems that carry energy far beyond the day itself.' },
  { title: 'Brand Storytelling', scene: 'filmstrip', tags: ['Origin stories', 'Manifestos', 'Series'],
    text: 'Emotion-led narratives — origin stories, manifestos and series — that build lasting connection with your audience.' },
  { title: 'Cinematic Logo Reveals', scene: 'shards', tags: ['Stings', 'Intros', 'Idents'],
    text: 'Metallic, luminous logo animations that open every film, presentation and channel with authority.' },
];

export const differentiators = [
  { title: 'AI-Powered Creative Workflows', text: 'Rapid visualisation, smarter versioning and faster iteration — so more of the budget goes on the frame, not the process.' },
  { title: 'Cinematic Visual Quality', text: 'Considered lighting, composition and colour grading. Every frame is treated like a frame of film.' },
  { title: 'Custom Creative Direction', text: 'No templates. Each project starts with your brand, your audience and a direction built only for you.' },
  { title: 'Advanced 3D Motion Design', text: 'Dimensional animation, CGI products and abstract systems that explain and impress at the same time.' },
  { title: 'Professional Sound Design', text: 'Music, foley, transitions and mix designed alongside the picture — half of every impact is what you hear.' },
  { title: 'Brand-Focused Storytelling', text: 'Stories that carry your positioning, tone and value — not just good-looking footage.' },
  { title: 'Efficient Production Process', text: 'Clear milestones, structured reviews and predictable delivery from brief to final export.' },
  { title: 'Business-Oriented Visual Communication', text: 'Films designed around an objective — awareness, leads, launches or sales — and cut for where they will be seen.' },
];

export const process = [
  { n: '01', title: 'DISCOVER', text: 'Understand the brand, business, audience, and objective.' },
  { n: '02', title: 'CONCEPT', text: 'Develop the creative direction, script, visual approach, and storyboard.' },
  { n: '03', title: 'CREATE', text: 'Produce visuals using AI-assisted workflows, real brand assets, and creative production techniques.' },
  { n: '04', title: 'ENHANCE', text: 'Add 3D motion graphics, cinematic editing, transitions, sound effects, and music.' },
  { n: '05', title: 'DELIVER', text: 'Review, refine, and deliver the final promotional video.' },
];

export const industries = [
  { name: 'Real Estate', scene: 'skyline', line: 'Launches, walkthroughs, aerials' },
  { name: 'Technology', scene: 'grid', line: 'Product, platform and explainer films' },
  { name: 'Finance', scene: 'chart', line: 'Trust-building brand and data stories' },
  { name: 'Retail and E-commerce', scene: 'retail', line: 'Product spots and social conversion' },
  { name: 'Travel and Tourism', scene: 'horizon', line: 'Destination and experience films' },
  { name: 'Automotive', scene: 'car', line: 'Launch, performance and dealer spots' },
  { name: 'Healthcare', scene: 'pulse', line: 'Clear, human, compliant communication' },
  { name: 'Education', scene: 'education', line: 'Campus, course and learning films' },
  { name: 'Hospitality', scene: 'hotel', line: 'Atmosphere, interiors and experience' },
  { name: 'Startups and Enterprises', scene: 'ascent', line: 'From launch day to global scale' },
];

export const capabilities = [
  'Creative direction & scripting',
  'AI-assisted visual production',
  'Cinematic editing & colour',
  '3D motion graphics & CGI',
  'Sound design & music',
];

export const formOptions = {
  industries: industries.map((i) => i.name).concat('Other'),
  videoTypes: services.map((s) => s.title).concat('Not sure yet'),
  // Edit freely — change currency or ranges to suit your market.
  budgets: ['Prefer to discuss', 'Under ₹1 Lakh', '₹1 – 3 Lakh', '₹3 – 7 Lakh', '₹7 – 15 Lakh', '₹15 Lakh +', 'International project (USD/EUR)'],
};
