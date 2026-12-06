import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';
import { gsap } from 'gsap';
import {
  AlarmClock,
  AlertTriangle,
  ArrowRight,
  Bell,
  Calendar,
  Camera,
  Check,
  CheckCircle2,
  ChevronRight,
  Droplets,
  FilePlus2,
  FlaskConical,
  Leaf,
  MapPinPlus,
  PhoneCall,
  Radio,
  Scan,
  ScanLine,
  Sprout,
  Sun,
  Volume2,
  Wand2
} from 'lucide-react';
import {
  AnimatedContent,
  BlurText,
  CountUp,
  Magnet,
  ShinyText,
  SpotlightCard
} from '../../components/reactbits';
import tomatoBlightImg from '../../assets/images/tomato-blight.jpg';
import amanPaddyImg from '../../assets/images/aman-paddy.jpg';
import './DashboardOverviewPage.css';

const COPY = {
  EN: {
    greeting: 'Good Morning, Rajesh!',
    station: 'Today, 24 Oct 2024 • Nadia Field Station',
    weatherMain: '29°C • Sunny',
    weatherSub: 'Low Rain Risk today',
    humidity: 'Humidity 74%',
    modelBadge: 'Instant Vision Model v3',
    accuracy: '99.4% Accuracy',
    heroTitle: 'Detect Crop Disease in Seconds',
    heroDesc: 'Take a leaf photo in natural daylight. Instant bio-advisory in Bengali or Hindi.',
    scanBtn: 'Scan Leaf Now',
    totalCrops: 'Total Crops',
    activeSuffix: 'Active',
    cropsList: 'Tomato, Paddy, Chilli, Mustard',
    farmArea: 'Farm Area',
    acresSuffix: 'Acres',
    fieldsMonitored: '3 Fields monitored',
    healthyCrops: 'Healthy Crops',
    optimalCond: 'Optimal conditions',
    activeAlerts: 'Active Alerts',
    alertSuffix: 'Alert',
    blightPlot: 'Blight on Plot B',
    healthIndexTitle: 'Crop Health Index',
    healthIndexSub: 'Consolidated biomass & disease resistance',
    statusGood: 'Good',
    fields: [
      { name: 'Field 1 (Aman Paddy)', pct: 96, warn: false },
      { name: 'Field 2 (Tomato Plot B)', pct: 72, warn: true },
      { name: 'Field 3 (Yellow Mustard)', pct: 94, warn: false }
    ],
    quickActions: 'Quick Actions',
    dailyOps: 'Daily Operations',
    actionNewDiag: 'New Diagnosis',
    actionAddField: 'Add Field',
    actionLogRemedy: 'Log Remedy',
    actionKrishiCall: 'Krishi Call',
    advisoryKicker: 'AGRONOMIST ADVISORY',
    updatedAgo: 'Updated 1h ago',
    advisoryTitle: 'High Humidity Disease Warning',
    advisoryBodyLead: 'Relative moisture forecast above 80% through Thursday creates peak sporulation conditions. ',
    advisoryBodyHighlight: 'Early Blight risk elevated for Tomato Plot B.',
    remedyTitle: 'Spray Trichoderma Viride',
    remedySub: 'Organic Bio-Fungicide • 5g / Litre',
    orderBtn: 'Order',
    recentDiagnosis: 'Recent Diagnosis',
    viewAll: 'View All',
    diagnoses: [
      {
        id: '101',
        title: 'Tomato Plot B',
        risk: 'Moderate',
        riskType: 'moderate',
        disease: 'Early Blight (Alternaria solani)',
        confidence: '96.8% Confidence',
        time: '2 hrs ago',
        img: tomatoBlightImg
      },
      {
        id: '102',
        title: 'Aman Paddy (Field 1)',
        risk: 'Low Risk',
        riskType: 'low',
        disease: 'Brown Spot (Bipolaris oryzae)',
        confidence: '94.1% Confidence',
        time: '2 days ago',
        img: amanPaddyImg
      }
    ],
    upcomingAction: 'Upcoming Action',
    tomorrow: 'Tomorrow',
    taskTitle: 'Fertilizer Application for Field 2',
    taskDesc: 'Recommended: Potassium nitrate foliar spray before 09:00 AM',
    speechSummary:
      'Good morning Rajesh. Today is 29 degrees Celsius and sunny with 74 percent humidity. Crop Health Index is 88 out of 100. High humidity advisory: early blight risk is elevated for Tomato Plot B. Recommended spray: Trichoderma Viride, 5 grams per litre.'
  },
  HI: {
    greeting: 'सुप्रभात, राजेश!',
    station: 'आज, 24 अक्टू 2024 • नदिया फील्ड स्टेशन',
    weatherMain: '29°C • धूप',
    weatherSub: 'आज बारिश की कम संभावना',
    humidity: 'नमी 74%',
    modelBadge: 'इंस्टेंट विज़न मॉडल v3',
    accuracy: '99.4% सटीकता',
    heroTitle: 'सेकंडों में फसल रोग पहचानें',
    heroDesc: 'दिन के उजाले में पत्ते की फोटो लें। बंगाली या हिंदी में तुरंत जैव-सलाह पाएं।',
    scanBtn: 'अभी पत्ता स्कैन करें',
    totalCrops: 'कुल फसलें',
    activeSuffix: 'सक्रिय',
    cropsList: 'टमाटर, धान, मिर्च, सरसों',
    farmArea: 'खेत क्षेत्र',
    acresSuffix: 'एकड़',
    fieldsMonitored: '3 खेत निगरानी में',
    healthyCrops: 'स्वस्थ फसलें',
    optimalCond: 'अनुकूल स्थिति',
    activeAlerts: 'सक्रिय अलर्ट',
    alertSuffix: 'अलर्ट',
    blightPlot: 'प्लॉट B पर झुलसा रोग',
    healthIndexTitle: 'फसल स्वास्थ्य सूचकांक',
    healthIndexSub: 'समेकित बायोमास और रोग प्रतिरोधक क्षमता',
    statusGood: 'अच्छा',
    fields: [
      { name: 'खेत 1 (अमन धान)', pct: 96, warn: false },
      { name: 'खेत 2 (टमाटर प्लॉट B)', pct: 72, warn: true },
      { name: 'खेत 3 (पीली सरसों)', pct: 94, warn: false }
    ],
    quickActions: 'त्वरित कार्य',
    dailyOps: 'दैनिक संचालन',
    actionNewDiag: 'नई जांच',
    actionAddField: 'खेत जोड़ें',
    actionLogRemedy: 'उपचार दर्ज',
    actionKrishiCall: 'कृषि कॉल',
    advisoryKicker: 'कृषि विशेषज्ञ सलाह',
    updatedAgo: '1 घंटे पहले अपडेट',
    advisoryTitle: 'उच्च नमी रोग चेतावनी',
    advisoryBodyLead: 'गुरुवार तक 80% से अधिक नमी से फफूंद संक्रमण की संभावना अधिक है। ',
    advisoryBodyHighlight: 'टमाटर प्लॉट B में अर्ली ब्लाइट का जोखिम बढ़ा है।',
    remedyTitle: 'ट्राइकोडर्मा विरिडी छिड़काव',
    remedySub: 'जैविक फफूंदनाशक • 5 ग्राम / लीटर',
    orderBtn: 'ऑर्डर',
    recentDiagnosis: 'हाल की जांच',
    viewAll: 'सभी देखें',
    diagnoses: [
      {
        id: '101',
        title: 'टमाटर प्लॉट B',
        risk: 'मध्यम',
        riskType: 'moderate',
        disease: 'अर्ली ब्लाइट (Alternaria solani)',
        confidence: '96.8% विश्वास',
        time: '2 घंटे पहले',
        img: tomatoBlightImg
      },
      {
        id: '102',
        title: 'अमन धान (खेत 1)',
        risk: 'कम जोखिम',
        riskType: 'low',
        disease: 'भूरा धब्बा (Bipolaris oryzae)',
        confidence: '94.1% विश्वास',
        time: '2 दिन पहले',
        img: amanPaddyImg
      }
    ],
    upcomingAction: 'आगामी कार्य',
    tomorrow: 'कल',
    taskTitle: 'खेत 2 के लिए उर्वरक छिड़काव',
    taskDesc: 'सुझाव: सुबह 09:00 बजे से पहले पोटेशियम नाइट्रेट पर्ण छिड़काव',
    speechSummary:
      'सुप्रभात राजेश। आज तापमान 29 डिग्री और नमी 74 प्रतिशत है। फसल स्वास्थ्य सूचकांक 88 है। टमाटर प्लॉट बी के लिए ट्राइकोडर्मा विरिडी का छिड़काव करें।'
  },
  BN: {
    greeting: 'সুপ্রভাত, রাজেশ!',
    station: 'আজ, ২৪ অক্টো ২০২৪ • নদীয়া ফিল্ড স্টেশন',
    weatherMain: '২৯°সে • রৌদ্রোজ্জ্বল',
    weatherSub: 'আজ বৃষ্টির ঝুঁকি কম',
    humidity: 'আর্দ্রতা ৭৪%',
    modelBadge: 'ইনস্ট্যান্ট ভিশন মডেল v3',
    accuracy: '৯৯.৪% নির্ভুলতা',
    heroTitle: 'সেকেন্ডে ফসলের রোগ শনাক্ত করুন',
    heroDesc: 'দিনের আলোতে পাতার ছবি তুলুন। বাংলা বা হিন্দিতে তাৎক্ষণিক জৈব পরামর্শ পান।',
    scanBtn: 'এখনই পাতা স্ক্যান করুন',
    totalCrops: 'মোট ফসল',
    activeSuffix: 'সক্রিয়',
    cropsList: 'টমেটো, ধান, মরিচ, সরিষা',
    farmArea: 'খামার এলাকা',
    acresSuffix: 'একর',
    fieldsMonitored: '৩টি জমি পর্যবেক্ষণে',
    healthyCrops: 'সুস্থ ফসল',
    optimalCond: 'অনুকূল অবস্থা',
    activeAlerts: 'সক্রিয় সতর্কতা',
    alertSuffix: 'সতর্কতা',
    blightPlot: 'প্লট B-তে ব্লাইট রোগ',
    healthIndexTitle: 'ফসল স্বাস্থ্য সূচক',
    healthIndexSub: 'সমন্বিত বায়োমাস ও রোগ প্রতিরোধ ক্ষমতা',
    statusGood: 'ভালো',
    fields: [
      { name: 'জমি ১ (আমন ধান)', pct: 96, warn: false },
      { name: 'জমি ২ (টমেটো প্লট B)', pct: 72, warn: true },
      { name: 'জমি ৩ (হলুদ সরিষা)', pct: 94, warn: false }
    ],
    quickActions: 'দ্রুত কাজ',
    dailyOps: 'দৈনন্দিন কার্যক্রম',
    actionNewDiag: 'নতুন পরীক্ষা',
    actionAddField: 'জমি যোগ',
    actionLogRemedy: 'ওষুধ লগ',
    actionKrishiCall: 'কৃষি কল',
    advisoryKicker: 'কৃষিবিদ পরামর্শ',
    updatedAgo: '১ ঘণ্টা আগে আপডেট',
    advisoryTitle: 'উচ্চ আর্দ্রতা রোগ সতর্কতা',
    advisoryBodyLead: 'বৃহস্পতিবার পর্যন্ত ৮০%-এর বেশি আর্দ্রতায় ছত্রাক বৃদ্ধির অনুকূল পরিবেশ তৈরি হয়েছে। ',
    advisoryBodyHighlight: 'টমেটো প্লট B-তে আর্লি ব্লাইটের ঝুঁকি বেড়েছে।',
    remedyTitle: 'ট্রাইকোডার্মা ভিরিডি স্প্রে করুন',
    remedySub: 'জৈব ছত্রাকনাশক • ৫ গ্রাম / লিটার',
    orderBtn: 'অর্ডার',
    recentDiagnosis: 'সাম্প্রতিক পরীক্ষা',
    viewAll: 'সব দেখুন',
    diagnoses: [
      {
        id: '101',
        title: 'টমেটো প্লট B',
        risk: 'মাঝারি',
        riskType: 'moderate',
        disease: 'আর্লি ব্লাইট (Alternaria solani)',
        confidence: '৯৬.৮% নিশ্চয়তা',
        time: '২ ঘণ্টা আগে',
        img: tomatoBlightImg
      },
      {
        id: '102',
        title: 'আমন ধান (জমি ১)',
        risk: 'কম ঝুঁকি',
        riskType: 'low',
        disease: 'বাদামি দাগ (Bipolaris oryzae)',
        confidence: '৯৪.১% নিশ্চয়তা',
        time: '২ দিন আগে',
        img: amanPaddyImg
      }
    ],
    upcomingAction: 'আসন্ন কাজ',
    tomorrow: 'আগামীকাল',
    taskTitle: 'জমি ২-এর জন্য সার প্রয়োগ',
    taskDesc: 'পরামর্শ: সকাল ০৯:০০ টার আগে পটাশিয়াম নাইট্রেট ফোলিয়ার স্প্রে',
    speechSummary:
      'সুপ্রভাত রাজেশ। আজ আবহাওয়া ২৯ ডিগ্রি ও রৌদ্রোজ্জ্বল, আর্দ্রতা ৭৪ শতাংশ। ফসলের স্বাস্থ্য সূচক ৮৮। টমেটো প্লট বি-তে ট্রাইকোডার্মা ভিরিডি স্প্রে করুন।'
  }
};

const GAUGE_RADIUS = 38;
const GAUGE_CIRCUMFERENCE = 2 * Math.PI * GAUGE_RADIUS;
const HEALTH_SCORE = 88;

const DashboardOverviewPage = () => {
  const navigate = useNavigate();
  const outletCtx = useOutletContext();
  const lang = outletCtx?.lang || 'EN';
  const t = COPY[lang] || COPY.EN;

  const [taskDone, setTaskDone] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [barsReady, setBarsReady] = useState(false);
  const [toast, setToast] = useState(null);

  const ringRef = useRef(null);
  const toastTimerRef = useRef(null);

  const showToast = message => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    const barTimer = setTimeout(() => setBarsReady(true), 180);

    const ringEl = ringRef.current;
    if (ringEl) {
      const targetOffset = GAUGE_CIRCUMFERENCE * (1 - HEALTH_SCORE / 100);
      gsap.fromTo(
        ringEl,
        { strokeDashoffset: GAUGE_CIRCUMFERENCE },
        {
          strokeDashoffset: targetOffset,
          duration: 1.25,
          delay: 0.2,
          ease: 'power3.out'
        }
      );
    }

    return () => {
      clearTimeout(barTimer);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleVoiceReadout = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (speaking) {
        window.speechSynthesis.cancel();
        setSpeaking(false);
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(t.speechSummary);
      utterance.lang = lang === 'HI' ? 'hi-IN' : lang === 'BN' ? 'bn-IN' : 'en-IN';
      utterance.rate = 0.96;
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);
      setSpeaking(true);
      window.speechSynthesis.speak(utterance);
      showToast('Playing morning farm briefing...');
    } else {
      showToast('Voice advisory active for Nadia Field Station');
    }
  };

  const handleOrderRemedy = () => {
    showToast('Trichoderma Viride added to treatment request');
  };

  const handleToggleTask = () => {
    const next = !taskDone;
    setTaskDone(next);
    showToast(next ? 'Marked Fertilizer Application as completed' : 'Task marked as pending');
  };

  return (
    <div className="dash-stack">
      {/* 1. Greeting & Weather Summary */}
      <AnimatedContent trigger="mount" distance={16} duration={0.5} delay={0}>
        <section className="dash-top-strip" aria-label="Greeting and weather summary">
          <div className="dash-greeting-row">
            <div>
              <div className="dash-greeting-title" role="heading" aria-level={1}>
                <BlurText
                  key={lang}
                  text={t.greeting}
                  className="dash-greeting-blur"
                  trigger="load"
                  animateBy="words"
                  delay={60}
                  stepDuration={0.28}
                  blur={6}
                  distance={14}
                />
                <span aria-hidden="true">🌾</span>
              </div>
              <div className="dash-greeting-meta">
                <Calendar size={13} color="#0b6e3b" strokeWidth={2.1} />
                <span>{t.station}</span>
              </div>
            </div>

            <button
              type="button"
              className={`dash-voice-btn ${speaking ? 'speaking' : ''}`}
              onClick={handleVoiceReadout}
              aria-label="Listen to morning farm summary"
              title="Listen to morning summary"
            >
              <Volume2 size={18} strokeWidth={2.1} />
            </button>
          </div>

          <Link to="/dashboard/weather-alerts" className="dash-weather-card">
            <div className="dash-weather-left">
              <div className="dash-weather-icon">
                <Sun size={18} strokeWidth={2.2} />
              </div>
              <div>
                <div className="dash-weather-temp">{t.weatherMain}</div>
                <div className="dash-weather-sub">{t.weatherSub}</div>
              </div>
            </div>

            <span className="dash-humidity-pill">
              <Droplets size={13} color="#0b6e3b" strokeWidth={2.2} />
              <span>{t.humidity}</span>
            </span>
          </Link>
        </section>
      </AnimatedContent>

      {/* 2 & 3. Hero AI Scanner + 2x2 KPI Grid */}
      <div className="dash-hero-kpi-band">
        <AnimatedContent trigger="mount" distance={20} duration={0.55} delay={0.07} style={{ height: '100%' }}>
          <section className="dash-hero-card" aria-label="Instant crop disease scanner">
            <div className="dash-hero-glow" aria-hidden="true" />
            <div>
              <div className="dash-hero-top">
                <span className="dash-model-badge">
                  <Wand2 size={12} strokeWidth={2.3} />
                  <ShinyText
                    text={t.modelBadge}
                    color="#a7f3d0"
                    shineColor="#ffffff"
                    speed={2.4}
                    delay={1.2}
                  />
                </span>
                <span className="dash-accuracy-text">{t.accuracy}</span>
              </div>

              <h2 className="dash-hero-title">{t.heroTitle}</h2>
              <p className="dash-hero-desc">{t.heroDesc}</p>
            </div>

            <div className="dash-hero-actions">
              <Magnet padding={40} magnetStrength={4} maxOffset={5} style={{ flex: 1, display: 'block' }}>
                <Link to="/diagnosis/new" className="dash-scan-btn" style={{ width: '100%' }}>
                  <Camera size={18} strokeWidth={2.2} />
                  <span>{t.scanBtn}</span>
                </Link>
              </Magnet>

              <Link
                to="/diagnosis/capture"
                className="dash-upload-btn"
                aria-label="Upload leaf image from gallery"
                title="Upload leaf photo"
              >
                <FilePlus2 size={18} strokeWidth={2.1} />
              </Link>
            </div>
          </section>
        </AnimatedContent>

        <AnimatedContent trigger="mount" distance={20} duration={0.55} delay={0.14} style={{ height: '100%' }}>
          <section className="dash-kpi-grid" aria-label="Farm overview metrics">
            <SpotlightCard
              theme="light"
              spotlightColor="#10b981"
              intensity={0.14}
              spotlightSize={160}
              className="dash-kpi-card"
              onClick={() => navigate('/farm/crops')}
            >
              <div className="dash-kpi-top">
                <span className="dash-kpi-label">{t.totalCrops}</span>
                <span className="dash-kpi-icon green">
                  <Sprout size={15} strokeWidth={2.2} />
                </span>
              </div>
              <div className="dash-kpi-value-row">
                <span className="dash-kpi-value">
                  <CountUp to={4} trigger="load" duration={0.9} /> {t.activeSuffix}
                </span>
              </div>
              <div className="dash-kpi-sub" title={t.cropsList}>
                {t.cropsList}
              </div>
            </SpotlightCard>

            <SpotlightCard
              theme="light"
              spotlightColor="#10b981"
              intensity={0.14}
              spotlightSize={160}
              className="dash-kpi-card"
              onClick={() => navigate('/farm/fields')}
            >
              <div className="dash-kpi-top">
                <span className="dash-kpi-label">{t.farmArea}</span>
                <span className="dash-kpi-icon green">
                  <Scan size={15} strokeWidth={2.2} />
                </span>
              </div>
              <div className="dash-kpi-value-row">
                <span className="dash-kpi-value">
                  <CountUp to={4.5} decimals={1} trigger="load" duration={1} /> {t.acresSuffix}
                </span>
              </div>
              <div className="dash-kpi-sub">{t.fieldsMonitored}</div>
            </SpotlightCard>

            <SpotlightCard
              theme="light"
              spotlightColor="#10b981"
              intensity={0.14}
              spotlightSize={160}
              className="dash-kpi-card"
              onClick={() => navigate('/dashboard/crop-health')}
            >
              <div className="dash-kpi-top">
                <span className="dash-kpi-label">{t.healthyCrops}</span>
                <span className="dash-kpi-icon mint">
                  <CheckCircle2 size={15} strokeWidth={2.2} />
                </span>
              </div>
              <div className="dash-kpi-value-row">
                <span className="dash-kpi-value">
                  <CountUp to={92} suffix="%" trigger="load" duration={1.1} />
                </span>
                <span className="dash-kpi-delta">+2%</span>
              </div>
              <div className="dash-kpi-sub good">{t.optimalCond}</div>
            </SpotlightCard>

            <SpotlightCard
              theme="light"
              spotlightColor="#ef4444"
              intensity={0.12}
              spotlightSize={160}
              className="dash-kpi-card"
              onClick={() => navigate('/dashboard/weather-alerts')}
            >
              <div className="dash-kpi-top">
                <span className="dash-kpi-label">{t.activeAlerts}</span>
                <span className="dash-kpi-icon red">
                  <AlertTriangle size={15} strokeWidth={2.2} />
                </span>
              </div>
              <div className="dash-kpi-value-row">
                <span className="dash-kpi-value danger">
                  <CountUp to={1} trigger="load" duration={0.7} /> {t.alertSuffix}
                </span>
              </div>
              <div className="dash-kpi-sub">{t.blightPlot}</div>
            </SpotlightCard>
          </section>
        </AnimatedContent>
      </div>

      {/* 4-8. Responsive Bento Grid */}
      <div className="dash-bento-grid">
        {/* 4. Crop Health Index Card */}
        <AnimatedContent trigger="mount" distance={22} duration={0.55} delay={0.21} className="dash-bento-health">
          <section className="dash-card" aria-label="Crop health index">
            <div className="dash-health-header">
              <div>
                <h3 className="dash-card-title">{t.healthIndexTitle}</h3>
                <p className="dash-card-sub">{t.healthIndexSub}</p>
              </div>
              <span className="dash-good-badge">{t.statusGood}</span>
            </div>

            <div className="dash-health-body">
              <div className="dash-gauge-wrap">
                <svg width="92" height="92" viewBox="0 0 92 92" aria-hidden="true">
                  <circle
                    cx="46"
                    cy="46"
                    r={GAUGE_RADIUS}
                    fill="none"
                    stroke="#e3efe8"
                    strokeWidth="8.5"
                  />
                  <circle
                    ref={ringRef}
                    cx="46"
                    cy="46"
                    r={GAUGE_RADIUS}
                    fill="none"
                    stroke="#15803d"
                    strokeWidth="8.5"
                    strokeLinecap="round"
                    strokeDasharray={GAUGE_CIRCUMFERENCE}
                    strokeDashoffset={GAUGE_CIRCUMFERENCE}
                    transform="rotate(-90 46 46)"
                  />
                </svg>
                <div className="dash-gauge-center">
                  <span className="dash-gauge-score">
                    <CountUp to={HEALTH_SCORE} trigger="load" duration={1.2} />
                  </span>
                  <span className="dash-gauge-max">/ 100</span>
                </div>
              </div>

              <div className="dash-fields-list">
                {t.fields.map(field => (
                  <div className="dash-field-item" key={field.name}>
                    <div className="dash-field-meta">
                      <span className="dash-field-name">{field.name}</span>
                      <span className={`dash-field-pct ${field.warn ? 'warn' : ''}`}>{field.pct}%</span>
                    </div>
                    <div className="dash-progress-track">
                      <div
                        className={`dash-progress-fill ${field.warn ? 'warn' : ''}`}
                        style={{ width: barsReady ? `${field.pct}%` : '0%' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </AnimatedContent>

        {/* 5. Quick Actions */}
        <AnimatedContent trigger="mount" distance={22} duration={0.55} delay={0.27} className="dash-bento-actions">
          <section aria-label="Quick actions">
            <div className="dash-section-header" style={{ marginBottom: 10 }}>
              <h3 className="dash-section-title">{t.quickActions}</h3>
              <span className="dash-section-meta">{t.dailyOps}</span>
            </div>

            <div className="dash-actions-grid">
              <Link to="/diagnosis/new" className="dash-action-tile">
                <span className="dash-action-icon solid">
                  <ScanLine size={19} strokeWidth={2.2} />
                </span>
                <span className="dash-action-label">{t.actionNewDiag}</span>
              </Link>

              <Link to="/farm/fields" className="dash-action-tile">
                <span className="dash-action-icon soft">
                  <MapPinPlus size={19} strokeWidth={2.1} />
                </span>
                <span className="dash-action-label">{t.actionAddField}</span>
              </Link>

              <Link to="/farm/treatments" className="dash-action-tile">
                <span className="dash-action-icon soft">
                  <FlaskConical size={19} strokeWidth={2.1} />
                </span>
                <span className="dash-action-label">{t.actionLogRemedy}</span>
              </Link>

              <Link to="/learn/ask-expert" className="dash-action-tile">
                <span className="dash-action-icon bright">
                  <PhoneCall size={18} strokeWidth={2.2} />
                </span>
                <span className="dash-action-label">{t.actionKrishiCall}</span>
              </Link>
            </div>
          </section>
        </AnimatedContent>

        {/* 6. Agronomist Advisory Card */}
        <AnimatedContent trigger="mount" distance={24} duration={0.55} delay={0.32} className="dash-bento-advisory">
          <section className="dash-advisory-card" style={{ height: '100%' }} aria-label="Agronomist advisory">
            <div className="dash-advisory-top">
              <div className="dash-advisory-badge-row">
                <span className="dash-advisory-icon">
                  <Radio size={18} strokeWidth={2.2} />
                </span>
                <span className="dash-advisory-kicker">{t.advisoryKicker}</span>
              </div>
              <span className="dash-advisory-time">{t.updatedAgo}</span>
            </div>

            <h3 className="dash-advisory-title">{t.advisoryTitle}</h3>
            <p className="dash-advisory-body">
              {t.advisoryBodyLead}
              <strong>{t.advisoryBodyHighlight}</strong>
            </p>

            <div className="dash-remedy-box">
              <div className="dash-remedy-left">
                <span className="dash-remedy-icon">
                  <Leaf size={16} strokeWidth={2.2} />
                </span>
                <div>
                  <div className="dash-remedy-name">{t.remedyTitle}</div>
                  <div className="dash-remedy-sub">{t.remedySub}</div>
                </div>
              </div>

              <button type="button" className="dash-order-btn" onClick={handleOrderRemedy}>
                <span>{t.orderBtn}</span>
                <ArrowRight size={14} strokeWidth={2.3} />
              </button>
            </div>
          </section>
        </AnimatedContent>

        {/* 7. Recent Diagnosis */}
        <AnimatedContent trigger="mount" distance={24} duration={0.55} delay={0.37} className="dash-bento-diagnosis">
          <section aria-label="Recent diagnosis">
            <div className="dash-section-header" style={{ marginBottom: 10 }}>
              <h3 className="dash-section-title">{t.recentDiagnosis}</h3>
              <Link to="/farm/history" className="dash-view-all">
                <span>{t.viewAll}</span>
                <ChevronRight size={14} strokeWidth={2.4} />
              </Link>
            </div>

            <div className="dash-diagnosis-list">
              {t.diagnoses.map(item => (
                <Link key={item.id} to={`/diagnosis/result/${item.id}`} className="dash-diagnosis-card">
                  <img src={item.img} alt={item.title} className="dash-diag-thumb" />

                  <div className="dash-diag-info">
                    <div className="dash-diag-title-row">
                      <span className="dash-diag-title">{item.title}</span>
                      <span className={`dash-risk-pill ${item.riskType}`}>{item.risk}</span>
                    </div>
                    <div className="dash-diag-sub">{item.disease}</div>
                    <div className="dash-diag-meta">
                      <span className="dash-diag-conf">{item.confidence}</span>
                      <span className="dash-diag-time">• {item.time}</span>
                    </div>
                  </div>

                  <span className="dash-chevron-circle" aria-hidden="true">
                    <ChevronRight size={16} strokeWidth={2.4} />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </AnimatedContent>

        {/* 8. Upcoming Action */}
        <AnimatedContent trigger="mount" distance={24} duration={0.55} delay={0.42} className="dash-bento-upcoming">
          <section className="dash-card" style={{ height: '100%' }} aria-label="Upcoming action">
            <div className="dash-upcoming-header">
              <div className="dash-upcoming-title-wrap">
                <Bell size={16} color="#0b6e3b" strokeWidth={2.2} />
                <h3 className="dash-card-title">{t.upcomingAction}</h3>
              </div>
              <span className="dash-tomorrow-pill">{t.tomorrow}</span>
            </div>

            <div className="dash-task-box">
              <button
                type="button"
                className={`dash-task-checkbox ${taskDone ? 'checked' : ''}`}
                onClick={handleToggleTask}
                aria-pressed={taskDone}
                aria-label="Mark fertilizer application task complete"
              >
                {taskDone && <Check size={13} strokeWidth={3} />}
              </button>

              <div className="dash-task-text">
                <div className={`dash-task-title ${taskDone ? 'done' : ''}`}>{t.taskTitle}</div>
                <div className="dash-task-desc">{t.taskDesc}</div>
              </div>

              <Link
                to="/farm/reminders"
                className="dash-alarm-btn"
                aria-label="Manage farm reminders"
                title="Reminders"
              >
                <AlarmClock size={16} strokeWidth={2.1} />
              </Link>
            </div>
          </section>
        </AnimatedContent>
      </div>

      {toast && (
        <div className="dash-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
};

export default DashboardOverviewPage;
