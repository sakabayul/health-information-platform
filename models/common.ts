export interface ImageAsset {
  url: string;
  alt: string;
}

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  contact: {
    email: string;
    phone?: string;
    whatsapp?: string;
  };
  social: {
    instagram?: string;
    facebook?: string;
    youtube?: string;
  };
}
