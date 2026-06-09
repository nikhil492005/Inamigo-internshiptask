import { Project, Stat, InternTestimonial, GalleryItem } from './types';

export const HERO_IMAGE_PATH = '/src/assets/images/regenerated_image_1780827298963.jpg';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'proj_seva',
    title: 'Project SEVA',
    subtitle: 'Halt Hunger & Resource Scarcity',
    category: 'hunger',
    description: 'Combats urban hunger and resource scarcity by distributing meals and clothing, having distributed over 50,000+ meals and garments to daily wage workers and marginalized families.',
    detailedDescription: 'Project SEVA operates systematically across impoverished zones and homeless pockets, delivering freshly cooked nutritious hot meals and clean seasonal garments. By leveraging a structured on-ground distribution network, our field coordinators and volunteers support day laborers, pavement-dwellers, and child shelters experiencing extreme resource scarcity.',
    impactMetrics: [
      { label: 'Meals & Garments Distributed', value: '50,000+' },
      { label: 'Families Supported', value: '8,500+' },
      { label: 'Distribution Centers', value: '18+' }
    ],
    hashtags: ['#ProjectSEVA', '#ZeroHunger', '#EndHaltHunger', '#InAmigosFoundation'],
    color: 'amber',
    lucideIconName: 'HeartHandshake'
  },
  {
    id: 'proj_bachpanshala',
    title: 'Project BACHPANSHALA',
    subtitle: 'Slum Educational Support & Literacy',
    category: 'education',
    description: 'Focuses on underprivileged child literacy by offering school education support, basic digital literacy, and life skills in municipal slums and remote villages.',
    detailedDescription: 'Project BACHPANSHALA is dedicated to bridging the educational divide. We operate flexible local classroom study circles in urban municipal slums and isolated rural pockets. Volunteers run tutorial support groups, distribute complete school kit materials, deliver digital basic modules on smart devices, and teach critical confidence and life skills.',
    impactMetrics: [
      { label: 'Children Mentored', value: '2,500+' },
      { label: 'Education Hubs', value: '28+' },
      { label: 'Study Kits Supplied', value: '4,000+' }
    ],
    hashtags: ['#Bachpanshala', '#SlumEducation', '#ChildLiteracy', '#NurturingYoungMinds'],
    color: 'emerald',
    lucideIconName: 'BookOpen'
  },
  {
    id: 'proj_jeev',
    title: 'Project JEEV',
    subtitle: 'Stray Welfare & Coexistence',
    category: 'animal',
    description: 'Addresses urban animal welfare and public safety by feeding over 50+ stray animals daily, administering veterinary aid, and building makeshift seasonal shelters through local volunteer networks.',
    detailedDescription: 'Project JEEV advocates compassion for strays who depend on human benevolence. Our volunteer crews administer daily food runs in micro-areas, handle deworming and vaccination targets, offer prompt local first-aid to wounded street dogs or cats, and manufacture insulated, weather-appropriate safety shelters to prevent extreme exposure.',
    impactMetrics: [
      { label: 'Streeters Fed Daily', value: '50+' },
      { label: 'First Aid Cases Solved', value: '650+' },
      { label: 'Makeshift Shelters Made', value: '120+' }
    ],
    hashtags: ['#ProjectJeev', '#CompassionForStrays', '#VeterinaryAid', '#InAmigosPaws'],
    color: 'rose',
    lucideIconName: 'HeartPulse'
  },
  {
    id: 'proj_udaan',
    title: 'Project UDAAN',
    subtitle: 'Vocational Upskilling & Hygiene Equity',
    category: 'women',
    description: 'Empowers rural women in collaboration with local self-help groups by facilitating vocational training (such as tailoring and handicrafts), financial literacy, and menstrual hygiene awareness to encourage financial self-reliance.',
    detailedDescription: 'Project UDAAN partners directly with rural and semi-urban self-help networks to offer micro-entrepreneurship tracks. We run structured tailoring, embroidery, and handicraft seminars, while leading extensive menstrual health campaigns, distributing sustainable hygiene pads, and coaching women on basic digital banking practices.',
    impactMetrics: [
      { label: 'Women Trained', value: '1,200+' },
      { label: 'Hygiene Kits Provided', value: '15,000+' },
      { label: 'Self-Help Partners', value: '14+' }
    ],
    hashtags: ['#ProjectUdaan', '#WomenEmpowerment', '#MenstrualHygiene', '#SelfReliance'],
    color: 'indigo',
    lucideIconName: 'Sparkles'
  },
  {
    id: 'proj_prakriti',
    title: 'Project PRAKRITI',
    subtitle: 'Climate Action & Plant-for-Tomorrow',
    category: 'environment',
    description: 'Focuses on local environmental conservation, waste segregation, and community-level sustainability workshops, having planted over 20,000+ native saplings to date.',
    detailedDescription: 'Project PRAKRITI sparks eco-mindfulness starting at the grassroots level. Our campaigns center around regular community tree plantation drives (putting in highly supportive native species), seed-ball scatterings, local waste segregation awareness clinics, and school-level green workshops focusing on long-term sustainability.',
    impactMetrics: [
      { label: 'Native Saplings Planted', value: '20,000+' },
      { label: 'Eco Seedballs Scatter', value: '35,000+' },
      { label: 'Segregation Clinics', value: '42+' }
    ],
    hashtags: ['#ProjectPrakriti', '#Afforestation', '#ClimateAction', '#EcoConservation'],
    color: 'teal',
    lucideIconName: 'Leaf'
  },
  {
    id: 'proj_vikas',
    title: 'Project VIKAS',
    subtitle: 'Professional Capacity Building',
    category: 'capacity',
    description: "Serves as the organization's virtual capacity-building and internship arm, having successfully trained over 30,000+ young professionals and students over the past four years in vital fields.",
    detailedDescription: "Project VIKAS nurtures the youth workforce of tomorrow through remote experiential learning. We have enabled over 30,000+ student interns from varied backgrounds by facilitating practical portfolios and mentorship across content writing, graphic brand-strategy, human resources, non-profit finance, and digital community organizers.",
    impactMetrics: [
      { label: 'Trained Professionals', value: '30,000+' },
      { label: 'Expert Mentorship Hours', value: '500+' },
      { label: 'Branding Tracks Active', value: '8+' }
    ],
    hashtags: ['#ProjectVikas', '#YouthUpskilling', '#InternCapacity', '#ProfessionalVikas'],
    color: 'purple',
    lucideIconName: 'GraduationCap'
  }
];

export const STATS_DATA: Stat[] = [
  {
    id: 'stat_meals',
    value: '50K+',
    numericValue: 50000,
    label: 'Meals & Garments Distributed',
    description: 'Providing food and clothing security to daily wage earners, marginalized families, and kids.',
    iconName: 'Utensils'
  },
  {
    id: 'stat_children',
    value: '30K+',
    numericValue: 30000,
    label: 'Interns & Students Trained',
    description: 'Empowering young professionals via virtual capacity building and professional internships.',
    iconName: 'GraduationCap'
  },
  {
    id: 'stat_trees',
    value: '20K+',
    numericValue: 20000,
    label: 'Native Saplings Planted',
    description: 'Sustaining our local ecosystem with native species planting events, seed-bomb triggers, and climate clinics.',
    iconName: 'Trees'
  },
  {
    id: 'stat_strays',
    value: '50+',
    numericValue: 50,
    label: 'Street Animals Fed Daily',
    description: 'Providing daily healthy canine food routes, on-ground first aid, and weather-proof shelter networks.',
    iconName: 'PawPrint'
  }
];

export const TESTIMONIALS_DATA: InternTestimonial[] = [
  {
    id: 'test_1',
    name: 'Aishwarya Roy',
    role: 'Content Writing Intern',
    experience: 'Drafting campaign blogs and awareness articles has allowed me to act as the digital voice for InAmigos Foundation. Researching for our environment and hunger campaigns has deepened my empathy, and seeing our topics rank on search engines to drive real contributions and volunteer signs is extremely rewarding.',
    campaignWorkedOn: 'Project PRAKRITI & Social Awareness Dev',
    hashtags: ['#InAmigos', '#ContentWriters', '#ProjectPRAKRITI'],
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150'
  },
  {
    id: 'test_2',
    name: 'Rohit Sharma',
    role: 'Field Volunteering Coordinator',
    experience: 'Executing on-ground food distribution has been a humbling transition. Under Project SEVA, we coordinate logistics to cook and supply fresh meals. Seeing the bright, hopeful smiles of children and blessings from elders makes every bit of physical groundwork and micro-coordination completely worth it.',
    campaignWorkedOn: 'Project SEVA (Zero Hunger Target)',
    hashtags: ['#InAmigos', '#ProjectSEVA', '#FieldWork', '#ZeroHunger'],
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150'
  },
  {
    id: 'test_3',
    name: 'Pooja Nair',
    role: 'Social Media & Graphic Intern',
    experience: 'I helped structure graphic campaigns on Instagram and LinkedIn under #InAmigos. Designing micro-carousels that showcase the reality of stray animals, and educating viewers on the necessity of local reflective collars, taught me how design can empower critical social change.',
    campaignWorkedOn: 'Project JEEV Advocacy Campaign',
    hashtags: ['#InAmigos', '#GraphicDesign', '#AnimalWelfare', '#ProjectJeev'],
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150'
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'gal_1',
    imageUrl: '/src/assets/images/regenerated_image_1780825623120.jpg',
    caption: 'Smile of Hope: Children receiving learning packages during Project BACHPANSHALA drive.',
    category: 'education',
    projectAssociated: 'Project BACHPANSHALA'
  },
  {
    id: 'gal_2',
    imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600&h=400',
    caption: 'Hands in Dirt: Volunteers and interns planting native saplings during Project PRAKRITI.',
    category: 'environment',
    projectAssociated: 'Project PRAKRITI'
  },
  {
    id: 'gal_3',
    imageUrl: '/src/assets/images/regenerated_image_1780825621390.jpg',
    caption: 'Warm Meals, Kind Hearts: Fresh food distribution for daily wage earners under Project SEVA.',
    category: 'hunger',
    projectAssociated: 'Project SEVA'
  },
  {
    id: 'gal_4',
    imageUrl: '/src/assets/images/regenerated_image_1780827676470.jpg',
    caption: 'TLC for Street Canines: Daily stray canine feeding and wellness runs under Project JEEV.',
    category: 'animal',
    projectAssociated: 'Project JEEV'
  },
  {
    id: 'gal_5',
    imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600&h=400',
    caption: 'Inspiring Classroom: Outdoors interactive teaching modules conducted by Project BACHPANSHALA.',
    category: 'education',
    projectAssociated: 'Project BACHPANSHALA'
  },
  {
    id: 'gal_6',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600&h=400',
    caption: 'Upskilling Drive: Empowering women through tailoring and financial literacy under Project UDAAN.',
    category: 'women',
    projectAssociated: 'Project UDAAN'
  },
  {
    id: 'gal_7',
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600&h=400',
    caption: 'Professional Upskilling: Student interns collaborating remotely on capacity-building goals under Project VIKAS.',
    category: 'capacity',
    projectAssociated: 'Project VIKAS'
  }
];
