export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'education' | 'hunger' | 'environment' | 'animal' | 'women' | 'capacity';
  description: string;
  detailedDescription: string;
  impactMetrics: {
    label: string;
    value: string;
  }[];
  hashtags: string[];
  color: string; // Tailwind class color for highlight (e.g. 'emerald', 'amber')
  lucideIconName: string;
}

export interface Stat {
  id: string;
  value: string;
  numericValue: number;
  label: string;
  description: string;
  iconName: string;
}

export interface InternTestimonial {
  id: string;
  name: string;
  role: string;
  experience: string;
  campaignWorkedOn: string;
  hashtags: string[];
  avatarUrl: string;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  caption: string;
  category: string;
  projectAssociated: string;
}

export interface VolunteerSubmission {
  fullName: string;
  email: string;
  phone: string;
  role: 'volunteer' | 'intern' | 'partner';
  interestArea: 'education' | 'hunger' | 'environment' | 'animal' | 'women' | 'capacity' | 'content-writing' | 'social-media';
  message: string;
  newsletter: boolean;
}
