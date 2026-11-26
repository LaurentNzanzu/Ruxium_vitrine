export type Locale = 'fr' | 'en';

export interface NavItem {
  id: string;
  labelKey: string;
  href: string;
}

export interface BusinessActivity {
  id: string;
  slug: string;
  iconName: string;
  title: {
    fr: string;
    en: string;
  };
  shortDescription: {
    fr: string;
    en: string;
  };
  fullDescription: {
    fr: string;
    en: string;
  };
  keyFeatures: {
    fr: string[];
    en: string[];
  };
}
