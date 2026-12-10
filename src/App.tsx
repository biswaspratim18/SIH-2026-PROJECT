/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState, useMemo } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { AreaChart, Area, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Languages, Sun, Moon, Siren, Check, ChevronDown } from 'lucide-react';
import { TRANSLATIONS, LANGUAGE_OPTIONS, UILanguage } from './translations';

const initialLocations = [
  { id: 1, name: "Siliguri", lat: 26.7271, lng: 88.3953, rainfall: 95, soilMoisture: 78, slope: 32, temperature: 23 },
  { id: 2, name: "Darjeeling", lat: 27.0360, lng: 88.2627, rainfall: 72, soilMoisture: 64, slope: 28, temperature: 20 },
  { id: 3, name: "Gangtok", lat: 27.3389, lng: 88.6065, rainfall: 110, soilMoisture: 81, slope: 40, temperature: 18 },
  { id: 4, name: "Shillong", lat: 25.5788, lng: 91.8933, rainfall: 42, soilMoisture: 45, slope: 18, temperature: 22 },
  { id: 5, name: "Haflong (Dima Hasao)", lat: 25.1764, lng: 93.0307, rainfall: 120, soilMoisture: 85, slope: 35, temperature: 24 },
  { id: 6, name: "Tawang", lat: 27.5861, lng: 91.8690, rainfall: 90, soilMoisture: 75, slope: 42, temperature: 15 },
  { id: 7, name: "Aizawl", lat: 23.7271, lng: 92.7176, rainfall: 105, soilMoisture: 80, slope: 38, temperature: 21 },
  { id: 8, name: "Kohima", lat: 25.6586, lng: 94.1053, rainfall: 95, soilMoisture: 72, slope: 36, temperature: 19 },
  { id: 9, name: "Noney (Manipur)", lat: 24.8115, lng: 93.6300, rainfall: 130, soilMoisture: 88, slope: 40, temperature: 23 },
  { id: 10, name: "Mangan", lat: 27.4984, lng: 88.5350, rainfall: 115, soilMoisture: 82, slope: 45, temperature: 17 },
  { id: 11, name: "Cherrapunji (Sohra)", lat: 25.2702, lng: 91.7323, rainfall: 140, soilMoisture: 90, slope: 30, temperature: 20 },
  { id: 12, name: "Itanagar", lat: 27.0844, lng: 93.6053, rainfall: 85, soilMoisture: 70, slope: 33, temperature: 25 },
  { id: 13, name: "Lunglei", lat: 22.8838, lng: 92.7303, rainfall: 110, soilMoisture: 78, slope: 37, temperature: 22 },
  { id: 14, name: "Phek", lat: 25.7000, lng: 94.5000, rainfall: 88, soilMoisture: 68, slope: 39, temperature: 18 }
];

const reliefCamps = [
  { id: 'c1', name: 'Siliguri Base Camp', lat: 26.71, lng: 88.43 },
  { id: 'c2', name: 'Jalpaiguri Relief Center', lat: 26.54, lng: 88.73 }
];

const hospitals = [
  { id: 'h1', name: 'Gauhati Medical College & Hospital', lat: 26.1552, lng: 91.7709 },
  { id: 'h2', name: 'NEIGRIHMS Shillong', lat: 25.5925, lng: 91.9318 },
  { id: 'h3', name: 'RIMS Imphal', lat: 24.8194, lng: 93.9213 },
  { id: 'h4', name: 'Tomo Riba Institute (TRIHMS)', lat: 27.1000, lng: 93.6167 },
  { id: 'h5', name: 'Agartala Govt Medical College', lat: 23.8654, lng: 91.2954 },
];

const policeStations = [
  { id: 'p1', name: 'Panbazar Police Station, Guwahati', lat: 26.1852, lng: 91.7483 },
  { id: 'p2', name: 'Sadar Police Station, Shillong', lat: 25.5760, lng: 91.8825 },
  { id: 'p3', name: 'Imphal City Police Station', lat: 24.8139, lng: 93.9405 },
  { id: 'p4', name: 'Aizawl Police Station', lat: 23.7312, lng: 92.7161 },
  { id: 'p5', name: 'Kohima North Police Station', lat: 25.6747, lng: 94.1086 },
];

const emergencyCenters = [
  { id: 'e1', name: 'SDRF Headquarters, Guwahati', lat: 26.1264, lng: 91.8021 },
  { id: 'e2', name: 'Disaster Management Center, Shillong', lat: 25.5788, lng: 91.8933 },
  { id: 'e3', name: 'NDRF Base Camp, Itanagar', lat: 27.0971, lng: 93.6231 },
  { id: 'e4', name: 'Emergency Operations Center, Gangtok', lat: 27.3389, lng: 88.6065 },
];

const NER_DISTRICTS: Record<string, string[]> = {
  "Assam": [
    "Bajali", "Baksa", "Barpeta", "Biswanath", "Bongaigaon", "Cachar", "Charaideo", "Chirang", "Darrang", "Dhemaji", "Dhubri", "Dibrugarh", "Dima Hasao", "Goalpara", "Golaghat", "Hailakandi", "Hojai", "Jorhat", "Kamrup", "Kamrup Metropolitan", "Karbi Anglong", "Karimganj", "Kokrajhar", "Lakhimpur", "Majuli", "Morigaon", "Nagaon", "Nalbari", "Sivasagar", "Sonitpur", "South Salmara-Mankachar", "Tamulpur", "Tinsukia", "Udalguri", "West Karbi Anglong"
  ],
  "Meghalaya": [
    "East Garo Hills", "East Jaintia Hills", "East Khasi Hills", "Eastern West Khasi Hills", "North Garo Hills", "Ri Bhoi", "South Garo Hills", "South West Garo Hills", "South West Khasi Hills", "West Garo Hills", "West Jaintia Hills", "West Khasi Hills"
  ],
  "Arunachal Pradesh": [
    "Anjaw", "Bichom", "Changlang", "Dibang Valley", "East Kameng", "East Siang", "Itanagar Capital Complex", "Kamle", "Keyi Panyor", "Kra Daadi", "Kurung Kumey", "Lepa Rada", "Lohit", "Longding", "Lower Dibang Valley", "Lower Siang", "Lower Subansiri", "Namsai", "Pakke Kessang", "Papum Pare", "Shi Yomi", "Siang", "Tawang", "Tirap", "Upper Siang", "Upper Subansiri", "West Kameng", "West Siang"
  ],
  "Sikkim": [
    "Gangtok (East Sikkim)", "Gyalshing (West Sikkim)", "Mangan (North Sikkim)", "Namchi (South Sikkim)", "Pakyong", "Soreng"
  ],
  "Nagaland": [
    "Chumoukedima", "Dimapur", "Kiphire", "Kohima", "Longleng", "Mokokchung", "Mon", "Niuland", "Noklak", "Peren", "Phek", "Shamator", "Tseminyu", "Tuensang", "Wokha", "Zunheboto"
  ],
  "Manipur": [
    "Bishnupur", "Chandel", "Churachandpur", "Imphal East", "Imphal West", "Jiribam", "Kakching", "Kamjong", "Kangpokpi", "Noney", "Pherzawl", "Senapati", "Tamenglong", "Tengnoupal", "Thoubal", "Ukhrul"
  ],
  "Mizoram": [
    "Aizawl", "Champhai", "Hnahthial", "Khawzawl", "Kolasib", "Lawngtlai", "Lunglei", "Mamit", "Saiha", "Saitual", "Serchhip"
  ],
  "Tripura": [
    "Dhalai", "Gomati", "Khowai", "North Tripura", "Sepahijala", "South Tripura", "Unakoti", "West Tripura"
  ]
};

function calculateRisk(location: any) {
  let rainfallScore = Math.min(location.rainfall / 120, 1) * 40;
  let soilScore = (location.soilMoisture / 100) * 30;
  let slopeScore = Math.min(location.slope / 45, 1) * 30;
  let score = Math.round(rainfallScore + soilScore + slopeScore);
  
  let riskLevel = "LOW";
  if (score >= 70) riskLevel = "HIGH";
  else if (score >= 40) riskLevel = "MODERATE";

  return { score, level: riskLevel };
}

const generateChartData = (currentScore: number) => {
  const data = [];
  let lastVal = Math.max(0, currentScore - 25);
  
  // Historical Data (Day -5 to Day -1)
  for (let i = 5; i >= 1; i--) {
    data.push({
      name: `Day -${i}`,
      historical: lastVal,
      predicted: null
    });
    lastVal += Math.floor(Math.random() * 8) - 2;
    if (lastVal > 100) lastVal = 100;
    if (lastVal < 0) lastVal = 0;
  }
  
  // Today (Connecting point)
  data.push({
    name: "Today",
    historical: currentScore,
    predicted: currentScore
  });

  // Prediction Logic based on risk severity
  let spike = 0;
  if (currentScore >= 70) spike = 10 + Math.random() * 10;
  else if (currentScore >= 40) spike = 5 + Math.random() * 5;
  else spike = -5 + Math.random() * 10;

  const pred1 = Math.min(100, Math.max(0, currentScore + spike));
  data.push({
    name: "Day +1",
    historical: null,
    predicted: Math.round(pred1)
  });

  const pred2 = Math.min(100, Math.max(0, pred1 + spike));
  data.push({
    name: "Day +2 (Pred)",
    historical: null,
    predicted: Math.round(pred2)
  });

  return data;
};

interface SmsItem {
  recipientName: string;
  phone: string;
  district: string;
  language: string;
  primaryText: string;
  secondaryText: string;
}

const getHazardAlertMessage = (
  district: string,
  locationName: string,
  hazardType: string,
  lang: string
) => {
  const loc = locationName || district;
  const englishDefault = `[English (Default)]: ⚠️ HAZARD ALERT: A ${hazardType} has been reported at ${loc} in ${district}. Please exercise caution and avoid the affected area.`;

  if (lang === 'Assamese') {
    const regional = `[অসমীয়া]: ⚠️ বিপদৰ সতৰ্কবাণী: ${district}ৰ ${loc}ত এটা বিপদ (${hazardType}) ধৰা পৰিছে। অনুগ্ৰহ কৰি সাৱধান হওক আৰু প্ৰভাৱিত অঞ্চলৰ পৰা আঁতৰি থাকক।`;
    return {
      title: "⚠️ বিপদৰ সতৰ্কবাণী / HAZARD ALERT",
      primaryText: regional,
      secondaryText: englishDefault,
      fullText: `${regional}\n\n${englishDefault}`
    };
  } else if (lang === 'Bengali') {
    const regional = `[বাংলা]: ⚠️ বিপদের সতর্কতা: ${district}-এর ${loc}-এ একটি বিপদ (${hazardType}) রিপোর্ট করা হয়েছে। অনুগ্রহ করে সতর্ক থাকুন এবং প্রভাবিত এলাকা এড়িয়ে চলুন।`;
    return {
      title: "⚠️ বিপদের সতর্কতা / HAZARD ALERT",
      primaryText: regional,
      secondaryText: englishDefault,
      fullText: `${regional}\n\n${englishDefault}`
    };
  } else if (lang === 'Hindi') {
    const regional = `[हिन्दी]: ⚠️ खतरे की चेतावनी: ${district} के ${loc} में खतरे (${hazardType}) की सूचना मिली है। कृपया सतर्क रहें और प्रभावित क्षेत्र से बचें।`;
    return {
      title: "⚠️ खतरे की चेतावनी / HAZARD ALERT",
      primaryText: regional,
      secondaryText: englishDefault,
      fullText: `${regional}\n\n${englishDefault}`
    };
  } else {
    return {
      title: "⚠️ HAZARD ALERT",
      primaryText: `⚠️ HAZARD ALERT: A ${hazardType} has been reported at ${loc} in ${district}. Please exercise caution and avoid the affected area.`,
      secondaryText: `[English (Default)]: Official emergency alert dispatched to registered citizens of ${district} district.`,
      fullText: `⚠️ HAZARD ALERT: A ${hazardType} has been reported at ${loc} in ${district}. Please exercise caution and avoid the affected area.`
    };
  }
};

const getEvacuationMessage = (place: string, lang: string) => {
  const englishDefault = `[English (Default)]: ⚠️ EVACUATION ALERT: High risk of landslide detected in ${place}. Move to the nearest relief camp immediately.`;

  if (lang === 'Assamese') {
    const regional = `[অসমীয়া]: 🚨 সতৰ্কতা: ${place}ত ভূমিস্খলনৰ উচ্চ বিপদ আছে। ততাতৈয়াকৈ নিকটৱৰ্তী আশ্ৰয় শিবিৰলৈ যাওক।`;
    return {
      title: "🚨 EVACUATION ALERT",
      primaryText: regional,
      secondaryText: englishDefault,
      fullText: `${regional}\n\n${englishDefault}`
    };
  } else if (lang === 'Bengali') {
    const regional = `[বাংলা]: 🚨 সতর্কতা: ${place}-এ ভূমিধসের উচ্চ ঝুঁকি রয়েছে। দ্রুত নিকটবর্তী ত্রাণ শিবিরে সরে যান।`;
    return {
      title: "🚨 EVACUATION ALERT",
      primaryText: regional,
      secondaryText: englishDefault,
      fullText: `${regional}\n\n${englishDefault}`
    };
  } else if (lang === 'Hindi') {
    const regional = `[हिन्दी]: 🚨 चेतावनी: ${place} में भूस्खलन का उच्च जोखिम है। तुरंत निकटतम राहत शिविर में जाएं।`;
    return {
      title: "🚨 EVACUATION ALERT",
      primaryText: regional,
      secondaryText: englishDefault,
      fullText: `${regional}\n\n${englishDefault}`
    };
  } else {
    return {
      title: "🚨 EVACUATION ALERT",
      primaryText: `ALERT: High risk of landslide in ${place}. Move to the nearest relief camp immediately.`,
      secondaryText: `[English (Default)]: Please follow designated evacuation routes and instructions from local SDRF teams.`,
      fullText: `ALERT: High risk of landslide in ${place}. Move to the nearest relief camp immediately.`
    };
  }
};

export default function App() {
  const [uiLanguage, setUiLanguage] = useState<UILanguage>('English');
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  const t = TRANSLATIONS[uiLanguage];

  useEffect(() => {
    document.body.classList.toggle('dark-mode', isDarkMode);
    return () => {
      document.body.classList.remove('dark-mode');
    };
  }, [isDarkMode]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setShowLangMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const [locations, setLocations] = useState(initialLocations);
  const [selectedLocationId, setSelectedLocationId] = useState<number | null>(null);
  const [showRiskModal, setShowRiskModal] = useState(false);
  const [modalRiskData, setModalRiskData] = useState<{name: string, level: string, score: number} | null>(null);
  const [showSMS, setShowSMS] = useState(false);
  
  // Citizen Reporter State
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportName, setReportName] = useState('');
  const [reportType, setReportType] = useState('Road Crack');
  const [reportStateName, setReportStateName] = useState('Assam');
  const [reportDistrict, setReportDistrict] = useState('Kamrup');
  const [reportPhoto, setReportPhoto] = useState<File | null>(null);
  const [photoDeclineAlert, setPhotoDeclineAlert] = useState(false);
  
  const [dispatchQueue, setDispatchQueue] = useState<any[]>([]);

  // Citizen Alerts Registration State
  const [showRegModal, setShowRegModal] = useState(false);
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regState, setRegState] = useState('Assam');
  const [regDistrict, setRegDistrict] = useState('Kamrup');
  const [regLanguage, setRegLanguage] = useState('English');
  const [duplicateAlert, setDuplicateAlert] = useState(false);
  
  const initialCitizens = [
    { id: 1, name: "Amit", phone: "9876543210", state: "Assam", district: "Kamrup", language: "Hindi" },
    { id: 2, name: "Pranab", phone: "9876543213", state: "Assam", district: "Kamrup", language: "Assamese" },
    { id: 3, name: "Debashis", phone: "9876543214", state: "Assam", district: "Cachar", language: "Bengali" },
    { id: 4, name: "Rahul", phone: "9876543211", state: "Meghalaya", district: "East Khasi Hills", language: "English" },
    { id: 5, name: "Priya", phone: "9876543212", state: "Meghalaya", district: "East Khasi Hills", language: "English" }
  ];
  const [registeredCitizens, setRegisteredCitizens] = useState<any[]>(initialCitizens);

  // Dynamic SMS Text & Recipient List
  const [smsMainText, setSmsMainText] = useState('');
  const [smsSubText, setSmsSubText] = useState('');
  const [smsList, setSmsList] = useState<SmsItem[]>([]);
  const [currentSmsIndex, setCurrentSmsIndex] = useState(0);

  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);
  const markersLayer = useRef<L.LayerGroup | null>(null);
  const routeLayer = useRef<L.LayerGroup | null>(null);
  const citizenLayer = useRef<L.LayerGroup | null>(null);
  const aiZonesLayer = useRef<L.LayerGroup | null>(null);
  const sdrfLayer = useRef<L.LayerGroup | null>(null);
  const riskScannerLayer = useRef<L.LayerGroup | null>(null);
  const reliefCampLayer = useRef<L.LayerGroup | null>(null);

  const [aiScanStatus, setAiScanStatus] = useState<'idle' | 'scanning' | 'complete'>('idle');
  const [sdrfSearchQuery, setSdrfSearchQuery] = useState('');
  const [riskSearchQuery, setRiskSearchQuery] = useState('');
  const [showDistressModal, setShowDistressModal] = useState(false);
  const [distressMessage, setDistressMessage] = useState('');
  const [isSmsToastVisible, setIsSmsToastVisible] = useState(false);
  const [autoSmsTitle, setAutoSmsTitle] = useState("⚠️ SDRF EMERGENCY ALERT");
  const [autoSmsText, setAutoSmsText] = useState("High Landslide Risk detected in your registered district. Please move to higher ground immediately. Evacuation routes are open.");
  const [campsVisible, setCampsVisible] = useState(false);
  const [telemetryDistrict, setTelemetryDistrict] = useState('Awaiting Target...');
  const [telemetryTemp, setTelemetryTemp] = useState('--');
  const [telemetryRain, setTelemetryRain] = useState('--');
  const [telemetrySearch, setTelemetrySearch] = useState('');

  const [telemetryRainRate, setTelemetryRainRate] = useState("0");
  const [telemetryStability, setTelemetryStability] = useState("0.82");
  const [telemetryStabilityColor, setTelemetryStabilityColor] = useState("#ef4444");
  const [telemetryEvac, setTelemetryEvac] = useState("STANDBY");
  const [telemetryEvacColor, setTelemetryEvacColor] = useState("#22c55e");

  const triggerAutoSMS = (alertType: string, districtName: string, hazardDetails?: { type: string; location: string }) => {
    const targetCitizen = registeredCitizens.find(c => c.district.toLowerCase() === districtName.toLowerCase());
    const lang = targetCitizen?.language || 'English';
    const hazardType = hazardDetails?.type || 'Hazard';
    const locName = hazardDetails?.location || districtName;

    if (alertType === 'hazard') {
      const alertData = getHazardAlertMessage(districtName, locName, hazardType, lang);
      setAutoSmsTitle(alertData.title);
      setAutoSmsText(alertData.fullText);
    } else if (alertType === 'ai_critical') {
      if (lang === 'Assamese') {
        setAutoSmsTitle("🚨 জৰুৰী AI সতৰ্কবাণী / CRITICAL AI WARNING");
        setAutoSmsText(`${districtName} ত ভূমিস্খলনৰ উচ্চ বিপদ ধৰা পৰিছে। লগে লগে ওখ ঠাইলৈ স্থানান্তৰিত হওক!\n\n[English (Default)]: 🚨 High Landslide Risk detected in ${districtName}. Evacuate to higher ground immediately!`);
      } else if (lang === 'Bengali') {
        setAutoSmsTitle("🚨 জরুরি AI সতর্কতা / CRITICAL AI WARNING");
        setAutoSmsText(`${districtName}-এ ভূমিধসের উচ্চ ঝুঁকি শনাক্ত করা হয়েছে। অবিলম্বে উঁচু স্থানে সরে যান!\n\n[English (Default)]: 🚨 High Landslide Risk detected in ${districtName}. Evacuate to higher ground immediately!`);
      } else if (lang === 'Hindi') {
        setAutoSmsTitle("🚨 महत्वपूर्ण AI चेतावनी / CRITICAL AI WARNING");
        setAutoSmsText(`${districtName} में भूस्खलन का उच्च जोखिम पाया गया है। तुरंत ऊंचे स्थानों पर चले जाएं!\n\n[English (Default)]: 🚨 High Landslide Risk detected in ${districtName}. Evacuate to higher ground immediately!`);
      } else {
        setAutoSmsTitle("🚨 CRITICAL AI WARNING");
        setAutoSmsText(`High Landslide Risk detected in ${districtName}. Evacuate to higher ground immediately!`);
      }
    }
    
    setIsSmsToastVisible(true);
    setTimeout(() => {
      setIsSmsToastVisible(false);
    }, 8000);
  };

  useEffect(() => {
    if (!mapRef.current) return;
    if (!mapInstance.current) {
      // Bounds restricted to India with focus on NER
      const indiaBounds = L.latLngBounds([6.5, 68.1], [35.5, 97.5]);
      
      mapInstance.current = L.map(mapRef.current, {
        maxBounds: indiaBounds,
        maxBoundsViscosity: 1.0,
        minZoom: 5,
        maxZoom: 20
      }).setView([25.67, 91.89], 6);

      // Using Google Maps Hybrid Layer for real satellite imagery with roads and places
      L.tileLayer("https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}", {
        attribution: '&copy; Google Maps',
        maxZoom: 20
      }).addTo(mapInstance.current);
      markersLayer.current = L.layerGroup().addTo(mapInstance.current);
      routeLayer.current = L.layerGroup().addTo(mapInstance.current);
      citizenLayer.current = L.layerGroup().addTo(mapInstance.current);
      aiZonesLayer.current = L.layerGroup().addTo(mapInstance.current);
      sdrfLayer.current = L.layerGroup().addTo(mapInstance.current);
      riskScannerLayer.current = L.layerGroup().addTo(mapInstance.current);

      // High-Risk Evacuation Zone over Darjeeling/Jalpaiguri Region
      L.polygon([
        [27.05, 88.25], // Darjeeling area
        [27.00, 88.50], 
        [26.50, 88.75], // Jalpaiguri area
        [26.55, 88.35]
      ], {
        color: '#dc2626',
        fillColor: '#ef4444',
        fillOpacity: 0.4
      }).bindPopup("⚠️ CRITICAL HAZARD ZONE: Immediate Evacuation Ordered").addTo(mapInstance.current);
    }
  }, []);

  useEffect(() => {
    if (!reliefCampLayer.current) {
      reliefCampLayer.current = L.layerGroup();
      
      const reliefCampsData = [
        { name: "Jalpaiguri Govt. Eng. College - Main Hall", lat: 26.5445, lng: 88.7158, capacity: "500/800", meds: "Available" },
        { name: "Darjeeling High Altitude Shelter", lat: 27.0410, lng: 88.2650, capacity: "120/200", meds: "Critically Low" },
        { name: "Kamrup Community Center", lat: 26.1450, lng: 91.7350, capacity: "850/1000", meds: "Available" },
        { name: "Guwahati Sports Stadium Relief Camp", lat: 26.1158, lng: 91.7086, capacity: "1200/2000", meds: "Fully Stocked" },
        { name: "Shillong Public School Safe Zone", lat: 25.5788, lng: 91.8933, capacity: "300/500", meds: "Available" },
        { name: "Tawang Monastery Emergency Base", lat: 27.5866, lng: 91.8594, capacity: "150/300", meds: "Low" },
        { name: "Silchar Medical College Field", lat: 24.7816, lng: 92.7976, capacity: "600/800", meds: "Available" },
        { name: "Gangtok Town Hall Shelter", lat: 27.3389, lng: 88.6065, capacity: "250/400", meds: "Moderate" },
        { name: "Aizawl Civil Hospital Annex", lat: 23.7271, lng: 92.7176, capacity: "400/500", meds: "Available" },
        { name: "Kohima Science College Camp", lat: 25.6701, lng: 94.1077, capacity: "350/600", meds: "Low" },
        { name: "Imphal Central School", lat: 24.8170, lng: 93.9368, capacity: "500/700", meds: "Available" },
        { name: "Agartala State Relief Hub", lat: 23.8315, lng: 91.2868, capacity: "900/1200", meds: "Fully Stocked" },
        { name: "Tezpur University Safe House", lat: 26.6528, lng: 92.8317, capacity: "400/600", meds: "Available" },
        { name: "Dimapur Railway Stadium", lat: 25.8622, lng: 93.7380, capacity: "700/1000", meds: "Moderate" },
        { name: "Dibrugarh Relief Center", lat: 27.4728, lng: 94.9120, capacity: "550/800", meds: "Available" },
        { name: "Itanagar Govt. Higher Sec School", lat: 27.0844, lng: 93.6053, capacity: "450/500", meds: "Low" },
        { name: "Namchi District Hospital Annex", lat: 27.1666, lng: 88.3582, capacity: "200/300", meds: "Available" },
        { name: "Cherrapunji Community Hall", lat: 25.2702, lng: 91.7323, capacity: "350/500", meds: "Moderate" },
        { name: "Lunglei Public Shelter", lat: 22.8856, lng: 92.7384, capacity: "300/400", meds: "Available" },
        { name: "Churachandpur Safe Zone", lat: 24.3292, lng: 93.6826, capacity: "400/600", meds: "Low" },
        { name: "Kailashahar Evacuation Center", lat: 24.3218, lng: 92.0028, capacity: "250/350", meds: "Available" }
      ];

      reliefCampsData.forEach(camp => {
        const icon = L.divIcon({ 
          html: `<div style="background: #3b82f6; border: 3px solid white; border-radius: 50%; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 22px; box-shadow: 0 0 15px 5px rgba(59, 130, 246, 0.7);">🏕️</div>`, 
          className: '', 
          iconSize: [46, 46], 
          iconAnchor: [23, 23] 
        });
        const popupContent = document.createElement('div');
        popupContent.innerHTML = `
          <h3 style="margin-bottom: 5px; color: #102a43; font-size: 15px;">${camp.name}</h3>
          <p style="margin: 0; font-size: 14px; color: #52606d;"><strong>Capacity:</strong> ${camp.capacity}</p>
          <p style="margin: 0; font-size: 14px; color: #52606d;"><strong>Meds:</strong> ${camp.meds}</p>
        `;
        L.marker([camp.lat, camp.lng], { icon }).bindPopup(popupContent).addTo(reliefCampLayer.current!);
      });
    }
  }, []);

  const toggleReliefCamps = () => {
    if (!mapInstance.current || !reliefCampLayer.current) return;
    if (campsVisible) {
      mapInstance.current.removeLayer(reliefCampLayer.current);
      setCampsVisible(false);
    } else {
      reliefCampLayer.current.addTo(mapInstance.current);
      setCampsVisible(true);
    }
  };

  // Effect to handle citizen reports markers
  useEffect(() => {
    if (!citizenLayer.current) return;
    citizenLayer.current.clearLayers();

    dispatchQueue.forEach(report => {
      const dangerIcon = L.divIcon({
        className: 'custom-danger-div',
        html: '<div class="danger-icon">⚠️</div>',
        iconSize: [30, 30],
        iconAnchor: [15, 15]
      });

      const marker = L.marker([report.lat, report.lng], { icon: dangerIcon });

      const popupContent = document.createElement('div');
      popupContent.innerHTML = `
        <h3 style="margin-bottom: 5px; color: #102a43; font-size: 15px;">Citizen Report</h3>
        <p style="margin: 0; font-size: 14px; color: #52606d;"><strong>Type:</strong> ${report.type}</p>
        <p style="margin: 0; font-size: 14px; color: #52606d;"><strong>District:</strong> ${report.district}</p>
        <p style="margin: 0; font-size: 14px; color: #52606d;"><strong>Location:</strong> ${report.name}</p>
        <p style="margin: 5px 0; font-size: 13px; color: #e53e3e; font-weight: bold;">🚨 Urgent Flags: ${report.urgentCount}</p>
        <button class="urgent-btn" style="margin-top: 8px; width: 100%; background: #e53e3e; color: white; border: none; padding: 6px; border-radius: 4px; cursor: pointer; font-weight: bold;">🚨 Mark as Urgent</button>
      `;
      
      const btn = popupContent.querySelector('.urgent-btn');
      btn?.addEventListener('click', () => {
        setDispatchQueue(prev => {
          const updated = prev.map(item => {
            if (item.id === report.id) {
              const newUrgentCount = item.urgentCount + 1;
              return { 
                ...item, 
                urgentCount: newUrgentCount, 
                totalScore: item.baseSeverity + (newUrgentCount * 10) 
              };
            }
            return item;
          });
          return updated.sort((a, b) => b.totalScore - a.totalScore);
        });
        alert("Urgency flagged to SDRF!");
      });

      marker.bindPopup(popupContent);
      marker.addTo(citizenLayer.current!);
    });
  }, [dispatchQueue]);

  useEffect(() => {
    if (!mapInstance.current || !markersLayer.current) return;

    markersLayer.current.clearLayers();

    // Render relief camps
    reliefCamps.forEach(camp => {
      const campIcon = L.divIcon({
        className: 'custom-div-icon',
        html: "<div style='font-size: 20px; line-height: 1; text-align: center; text-shadow: 1px 1px 2px #fff;'>⛺</div>",
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });
      const marker = L.marker([camp.lat, camp.lng], { icon: campIcon });
      
      marker.bindPopup(`
        <div>
          <h3 style="margin-bottom: 5px; color: #102a43; font-size: 16px;">${camp.name}</h3>
          <p style="margin: 0; font-size: 14px; color: #52606d;"><strong>Type:</strong> Relief Camp</p>
        </div>
      `);
      marker.addTo(markersLayer.current!);
    });

    // Render hospitals
    hospitals.forEach(hospital => {
      const hospitalIcon = L.divIcon({
        className: 'custom-div-icon',
        html: "<div style='font-size: 20px; line-height: 1; text-align: center; text-shadow: 1px 1px 2px #fff;'>🏥</div>",
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });
      const marker = L.marker([hospital.lat, hospital.lng], { icon: hospitalIcon });
      
      marker.bindPopup(`
        <div>
          <h3 style="margin-bottom: 5px; color: #e53e3e; font-size: 16px;">${hospital.name}</h3>
          <p style="margin: 0; font-size: 14px; color: #52606d;"><strong>Type:</strong> Hospital</p>
        </div>
      `);
      marker.addTo(markersLayer.current!);
    });

    // Render police stations
    policeStations.forEach(station => {
      const policeIcon = L.divIcon({
        className: 'custom-div-icon',
        html: "<div style='font-size: 20px; line-height: 1; text-align: center; text-shadow: 1px 1px 2px #fff;'>🚓</div>",
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });
      const marker = L.marker([station.lat, station.lng], { icon: policeIcon });
      
      marker.bindPopup(`
        <div>
          <h3 style="margin-bottom: 5px; color: #3182ce; font-size: 16px;">${station.name}</h3>
          <p style="margin: 0; font-size: 14px; color: #52606d;"><strong>Type:</strong> Police Station</p>
        </div>
      `);
      marker.addTo(markersLayer.current!);
    });

    // Render emergency centers
    emergencyCenters.forEach(center => {
      const emergencyIcon = L.divIcon({
        className: 'custom-div-icon',
        html: "<div style='font-size: 20px; line-height: 1; text-align: center; text-shadow: 1px 1px 2px #fff;'>🚑</div>",
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });
      const marker = L.marker([center.lat, center.lng], { icon: emergencyIcon });
      
      marker.bindPopup(`
        <div>
          <h3 style="margin-bottom: 5px; color: #dd6b20; font-size: 16px;">${center.name}</h3>
          <p style="margin: 0; font-size: 14px; color: #52606d;"><strong>Type:</strong> Emergency Service Center</p>
        </div>
      `);
      marker.addTo(markersLayer.current!);
    });

    locations.forEach(location => {
      const riskResult = calculateRisk(location);
      let markerColor = riskResult.level === "HIGH" ? "red" : riskResult.level === "MODERATE" ? "orange" : "green";

      const marker = L.circleMarker([location.lat, location.lng], {
        radius: 10,
        fillColor: markerColor,
        color: "white",
        weight: 2,
        fillOpacity: 0.9
      });

      marker.bindPopup(`
        <div>
          <h3 style="margin-bottom: 5px; color: #102a43; font-size: 16px;">${location.name}</h3>
          <p style="margin: 0; font-size: 14px; color: #52606d;"><strong>Risk Level:</strong> ${riskResult.level}</p>
          <p style="margin: 0; font-size: 14px; color: #52606d;"><strong>Risk Score:</strong> ${riskResult.score} / 100</p>
        </div>
      `);

      marker.on("click", () => {
        setSelectedLocationId(location.id);
        setModalRiskData({ name: location.name, level: riskResult.level, score: riskResult.score });
        setShowRiskModal(true);
        routeLayer.current?.clearLayers();
      });

      marker.addTo(markersLayer.current);
    });
  }, [locations]);

  const handleEvacuation = () => {
    const selectedLoc = locations.find(l => l.id === selectedLocationId);
    if (!selectedLoc || !routeLayer.current) return;

    // Euclidean distance calculation
    const nearestCamp = reliefCamps.reduce((prev, curr) => {
      const dPrev = Math.sqrt(Math.pow(prev.lat - selectedLoc.lat, 2) + Math.pow(prev.lng - selectedLoc.lng, 2));
      const dCurr = Math.sqrt(Math.pow(curr.lat - selectedLoc.lat, 2) + Math.pow(curr.lng - selectedLoc.lng, 2));
      return dCurr < dPrev ? curr : prev;
    });

    routeLayer.current.clearLayers();
    
    // Draw route
    const route = L.polyline([[selectedLoc.lat, selectedLoc.lng], [nearestCamp.lat, nearestCamp.lng]], {
      color: 'red',
      dashArray: '5, 10',
      weight: 4
    });
    route.addTo(routeLayer.current);
    
    // Auto-fit map
    if (mapInstance.current) {
      mapInstance.current.fitBounds(route.getBounds(), { padding: [50, 50] });
    }

    const matches = registeredCitizens.filter(c => c.district.toLowerCase() === selectedLoc.name.toLowerCase());
    if (matches.length > 0) {
      const evacMessages = matches.map(c => {
        const evac = getEvacuationMessage(selectedLoc.name, c.language);
        return {
          recipientName: c.name,
          phone: c.phone,
          district: c.district,
          language: c.language,
          primaryText: evac.primaryText,
          secondaryText: evac.secondaryText
        };
      });
      setSmsList(evacMessages);
      setCurrentSmsIndex(0);
      setSmsMainText(evacMessages[0].primaryText);
      setSmsSubText(evacMessages[0].secondaryText);
    } else {
      const evac = getEvacuationMessage(selectedLoc.name, 'English');
      setSmsList([{
        recipientName: `Residents of ${selectedLoc.name}`,
        phone: "Emergency Broadcast",
        district: selectedLoc.name,
        language: "English",
        primaryText: evac.primaryText,
        secondaryText: evac.secondaryText
      }]);
      setCurrentSmsIndex(0);
      setSmsMainText(evac.primaryText);
      setSmsSubText(evac.secondaryText);
    }

    setShowSMS(true);
  };

  const handleExplore = () => {
    document.querySelector(".map-section")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSimulate = () => {
    const newLocations = locations.map(loc => ({
      ...loc,
      rainfall: Math.floor(Math.random() * 101) + 20,
      soilMoisture: Math.floor(Math.random() * 61) + 30,
      temperature: Math.floor(Math.random() * 16) + 15
    }));
    setLocations(newLocations);
    routeLayer.current?.clearLayers();
  };

  const handleRegStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newState = e.target.value;
    setRegState(newState);
    setRegDistrict(NER_DISTRICTS[newState][0]);
  };

  const handleReportStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newState = e.target.value;
    setReportStateName(newState);
    setReportDistrict(NER_DISTRICTS[newState][0]);
  };

  const handleRegSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newPhone = regPhone.trim();
    const newName = regName.trim();
    const newDistrict = regDistrict.trim();

    const isDuplicate = registeredCitizens.some(citizen => 
      citizen.name.toLowerCase() === newName.toLowerCase() && 
      citizen.phone === newPhone &&
      citizen.state.toLowerCase() === regState.toLowerCase() &&
      citizen.district.toLowerCase() === newDistrict.toLowerCase()
    );
    
    if (isDuplicate) {
      setShowRegModal(false);
      setDuplicateAlert(true);
      setRegName('');
      setRegPhone('');
      setRegState('Assam');
      setRegDistrict('Kamrup');
      setRegLanguage('English');
      return;
    }

    const newUser = {
      id: Date.now(),
      name: regName,
      phone: newPhone,
      state: regState,
      district: regDistrict,
      language: regLanguage
    };

    setRegisteredCitizens(prev => [...prev, newUser]);
    alert("Successfully registered for district alerts!");
    setRegName('');
    setRegPhone('');
    setRegState('Assam');
    setRegDistrict('Kamrup');
    setRegLanguage('English');
    setShowRegModal(false);
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!reportPhoto) {
      setShowReportModal(false);
      setPhotoDeclineAlert(true);
      return;
    }

    // Generate random offset around lat: 26.8, lng: 88.5
    const lat = 26.8 + (Math.random() - 0.5) * 1.5;
    const lng = 88.5 + (Math.random() - 0.5) * 1.5;

    let baseSeverity = 0;
    if (reportType === 'Landslide') baseSeverity = 100;
    else if (reportType === 'Road Crack') baseSeverity = 85;
    else if (reportType === 'Heavy Waterlogging') baseSeverity = 50;
    else if (reportType === 'Soil Erosion') baseSeverity = 70;
    else if (reportType === 'Fallen Tree') baseSeverity = 60;

    const newDispatchItem = {
      id: Date.now(),
      name: reportName,
      type: reportType,
      state: reportStateName,
      district: reportDistrict,
      lat,
      lng,
      baseSeverity,
      urgentCount: 0,
      totalScore: baseSeverity
    };
    
    setDispatchQueue(prev => {
      const updatedQueue = [...prev, newDispatchItem];
      return updatedQueue.sort((a, b) => b.totalScore - a.totalScore);
    });

    if (mapInstance.current) {
      mapInstance.current.flyTo([lat, lng], 13, { animate: true, duration: 1.5 });
    }

    alert("Report successfully sent to authorities!");
    triggerAutoSMS('hazard', reportDistrict, { type: reportType, location: reportName });
    
    // Targeted SMS Broadcast Logic to registered citizens in their preferred language & English default
    const matches = registeredCitizens.filter(c => c.district.toLowerCase() === reportDistrict.toLowerCase());
    if (matches.length > 0) {
      const citizenMessages = matches.map(c => {
        const msg = getHazardAlertMessage(reportDistrict, reportName, reportType, c.language);
        return {
          recipientName: c.name,
          phone: c.phone,
          district: c.district,
          language: c.language,
          primaryText: msg.primaryText,
          secondaryText: msg.secondaryText
        };
      });
      setSmsList(citizenMessages);
      setCurrentSmsIndex(0);
      setSmsMainText(citizenMessages[0].primaryText);
      setSmsSubText(citizenMessages[0].secondaryText);
      setShowSMS(true);
    } else {
      const defaultMsg = getHazardAlertMessage(reportDistrict, reportName, reportType, 'English');
      setSmsList([{
        recipientName: `Citizens of ${reportDistrict}`,
        phone: "District Broadcast",
        district: reportDistrict,
        language: "English (Default)",
        primaryText: defaultMsg.primaryText,
        secondaryText: `[English (Default)]: Notice: 0 citizens currently registered in ${reportDistrict}. Newly registered citizens in this district will receive alerts in their preferred language & English.`
      }]);
      setCurrentSmsIndex(0);
      setSmsMainText(defaultMsg.primaryText);
      setSmsSubText(`[English (Default)]: Broadcast sent to ${reportDistrict}. Register in Citizen Alerts to receive updates in your preferred language & English.`);
      setShowSMS(true);
    }
    
    setReportName('');
    setReportType('Road Crack');
    setReportStateName('Assam');
    setReportDistrict('Kamrup');
    setReportPhoto(null);
    setShowReportModal(false);
  };

  const handleDispatchTeam = (id: number) => {
    setDispatchQueue(prev => prev.filter(item => item.id !== id));
    alert("SDRF Team Dispatched!");
  };

  const fetchLiveWeather = async (lat: number, lng: number, districtName: string) => {
    setTelemetryDistrict(districtName.toUpperCase());
    setTelemetryTemp("...");
    setTelemetryRain("...");

    try {
      const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,precipitation`);
      const data = await response.json();
      
      setTelemetryTemp(data.current.temperature_2m.toString());
      setTelemetryRain(data.current.precipitation.toString());
    } catch (err) {
      setTelemetryTemp("ERR");
      setTelemetryRain("ERR");
      alert("Network error");
    }
  };

  const handleLiveWeatherSearch = () => {
    const query = telemetrySearch.toLowerCase().trim();
    
    // Minimal coordinate dictionary for demonstration
    const coords: Record<string, {lat: number, lng: number}> = {
      darjeeling: { lat: 27.0360, lng: 88.2627 },
      jalpaiguri: { lat: 26.5159, lng: 88.7196 },
      kamrup: { lat: 26.1400, lng: 91.7300 },
      gangtok: { lat: 27.3389, lng: 88.6065 },
      guwahati: { lat: 26.1445, lng: 91.7362 },
      shillong: { lat: 25.5788, lng: 91.8933 },
      imphal: { lat: 24.8170, lng: 93.9368 },
      aizawl: { lat: 23.7271, lng: 92.7176 },
      kohima: { lat: 25.6701, lng: 94.1077 },
      agartala: { lat: 23.8315, lng: 91.2868 },
      itanagar: { lat: 27.0844, lng: 93.6053 }
    };

    // State center coordinates for generating fake district locations
    const stateCenters: Record<string, {lat: number, lng: number}> = {
      "Assam": {lat: 26.2, lng: 92.9},
      "Meghalaya": {lat: 25.4, lng: 91.3},
      "Arunachal Pradesh": {lat: 28.2, lng: 94.7},
      "Sikkim": {lat: 27.5, lng: 88.5},
      "Nagaland": {lat: 26.1, lng: 94.5},
      "Manipur": {lat: 24.6, lng: 93.9},
      "Mizoram": {lat: 23.1, lng: 92.9},
      "Tripura": {lat: 23.9, lng: 91.9}
    };

    // Auto-generate Weather coordinates for all registered NER districts
    Object.entries(NER_DISTRICTS).forEach(([state, districts]) => {
      districts.forEach((dist, index) => {
        const key = dist.toLowerCase();
        if (!coords[key]) {
          const latOffset = (index % 5) * 0.15 - 0.3; // Spread them out vertically
          const lngOffset = (index % 4) * 0.15 - 0.2; // Spread them out horizontally
          const center = stateCenters[state];
          
          coords[key] = {
            lat: center.lat + latOffset,
            lng: center.lng + lngOffset
          };
        }
      });
    });

    if (coords[query]) {
      fetchLiveWeather(coords[query].lat, coords[query].lng, query);
      if (mapInstance.current) {
        mapInstance.current.flyTo([coords[query].lat, coords[query].lng], 10, { animate: true, duration: 1.5 });
      }
    } else {
      alert("Coordinates not found for this district. Please enter a valid NER district.");
    }
  };

  const handleAiScan = () => {
    setAiScanStatus('scanning');
    
    // Scroll smoothly to the map container
    if (mapRef.current) {
      mapRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    
    // The data coordinates
    const predictiveZones = [
      { name: 'Sikkim/Teesta Valley', lat: 27.33, lng: 88.61, radius: 12000, color: '#ff4500' },
      { name: 'Guwahati/Kamrup', lat: 26.14, lng: 91.73, radius: 15000, color: '#ff4500' },
      { name: 'Darjeeling/Jalpaiguri', lat: 27.05, lng: 88.26, radius: 10000, color: '#ff8c00' }
    ];

    setTimeout(() => {
      if (aiZonesLayer.current && mapInstance.current) {
        aiZonesLayer.current.clearLayers();
        
        predictiveZones.forEach(zone => {
          const circle = L.circle([zone.lat, zone.lng], {
            color: zone.color,
            fillColor: zone.color,
            fillOpacity: 0.3,
            radius: zone.radius
          });
          
          circle.bindPopup(`<strong>⚠️ AI Prediction</strong><br/>High Landslide Probability detected in ${zone.name} based on current IMD soil saturation data.`);
          circle.addTo(aiZonesLayer.current!);
        });

        mapInstance.current.flyTo([26.5, 89.5], 7, { animate: true, duration: 1.5 });
      }
      setAiScanStatus('complete');
    }, 2500);
  };

  const handleSdrfSearch = () => {
    const query = sdrfSearchQuery.toLowerCase().trim();
    const sdrfData: Record<string, { lat: number, lng: number, name: string, phone: string }> = {
      jalpaiguri: { lat: 26.5159, lng: 88.7196, name: "SDRF Jalpaiguri Command", phone: "+91-1077" },
      darjeeling: { lat: 27.0360, lng: 88.2627, name: "SDRF Mountain Rescue", phone: "+91-112" },
      kamrup: { lat: 26.1400, lng: 91.7300, name: "SDRF Assam HQ", phone: "+91-1070" },
      gangtok: { lat: 27.3314, lng: 88.6138, name: "SDRF Sikkim Base", phone: "+91-112" }
    };

    // State center coordinates for generating fake district locations
    const stateCenters: Record<string, {lat: number, lng: number}> = {
      "Assam": {lat: 26.2, lng: 92.9},
      "Meghalaya": {lat: 25.4, lng: 91.3},
      "Arunachal Pradesh": {lat: 28.2, lng: 94.7},
      "Sikkim": {lat: 27.5, lng: 88.5},
      "Nagaland": {lat: 26.1, lng: 94.5},
      "Manipur": {lat: 24.6, lng: 93.9},
      "Mizoram": {lat: 23.1, lng: 92.9},
      "Tripura": {lat: 23.9, lng: 91.9}
    };

    // Auto-generate SDRF bases for all registered districts
    Object.entries(NER_DISTRICTS).forEach(([state, districts]) => {
      districts.forEach((dist, index) => {
        const key = dist.toLowerCase();
        // If it's not already hardcoded above, generate a location for it
        if (!sdrfData[key]) {
          const latOffset = (index % 5) * 0.15 - 0.3; // Spread them out vertically
          const lngOffset = (index % 4) * 0.15 - 0.2; // Spread them out horizontally
          const center = stateCenters[state];
          
          sdrfData[key] = {
            lat: center.lat + latOffset,
            lng: center.lng + lngOffset,
            name: `SDRF Unit - ${dist}`,
            phone: `+91-1070-${(100 + index).toString()}` // Make up a phone extension
          };
        }
      });
    });

    const data = sdrfData[query];
    
    if (data && mapInstance.current && sdrfLayer.current) {
      mapInstance.current.flyTo([data.lat, data.lng], 15, { animate: true, duration: 1.5 });
      
      sdrfLayer.current.clearLayers();
      
      let marker = L.marker([data.lat, data.lng]).addTo(sdrfLayer.current);
      
      const popupContent = document.createElement('div');
      popupContent.innerHTML = `
        <h3 style="margin-bottom: 5px; color: #102a43; font-size: 15px;">${data.name}</h3>
        <p style="margin: 0; font-size: 14px; color: #52606d;"><strong>Phone:</strong> ${data.phone}</p>
        <button class="help-btn" style="margin-top: 10px; width: 100%; background: #f97316; color: white; border: none; padding: 8px; border-radius: 4px; font-weight: bold; cursor: pointer;">🚨 ASK FOR HELP</button>
      `;
      
      const btn = popupContent.querySelector('.help-btn');
      btn?.addEventListener('click', () => {
        alert('🚨 DISTRESS SIGNAL SENT! Rescue protocol initiated.');
      });
      
      marker.bindPopup(popupContent).openPopup();

      // Ensure the map scrolls into view so the user can see it
      mapRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      alert("District SDRF not mapped yet. Try 'Jalpaiguri' or 'Kamrup'.");
    }
  };

  const handleRiskScan = () => {
    const query = riskSearchQuery.toLowerCase().trim();
    const riskData: Record<string, { lat: number, lng: number, risk: string, chance: string, color: string, radius: number, reason: string }> = {
      darjeeling: { lat: 27.0360, lng: 88.2627, risk: "CRITICAL", chance: "92%", color: "#ef4444", radius: 8000, reason: "High soil saturation and steep Himalayan gradient." },
      jalpaiguri: { lat: 26.5159, lng: 88.7196, risk: "LOW", chance: "12%", color: "#22c55e", radius: 10000, reason: "Relatively flat terrain, moderate river swelling." },
      kamrup: { lat: 26.1400, lng: 91.7300, risk: "MODERATE", chance: "55%", color: "#eab308", radius: 12000, reason: "Rising Brahmaputra levels causing heavy bank erosion." }
    };

    // State center coordinates for generating fake district locations
    const stateCenters: Record<string, {lat: number, lng: number}> = {
      "Assam": {lat: 26.2, lng: 92.9},
      "Meghalaya": {lat: 25.4, lng: 91.3},
      "Arunachal Pradesh": {lat: 28.2, lng: 94.7},
      "Sikkim": {lat: 27.5, lng: 88.5},
      "Nagaland": {lat: 26.1, lng: 94.5},
      "Manipur": {lat: 24.6, lng: 93.9},
      "Mizoram": {lat: 23.1, lng: 92.9},
      "Tripura": {lat: 23.9, lng: 91.9}
    };

    // Auto-generate Risk data for all registered districts
    Object.entries(NER_DISTRICTS).forEach(([state, districts]) => {
      districts.forEach((dist, index) => {
        const key = dist.toLowerCase();
        if (!riskData[key]) {
          const latOffset = (index % 5) * 0.15 - 0.3; // Spread them out vertically
          const lngOffset = (index % 4) * 0.15 - 0.2; // Spread them out horizontally
          const center = stateCenters[state];
          
          // Randomize risk characteristics based on index to provide variety
          const isHighRisk = index % 3 === 0;
          const isModerateRisk = index % 3 === 1;
          
          const riskLevel = isHighRisk ? "CRITICAL" : isModerateRisk ? "MODERATE" : "LOW";
          const chanceNum = isHighRisk ? (70 + (index % 25)) : isModerateRisk ? (40 + (index % 25)) : (10 + (index % 20));
          const colorCode = isHighRisk ? "#ef4444" : isModerateRisk ? "#eab308" : "#22c55e";
          const radiusSize = isHighRisk ? 9000 : isModerateRisk ? 11000 : 13000;
          const reasonText = isHighRisk ? "Severe geological instability and recent heavy rainfall." : 
                             isModerateRisk ? "Moderate terrain slope with some ongoing soil erosion." : 
                             "Stable terrain with normal environmental metrics.";
          
          riskData[key] = {
            lat: center.lat + latOffset,
            lng: center.lng + lngOffset,
            risk: riskLevel,
            chance: `${chanceNum}%`,
            color: colorCode,
            radius: radiusSize,
            reason: reasonText
          };
        }
      });
    });

    const data = riskData[query];
    
    if (data && mapInstance.current && riskScannerLayer.current) {
      mapInstance.current.flyTo([data.lat, data.lng], 12, {animate: true, duration: 1.5});
      
      riskScannerLayer.current.clearLayers();
      
      let riskZone = L.circle([data.lat, data.lng], { 
        color: data.color, 
        fillColor: data.color, 
        fillOpacity: 0.4, 
        radius: data.radius 
      }).addTo(riskScannerLayer.current);

      const popupContent = document.createElement('div');
      popupContent.innerHTML = `
        <h3 style="margin-bottom: 5px; color: ${data.color}; font-size: 16px;">⚠️ ${data.risk} RISK (${data.chance})</h3>
        <p style="margin: 0; font-size: 14px; color: #52606d;">${data.reason}</p>
      `;
      
      riskZone.bindPopup(popupContent).openPopup();
      
      if (data.risk === "CRITICAL") {
        triggerAutoSMS('ai_critical', query);
      }
      
      mapRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      alert("District not found. Please enter a valid district name from the North Eastern Region.");
    }
  };

  const selectedLoc = locations.find(l => l.id === selectedLocationId);
  const selectedRiskResult = selectedLoc ? calculateRisk(selectedLoc) : null;
  const riskClass = selectedRiskResult?.level === "HIGH" ? "risk-high" : 
                   selectedRiskResult?.level === "MODERATE" ? "risk-moderate" : "risk-low";

  const chartData = useMemo(() => {
    if (!selectedRiskResult) return [];
    return generateChartData(selectedRiskResult.score);
  }, [selectedLocationId, selectedRiskResult?.score]);

  return (
    <>
      {/* ALERT TICKER */}
      <div className="alert-ticker-wrap">
        <div className="alert-ticker">
          {t.tickerText}
        </div>
      </div>

      {/* HEADER */}
      <header>
        <div className="header-top-bar">
          <div className="header-top-controls">
            {/* Language Switcher */}
            <div className="lang-switcher" ref={langMenuRef}>
              <button
                type="button"
                className="top-control-btn"
                onClick={() => setShowLangMenu(prev => !prev)}
                aria-label={t.languageLabel}
                aria-expanded={showLangMenu}
                title={t.languageLabel}
              >
                <Languages size={18} />
                <span>{LANGUAGE_OPTIONS.find(l => l.code === uiLanguage)?.shortLabel}</span>
                <ChevronDown size={14} className={showLangMenu ? 'chevron-rotated' : ''} />
              </button>

              {showLangMenu && (
                <div className="lang-dropdown" role="menu">
                  {LANGUAGE_OPTIONS.map(option => (
                    <button
                      key={option.code}
                      type="button"
                      role="menuitem"
                      className={`lang-option ${uiLanguage === option.code ? 'active' : ''}`}
                      onClick={() => {
                        setUiLanguage(option.code);
                        setShowLangMenu(false);
                      }}
                    >
                      <span>{option.nativeLabel}</span>
                      {uiLanguage === option.code && <Check size={15} />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Light / Dark Mode Toggle */}
            <button
              type="button"
              className="top-control-btn theme-toggle-btn"
              onClick={() => setIsDarkMode(prev => !prev)}
              aria-label={isDarkMode ? t.switchToLight : t.switchToDark}
              title={isDarkMode ? t.switchToLight : t.switchToDark}
            >
              {isDarkMode ? <Sun size={18} className="sun-icon" /> : <Moon size={18} className="moon-icon" />}
              <span>{isDarkMode ? t.switchToLight : t.switchToDark}</span>
            </button>
          </div>
        </div>

        <div className="header-content">
          <h1>{t.headerTitle}</h1>
          <p>{t.headerSubtitle}</p>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-main">
            <h2>{t.heroTitle}</h2>
            <p>{t.heroSubtitle}</p>
            <div className="hero-buttons">
              <button id="exploreButton" className="btn-explore" onClick={handleExplore}>
                {t.exploreRiskMap}
              </button>
              <button className="btn-register" onClick={() => setShowRegModal(true)}>
                {t.registerStayUpdated}
              </button>
              <button className="btn-report" onClick={() => setShowReportModal(true)}>
                <span className="alert-beacon" aria-hidden="true"></span>
                <Siren size={19} strokeWidth={2.4} />
                <span>{t.reportHazard}</span>
              </button>
            </div>
          </div>

          <aside className="team-info-box" aria-label="Team Tech Titans">
            <div className="team-info-header">
              <span className="team-project-tag">{t.projectTag}</span>
              <h3>Tech Titans</h3>
            </div>
            <div className="team-info-body">
              <div className="team-members-label">{t.teamMembersLabel}</div>
              <ol className="team-members-list">
                <li className="team-leader">
                  <span className="member-num">1.</span>
                  <span>Pratim Biswas <strong>{t.teamLeaderTag}</strong></span>
                </li>
                <li>
                  <span className="member-num">2.</span>
                  <span>Sidhant Verma</span>
                </li>
                <li>
                  <span className="member-num">3.</span>
                  <span>Tayan Sardar</span>
                </li>
                <li>
                  <span className="member-num">4.</span>
                  <span>Sneha Mandal</span>
                </li>
                <li>
                  <span className="member-num">5.</span>
                  <span>Shibam Nandi</span>
                </li>
                <li>
                  <span className="member-num">6.</span>
                  <span>Debraj Patra</span>
                </li>
              </ol>
            </div>
          </aside>
        </div>
      </section>

      {/* DASHBOARD LAYOUT */}
      <div className="dashboard-container">
        {/* MAP SECTION */}
        <section className="map-section">
          <h2>{t.mapSectionTitle}</h2>
          <p className="map-description">
            {t.mapDescription}
          </p>

          {/* SDRF LOCATOR */}
          <div style={{ backgroundColor: '#0f172a', border: '2px solid #3b82f6', padding: '15px', textAlign: 'center', marginBottom: '15px', borderRadius: '8px' }}>
            <h3 style={{ color: 'white', margin: '0 0 10px 0', fontSize: '20px' }}>{t.locateSdrfTitle}</h3>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <input 
                type="text" 
                id="sdrf-input" 
                placeholder={t.sdrfPlaceholder}
                value={sdrfSearchQuery}
                onChange={(e) => setSdrfSearchQuery(e.target.value)}
                style={{ padding: '10px', width: '300px', borderRadius: '4px', border: '1px solid #94a3b8', fontSize: '15px', color: isDarkMode ? '#f8fafc' : '#000000', backgroundColor: isDarkMode ? '#1e293b' : '#ffffff' }}
              />
              <button 
                id="find-sdrf-btn" 
                onClick={handleSdrfSearch}
                style={{ padding: '10px 20px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer', fontSize: '15px' }}
              >
                {t.findSdrfBtn}
              </button>
            </div>
          </div>

          {/* LANDSLIDE RISK SCANNER */}
          <div style={{ backgroundColor: '#1e293b', border: '2px solid #f59e0b', padding: '15px', textAlign: 'center', marginBottom: '15px', borderRadius: '8px' }}>
            <h3 style={{ color: 'white', margin: '0 0 10px 0', fontSize: '20px' }}>{t.riskScannerTitle}</h3>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <input 
                type="text" 
                id="risk-input" 
                placeholder={t.riskPlaceholder}
                value={riskSearchQuery}
                onChange={(e) => setRiskSearchQuery(e.target.value)}
                style={{ padding: '10px', width: '300px', borderRadius: '4px', border: '1px solid #94a3b8', fontSize: '15px', color: isDarkMode ? '#f8fafc' : '#000000', backgroundColor: isDarkMode ? '#0f172a' : '#ffffff' }}
              />
              <button 
                id="scan-risk-btn" 
                onClick={handleRiskScan}
                style={{ padding: '10px 20px', background: '#f59e0b', color: 'black', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer', fontSize: '15px' }}
              >
                {t.scanRiskBtn}
              </button>
            </div>
          </div>

          {/* MAP */}
          <div style={{ position: 'relative' }}>
            <div id="map" ref={mapRef}></div>
            
            {/* Colorful Place Name Overlay */}
            {telemetryDistrict !== 'Awaiting Target...' && (
              <div style={{
                position: 'absolute',
                top: '20px',
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 9999,
                background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                padding: '12px 30px',
                borderRadius: '9999px',
                color: 'white',
                fontWeight: '800',
                fontSize: '20px',
                letterSpacing: '0.5px',
                boxShadow: '0 8px 20px rgba(139, 92, 246, 0.4)',
                border: '2px solid rgba(255, 255, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                textTransform: 'uppercase'
              }}>
                <span style={{ fontSize: '24px' }}>📍</span>
                {telemetryDistrict}
              </div>
            )}

            {/* Live Telemetry Widget */}
            <div style={{
              position: 'absolute', top: '20px', right: '20px', zIndex: 9999, 
              background: 'rgba(15, 23, 42, 0.9)', padding: '15px', border: '1px solid #38bdf8', 
              borderRadius: '8px', color: 'white', width: '200px', 
              boxShadow: '0 4px 10px rgba(0,0,0,0.5)', backdropFilter: 'blur(5px)'
            }}>
              <h4 style={{ margin: '0 0 10px 0', color: '#38bdf8', borderBottom: '1px solid #38bdf8', paddingBottom: '5px' }}>{t.liveTelemetryTitle}</h4>
              <p id="telemetry-district" style={{ margin: '5px 0', fontWeight: 'bold', color: '#f8fafc' }}>
                {telemetryDistrict === 'Awaiting Target...' ? t.awaitingTarget : telemetryDistrict}
              </p>
              <span style={{ display: 'block', margin: '5px 0', fontSize: '14px' }}>{t.tempLabel}: <span id="telemetry-temp" style={{ color: '#fca5a5' }}>{telemetryTemp}</span>°C</span>
              <span style={{ display: 'block', margin: '5px 0', fontSize: '14px' }}>{t.rainLabel}: <span id="telemetry-rain" style={{ color: '#93c5fd' }}>{telemetryRain}</span> mm</span>
            </div>

            <button 
              onClick={toggleReliefCamps}
              style={{
                position: 'absolute', 
                top: '20px', 
                left: '60px', 
                zIndex: 1000, 
                background: campsVisible ? '#ef4444' : '#3b82f6', 
                color: 'white', 
                padding: '10px 15px', 
                border: '2px solid white', 
                borderRadius: '8px', 
                fontWeight: 'bold', 
                cursor: 'pointer', 
                boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
              }}
            >
              {campsVisible ? t.hideReliefCamps : t.toggleReliefCamps}
            </button>
          </div>

          {/* STANDALONE LIVE WEATHER SEARCH */}
          <div style={{ backgroundColor: '#0f172a', padding: '15px', textAlign: 'center', marginTop: '15px', borderRadius: '8px', border: '1px solid #38bdf8' }}>
            <h3 style={{ color: '#38bdf8', margin: '0 0 10px 0', fontSize: '18px' }}>{t.fetchWeatherTitle}</h3>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <input 
                type="text" 
                id="weather-district-input"
                placeholder={t.weatherPlaceholder}
                value={telemetrySearch}
                onChange={(e) => setTelemetrySearch(e.target.value)}
                style={{ padding: '10px', width: '300px', borderRadius: '4px', border: '1px solid #38bdf8', fontSize: '15px', color: isDarkMode ? '#f8fafc' : '#000000', backgroundColor: isDarkMode ? '#1e293b' : '#ffffff' }}
              />
              <button 
                id="fetch-weather-btn" 
                onClick={handleLiveWeatherSearch}
                style={{ padding: '10px 20px', background: '#38bdf8', color: 'black', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer', fontSize: '15px' }}
              >
                {t.fetchLiveDataBtn}
              </button>
            </div>
          </div>

          {/* THREAT MATRIX TELEMETRY */}
          <div style={{ backgroundColor: isDarkMode ? '#111827' : '#f8f9fa', border: isDarkMode ? '1px solid #1e293b' : 'none', padding: '20px', marginTop: '15px', borderRadius: '8px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '15px' }}>
              
              <div style={{ backgroundColor: isDarkMode ? '#1e293b' : 'white', border: isDarkMode ? '1px solid #334155' : 'none', borderRadius: '8px', padding: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                <div style={{ fontSize: '12px', fontWeight: 'bold', color: isDarkMode ? '#94a3b8' : '#64748b', marginBottom: '8px' }}>{t.rainRateTitle}</div>
                <div style={{ fontSize: '22px', fontWeight: 'bold', color: isDarkMode ? '#f8fafc' : '#0f172a', marginBottom: '5px' }}>
                  <span id="telemetry-rain-rate">{telemetryRainRate}</span> mm/hr
                </div>
                <div style={{ fontSize: '12px', color: '#94a3b8' }}>{t.liveSatelliteSync}</div>
              </div>

              <div style={{ backgroundColor: isDarkMode ? '#1e293b' : 'white', border: isDarkMode ? '1px solid #334155' : 'none', borderRadius: '8px', padding: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                <div style={{ fontSize: '12px', fontWeight: 'bold', color: isDarkMode ? '#94a3b8' : '#64748b', marginBottom: '8px' }}>{t.soilSaturationTitle}</div>
                <div style={{ fontSize: '22px', fontWeight: 'bold', color: isDarkMode ? '#f8fafc' : '#0f172a', marginBottom: '5px' }}>
                  <span id="telemetry-soil">45.7</span> %
                </div>
                <div style={{ fontSize: '12px', color: '#94a3b8' }}>{t.calculatedViaPrecip}</div>
              </div>

              <div style={{ backgroundColor: isDarkMode ? '#1e293b' : 'white', border: isDarkMode ? '1px solid #334155' : 'none', borderRadius: '8px', padding: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                <div style={{ fontSize: '12px', fontWeight: 'bold', color: isDarkMode ? '#94a3b8' : '#64748b', marginBottom: '8px' }}>{t.bishopStabilityTitle}</div>
                <div style={{ fontSize: '22px', marginBottom: '5px' }}>
                  <span id="telemetry-stability" style={{ color: telemetryStabilityColor, fontWeight: 'bold' }}>{telemetryStability}</span>
                </div>
                <div style={{ fontSize: '12px', color: '#94a3b8' }}>{t.criticalFailureImminent}</div>
              </div>

              <div style={{ backgroundColor: isDarkMode ? '#1e293b' : 'white', border: isDarkMode ? '1px solid #334155' : 'none', borderRadius: '8px', padding: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                <div style={{ fontSize: '12px', fontWeight: 'bold', color: isDarkMode ? '#94a3b8' : '#64748b', marginBottom: '8px' }}>{t.evacStatusTitle}</div>
                <div style={{ fontSize: '22px', marginBottom: '5px' }}>
                  <span id="telemetry-evac" style={{ color: telemetryEvacColor, fontWeight: 'bold' }}>{telemetryEvac}</span>
                </div>
                <div style={{ fontSize: '12px', color: '#94a3b8' }}>{t.awaitingSdrfCommand}</div>
              </div>

            </div>
          </div>

          {/* CITIZEN REPORTER INCIDENT FEED */}
          <div style={{ backgroundColor: isDarkMode ? '#1e293b' : '#ffffff', height: '400px', overflowY: 'auto', padding: '20px', marginTop: '15px', borderRadius: '8px', border: isDarkMode ? '1px solid #334155' : '1px solid #e2e8f0', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <h3 style={{ margin: '0 0 15px 0', fontSize: '18px', color: isDarkMode ? '#f8fafc' : '#1e293b', borderBottom: isDarkMode ? '2px solid #334155' : '2px solid #f1f5f9', paddingBottom: '10px' }}>
              {t.citizenReportsTitle}
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              
              {/* Critical Alert */}
              <div style={{ borderLeft: '4px solid #ef4444', backgroundColor: isDarkMode ? 'rgba(239, 68, 68, 0.14)' : '#fef2f2', padding: '12px', borderRadius: '6px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#ef4444' }}>{t.criticalTag}</span>
                  <span style={{ fontSize: '11px', color: isDarkMode ? '#94a3b8' : '#64748b' }}>{t.justNow}</span>
                </div>
                <div style={{ fontSize: '14px', fontWeight: 'bold', color: isDarkMode ? '#f8fafc' : '#1e293b', marginBottom: '4px' }}>{t.incident1}</div>
                <div style={{ fontSize: '12px', color: isDarkMode ? '#cbd5e1' : '#475569' }}>📍 NH-10 Highway</div>
              </div>

              {/* Warning Alert */}
              <div style={{ borderLeft: '4px solid #f59e0b', backgroundColor: isDarkMode ? 'rgba(245, 158, 11, 0.14)' : '#fffbeb', padding: '12px', borderRadius: '6px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#f59e0b' }}>{t.warningTag}</span>
                  <span style={{ fontSize: '11px', color: isDarkMode ? '#94a3b8' : '#64748b' }}>{t.twoMinsAgo}</span>
                </div>
                <div style={{ fontSize: '14px', fontWeight: 'bold', color: isDarkMode ? '#f8fafc' : '#1e293b', marginBottom: '4px' }}>{t.incident2}</div>
                <div style={{ fontSize: '12px', color: isDarkMode ? '#cbd5e1' : '#475569' }}>📍 Teesta River Bank</div>
              </div>

              {/* Warning Alert */}
              <div style={{ borderLeft: '4px solid #f59e0b', backgroundColor: isDarkMode ? 'rgba(245, 158, 11, 0.14)' : '#fffbeb', padding: '12px', borderRadius: '6px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#f59e0b' }}>{t.warningTag}</span>
                  <span style={{ fontSize: '11px', color: isDarkMode ? '#94a3b8' : '#64748b' }}>{t.fifteenMinsAgo}</span>
                </div>
                <div style={{ fontSize: '14px', fontWeight: 'bold', color: isDarkMode ? '#f8fafc' : '#1e293b', marginBottom: '4px' }}>{t.incident3}</div>
                <div style={{ fontSize: '12px', color: isDarkMode ? '#cbd5e1' : '#475569' }}>📍 Shillong Bypass</div>
              </div>

              {/* Resolved Alert */}
              <div style={{ borderLeft: '4px solid #22c55e', backgroundColor: isDarkMode ? 'rgba(34, 197, 94, 0.14)' : '#f0fdf4', padding: '12px', borderRadius: '6px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#22c55e' }}>{t.resolvedTag}</span>
                  <span style={{ fontSize: '11px', color: isDarkMode ? '#94a3b8' : '#64748b' }}>{t.oneHrAgo}</span>
                </div>
                <div style={{ fontSize: '14px', fontWeight: 'bold', color: isDarkMode ? '#f8fafc' : '#1e293b', marginBottom: '4px' }}>{t.incident4}</div>
                <div style={{ fontSize: '12px', color: isDarkMode ? '#cbd5e1' : '#475569' }}>📍 Kamrup Rural</div>
              </div>

            </div>
          </div>

          {/* MOCK SMS TOAST NOTIFICATION */}
          <div 
            id="mock-sms-toast"
            style={{
              position: 'fixed',
              top: '20px',
              right: isSmsToastVisible ? '20px' : '-450px',
              width: '350px',
              maxWidth: '90vw',
              maxHeight: '85vh',
              overflowY: 'auto',
              background: isDarkMode ? '#1e293b' : 'white',
              color: isDarkMode ? '#f8fafc' : 'black',
              padding: '16px',
              borderRadius: '12px',
              boxShadow: '0px 6px 24px rgba(0,0,0,0.3)',
              zIndex: 9999,
              transition: 'right 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
              borderLeft: '5px solid #ef4444',
              fontFamily: 'sans-serif'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <b style={{ color: isDarkMode ? '#cbd5e1' : '#475569', fontSize: '12px' }}>💬 Emergency SMS Broadcast • Now</b>
              <button 
                onClick={() => setIsSmsToastVisible(false)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  fontSize: '16px',
                  lineHeight: '1',
                  cursor: 'pointer',
                  color: '#94a3b8',
                  padding: '2px 4px'
                }}
              >
                ✕
              </button>
            </div>
            <h4 id="sms-title" style={{ margin: '6px 0', color: isDarkMode ? '#f87171' : '#dc2626', fontSize: '15px' }}>{autoSmsTitle}</h4>
            <p id="sms-text" style={{ margin: 0, fontSize: '13px', lineHeight: 1.55, whiteSpace: 'pre-line', color: isDarkMode ? '#e2e8f0' : '#1e293b' }}>
              {autoSmsText}
            </p>
          </div>

          {/* SIMULATION CONTROL */}
          <div className="simulation-control">
            <button id="simulateButton" onClick={handleSimulate}>
              {t.simulateNewConditions}
            </button>
            
            <button 
              id="ai-scan-btn" 
              onClick={handleAiScan}
              disabled={aiScanStatus === 'scanning'}
              style={{
                marginLeft: '15px',
                backgroundColor: aiScanStatus === 'scanning' ? '#94a3b8' : aiScanStatus === 'complete' ? '#10b981' : '#8b5cf6',
                color: 'white',
                padding: '12px 24px',
                border: 'none',
                borderRadius: '8px',
                fontSize: '15px',
                fontWeight: '600',
                cursor: aiScanStatus === 'scanning' ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s'
              }}
            >
              {aiScanStatus === 'idle' && t.runAiAnalysis}
              {aiScanStatus === 'scanning' && t.analyzingData}
              {aiScanStatus === 'complete' && t.clickToScanAgain}
            </button>

            <p>{t.simulationHelpText}</p>
          </div>

          {/* RISK LEVEL LEGEND */}
          <div className="risk-legend">
            <h3>{t.mapLegendTitle}</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
              <div>
                <div className="legend-item">
                  <span className="risk-dot high"></span>
                  <span><strong>{t.highRisk}</strong></span>
                </div>
                <div className="legend-item">
                  <span className="risk-dot moderate"></span>
                  <span><strong>{t.moderateRisk}</strong></span>
                </div>
                <div className="legend-item">
                  <span className="risk-dot low"></span>
                  <span><strong>{t.lowRisk}</strong></span>
                </div>
              </div>
              <div>
                <div className="legend-item">
                  <span>⛺</span>
                  <span>{t.reliefCamp}</span>
                </div>
                <div className="legend-item">
                  <span>🏥</span>
                  <span>{t.hospital}</span>
                </div>
                <div className="legend-item">
                  <span>🚓</span>
                  <span>{t.policeStation}</span>
                </div>
                <div className="legend-item">
                  <span>🚑</span>
                  <span>{t.emergencyCenter}</span>
                </div>
              </div>
            </div>
          </div>

          {/* LOCATION RISK DETAILS */}
          <div id="riskDetails" className="risk-details">
            {!selectedLoc ? (
              <>
                <h3>{t.locationRiskDetails}</h3>
                <p className="select-message">
                  {t.selectLocationPrompt}
                </p>
              </>
            ) : (
              <>
                <div className="selected-risk">
                  <h2>{selectedLoc.name}</h2>
                  <h3 className={riskClass}>{selectedRiskResult?.level} RISK</h3>
                  <p>{t.monitoringStatus}: <strong>{t.activeStatus}</strong></p>
                </div>

                <div className="risk-info">
                  <div className="info-box">
                    <span>{t.rainfallLabel}</span>
                    <strong>{selectedLoc.rainfall} mm</strong>
                  </div>
                  <div className="info-box">
                    <span>{t.soilMoistureLabel}</span>
                    <strong>{selectedLoc.soilMoisture}%</strong>
                  </div>
                  <div className="info-box">
                    <span>{t.slopeLabel}</span>
                    <strong>{selectedLoc.slope}°</strong>
                  </div>
                  <div className="info-box">
                    <span>{t.temperatureLabel}</span>
                    <strong>{selectedLoc.temperature}°C</strong>
                  </div>
                  <div className="info-box">
                    <span>{t.calculatedRiskScore}</span>
                    <strong>{selectedRiskResult?.score} / 100</strong>
                  </div>
                  <div className="info-box">
                    <span>{t.monitoringLabel}</span>
                    <strong>{t.activeStatus}</strong>
                  </div>
                </div>

                {/* PREDICTIVE AI CHART */}
                <div style={{
                  background: isDarkMode ? 'rgba(15, 23, 42, 0.85)' : 'rgba(255, 255, 255, 0.7)',
                  backdropFilter: 'blur(12px)',
                  padding: '24px',
                  borderRadius: '16px',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
                  border: isDarkMode ? '1px solid rgba(148, 163, 184, 0.2)' : '1px solid rgba(255, 255, 255, 0.5)',
                  marginTop: '24px',
                  fontFamily: 'sans-serif'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
                    <h3 style={{ margin: 0, color: isDarkMode ? '#f8fafc' : '#1e293b', fontSize: '20px', fontWeight: '700' }}>
                      {t.predictiveChartTitle} <span style={{ color: '#ef4444' }}>{selectedLoc?.name ? `${t.forPlacePrefix} ${selectedLoc.name}` : ''}</span>
                    </h3>
                    <span style={{ 
                      backgroundColor: '#0f172a', 
                      color: '#38bdf8', 
                      padding: '6px 16px', 
                      borderRadius: '9999px', 
                      fontWeight: '600', 
                      fontSize: '14px', 
                      boxShadow: '0 0 12px rgba(56, 189, 248, 0.3)', 
                      border: '1px solid rgba(56, 189, 248, 0.2)' 
                    }}>
                      📍 {selectedLoc?.name || t.selectLocationBadge}
                    </span>
                  </div>
                  
                  <div style={{ width: '100%', height: 320 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorHistorical" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.6}/>
                            <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.6}/>
                            <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="4 4" vertical={false} stroke={isDarkMode ? 'rgba(148, 163, 184, 0.2)' : 'rgba(203, 213, 225, 0.4)'} />
                        <XAxis dataKey="name" tick={{fontSize: 13, fill: isDarkMode ? '#cbd5e1' : '#64748b', fontWeight: 600}} axisLine={false} tickLine={false} dy={10} />
                        <YAxis domain={[0, 100]} tick={{fontSize: 13, fill: isDarkMode ? '#cbd5e1' : '#64748b', fontWeight: 500}} axisLine={false} tickLine={false} dx={-10} tickFormatter={(value) => `${value}%`} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', borderRadius: '8px', border: 'none', color: '#fff' }}
                          itemStyle={{ fontWeight: 500 }}
                        />
                        <Area type="monotone" dataKey="historical" stroke="#38bdf8" strokeWidth={4} fillOpacity={1} fill="url(#colorHistorical)" connectNulls name="Historical" dot={{ r: 5, fill: '#38bdf8', stroke: '#fff', strokeWidth: 2 }} activeDot={{ r: 7 }} />
                        <Area type="monotone" dataKey="predicted" stroke="#ef4444" strokeWidth={4} strokeDasharray="8 6" fillOpacity={1} fill="url(#colorPredicted)" connectNulls name="AI Prediction" dot={{ r: 5, fill: '#ef4444', stroke: '#fff', strokeWidth: 2 }} activeDot={{ r: 7 }} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {selectedRiskResult?.level === "HIGH" && (
                  <button 
                    onClick={handleEvacuation}
                    style={{
                      backgroundColor: '#ef4444', 
                      color: 'white', 
                      padding: '16px 24px', 
                      border: 'none', 
                      borderRadius: '12px', 
                      fontSize: '18px', 
                      fontWeight: '700', 
                      cursor: 'pointer', 
                      marginTop: '28px', 
                      width: '100%', 
                      boxShadow: '0 6px 20px rgba(239, 68, 68, 0.35)',
                      transition: 'all 0.2s ease-in-out'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 8px 25px rgba(239, 68, 68, 0.45)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 6px 20px rgba(239, 68, 68, 0.35)';
                    }}
                  >
                    {t.initiateEvacuation}
                  </button>
                )}
              </>
            )}
          </div>
        </section>

        {/* SDRF DISPATCH SIDEBAR */}
        <aside className="dispatch-sidebar">
          <h3>{t.sdrfActiveThreats}</h3>
          <ul id="dispatchQueueList">
            {dispatchQueue.length === 0 ? (
              <li className="empty-queue">{t.noActiveThreats}</li>
            ) : (
              dispatchQueue.map(item => (
                <li key={item.id} className={`threat-card ${item.totalScore > 80 ? 'high-severity' : 'medium-severity'} ${item.urgentCount >= 3 ? 'critical-alert' : ''}`}>
                  <div className="threat-header">
                    <h4>{item.type}</h4>
                    <span className="severity-badge">{t.priorityLabel}: {item.totalScore}</span>
                  </div>
                  <p className="threat-location">📍 {item.name}</p>
                  <p className="threat-escalation">{t.escalationsLabel}: {item.urgentCount}</p>
                  <button className="dispatch-action-btn" onClick={() => handleDispatchTeam(item.id)}>
                    {t.dispatchRescueTeam}
                  </button>
                </li>
              ))
            )}
          </ul>
        </aside>
      </div>

      {/* KNOWLEDGE BASE */}
      <section className="knowledge-hub">
        <h2>{t.knowledgeBaseTitle}</h2>
        <p className="subtitle">
          {t.knowledgeBaseSubtitle}
        </p>
        <div className="knowledge-cards">
          <div className="info-card">
            <h3>{t.geoFragilityTitle}</h3>
            <p>{t.geoFragilityDesc}</p>
          </div>
          <div className="info-card">
            <h3>{t.extremeMonsoonsTitle}</h3>
            <p>{t.extremeMonsoonsDesc}</p>
          </div>
          <div className="info-card">
            <h3>{t.seismicVulnTitle}</h3>
            <p>{t.seismicVulnDesc}</p>
          </div>
        </div>
      </section>

      {/* SMS OVERLAY */}
      {showSMS && (
        <div className="phone-overlay">
          <div className="feature-phone">
            <button className="close-phone-btn" onClick={() => setShowSMS(false)}>✕</button>
            <div className="phone-speaker"></div>
            <div className="phone-screen">
              {smsList.length > 0 && smsList[currentSmsIndex] ? (
                <>
                  <div style={{
                    marginBottom: '10px',
                    paddingBottom: '8px',
                    borderBottom: '1px solid rgba(74, 222, 128, 0.35)',
                    fontSize: '11px',
                    fontFamily: 'monospace'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3px' }}>
                      <span style={{ fontWeight: 'bold', color: '#67e8f9' }}>
                        👤 {smsList[currentSmsIndex].recipientName}
                      </span>
                      <span style={{ color: '#94a3b8', fontSize: '10px' }}>
                        📞 {smsList[currentSmsIndex].phone}
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '10px', color: '#a7f3d0' }}>
                      <span>📍 {smsList[currentSmsIndex].district}</span>
                      <span style={{ color: '#fef08a' }}>🌐 {smsList[currentSmsIndex].language} + Eng (Def)</span>
                    </div>

                    {smsList.length > 1 && (
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: '8px',
                        paddingTop: '6px',
                        borderTop: '1px dashed rgba(74, 222, 128, 0.25)'
                      }}>
                        <button
                          type="button"
                          onClick={() => {
                            const prevIdx = (currentSmsIndex - 1 + smsList.length) % smsList.length;
                            setCurrentSmsIndex(prevIdx);
                            setSmsMainText(smsList[prevIdx].primaryText);
                            setSmsSubText(smsList[prevIdx].secondaryText);
                          }}
                          style={{
                            background: 'rgba(74, 222, 128, 0.15)',
                            border: '1px solid #4ade80',
                            color: '#4ade80',
                            borderRadius: '4px',
                            fontSize: '10px',
                            padding: '2px 8px',
                            cursor: 'pointer'
                          }}
                        >
                          ◀ Prev
                        </button>
                        <span style={{ color: '#86efac', fontSize: '10px', fontWeight: 'bold' }}>
                          Citizen {currentSmsIndex + 1} / {smsList.length}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const nextIdx = (currentSmsIndex + 1) % smsList.length;
                            setCurrentSmsIndex(nextIdx);
                            setSmsMainText(smsList[nextIdx].primaryText);
                            setSmsSubText(smsList[nextIdx].secondaryText);
                          }}
                          style={{
                            background: 'rgba(74, 222, 128, 0.15)',
                            border: '1px solid #4ade80',
                            color: '#4ade80',
                            borderRadius: '4px',
                            fontSize: '10px',
                            padding: '2px 8px',
                            cursor: 'pointer'
                          }}
                        >
                          Next ▶
                        </button>
                      </div>
                    )}
                  </div>

                  <p className="sms-text" style={{ whiteSpace: 'pre-line', marginBottom: '10px', fontWeight: '500' }}>
                    {smsList[currentSmsIndex].primaryText}
                  </p>
                  <p className="sms-text" style={{
                    opacity: 0.88,
                    fontSize: '12px',
                    whiteSpace: 'pre-line',
                    color: '#86efac',
                    borderTop: '1px dashed rgba(74, 222, 128, 0.35)',
                    paddingTop: '8px'
                  }}>
                    {smsList[currentSmsIndex].secondaryText}
                  </p>
                </>
              ) : (
                <>
                  <p className="sms-text" style={{ whiteSpace: 'pre-line', marginBottom: '8px' }}>{smsMainText}</p>
                  <br />
                  <p className="sms-text" style={{ opacity: 0.8, fontSize: '12px', whiteSpace: 'pre-line' }}>{smsSubText}</p>
                </>
              )}
            </div>
            <div className="phone-keypad">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="phone-key"></div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* RISK ASSESSMENT MODAL */}
      {showRiskModal && modalRiskData && (
        <div className="modal-overlay" style={{ zIndex: 10000, background: 'rgba(0,0,0,0.6)' }}>
          <div className="modal-content" style={{ textAlign: 'center', maxWidth: '400px', padding: '30px', borderRadius: '12px' }}>
            <h3 style={{ margin: '0 0 15px 0', fontSize: '22px', color: isDarkMode ? '#f8fafc' : '#102a43' }}>{t.aiRiskAssessment}</h3>
            <p style={{ margin: '0 0 10px 0', fontSize: '18px', color: isDarkMode ? '#cbd5e1' : '#334e68' }}>
              <strong>{t.locationLabel}:</strong> {modalRiskData.name}
            </p>
            <p style={{ margin: '0 0 10px 0', fontSize: '18px', color: modalRiskData.level === 'HIGH' ? '#ef4444' : modalRiskData.level === 'MODERATE' ? '#f59e0b' : '#22c55e' }}>
              <strong>{t.riskLevelLabel}:</strong> {modalRiskData.level}
            </p>
            <p style={{ margin: '0 0 10px 0', fontSize: '18px', color: isDarkMode ? '#cbd5e1' : '#334e68' }}>
              <strong>{t.riskScoreLabel}:</strong> {modalRiskData.score} / 100
            </p>
            <p style={{ margin: '0 0 25px 0', fontSize: '14px', color: isDarkMode ? '#94a3b8' : '#64748b', fontStyle: 'italic', padding: '10px', backgroundColor: isDarkMode ? '#0f172a' : '#f8fafc', borderRadius: '6px', border: isDarkMode ? '1px dashed #334155' : '1px dashed #cbd5e1' }}>
              {t.scrollForForecastPrefix} {modalRiskData.name}{t.scrollForForecastSuffix}
            </p>
            <button 
              onClick={() => setShowRiskModal(false)}
              style={{
                backgroundColor: '#3b82f6',
                color: 'white',
                padding: '10px 24px',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                width: '100%'
              }}
            >
              {t.okBtn}
            </button>
          </div>
        </div>
      )}

      {/* DUPLICATE REGISTRATION ALERT MODAL */}
      {duplicateAlert && (
        <div className="modal-overlay" style={{ zIndex: 10000 }}>
          <div className="modal-content" style={{ textAlign: 'center', maxWidth: '400px', padding: '30px' }}>
            <h3 style={{ color: '#e53e3e', marginBottom: '20px', fontSize: '24px' }}>Registration Declined</h3>
            <p style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '30px', color: isDarkMode ? '#e2e8f0' : '#102a43' }}>
              YOUR NAME IS ALREADY REGISTERED
            </p>
            <button className="btn-submit" onClick={() => setDuplicateAlert(false)} style={{ width: '100%', padding: '12px' }}>
              {t.okBtn}
            </button>
          </div>
        </div>
      )}

      {/* DISTRESS SIGNAL ALERT MODAL */}
      {showDistressModal && (
        <div className="modal-overlay" style={{ zIndex: 10000 }}>
          <div className="modal-content" style={{ textAlign: 'center', maxWidth: '450px', padding: '40px 30px' }}>
            <div style={{ fontSize: '40px', marginBottom: '15px' }}>🚨</div>
            <h3 style={{ color: '#e53e3e', marginBottom: '15px', fontSize: '24px' }}>Help is on the way!</h3>
            <p style={{ fontSize: '16px', lineHeight: '1.6', marginBottom: '30px', color: isDarkMode ? '#e2e8f0' : '#102a43', whiteSpace: 'pre-line' }}>
              {distressMessage}
            </p>
            <button 
              className="btn-submit" 
              onClick={() => setShowDistressModal(false)} 
              style={{ width: '100%', padding: '15px', background: '#f97316', fontSize: '16px', fontWeight: 'bold' }}
            >
              {t.okBtn}
            </button>
          </div>
        </div>
      )}

      {/* CITIZEN ALERTS REGISTRATION MODAL */}
      {showRegModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>{t.regModalTitle}</h3>
            <form onSubmit={handleRegSubmit}>
              <div className="form-group">
                <label>{t.nameLabel}</label>
                <input type="text" required value={regName} onChange={e => setRegName(e.target.value)} placeholder="e.g. Rahul Kumar" />
              </div>
              <div className="form-group">
                <label>{t.mobileLabel}</label>
                <input type="text" required value={regPhone} onChange={e => setRegPhone(e.target.value)} placeholder="10-digit number" />
              </div>
              <div className="form-group">
                <label>{t.stateLabel}</label>
                <select value={regState} onChange={handleRegStateChange}>
                  <option value="Assam">Assam</option>
                  <option value="Meghalaya">Meghalaya</option>
                  <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                  <option value="Sikkim">Sikkim</option>
                  <option value="Nagaland">Nagaland</option>
                  <option value="Manipur">Manipur</option>
                  <option value="Mizoram">Mizoram</option>
                  <option value="Tripura">Tripura</option>
                </select>
              </div>
              <div className="form-group">
                <label>{t.districtLabel}</label>
                <select value={regDistrict} onChange={e => setRegDistrict(e.target.value)}>
                  {NER_DISTRICTS[regState].map(dist => (
                    <option key={dist} value={dist}>{dist}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>{t.preferredLanguageLabel}</label>
                <select value={regLanguage} onChange={e => setRegLanguage(e.target.value)}>
                  <option value="English">English</option>
                  <option value="Assamese">Assamese (অসমীয়া)</option>
                  <option value="Bengali">Bengali (বাংলা)</option>
                  <option value="Hindi">Hindi (हिन्दी)</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowRegModal(false)}>{t.cancelBtn}</button>
                <button type="submit" className="btn-submit">{t.registerBtn}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CITIZEN REPORTER MODAL */}
      {showReportModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxHeight: '90vh', overflowY: 'auto' }}>
            <h3>{t.reportModalTitle}</h3>
            <form onSubmit={handleReportSubmit}>
              <div className="form-group">
                <label>{t.locationNameLabel}</label>
                <input 
                  type="text" 
                  required 
                  value={reportName} 
                  onChange={e => setReportName(e.target.value)} 
                  placeholder="e.g. Hill Cart Road"
                />
              </div>
              <div className="form-group">
                <label>{t.stateLabel}</label>
                <select value={reportStateName} onChange={handleReportStateChange}>
                  <option value="Assam">Assam</option>
                  <option value="Meghalaya">Meghalaya</option>
                  <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                  <option value="Sikkim">Sikkim</option>
                  <option value="Nagaland">Nagaland</option>
                  <option value="Manipur">Manipur</option>
                  <option value="Mizoram">Mizoram</option>
                  <option value="Tripura">Tripura</option>
                </select>
              </div>
              <div className="form-group">
                <label>{t.districtLabel}</label>
                <select value={reportDistrict} onChange={e => setReportDistrict(e.target.value)}>
                  {NER_DISTRICTS[reportStateName].map(dist => (
                    <option key={dist} value={dist}>{dist}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>{t.hazardTypeLabel}</label>
                <select value={reportType} onChange={e => setReportType(e.target.value)}>
                  <option value="Landslide">Landslide</option>
                  <option value="Road Crack">Road Crack</option>
                  <option value="Soil Erosion">Soil Erosion</option>
                  <option value="Heavy Waterlogging">Heavy Waterlogging</option>
                  <option value="Fallen Tree">Fallen Tree</option>
                </select>
              </div>
              <div className="form-group">
                <label>{t.uploadPhotoLabel}</label>
                <input type="file" accept="image/*" onChange={e => setReportPhoto(e.target.files?.[0] || null)} />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowReportModal(false)}>{t.cancelBtn}</button>
                <button type="submit" className="btn-submit">{t.submitReportBtn}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PHOTO UPLOAD REQUIRED DECLINE ALERT */}
      {photoDeclineAlert && (
        <div className="modal-overlay" style={{ zIndex: 10000 }}>
          <div className="modal-content" style={{ textAlign: 'center', maxWidth: '400px', padding: '30px' }}>
            <div style={{ fontSize: '40px', marginBottom: '15px' }}>📸</div>
            <h3 style={{ color: '#e53e3e', marginBottom: '20px', fontSize: '24px' }}>Submission Declined</h3>
            <p style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '30px', color: isDarkMode ? '#e2e8f0' : '#102a43' }}>
              Photographic evidence is strictly required to verify the hazard report. Please upload a photo to proceed.
            </p>
            <button className="btn-submit" onClick={() => { setPhotoDeclineAlert(false); setShowReportModal(true); }} style={{ width: '100%', padding: '12px' }}>
              {t.okBtn}
            </button>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer>
        <p>{t.footerCopyright}</p>
        <p>Tech Titans — {t.projectTag}</p>
      </footer>
    </>
  );
}
