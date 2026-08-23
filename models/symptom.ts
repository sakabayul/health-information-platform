export interface Symptom {
  id: string;
  slug: string;
  name: string;
  description: string;
  commonCauses: string[];
  warningSigns: string[];
  relatedDiseaseIds: string[];
  relatedArticleIds: string[];
}
