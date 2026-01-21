export type RootStackParamList = {
  // Guides stack
  Guides: undefined;
  GuideDetail: { guideId: string };

  // Hospitals stack
  Hospitals: undefined;
  HospitalDetail: { id: string };
  HospitalsMap: undefined;

  // HealthLog stack
  HealthLog: undefined;
  AddIncident: undefined;

  // Other tabs
  Panic: undefined;
  MedicalInfo: undefined;
};