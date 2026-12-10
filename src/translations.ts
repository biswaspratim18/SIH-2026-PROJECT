export type UILanguage = 'English' | 'Hindi' | 'Assamese' | 'Bengali';

export const LANGUAGE_OPTIONS: { code: UILanguage; nativeLabel: string; shortLabel: string }[] = [
  { code: 'English', nativeLabel: 'English', shortLabel: 'EN' },
  { code: 'Hindi', nativeLabel: 'हिन्दी (Hindi)', shortLabel: 'हिन्दी' },
  { code: 'Assamese', nativeLabel: 'অসমীয়া (Assamese)', shortLabel: 'অসমীয়া' },
  { code: 'Bengali', nativeLabel: 'বাংলা (Bengali)', shortLabel: 'বাংলা' },
];

export interface UITranslations {
  tickerText: string;
  headerTitle: string;
  headerSubtitle: string;
  switchToDark: string;
  switchToLight: string;
  languageLabel: string;
  heroTitle: string;
  heroSubtitle: string;
  exploreRiskMap: string;
  registerStayUpdated: string;
  reportHazard: string;
  projectTag: string;
  teamMembersLabel: string;
  teamLeaderTag: string;
  mapSectionTitle: string;
  mapDescription: string;
  locateSdrfTitle: string;
  sdrfPlaceholder: string;
  findSdrfBtn: string;
  riskScannerTitle: string;
  riskPlaceholder: string;
  scanRiskBtn: string;
  liveTelemetryTitle: string;
  awaitingTarget: string;
  tempLabel: string;
  rainLabel: string;
  toggleReliefCamps: string;
  hideReliefCamps: string;
  fetchWeatherTitle: string;
  weatherPlaceholder: string;
  fetchLiveDataBtn: string;
  rainRateTitle: string;
  liveSatelliteSync: string;
  soilSaturationTitle: string;
  calculatedViaPrecip: string;
  bishopStabilityTitle: string;
  criticalFailureImminent: string;
  evacStatusTitle: string;
  awaitingSdrfCommand: string;
  citizenReportsTitle: string;
  criticalTag: string;
  warningTag: string;
  resolvedTag: string;
  justNow: string;
  twoMinsAgo: string;
  fifteenMinsAgo: string;
  oneHrAgo: string;
  incident1: string;
  incident2: string;
  incident3: string;
  incident4: string;
  simulateNewConditions: string;
  runAiAnalysis: string;
  analyzingData: string;
  clickToScanAgain: string;
  simulationHelpText: string;
  mapLegendTitle: string;
  highRisk: string;
  moderateRisk: string;
  lowRisk: string;
  reliefCamp: string;
  hospital: string;
  policeStation: string;
  emergencyCenter: string;
  locationRiskDetails: string;
  selectLocationPrompt: string;
  monitoringStatus: string;
  activeStatus: string;
  rainfallLabel: string;
  soilMoistureLabel: string;
  slopeLabel: string;
  temperatureLabel: string;
  calculatedRiskScore: string;
  monitoringLabel: string;
  predictiveChartTitle: string;
  forPlacePrefix: string;
  selectLocationBadge: string;
  initiateEvacuation: string;
  sdrfActiveThreats: string;
  noActiveThreats: string;
  priorityLabel: string;
  escalationsLabel: string;
  dispatchRescueTeam: string;
  knowledgeBaseTitle: string;
  knowledgeBaseSubtitle: string;
  geoFragilityTitle: string;
  geoFragilityDesc: string;
  extremeMonsoonsTitle: string;
  extremeMonsoonsDesc: string;
  seismicVulnTitle: string;
  seismicVulnDesc: string;
  aiRiskAssessment: string;
  locationLabel: string;
  riskLevelLabel: string;
  riskScoreLabel: string;
  scrollForForecastPrefix: string;
  scrollForForecastSuffix: string;
  okBtn: string;
  regModalTitle: string;
  nameLabel: string;
  mobileLabel: string;
  stateLabel: string;
  districtLabel: string;
  preferredLanguageLabel: string;
  cancelBtn: string;
  registerBtn: string;
  reportModalTitle: string;
  locationNameLabel: string;
  hazardTypeLabel: string;
  uploadPhotoLabel: string;
  submitReportBtn: string;
  footerCopyright: string;
}

export const TRANSLATIONS: Record<UILanguage, UITranslations> = {
  English: {
    tickerText: 'PLEASE REPORT HAZARD BELOW IF YOU FIND ANYTHING WRONG AROUND YOU , WE ARE HERE TO HELP !!!',
    headerTitle: 'Landslide Risk Monitoring System',
    headerSubtitle: 'Real-time monitoring and risk assessment of landslide-prone regions',
    switchToDark: 'Dark Mode',
    switchToLight: 'Light Mode',
    languageLabel: 'Language',
    heroTitle: 'Monitor. Predict. Protect.',
    heroSubtitle: 'Explore landslide risk levels across vulnerable regions using environmental monitoring data.',
    exploreRiskMap: 'Explore Risk Map',
    registerStayUpdated: 'REGISTER AND STAY UPDATED',
    reportHazard: 'Report Hazard',
    projectTag: 'SIH 2026 Project',
    teamMembersLabel: 'Team Members',
    teamLeaderTag: '(Team Leader)',
    mapSectionTitle: 'Risk Monitoring Map',
    mapDescription: 'Click on a location to view its environmental conditions and calculated landslide risk.',
    locateSdrfTitle: '🚨 Locate Nearest SDRF Unit',
    sdrfPlaceholder: 'Enter District (e.g., Kamrup, Jalpaiguri)',
    findSdrfBtn: 'Find SDRF Team',
    riskScannerTitle: '⚠️ Landslide Risk Scanner',
    riskPlaceholder: 'Check Landslide Risk (e.g. Darjeeling)',
    scanRiskBtn: 'Scan District Risk',
    liveTelemetryTitle: '🛰️ Live Telemetry',
    awaitingTarget: 'Awaiting Target...',
    tempLabel: 'Temp',
    rainLabel: 'Rain',
    toggleReliefCamps: '🏕️ Toggle Relief Camps',
    hideReliefCamps: 'Hide Relief Camps',
    fetchWeatherTitle: '🛰️ Fetch Live Weather Telemetry',
    weatherPlaceholder: 'Type Jalpaiguri or Darjeeling',
    fetchLiveDataBtn: 'Fetch Live Data',
    rainRateTitle: 'RAIN RATE & 24H',
    liveSatelliteSync: 'Live Satellite Sync',
    soilSaturationTitle: 'SOIL SATURATION ESTIMATE',
    calculatedViaPrecip: 'Calculated via precipitation',
    bishopStabilityTitle: 'BISHOP STABILITY (FS)',
    criticalFailureImminent: 'Critical Failure Imminent',
    evacStatusTitle: 'EVACUATION STATUS',
    awaitingSdrfCommand: 'Awaiting SDRF Command',
    citizenReportsTitle: '📡 Live Citizen Reports - Priority Queue',
    criticalTag: 'CRITICAL',
    warningTag: 'WARNING',
    resolvedTag: 'RESOLVED',
    justNow: 'Just Now',
    twoMinsAgo: '2 mins ago',
    fifteenMinsAgo: '15 mins ago',
    oneHrAgo: '1 hr ago',
    incident1: 'Landslide blocking main road',
    incident2: 'Water levels rising rapidly',
    incident3: 'Deep road cracks observed',
    incident4: 'SDRF team arrived & area secured',
    simulateNewConditions: '🔄 Simulate New Conditions',
    runAiAnalysis: '🤖 Run AI Risk Analysis',
    analyzingData: '⏳ Analyzing Satellite & Terrain Data...',
    clickToScanAgain: '🔄 Click to Scan Again',
    simulationHelpText: 'Simulate changing environmental conditions and recalculate landslide risk.',
    mapLegendTitle: 'Map Legend',
    highRisk: 'HIGH RISK',
    moderateRisk: 'MODERATE RISK',
    lowRisk: 'LOW RISK',
    reliefCamp: 'Relief Camp',
    hospital: 'Hospital',
    policeStation: 'Police Station',
    emergencyCenter: 'Emergency Service Center',
    locationRiskDetails: 'Location Risk Details',
    selectLocationPrompt: 'Click a location on the map to view its risk information.',
    monitoringStatus: 'Monitoring Status',
    activeStatus: 'Active',
    rainfallLabel: '🌧️ Rainfall',
    soilMoistureLabel: '💧 Soil Moisture',
    slopeLabel: '⛰️ Slope',
    temperatureLabel: '🌡️ Temperature',
    calculatedRiskScore: '⚠️ Calculated Risk Score',
    monitoringLabel: '🕐 Monitoring',
    predictiveChartTitle: 'Predictive AI Risk Forecast',
    forPlacePrefix: 'for',
    selectLocationBadge: 'Select a location on the map',
    initiateEvacuation: '🚨 Initiate Evacuation',
    sdrfActiveThreats: '🚨 SDRF Active Threats',
    noActiveThreats: 'No active threats reported.',
    priorityLabel: 'Priority',
    escalationsLabel: '🚨 Escalations',
    dispatchRescueTeam: 'Dispatch Rescue Team',
    knowledgeBaseTitle: 'NER Landslide Knowledge Base',
    knowledgeBaseSubtitle: 'Understanding the extreme geological and environmental factors that make the North Eastern Region highly vulnerable to landslides.',
    geoFragilityTitle: '⛰️ Geological Fragility',
    geoFragilityDesc: 'The Himalayan and Patkai ranges consist of young, loosely bound sedimentary soil, making the steep terrain inherently unstable and highly susceptible to rapid erosion.',
    extremeMonsoonsTitle: '🌧️ Extreme Monsoons',
    extremeMonsoonsDesc: 'Receiving some of the heaviest rainfall globally, the soil experiences rapid water saturation. This increases pore-water pressure, acting as a lubricant for massive land shifts.',
    seismicVulnTitle: '🌋 Seismic Vulnerability',
    seismicVulnDesc: 'The entire North Eastern Region falls under Seismic Zone V (highest risk). Frequent tectonic micro-tremors easily destabilize precarious gradients.',
    aiRiskAssessment: 'AI Risk Assessment',
    locationLabel: 'Location',
    riskLevelLabel: 'Risk Level',
    riskScoreLabel: 'Risk Score',
    scrollForForecastPrefix: 'Please scroll down to check the Predictive AI Risk Forecast graph for a detailed 7-day outlook of',
    scrollForForecastSuffix: '.',
    okBtn: 'OK',
    regModalTitle: 'Citizen Alerts Registration',
    nameLabel: 'Name:',
    mobileLabel: 'Mobile Number:',
    stateLabel: 'State:',
    districtLabel: 'District:',
    preferredLanguageLabel: 'Preferred Alert Language:',
    cancelBtn: 'Cancel',
    registerBtn: 'Register',
    reportModalTitle: 'Report a Hazard',
    locationNameLabel: 'Location Name:',
    hazardTypeLabel: 'Hazard Type:',
    uploadPhotoLabel: 'Upload Photo:',
    submitReportBtn: 'Submit Report',
    footerCopyright: 'Landslide Risk Monitoring System © 2026',
  },

  Hindi: {
    tickerText: 'यदि आपको अपने आसपास कोई भी खतरा दिखाई दे तो कृपया नीचे रिपोर्ट करें, हम आपकी सहायता के लिए यहाँ हैं !!!',
    headerTitle: 'भूस्खलन जोखिम निगरानी प्रणाली',
    headerSubtitle: 'भूस्खलन-संभावित क्षेत्रों की रियल-टाइम निगरानी और जोखिम मूल्यांकन',
    switchToDark: 'डार्क मोड',
    switchToLight: 'लाइट मोड',
    languageLabel: 'भाषा',
    heroTitle: 'निगरानी करें। पूर्वानुमान लगाएं। सुरक्षित रहें।',
    heroSubtitle: 'पर्यावरणीय निगरानी डेटा का उपयोग करके संवेदनशील क्षेत्रों में भूस्खलन जोखिम स्तर देखें।',
    exploreRiskMap: 'जोखिम मानचित्र देखें',
    registerStayUpdated: 'पंजीकरण करें और अपडेट रहें',
    reportHazard: 'खतरे की रिपोर्ट करें',
    projectTag: 'SIH 2026 प्रोजेक्ट',
    teamMembersLabel: 'टीम के सदस्य',
    teamLeaderTag: '(टीम लीडर)',
    mapSectionTitle: 'जोखिम निगरानी मानचित्र',
    mapDescription: 'पर्यावरणीय स्थिति और भूस्खलन जोखिम देखने के लिए मानचित्र पर किसी स्थान पर क्लिक करें।',
    locateSdrfTitle: '🚨 निकटतम SDRF इकाई खोजें',
    sdrfPlaceholder: 'जिला दर्ज करें (जैसे कामरूप, जलपाईगुड़ी)',
    findSdrfBtn: 'SDRF टीम खोजें',
    riskScannerTitle: '⚠️ भूस्खलन जोखिम स्कैनर',
    riskPlaceholder: 'भूस्खलन जोखिम जांचें (जैसे दार्जिलिंग)',
    scanRiskBtn: 'जिला जोखिम स्कैन करें',
    liveTelemetryTitle: '🛰️ लाइव टेलीमेट्री',
    awaitingTarget: 'लक्ष्य की प्रतीक्षा...',
    tempLabel: 'तापमान',
    rainLabel: 'वर्षा',
    toggleReliefCamps: '🏕️ राहत शिविर दिखाएं',
    hideReliefCamps: 'राहत शिविर छिपाएं',
    fetchWeatherTitle: '🛰️ लाइव मौसम टेलीमेट्री प्राप्त करें',
    weatherPlaceholder: 'जलपाईगुड़ी या दार्जिलिंग टाइप करें',
    fetchLiveDataBtn: 'लाइव डेटा प्राप्त करें',
    rainRateTitle: 'वर्षा दर और 24 घंटे',
    liveSatelliteSync: 'लाइव सैटेलाइट सिंक',
    soilSaturationTitle: 'मिट्टी की नमी का अनुमान',
    calculatedViaPrecip: 'वर्षा के आधार पर गणना',
    bishopStabilityTitle: 'बिशप स्थिरता (FS)',
    criticalFailureImminent: 'गंभीर भूस्खलन का खतरा',
    evacStatusTitle: 'निकासी स्थिति',
    awaitingSdrfCommand: 'SDRF आदेश की प्रतीक्षा',
    citizenReportsTitle: '📡 लाइव नागरिक रिपोर्ट - प्राथमिकता कतार',
    criticalTag: 'गंभीर',
    warningTag: 'चेतावनी',
    resolvedTag: 'समाधान हो गया',
    justNow: 'अभी-अभी',
    twoMinsAgo: '2 मिनट पहले',
    fifteenMinsAgo: '15 मिनट पहले',
    oneHrAgo: '1 घंटा पहले',
    incident1: 'भूस्खलन से मुख्य सड़क अवरुद्ध',
    incident2: 'जल स्तर तेजी से बढ़ रहा है',
    incident3: 'सड़क पर गहरी दरारें देखी गईं',
    incident4: 'SDRF टीम पहुंच गई और क्षेत्र सुरक्षित किया',
    simulateNewConditions: '🔄 नई स्थितियों का सिमुलेशन',
    runAiAnalysis: '🤖 AI जोखिम विश्लेषण चलाएं',
    analyzingData: '⏳ सैटेलाइट और भू-भाग डेटा का विश्लेषण...',
    clickToScanAgain: '🔄 फिर से स्कैन करने के लिए क्लिक करें',
    simulationHelpText: 'बदलती पर्यावरणीय स्थितियों का सिमुलेशन करें और भूस्खलन जोखिम की पुनर्गणना करें।',
    mapLegendTitle: 'मानचित्र संकेत',
    highRisk: 'उच्च जोखिम',
    moderateRisk: 'मध्यम जोखिम',
    lowRisk: 'कम जोखिम',
    reliefCamp: 'राहत शिविर',
    hospital: 'अस्पताल',
    policeStation: 'पुलिस स्टेशन',
    emergencyCenter: 'आपातकालीन सेवा केंद्र',
    locationRiskDetails: 'स्थान जोखिम विवरण',
    selectLocationPrompt: 'जोखिम जानकारी देखने के लिए मानचित्र पर किसी स्थान पर क्लिक करें।',
    monitoringStatus: 'निगरानी स्थिति',
    activeStatus: 'सक्रिय',
    rainfallLabel: '🌧️ वर्षा',
    soilMoistureLabel: '💧 मिट्टी की नमी',
    slopeLabel: '⛰️ ढलान',
    temperatureLabel: '🌡️ तापमान',
    calculatedRiskScore: '⚠️ गणना किया गया जोखिम स्कोर',
    monitoringLabel: '🕐 निगरानी',
    predictiveChartTitle: 'पूर्वानुमानित AI जोखिम पूर्वानुमान',
    forPlacePrefix: '-',
    selectLocationBadge: 'मानचित्र पर स्थान चुनें',
    initiateEvacuation: '🚨 निकासी प्रारंभ करें',
    sdrfActiveThreats: '🚨 SDRF सक्रिय खतरे',
    noActiveThreats: 'कोई सक्रिय खतरा रिपोर्ट नहीं किया गया।',
    priorityLabel: 'प्राथमिकता',
    escalationsLabel: '🚨 वृद्धि',
    dispatchRescueTeam: 'बचाव दल भेजें',
    knowledgeBaseTitle: 'पूर्वोत्तर भूस्खलन ज्ञान केंद्र',
    knowledgeBaseSubtitle: 'उन भौगोलिक और पर्यावरणीय कारकों को समझें जो पूर्वोत्तर क्षेत्र को भूस्खलन के प्रति अत्यधिक संवेदनशील बनाते हैं।',
    geoFragilityTitle: '⛰️ भूवैज्ञानिक संवेदनशीलता',
    geoFragilityDesc: 'हिमालय और पटकाई पर्वत श्रृंखलाएं नई, ढीली तलछटी मिट्टी से बनी हैं, जिससे खड़ी ढलानें स्वाभाविक रूप से अस्थिर और कटाव के प्रति संवेदनशील होती हैं।',
    extremeMonsoonsTitle: '🌧️ अत्यधिक मानसून',
    extremeMonsoonsDesc: 'विश्व की सबसे भारी वर्षा में से एक प्राप्त करने के कारण मिट्टी जल्दी संतृप्त हो जाती है, जिससे भूमि खिसकने का खतरा बढ़ जाता है।',
    seismicVulnTitle: '🌋 भूकंपीय संवेदनशीलता',
    seismicVulnDesc: 'पूरा पूर्वोत्तर क्षेत्र भूकंपीय क्षेत्र V (उच्चतम जोखिम) के अंतर्गत आता है। बार-बार आने वाले हल्के झटके ढलानों को अस्थिर कर देते हैं।',
    aiRiskAssessment: 'AI जोखिम मूल्यांकन',
    locationLabel: 'स्थान',
    riskLevelLabel: 'जोखिम स्तर',
    riskScoreLabel: 'जोखिम स्कोर',
    scrollForForecastPrefix: 'विस्तृत 7-दिवसीय पूर्वानुमान ग्राफ देखने के लिए कृपया नीचे स्क्रॉल करें:',
    scrollForForecastSuffix: '',
    okBtn: 'ठीक है',
    regModalTitle: 'नागरिक अलर्ट पंजीकरण',
    nameLabel: 'नाम:',
    mobileLabel: 'मोबाइल नंबर:',
    stateLabel: 'राज्य:',
    districtLabel: 'जिला:',
    preferredLanguageLabel: 'पसंदीदा अलर्ट भाषा:',
    cancelBtn: 'रद्द करें',
    registerBtn: 'पंजीकरण करें',
    reportModalTitle: 'खतरे की रिपोर्ट करें',
    locationNameLabel: 'स्थान का नाम:',
    hazardTypeLabel: 'खतरे का प्रकार:',
    uploadPhotoLabel: 'फोटो अपलोड करें:',
    submitReportBtn: 'रिपोर्ट सबमिट करें',
    footerCopyright: 'भूस्खलन जोखिम निगरानी प्रणाली © 2026',
  },

  Assamese: {
    tickerText: 'আপোনাৰ চাৰিওফালে কোনো বিপদ দেখিলে অনুগ্ৰহ কৰি তলত জনাওক, আমি আপোনাৰ সহায়ৰ বাবে আছোঁ !!!',
    headerTitle: 'ভূমিস্খলন বিপদ নিৰীক্ষণ ব্যৱস্থা',
    headerSubtitle: 'ভূমিস্খলন-প্ৰৱণ অঞ্চলসমূহৰ ৰিয়েল-টাইম নিৰীক্ষণ আৰু বিপদ মূল্যায়ন',
    switchToDark: 'ডাৰ্ক মোড',
    switchToLight: 'লাইট মোড',
    languageLabel: 'ভাষা',
    heroTitle: 'নিৰীক্ষণ কৰক। পূৰ্বানুমান কৰক। সুৰক্ষিত থাকক।',
    heroSubtitle: 'পৰিৱেশ নিৰীক্ষণ তথ্য ব্যৱহাৰ কৰি স্পৰ্শকাতৰ অঞ্চলসমূহৰ ভূমিস্খলনৰ বিপদৰ স্তৰ চাওক।',
    exploreRiskMap: 'বিপদ মানচিত্ৰ চাওক',
    registerStayUpdated: 'পঞ্জীয়ন কৰক আৰু আপডেট থাকক',
    reportHazard: 'বিপদৰ খবৰ দিয়ক',
    projectTag: 'SIH 2026 প্ৰকল্প',
    teamMembersLabel: 'দলৰ সদস্যসকল',
    teamLeaderTag: '(দলপতি)',
    mapSectionTitle: 'বিপদ নিৰীক্ষণ মানচিত্ৰ',
    mapDescription: 'পৰিৱেশৰ অৱস্থা আৰু ভূমিস্খলনৰ বিপদ চাবলৈ মানচিত্ৰত যিকোনো স্থানত ক্লিক কৰক।',
    locateSdrfTitle: '🚨 নিকটতম SDRF গোট বিচাৰক',
    sdrfPlaceholder: 'জিলাৰ নাম লিখক (যেনে: Kamrup, Jalpaiguri)',
    findSdrfBtn: 'SDRF দল বিচাৰক',
    riskScannerTitle: '⚠️ ভূমিস্খলন বিপদ স্কেনাৰ',
    riskPlaceholder: 'ভূমিস্খলনৰ বিপদ পৰীক্ষা কৰক (যেনে: Darjeeling)',
    scanRiskBtn: 'জিলা বিপদ স্কেন কৰক',
    liveTelemetryTitle: '🛰️ লাইভ টেলিমেট্ৰী',
    awaitingTarget: 'লক্ষ্যৰ অপেক্ষাত...',
    tempLabel: 'উষ্ণতা',
    rainLabel: 'বৰষুণ',
    toggleReliefCamps: '🏕️ সাহায্য শিবিৰ দেখুৱাওক',
    hideReliefCamps: 'সাহায্য শিবিৰ লুকুৱাওক',
    fetchWeatherTitle: '🛰️ লাইভ বতৰ টেলিমেট্ৰী চাওক',
    weatherPlaceholder: 'Jalpaiguri বা Darjeeling লিখক',
    fetchLiveDataBtn: 'লাইভ তথ্য চাওক',
    rainRateTitle: 'বৰষুণৰ হাৰ আৰু ২৪ ঘণ্টা',
    liveSatelliteSync: 'লাইভ উপগ্ৰহ সংযোগ',
    soilSaturationTitle: 'মাটিৰ আৰ্দ্ৰতাৰ অনুমান',
    calculatedViaPrecip: 'বৰষুণৰ ভিত্তিত গণনা',
    bishopStabilityTitle: 'বিশ্বপ স্থিৰতা (FS)',
    criticalFailureImminent: 'গুৰুতৰ ভূমিস্খলনৰ সম্ভাৱনা',
    evacStatusTitle: 'স্থানান্তৰণ স্থিতি',
    awaitingSdrfCommand: 'SDRF নিৰ্দেশৰ অপেক্ষাত',
    citizenReportsTitle: '📡 লাইভ নাগৰিক প্ৰতিবেদন - অগ্ৰাধিকাৰ তালিকা',
    criticalTag: 'গুৰুতৰ',
    warningTag: 'সতৰ্কবাণী',
    resolvedTag: 'সমাধান হ’ল',
    justNow: 'এইমাত্ৰ',
    twoMinsAgo: '২ মিনিট আগতে',
    fifteenMinsAgo: '১৫ মিনিট আগতে',
    oneHrAgo: '১ ঘণ্টা আগতে',
    incident1: 'ভূমিস্খলনৰ বাবে মূল পথ অৱৰুদ্ধ',
    incident2: 'পানীৰ স্তৰ দ্ৰুতগতিত বৃদ্ধি পাইছে',
    incident3: 'পথত গভীৰ ফাট দেখা গৈছে',
    incident4: 'SDRF দল উপস্থিত হৈ এলেকা সুৰক্ষিত কৰিছে',
    simulateNewConditions: '🔄 নতুন পৰিস্থিতি অনুকৰণ',
    runAiAnalysis: '🤖 AI বিপদ বিশ্লেষণ চলাওক',
    analyzingData: '⏳ উপগ্ৰহ আৰু ভূমিৰ তথ্য বিশ্লেষণ...',
    clickToScanAgain: '🔄 পুনৰ স্কেন কৰিবলৈ ক্লিক কৰক',
    simulationHelpText: 'পৰিৱৰ্তনশীল পৰিৱেশগত অৱস্থা অনুকৰণ কৰক আৰু ভূমিস্খলনৰ বিপদ পুনৰ গণনা কৰক।',
    mapLegendTitle: 'মানচিত্ৰ সংকেত',
    highRisk: 'উচ্চ বিপদ',
    moderateRisk: 'মধ্যমীয়া বিপদ',
    lowRisk: 'কম বিপদ',
    reliefCamp: 'সাহায্য শিবিৰ',
    hospital: 'চিকিৎসালয়',
    policeStation: 'আৰক্ষী থানা',
    emergencyCenter: 'জৰুৰীকালীন সেৱা কেন্দ্ৰ',
    locationRiskDetails: 'স্থানৰ বিপদৰ বিৱৰণ',
    selectLocationPrompt: 'বিপদৰ তথ্য চাবলৈ মানচিত্ৰত এটা স্থানত ক্লিক কৰক।',
    monitoringStatus: 'নিৰীক্ষণ স্থিতি',
    activeStatus: 'সক্ৰিয়',
    rainfallLabel: '🌧️ বৰষুণ',
    soilMoistureLabel: '💧 মাটিৰ আৰ্দ্ৰতা',
    slopeLabel: '⛰️ ঢাল',
    temperatureLabel: '🌡️ উষ্ণতা',
    calculatedRiskScore: '⚠️ গণনা কৰা বিপদ স্ক’ৰ',
    monitoringLabel: '🕐 নিৰীক্ষণ',
    predictiveChartTitle: 'পূৰ্বানুমানমূলক AI বিপদ পূৰ্বাভাস',
    forPlacePrefix: '-',
    selectLocationBadge: 'মানচিত্ৰত এটা স্থান বাছনি কৰক',
    initiateEvacuation: '🚨 স্থানান্তৰণ আৰম্ভ কৰক',
    sdrfActiveThreats: '🚨 SDRF সক্ৰিয় বিপদসমূহ',
    noActiveThreats: 'কোনো সক্ৰিয় বিপদৰ খবৰ নাই।',
    priorityLabel: 'অগ্ৰাধিকাৰ',
    escalationsLabel: '🚨 বৃদ্ধি',
    dispatchRescueTeam: 'উদ্ধাৰকাৰী দল পঠিয়াওক',
    knowledgeBaseTitle: 'উত্তৰ-পূব ভূমিস্খলন জ্ঞান ভাণ্ডাৰ',
    knowledgeBaseSubtitle: 'উত্তৰ-পূৰ্বাঞ্চলক ভূমিস্খলনৰ বাবে অতি স্পৰ্শকাতৰ কৰি তোলা ভূতাত্ত্বিক আৰু পাৰিপাৰ্শ্বিক কাৰকসমূহ জানক।',
    geoFragilityTitle: '⛰️ ভূতাত্ত্বিক দুৰ্বলতা',
    geoFragilityDesc: 'হিমালয় আৰু পাটকাই পৰ্বতমালা কোমল পলসুৱা মাটিৰে গঠিত, যাৰ ফলত থিয় ঢালসমূহ স্বাভাৱিকতেই অস্থিৰ আৰু খহনীয়াপ্ৰৱণ হয়।',
    extremeMonsoonsTitle: '🌧️ প্ৰচণ্ড বাৰিষা',
    extremeMonsoonsDesc: 'বিশ্বৰ অন্যতম সৰ্বাধিক বৰষুণ হোৱাৰ বাবে মাটি দ্ৰুতগতিত পানীৰে ভৰি পৰে, যাৰ ফলত ভূমিস্খলনৰ আশংকা বৃদ্ধি পায়।',
    seismicVulnTitle: '🌋 ভূমিকম্পীয় স্পৰ্শকাতৰতা',
    seismicVulnDesc: 'সমগ্ৰ উত্তৰ-পূৰ্বাঞ্চল ভূমিকম্পীয় অঞ্চল V (সৰ্বোচ্চ বিপদ)ৰ অন্তৰ্গত। সঘনাই হোৱা মৃদু কম্পনে পাহাৰীয়া ঢালসমূহ অস্থিৰ কৰি তোলে।',
    aiRiskAssessment: 'AI বিপদ মূল্যায়ন',
    locationLabel: 'স্থান',
    riskLevelLabel: 'বিপদৰ স্তৰ',
    riskScoreLabel: 'বিপদ স্ক’ৰ',
    scrollForForecastPrefix: 'বিস্তৃত ৭-দিনীয়া পূৰ্বাভাস গ্ৰাফ চাবলৈ অনুগ্ৰহ কৰি তললৈ স্ক্ৰ’ল কৰক:',
    scrollForForecastSuffix: '',
    okBtn: 'ঠিক আছে',
    regModalTitle: 'নাগৰিক সতৰ্কবাণী পঞ্জীয়ন',
    nameLabel: 'নাম:',
    mobileLabel: 'ম’বাইল নম্বৰ:',
    stateLabel: 'ৰাজ্য:',
    districtLabel: 'জিলা:',
    preferredLanguageLabel: 'পছন্দৰ সতৰ্কবাণী ভাষা:',
    cancelBtn: 'বাতিল কৰক',
    registerBtn: 'পঞ্জীয়ন কৰক',
    reportModalTitle: 'বিপদৰ খবৰ দিয়ক',
    locationNameLabel: 'স্থানৰ নাম:',
    hazardTypeLabel: 'বিপদৰ প্ৰকাৰ:',
    uploadPhotoLabel: 'ফটো আপলোড কৰক:',
    submitReportBtn: 'প্ৰতিবেদন জমা দিয়ক',
    footerCopyright: 'ভূমিস্খলন বিপদ নিৰীক্ষণ ব্যৱস্থা © ২০২৬',
  },

  Bengali: {
    tickerText: 'আপনার আশেপাশে কোনো বিপদ দেখলে অনুগ্রহ করে নিচে রিপোর্ট করুন, আমরা আপনাকে সাহায্য করতে এখানে আছি !!!',
    headerTitle: 'ভূমিধস ঝুঁকি পর্যবেক্ষণ ব্যবস্থা',
    headerSubtitle: 'ভূমিধস-প্রবণ অঞ্চলগুলোর রিয়েল-টাইম পর্যবেক্ষণ এবং ঝুঁকি মূল্যায়ন',
    switchToDark: 'ডার্ক মোড',
    switchToLight: 'লাইট মোড',
    languageLabel: 'ভাষা',
    heroTitle: 'পর্যবেক্ষণ করুন। পূর্বাভাস দিন। সুরক্ষিত থাকুন।',
    heroSubtitle: 'পরিবেশগত পর্যবেক্ষণ ডেটা ব্যবহার করে ঝুঁকিপূর্ণ অঞ্চলে ভূমিধসের ঝুঁকির মাত্রা দেখুন।',
    exploreRiskMap: 'ঝুঁকি মানচিত্র দেখুন',
    registerStayUpdated: 'নিবন্ধন করুন ও আপডেট থাকুন',
    reportHazard: 'বিপদ রিপোর্ট করুন',
    projectTag: 'SIH 2026 প্রজেক্ট',
    teamMembersLabel: 'দলের সদস্যবৃন্দ',
    teamLeaderTag: '(টিম লিডার)',
    mapSectionTitle: 'ঝুঁকি পর্যবেক্ষণ মানচিত্র',
    mapDescription: 'পরিবেশগত অবস্থা এবং গণনাকৃত ভূমিধস ঝুঁকি দেখতে মানচিত্রের কোনো স্থানে ক্লিক করুন।',
    locateSdrfTitle: '🚨 নিকটতম SDRF ইউনিট খুঁজুন',
    sdrfPlaceholder: 'জেলা লিখুন (যেমন: Kamrup, Jalpaiguri)',
    findSdrfBtn: 'SDRF দল খুঁজুন',
    riskScannerTitle: '⚠️ ভূমিধস ঝুঁকি স্ক্যানার',
    riskPlaceholder: 'ভূমিধস ঝুঁকি যাচাই করুন (যেমন: Darjeeling)',
    scanRiskBtn: 'জেলার ঝুঁকি স্ক্যান করুন',
    liveTelemetryTitle: '🛰️ লাইভ টেলিমেট্রি',
    awaitingTarget: 'লক্ষ্যের অপেক্ষায়...',
    tempLabel: 'তাপমাত্রা',
    rainLabel: 'বৃষ্টিপাত',
    toggleReliefCamps: '🏕️ ত্রাণ শিবির দেখুন',
    hideReliefCamps: 'ত্রাণ শিবির লুকান',
    fetchWeatherTitle: '🛰️ লাইভ আবহাওয়া টেলিমেট্রি আনুন',
    weatherPlaceholder: 'Jalpaiguri বা Darjeeling লিখুন',
    fetchLiveDataBtn: 'লাইভ ডেটা আনুন',
    rainRateTitle: 'বৃষ্টির হার ও ২৪ ঘণ্টা',
    liveSatelliteSync: 'লাইভ স্যাটেলাইট সিঙ্ক',
    soilSaturationTitle: 'মাটির আর্দ্রতা অনুমান',
    calculatedViaPrecip: 'বৃষ্টিপাতের ভিত্তিতে গণনা',
    bishopStabilityTitle: 'বিশপ স্থিতিশীলতা (FS)',
    criticalFailureImminent: 'গুরুতর ভূমিধস আসন্ন',
    evacStatusTitle: 'অপসারণ অবস্থা',
    awaitingSdrfCommand: 'SDRF নির্দেশের অপেক্ষায়',
    citizenReportsTitle: '📡 লাইভ নাগরিক রিপোর্ট - অগ্রাধিকার তালিকা',
    criticalTag: 'গুরুতর',
    warningTag: 'সতর্কতা',
    resolvedTag: 'সমাধান হয়েছে',
    justNow: 'এইমাত্র',
    twoMinsAgo: '২ মিনিট আগে',
    fifteenMinsAgo: '১৫ মিনিট আগে',
    oneHrAgo: '১ ঘণ্টা আগে',
    incident1: 'ভূমিধসে প্রধান সড়ক অবরুদ্ধ',
    incident2: 'জলের স্তর দ্রুত বাড়ছে',
    incident3: 'রাস্তায় গভীর ফাটল দেখা গেছে',
    incident4: 'SDRF দল পৌঁছেছে ও এলাকা নিরাপদ',
    simulateNewConditions: '🔄 নতুন পরিস্থিতি সিমুলেট করুন',
    runAiAnalysis: '🤖 AI ঝুঁকি বিশ্লেষণ চালান',
    analyzingData: '⏳ স্যাটেলাইট ও ভূখণ্ডের ডেটা বিশ্লেষণ হচ্ছে...',
    clickToScanAgain: '🔄 আবার স্ক্যান করতে ক্লিক করুন',
    simulationHelpText: 'পরিবর্তনশীল পরিবেশগত পরিস্থিতি সিমুলেট করুন এবং ভূমিধসের ঝুঁকি পুনরায় গণনা করুন।',
    mapLegendTitle: 'মানচিত্র নির্দেশিকা',
    highRisk: 'উচ্চ ঝুঁকি',
    moderateRisk: 'মাঝারি ঝুঁকি',
    lowRisk: 'কম ঝুঁকি',
    reliefCamp: 'ত্রাণ শিবির',
    hospital: 'হাসপাতাল',
    policeStation: 'থানা',
    emergencyCenter: 'জরুরি সেবা কেন্দ্র',
    locationRiskDetails: 'স্থানের ঝুঁকির বিবরণ',
    selectLocationPrompt: 'ঝুঁকির তথ্য দেখতে মানচিত্রে একটি অবস্থানে ক্লিক করুন।',
    monitoringStatus: 'পর্যবেক্ষণ অবস্থা',
    activeStatus: 'সক্রিয়',
    rainfallLabel: '🌧️ বৃষ্টিপাত',
    soilMoistureLabel: '💧 মাটির আর্দ্রতা',
    slopeLabel: '⛰️ ঢাল',
    temperatureLabel: '🌡️ তাপমাত্রা',
    calculatedRiskScore: '⚠️ গণনাকৃত ঝুঁকি স্কোর',
    monitoringLabel: '🕐 পর্যবেক্ষণ',
    predictiveChartTitle: 'পূর্বাভাসমূলক AI ঝুঁকি পূর্বাভাস',
    forPlacePrefix: '-',
    selectLocationBadge: 'মানচিত্রে একটি স্থান নির্বাচন করুন',
    initiateEvacuation: '🚨 অপসারণ শুরু করুন',
    sdrfActiveThreats: '🚨 SDRF সক্রিয় বিপদসমূহ',
    noActiveThreats: 'কোনো সক্রিয় বিপদ রিপোর্ট করা হয়নি।',
    priorityLabel: 'অগ্রাধিকার',
    escalationsLabel: '🚨 বৃদ্ধি',
    dispatchRescueTeam: 'উদ্ধারকারী দল পাঠান',
    knowledgeBaseTitle: 'উত্তর-পূর্ব ভূমিধস জ্ঞান ভান্ডার',
    knowledgeBaseSubtitle: 'উত্তর-পূর্বাঞ্চলকে ভূমিধসের জন্য অত্যন্ত ঝুঁকিপূর্ণ করে তোলা ভূতাত্ত্বিক ও পরিবেশগত কারণগুলো জানুন।',
    geoFragilityTitle: '⛰️ ভূতাত্ত্বিক ভঙ্গুরতা',
    geoFragilityDesc: 'হিমালয় ও পাটকাই পর্বতমালা নবীন ও আলগা পাললিক মাটি দিয়ে গঠিত, ফলে খাড়া ঢালগুলো স্বাভাবিকভাবেই অস্থির এবং দ্রুত ক্ষয়প্রবণ।',
    extremeMonsoonsTitle: '🌧️ তীব্র বর্ষা',
    extremeMonsoonsDesc: 'বিশ্বের অন্যতম সর্বাধিক বৃষ্টিপাতের কারণে মাটি দ্রুত জলে পরিপূর্ণ হয়ে যায়, যা বড় ধরনের ভূমিধসের ঝুঁকি বাড়িয়ে দেয়।',
    seismicVulnTitle: '🌋 ভূমিকম্পের ঝুঁকি',
    seismicVulnDesc: 'সমগ্র উত্তর-পূর্বাঞ্চল সিসমিক জোন V (সর্বোচ্চ ঝুঁকি)-এর অন্তর্গত। ঘন ঘন মৃদু কম্পন পাহাড়ের ঢালকে অস্থিতিশীল করে তোলে।',
    aiRiskAssessment: 'AI ঝুঁকি মূল্যায়ন',
    locationLabel: 'স্থান',
    riskLevelLabel: 'ঝুঁকির মাত্রা',
    riskScoreLabel: 'ঝুঁকি স্কোর',
    scrollForForecastPrefix: 'বিস্তারিত ৭-দিনের পূর্বাভাস গ্রাফ দেখতে অনুগ্রহ করে নিচে স্ক্রল করুন:',
    scrollForForecastSuffix: '',
    okBtn: 'ঠিক আছে',
    regModalTitle: 'নাগরিক সতর্কতা নিবন্ধন',
    nameLabel: 'নাম:',
    mobileLabel: 'মোবাইল নম্বর:',
    stateLabel: 'রাজ্য:',
    districtLabel: 'জেলা:',
    preferredLanguageLabel: 'পছন্দের সতর্কতা ভাষা:',
    cancelBtn: 'বাতিল করুন',
    registerBtn: 'নিবন্ধন করুন',
    reportModalTitle: 'বিপদ রিপোর্ট করুন',
    locationNameLabel: 'স্থানের নাম:',
    hazardTypeLabel: 'বিপদের ধরন:',
    uploadPhotoLabel: 'ছবি আপলোড করুন:',
    submitReportBtn: 'রিপোর্ট জমা দিন',
    footerCopyright: 'ভূমিধস ঝুঁকি পর্যবেক্ষণ ব্যবস্থা © ২০২৬',
  },
};
