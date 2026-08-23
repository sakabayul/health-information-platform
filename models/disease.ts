export interface Disease {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  symptoms: string[];
  causes: string[];
  riskFactors: string[];
  diagnosis?: string;
  treatment?: string;
  prevention?: string;
  warningSigns?: string[];
  relatedArticleIds: string[];
}
