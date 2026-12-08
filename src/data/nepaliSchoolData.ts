import { Language } from '../contexts/LanguageContext';
import {
  ACADEMIC_PROGRAMS,
  AcademicProgram,
  ACTIVITY_CATEGORIES,
  ActivityCategoryGroup,
  ALL_ACTIVITY_PHOTOS,
  ActivityPhoto,
  CAMPUS_IMAGES,
  CORE_VALUES,
  EDUCATION_PILLARS,
  EducationPillar,
  FACILITIES,
  FacilityItem,
  FAQS,
  FaqItem,
  GALLERY_ITEMS,
  GalleryItem,
  GLANCE_HIGHLIGHTS,
  GlanceHighlight,
  LEADERSHIP_STAFF,
  LeadershipStaffMember,
  LEARNING_FACILITIES,
  LearningFacilityItem,
  PAGE_META,
  PageId,
  PRINCIPAL_MESSAGE,
  SCHOOL_INFO,
  SEE_ACHIEVEMENTS,
  SeeAchievementItem,
  SUBJECT_AREAS,
  SubjectArea,
  TEACHER_PROFILES,
  TeacherProfile,
  TESTIMONIALS,
  TestimonialItem,
} from './schoolData';

const NE_SCHOOL_INFO: typeof SCHOOL_INFO = {
  name: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूल',
  shortName: 'शैलेश्वरी स्कूल',
  motto: 'प्रेरणा, हौसला र संस्कार सहितको शिक्षा',
  locationShort: 'धनगढी–५, कैलाली, नेपाल',
  locationFull: 'धनगढी उपमहानगरपालिका, वडा नं. ५, कैलाली, सुदूरपश्चिम प्रदेश, नेपाल',
  medium: 'अङ्ग्रेजी माध्यम शिक्षण',
  phonePlaceholder: '०९१-५२०४३१',
  secondaryPhonePlaceholder: '९८४८४७४०९७',
  emailPlaceholder: 'sebs524215@gmail.com',
  officeHours: 'आइतबार – शुक्रबार · बिहान ९:०० – दिउँसो ४:०० बजे',
  heroDescription:
    'धनगढी–५, कैलालीमा अवस्थित एक अनुशासित तथा आत्मीय शैक्षिक समुदाय, जो बलियो शैक्षिक आधार, नैतिक चरित्र र विद्यार्थीहरूको सर्वाङ्गीण विकासप्रति समर्पित छ।',
};

const NE_GLANCE_HIGHLIGHTS: GlanceHighlight[] = [
  {
    id: 'medium',
    label: 'शिक्षणको माध्यम',
    headline: 'अङ्ग्रेजी माध्यमको सिकाइ',
    detail: 'मुख्य विषयहरूमा स्पष्ट अवधारणात्मक शिक्षणसँगै नेपाली भाषामा पनि बलियो दक्षता।',
  },
  {
    id: 'campus',
    label: 'विद्यालयको स्थान',
    headline: 'धनगढी–५, कैलाली',
    detail: 'सुदूरपश्चिम प्रदेशभित्र सहज पहुँच भएको, शान्त र सुरक्षित शैक्षिक वातावरण।',
  },
  {
    id: 'guidance',
    label: 'विद्यार्थी हेरचाह',
    headline: 'शिक्षकहरूको निरन्तर मार्गदर्शन',
    detail: 'जिज्ञासा, नियमित अध्ययन बानी र अनुशासनलाई प्रोत्साहन गर्ने व्यवस्थित कक्षाकोठा मार्गदर्शन।',
  },
  {
    id: 'holistic',
    label: 'विद्यार्थी जीवन',
    headline: 'सन्तुलित अतिरिक्त क्रियाकलाप',
    detail: 'पाठ्यपुस्तकबाहेक खेलकुद, सांस्कृतिक कार्यक्रम, साहित्यिक गतिविधि र प्रयोगात्मक अभ्यास।',
  },
];

const NE_PRINCIPAL_MESSAGE: typeof PRINCIPAL_MESSAGE = {
  photoUrl: PRINCIPAL_MESSAGE.photoUrl,
  namePlaceholder: 'जगन्नाथ जोरा',
  designation: 'प्रधानाध्यापक · शैलेश्वरी इङ्लिस बोर्डिङ स्कूल',
  greeting: 'आदरणीय अभिभावकज्यूहरू, विद्यार्थी भाइबहिनीहरू तथा शुभेच्छुकज्यूहरूमा हार्दिक नमस्कार,',
  paragraphs: [
    'धनगढी–५, कैलालीस्थित शैलेश्वरी इङ्लिस बोर्डिङ स्कूलमा यहाँहरू सबैलाई स्वागत छ। शैक्षिक स्पष्टता सँगसँगै इमानदारिता, आदरभाव र संसारप्रतिको जिज्ञासा विकसित हुँदा नै शिक्षा सबैभन्दा सार्थक बन्दछ।',
    'हाम्रो दैनिक प्रयास एक शान्त, उत्साहजनक र अनुशासित विद्यालय वातावरण निर्माण गर्नु हो, जहाँ प्रत्येक विद्यार्थीले सार्थक प्रश्न सोध्न, नियमित अध्ययनको बानी बसाल्न र व्यक्तिगत प्रयास तथा सामाजिक उत्तरदायित्वप्रति गर्व गर्न सिकून्।',
    'हामी अभिभावक र शिक्षकबीचको घनिष्ठ सहकार्यलाई उच्च महत्व दिन्छौँ। आपसी समन्वयबाट प्रत्येक विद्यार्थीमा उज्ज्वल र अर्थपूर्ण भविष्यका लागि आवश्यक आत्मविश्वास, असल चरित्र र आधारभूत सीप विकास गर्न हामी निरन्तर प्रयत्नशील छौँ।',
  ],
  signatureLabel: 'जगन्नाथ जोरा · प्रधानाध्यापक, शैलेश्वरी इङ्लिस बोर्डिङ स्कूल',
};

const NE_ACADEMIC_PROGRAMS: AcademicProgram[] = [
  {
    id: 'early-childhood',
    stageCode: 'तह क',
    level: 'प्रारम्भिक बाल्यकाल तथा आधारभूत तह',
    educationalFocus:
      'साना बालबालिकाहरूलाई रमाइलो र आकर्षक सिकाइ अनुभवमार्फत आधारभूत ज्ञान, प्रारम्भिक सीप, सिर्जनशीलता, सञ्चार तथा सामाजिक विकाससँग परिचित गराउनु।',
    subjectsLabel: 'विषय तथा सिकाइ क्षेत्रहरू',
    subjects: [
      { number: 1, name: 'अङ्ग्रेजी (भाषा सीप)' },
      { number: 2, name: 'गणित (आधारभूत गणना)' },
      { number: 3, name: 'सामान्य ज्ञान' },
      { number: 4, name: 'स्थानीय पाठ्यक्रम' },
      { number: 5, name: 'कला, हस्तकला तथा सिर्जनात्मक क्रियाकलाप' },
      { number: 6, name: 'शारीरिक तथा सामाजिक विकास' },
    ],
    image: ACADEMIC_PROGRAMS[0].image,
    imageAlt: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलमा प्रारम्भिक बाल्यकाल तथा आधारभूत तहका विद्यार्थीहरू कक्षाकोठा गतिविधिमा सहभागी हुँदै',
  },
  {
    id: 'primary',
    stageCode: 'तह ख',
    level: 'प्राथमिक तह शिक्षा',
    educationalFocus:
      'आधारभूत साक्षरता, गणनात्मक सीप, सञ्चार क्षमता, वैज्ञानिक समझ, सामाजिक सचेतना तथा नैतिक मूल्यमान्यताहरूको विकास गर्नु।',
    subjectsLabel: 'विषयहरू',
    subjects: [
      { number: 1, name: 'नेपाली' },
      { number: 2, name: 'अङ्ग्रेजी' },
      { number: 3, name: 'गणित' },
      { number: 4, name: 'विज्ञान' },
      { number: 5, name: 'सामाजिक अध्ययन तथा मानव मूल्य शिक्षा (हाम्रो सेरोफेरो)' },
      { number: 6, name: 'स्थानीय पाठ्यक्रम' },
    ],
    image: ACADEMIC_PROGRAMS[1].image,
    imageAlt: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलमा प्राथमिक तहका विद्यार्थीहरू कक्षाकोठामा अध्ययन गर्दै',
  },
  {
    id: 'lower-secondary',
    stageCode: 'तह ग',
    level: 'आधारभूत तथा निम्न माध्यमिक तह',
    educationalFocus:
      'विद्यार्थीहरूको शैक्षिक ज्ञान, विश्लेषणात्मक सोच, व्यावहारिक सीप, सिर्जनशीलता, डिजिटल साक्षरता र समाजप्रतिको समझलाई अझ सुदृढ बनाउनु।',
    subjectsLabel: 'विषयहरू',
    subjects: [
      { number: 1, name: 'नेपाली' },
      { number: 2, name: 'अङ्ग्रेजी' },
      { number: 3, name: 'गणित' },
      { number: 4, name: 'विज्ञान' },
      { number: 5, name: 'सामाजिक अध्ययन तथा मानव मूल्य शिक्षा (हाम्रो सेरोफेरो)' },
      { number: 6, name: 'स्थानीय पाठ्यक्रम' },
      { number: 7, name: 'स्वास्थ्य, शारीरिक तथा सिर्जनात्मक कला' },
      { number: 8, name: 'कम्प्युटर (कक्षा ५–७)' },
    ],
    image: ACADEMIC_PROGRAMS[2].image,
    imageAlt: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलमा आधारभूत तथा निम्न माध्यमिक तहका विद्यार्थीहरू अध्ययन गर्दै',
  },
  {
    id: 'secondary',
    stageCode: 'तह घ',
    level: 'माध्यमिक तह शिक्षा',
    educationalFocus:
      'उच्च शैक्षिक ज्ञान, स्वतन्त्र चिन्तन, समस्या समाधान क्षमता र विषयगत दक्षतामार्फत विद्यार्थीहरूलाई उच्च शिक्षा र भविष्यका अवसरहरूका लागि तयार पार्नु।',
    subjectsLabel: 'विषयहरू',
    compulsorySubjects: [
      { number: 1, name: 'नेपाली' },
      { number: 2, name: 'अङ्ग्रेजी' },
      { number: 3, name: 'गणित' },
      { number: 4, name: 'विज्ञान' },
      { number: 5, name: 'सामाजिक अध्ययन तथा मानव मूल्य शिक्षा (हाम्रो सेरोफेरो)' },
    ],
    optionalSubjects: [
      { number: 6, name: 'ऐच्छिक गणित' },
      { number: 7, name: 'अर्थशास्त्र' },
      { number: 8, name: 'कम्प्युटर विज्ञान' },
    ],
    image: ACADEMIC_PROGRAMS[3].image,
    imageAlt: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलमा माध्यमिक तह शिक्षा',
  },
];

const NE_SUBJECT_AREAS: SubjectArea[] = [
  {
    code: '०१',
    title: 'अङ्ग्रेजी भाषा तथा साहित्य',
    description: 'व्याकरण, पठन बोध, सिर्जनात्मक अभिव्यक्ति र आत्मविश्वासपूर्ण मौखिक सञ्चार।',
  },
  {
    code: '०२',
    title: 'नेपाली भाषा तथा सांस्कृतिक सम्पदा',
    description: 'लेख्य र कथ्य नेपालीमा दक्षतासँगै स्थानीय र राष्ट्रिय साहित्यप्रतिको सम्मान।',
  },
  {
    code: '०३',
    title: 'गणित तथा तार्किक चिन्तन',
    description: 'चरणबद्ध समस्या समाधान, अङ्कगणितीय दक्षता, ज्यामिति र बीजगणितीय सोच।',
  },
  {
    code: '०४',
    title: 'विज्ञान तथा प्रयोगात्मक अन्वेषण',
    description: 'भौतिक, रसायन, जीव विज्ञान र वातावरण संरक्षणमा अवलोकनमा आधारित सिकाइ।',
  },
  {
    code: '०५',
    title: 'सामाजिक अध्ययन तथा नागरिक मूल्य',
    description: 'भूगोल, नेपाली इतिहास, सामुदायिक उत्तरदायित्व र नैतिक शिक्षाको गहिरो समझ।',
  },
  {
    code: '०६',
    title: 'कम्प्युटर तथा डिजिटल साक्षरता',
    description: 'जिम्मेवार कम्प्युटर प्रयोग, टाइपिङ, आधारभूत सफ्टवेयर सीप र सुरक्षित डिजिटल बानी।',
  },
];

const NE_TEACHER_PROFILES: TeacherProfile[] = [
  {
    id: 'faculty-01',
    namePlaceholder: 'शिक्षक प्रोफाइल ०१ (नाम अद्यावधिक हुन बाँकी)',
    initials: 'प्र१',
    designation: 'प्रधानाध्यापक / शैक्षिक नेतृत्व (नमुना)',
    department: 'Administration',
    subjectFocus: 'विद्यालय नेतृत्व तथा शैक्षिक सुपरिवेक्षण',
    introduction: 'शैक्षिक प्रशासन, पाठ्यक्रम अनुगमन र अभिभावक–विद्यालय समन्वयको प्रतिनिधित्व गर्ने नमुना प्रोफाइल।',
    qualificationPlaceholder: 'शैक्षिक योग्यता (अद्यावधिक गरिने)',
  },
  {
    id: 'faculty-02',
    namePlaceholder: 'शिक्षक प्रोफाइल ०२ (नाम अद्यावधिक हुन बाँकी)',
    initials: 'अ२',
    designation: 'अङ्ग्रेजी भाषा शिक्षक (नमुना)',
    department: 'Languages',
    subjectFocus: 'अङ्ग्रेजी व्याकरण, पठन तथा साहित्य',
    introduction: 'स्पष्ट लेखन, पठन बोध र आत्मविश्वासपूर्ण वाचनमा केन्द्रित अङ्ग्रेजी शिक्षणका लागि नमुना प्रोफाइल।',
    qualificationPlaceholder: 'शैक्षिक योग्यता (अद्यावधिक गरिने)',
  },
  {
    id: 'faculty-03',
    namePlaceholder: 'शिक्षक प्रोफाइल ०३ (नाम अद्यावधिक हुन बाँकी)',
    initials: 'ग३',
    designation: 'गणित शिक्षक (नमुना)',
    department: 'Mathematics & Science',
    subjectFocus: 'अनिवार्य तथा प्रयोगात्मक गणित',
    introduction: 'अवधारणात्मक स्पष्टता र समस्या समाधान अभ्यासमा जोड दिने व्यवस्थित गणित शिक्षणका लागि नमुना प्रोफाइल।',
    qualificationPlaceholder: 'शैक्षिक योग्यता (अद्यावधिक गरिने)',
  },
  {
    id: 'faculty-04',
    namePlaceholder: 'शिक्षक प्रोफाइल ०४ (नाम अद्यावधिक हुन बाँकी)',
    initials: 'वि४',
    designation: 'विज्ञान प्रयोगशाला शिक्षक (नमुना)',
    department: 'Mathematics & Science',
    subjectFocus: 'सामान्य विज्ञान तथा प्रयोगात्मक प्रदर्शन',
    introduction: 'प्रयोगात्मक विज्ञान शिक्षण र सुपरिवेक्षित प्रयोगशाला अभ्यासको प्रतिनिधित्व गर्ने नमुना प्रोफाइल।',
    qualificationPlaceholder: 'शैक्षिक योग्यता (अद्यावधिक गरिने)',
  },
  {
    id: 'faculty-05',
    namePlaceholder: 'शिक्षक प्रोफाइल ०५ (नाम अद्यावधिक हुन बाँकी)',
    initials: 'ने५',
    designation: 'नेपाली तथा सामाजिक अध्ययन शिक्षक (नमुना)',
    department: 'Languages',
    subjectFocus: 'नेपाली भाषा तथा नागरिक अध्ययन',
    introduction: 'नेपाली भाषा दक्षता, रचनात्मक लेखन र नागरिक सचेतनाप्रति समर्पित नमुना प्रोफाइल।',
    qualificationPlaceholder: 'शैक्षिक योग्यता (अद्यावधिक गरिने)',
  },
  {
    id: 'faculty-06',
    namePlaceholder: 'शिक्षक प्रोफाइल ०६ (नाम अद्यावधिक हुन बाँकी)',
    initials: 'क६',
    designation: 'कम्प्युटर अध्ययन प्रशिक्षक (नमुना)',
    department: 'Computer & Tech',
    subjectFocus: 'कम्प्युटर आधारभूत ज्ञान तथा डिजिटल प्रयोगशाला',
    introduction: 'प्रयोगात्मक कम्प्युटर अभ्यास, डिजिटल साक्षरता र सुरक्षित प्रविधि बानीमा सहयोग गर्ने नमुना प्रोफाइल।',
    qualificationPlaceholder: 'शैक्षिक योग्यता (अद्यावधिक गरिने)',
  },
  {
    id: 'faculty-07',
    namePlaceholder: 'शिक्षक प्रोफाइल ०७ (नाम अद्यावधिक हुन बाँकी)',
    initials: 'खे७',
    designation: 'शारीरिक शिक्षा तथा अतिरिक्त क्रियाकलाप संयोजक (नमुना)',
    department: 'Activities & Sports',
    subjectFocus: 'खेलकुद, सामूहिक खेल तथा सदनात्मक गतिविधि',
    introduction: 'शारीरिक तन्दुरुस्ती, खेल भावना, बिहानी प्रार्थना अनुशासन र सह–पाठ्यक्रम कार्यक्रममा मार्गदर्शन गर्ने नमुना प्रोफाइल।',
    qualificationPlaceholder: 'शैक्षिक योग्यता (अद्यावधिक गरिने)',
  },
];

const NE_LEADERSHIP_STAFF: LeadershipStaffMember[] = [
  {
    id: 'chairperson',
    name: 'Nirpa Odd',
    designation: 'अध्यक्ष',
    roleCategory: 'विद्यालय नेतृत्व',
    image: LEADERSHIP_STAFF[0].image,
    imageAlt: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलका अध्यक्ष Nirpa Odd',
  },
  {
    id: 'vice-principal',
    name: 'Bindu Jora',
    designation: 'सह–प्रधानाध्यापक',
    roleCategory: 'शैक्षिक नेतृत्व',
    image: LEADERSHIP_STAFF[1].image,
    imageAlt: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलका सह–प्रधानाध्यापक Bindu Jora',
  },
  {
    id: 'coordinator',
    name: 'Chandra Dev Joshi',
    designation: 'संयोजक',
    secondaryDesignation: 'गणित शिक्षक (कक्षा ९ र १०)',
    roleCategory: 'शैक्षिक समन्वय',
    image: LEADERSHIP_STAFF[2].image,
    imageAlt: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलका संयोजक तथा कक्षा ९ र १० का गणित शिक्षक Chandra Dev Joshi',
  },
  {
    id: 'accountant',
    name: 'Ramesh Chaudhary',
    designation: 'लेखापाल',
    roleCategory: 'प्रशासन तथा लेखा',
    image: LEADERSHIP_STAFF[3].image,
    imageAlt: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलका लेखापाल Ramesh Chaudhary',
  },
  {
    id: 'pre-primary-coordinator',
    name: 'Kabita Ale Magar',
    designation: 'पूर्व–प्राथमिक संयोजक',
    roleCategory: 'प्रारम्भिक बाल शिक्षा समन्वय',
    image: LEADERSHIP_STAFF[4].image,
    imageAlt: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलका पूर्व–प्राथमिक संयोजक Kabita Ale Magar',
  },
  {
    id: 'other-teachers',
    designation: 'अन्य शिक्षकहरू',
    roleCategory: 'शिक्षण संकाय',
    image: LEADERSHIP_STAFF[5].image,
    imageAlt: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलका अन्य शिक्षकहरू',
  },
];

const NE_SEE_ACHIEVEMENTS: SeeAchievementItem[] = [
  {
    id: 'see-2081-1st',
    batchTitle: '२०८१ एस.ई.ई. परीक्षा ब्याच – प्रथम',
    highestGpa: '3.85',
    image: SEE_ACHIEVEMENTS[0].image,
    imageAlt: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलको २०८१ एस.ई.ई. परीक्षा ब्याच – प्रथम',
  },
  {
    id: 'see-2081-2nd',
    batchTitle: '२०८१ एस.ई.ई. परीक्षा ब्याच – द्वितीय',
    highestGpa: '3.95',
    image: SEE_ACHIEVEMENTS[1].image,
    imageAlt: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलको २०८१ एस.ई.ई. परीक्षा ब्याच – द्वितीय',
  },
];

const NE_LEARNING_FACILITIES: LearningFacilityItem[] = [
  {
    id: 'computer-lab',
    title: 'कम्प्युटर प्रयोगशाला',
    subtitle: 'डिजिटल साक्षरता तथा प्रयोगात्मक कम्प्युटर ज्ञान',
    description:
      'हाम्रो कम्प्युटर प्रयोगशालाले विद्यार्थीहरूलाई कम्प्युटर ज्ञान, डिजिटल साक्षरता र अत्यावश्यक प्रविधि सीप विकास गर्ने अवसर प्रदान गर्दछ। यसले प्रयोगात्मक सिकाइलाई सहयोग गर्छ र शिक्षा तथा दैनिक जीवनमा कम्प्युटरको प्रयोगसँग विद्यार्थीहरूलाई परिचित गराउन मद्दत गर्दछ।',
    image: LEARNING_FACILITIES[0].image,
    imageAlt: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलको कम्प्युटर प्रयोगशालामा विद्यार्थीहरू कम्प्युटर सीप अभ्यास गर्दै',
  },
  {
    id: 'smart-classroom',
    title: 'स्मार्ट कक्षाकोठा',
    subtitle: 'अन्तरक्रियात्मक तथा रोचक शिक्षण सिकाइ',
    description:
      'हाम्रो स्मार्ट कक्षाकोठाले आकर्षक र अन्तरक्रियात्मक सिकाइ वातावरणलाई सहयोग गर्दछ। यसले विद्यार्थीहरूलाई कक्षाकोठाका गतिविधिमा सक्रिय रूपमा सहभागी हुन प्रोत्साहित गर्छ र आधुनिक कक्षाकोठा अनुभवमार्फत शिक्षण तथा सिकाइलाई अझ रोचक बनाउँछ।',
    image: LEARNING_FACILITIES[1].image,
    imageAlt: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलको स्मार्ट कक्षाकोठामा विद्यार्थीहरू सक्रिय रूपमा सहभागी हुँदै',
  },
  {
    id: 'science-lab',
    title: 'विज्ञान प्रयोगशाला',
    subtitle: 'प्रयोगात्मक अन्वेषण तथा अवलोकन',
    description:
      'हाम्रो विज्ञान प्रयोगशालाले विद्यार्थीहरूलाई प्रयोगात्मक सिकाइ र अवलोकनमार्फत वैज्ञानिक अवधारणाहरू बुझ्ने अवसर प्रदान गर्दछ। यसले प्रयोगात्मक गतिविधिहरूमार्फत जिज्ञासा, प्रयोग, वैज्ञानिक चिन्तन र सैद्धान्तिक ज्ञानको गहिरो समझ विकास गर्न सहयोग गर्दछ।',
    image: LEARNING_FACILITIES[2].image,
    imageAlt: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलको विज्ञान प्रयोगशालामा विद्यार्थीहरू प्रयोगात्मक अवलोकन गर्दै',
  },
];

const NE_FACILITIES: FacilityItem[] = [
  {
    id: 'computer-lab',
    name: 'कम्प्युटर प्रयोगशाला',
    category: 'डिजिटल साक्षरता',
    description: NE_LEARNING_FACILITIES[0].description,
    highlights: ['कम्प्युटर ज्ञान', 'डिजिटल साक्षरता', 'प्रयोगात्मक प्रविधि सीप'],
    image: FACILITIES[0].image,
  },
  {
    id: 'smart-classroom',
    name: 'स्मार्ट कक्षाकोठा',
    category: 'अन्तरक्रियात्मक सिकाइ',
    description: NE_LEARNING_FACILITIES[1].description,
    highlights: ['अन्तरक्रियात्मक सिकाइ', 'सक्रिय सहभागिता', 'आधुनिक कक्षाकोठा अनुभव'],
    image: FACILITIES[1].image,
  },
  {
    id: 'science-lab',
    name: 'विज्ञान प्रयोगशाला',
    category: 'प्रयोगात्मक अन्वेषण',
    description: NE_LEARNING_FACILITIES[2].description,
    highlights: ['प्रयोगात्मक अवलोकन', 'हातले सिक्ने अभ्यास', 'वैज्ञानिक सोच'],
    image: FACILITIES[2].image,
  },
  {
    id: 'classrooms',
    name: 'हावादार तथा उज्यालो कक्षाकोठा',
    category: 'सिकाइ कक्षहरू',
    description:
      'आरामदायी र हावादार कक्षाकोठाहरूले विद्यार्थीहरूलाई एकाग्रता, सहजता र प्रभावकारी कक्षाकोठा गतिविधिमा सहयोग पुर्‍याउने सुखद सिकाइ वातावरण प्रदान गर्दछन्।',
    highlights: ['सुखद सिकाइ वातावरण', 'एकाग्रतामा सहयोग', 'आरामदायी बसाइ व्यवस्था'],
    image: FACILITIES[3].image,
    imageAlt: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलको हावादार कक्षाकोठा',
  },
  {
    id: 'playground',
    name: 'खुला खेलमैदान',
    category: 'विद्यालय प्राङ्गण',
    description:
      'खुला खेलमैदानले विद्यार्थीहरूलाई शारीरिक गतिविधि, बाहिरी खेलकुद, मनोरञ्जन, सामूहिक कार्य र स्वस्थ सामाजिक सम्बन्ध विकास गर्ने पर्याप्त स्थान प्रदान गर्दछ।',
    highlights: ['शारीरिक गतिविधि र खेलकुद', 'मनोरञ्जन र सामूहिक भावना', 'स्वस्थ सामाजिक सम्बन्ध'],
    image: FACILITIES[4].image,
    imageAlt: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलको खुला खेलमैदान',
  },
  {
    id: 'sports',
    name: 'खेलकुद तथा एथलेटिक्स सुविधा',
    category: 'शारीरिक शिक्षा',
    description:
      'सामूहिक खेल, दौड अभ्यास तथा अन्तर–सदन प्रतियोगिताहरूका लागि समर्पित क्षेत्र, जसले सहकार्य र शारीरिक स्वास्थ्यलाई प्रोत्साहन गर्छ।',
    highlights: ['फुटबल तथा बाहिरी खेलहरू', 'दौड र फिटनेस अभ्यास', 'वार्षिक खेलकुद सप्ताह'],
    image: CAMPUS_IMAGES.sports,
    imageAlt:
      'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलको खेलकुद प्रतियोगितामा प्रथम, द्वितीय र तृतीय स्थानको पोडियममा उभिएका विद्यार्थीहरू',
    imageObjectPosition: 'object-[center_28%]',
  },
  {
    id: 'sanitation',
    name: 'स्वच्छ पिउने पानी र सरसफाइ',
    category: 'स्वास्थ्य तथा सरसफाइ',
    description:
      'विद्यालय समयमा विद्यार्थीहरूको स्वास्थ्य सुरक्षाका लागि शुद्ध पिउने पानीको व्यवस्था र नियमित सरसफाइ गरिने स्वच्छ शौचालय सुविधा।',
    highlights: ['शुद्ध पिउने पानी केन्द्र', 'छुट्टाछुट्टै स्वच्छ शौचालय', 'दैनिक विद्यालय सरसफाइ जाँच'],
    illustrationType: 'sanitation',
  },
  {
    id: 'assembly-stage',
    name: 'सांस्कृतिक तथा प्रार्थना प्राङ्गण',
    category: 'समुदाय र कला',
    description:
      'सांस्कृतिक कार्यक्रम, अभिभावक–शिक्षक भेटघाट, साहित्यिक प्रतियोगिता र वार्षिक उत्सवहरूका लागि बहुउपयोगी प्राङ्गण।',
    highlights: ['सांस्कृतिक मञ्च कार्यक्रम', 'विद्यार्थी प्रस्तुति', 'सामुदायिक भेला'],
    image: CAMPUS_IMAGES.cultural,
  },
];

const NE_ACTIVITY_CATEGORIES: ActivityCategoryGroup[] = [
  {
    id: 'annual-sports',
    filterKey: 'Annual Sports',
    title: 'वार्षिक खेलकुद',
    description:
      'रोमाञ्चक खेलकुद गतिविधि र प्रतियोगिताहरूमार्फत सामूहिक सहकार्य, शारीरिक तन्दुरुस्ती, अनुशासन र खेल भावनाको विकास।',
    photos: [
      {
        id: 'sports-01',
        categoryFilter: 'Annual Sports',
        categoryLabel: 'वार्षिक खेलकुद',
        title: 'वार्षिक खेलकुद · दौड तथा मैदानी गतिविधि',
        caption: 'व्यवस्थित विद्यालय खेलकुद तथा एथलेटिक्समा विद्यार्थीहरूको सहभागिता।',
        image: ACTIVITY_CATEGORIES[0].photos[0].image,
      },
      {
        id: 'sports-02',
        categoryFilter: 'Annual Sports',
        categoryLabel: 'वार्षिक खेलकुद',
        title: 'वार्षिक खेलकुद · सामूहिक भावना र खेल',
        caption: 'सहकार्य, निष्पक्ष खेल र सक्रिय विद्यार्थी सहभागिताको प्रवर्द्धन।',
        image: ACTIVITY_CATEGORIES[0].photos[1].image,
      },
      {
        id: 'sports-03',
        categoryFilter: 'Annual Sports',
        categoryLabel: 'वार्षिक खेलकुद',
        title: 'वार्षिक खेलकुद · अनुशासन र खेलकुद',
        caption: 'विद्यालयस्तरीय प्रतियोगिताहरूमा शारीरिक तन्दुरुस्ती र खेल भावना।',
        image: ACTIVITY_CATEGORIES[0].photos[2].image,
      },
      {
        id: 'sports-04',
        categoryFilter: 'Annual Sports',
        categoryLabel: 'वार्षिक खेलकुद',
        title: 'वार्षिक खेलकुद · विद्यालय खेलकुद गतिविधि',
        caption: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलमा खेलकुद गतिविधिहरू।',
        image: ACTIVITY_CATEGORIES[0].photos[3].image,
      },
      {
        id: 'sports-05',
        categoryFilter: 'Annual Sports',
        categoryLabel: 'वार्षिक खेलकुद',
        title: 'वार्षिक खेलकुद · विद्यार्थी खेलकुद सहभागिता',
        caption: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलमा खेलकुद गतिविधिहरू।',
        image: ACTIVITY_CATEGORIES[0].photos[4].image,
      },
    ],
  },
  {
    id: 'cultural-heritage',
    filterKey: 'Cultural Heritage & National Days',
    title: 'सांस्कृतिक सम्पदा तथा राष्ट्रिय दिवसहरू',
    description:
      'हाम्रो परम्परा, सांस्कृतिक विविधता, राष्ट्रिय पहिचान र महत्वपूर्ण अवसरहरू मनाउँदै विद्यार्थीहरूलाई सम्पदाको सम्मान र संरक्षण गर्न प्रोत्साहन।',
    photos: [
      {
        id: 'cultural-01',
        categoryFilter: 'Cultural Heritage & National Days',
        categoryLabel: 'सांस्कृतिक सम्पदा तथा राष्ट्रिय दिवसहरू',
        title: 'सांस्कृतिक सम्पदा · परम्परागत उत्सव',
        caption: 'विद्यालयमा स्थानीय परम्परा र सांस्कृतिक विविधताको सम्मान।',
        image: ACTIVITY_CATEGORIES[1].photos[0].image,
      },
      {
        id: 'cultural-02',
        categoryFilter: 'Cultural Heritage & National Days',
        categoryLabel: 'सांस्कृतिक सम्पदा तथा राष्ट्रिय दिवसहरू',
        title: 'राष्ट्रिय दिवस · विद्यार्थी सांस्कृतिक कार्यक्रम',
        caption: 'राष्ट्रिय पहिचान र साझा सांस्कृतिक मूल्यहरूको सम्मान।',
        image: ACTIVITY_CATEGORIES[1].photos[1].image,
      },
    ],
  },
  {
    id: 'field-visits',
    filterKey: 'Field Visits',
    title: 'शैक्षिक अवलोकन भ्रमण',
    description:
      'शैक्षिक भ्रमण, व्यावहारिक अन्वेषण र वास्तविक जीवनका अनुभवमार्फत कक्षाकोठाको पर्खालबाहिर सिकाइ विस्तार।',
    photos: [
      {
        id: 'field-01',
        categoryFilter: 'Field Visits',
        categoryLabel: 'शैक्षिक अवलोकन भ्रमण',
        title: 'शैक्षिक भ्रमण · बाह्य शैक्षिक अन्वेषण',
        caption: 'कक्षाकोठाको ज्ञानलाई वास्तविक अवलोकनसँग जोड्दै।',
        image: ACTIVITY_CATEGORIES[2].photos[0].image,
      },
      {
        id: 'field-02',
        categoryFilter: 'Field Visits',
        categoryLabel: 'शैक्षिक अवलोकन भ्रमण',
        title: 'शैक्षिक भ्रमण · प्रयोगात्मक विद्यार्थी सिकाइ',
        caption: 'कक्षाकोठाबाहिर निर्देशित शैक्षिक अवलोकन यात्रा।',
        image: ACTIVITY_CATEGORIES[2].photos[1].image,
      },
    ],
  },
  {
    id: 'reading-learning',
    filterKey: 'Reading Week & Classroom Learning',
    title: 'पठन सप्ताह तथा कक्षाकोठा सिकाइ प्रदर्शनी',
    description:
      'पठन बानी, ज्ञान आदानप्रदान, कक्षाकोठा संलग्नता, सिर्जनशीलता र अन्तरक्रियात्मक सिकाइ अनुभवको प्रवर्द्धन।',
    photos: [
      {
        id: 'reading-01',
        categoryFilter: 'Reading Week & Classroom Learning',
        categoryLabel: 'पठन सप्ताह तथा कक्षाकोठा सिकाइ',
        title: 'पठन सप्ताह · कक्षाकोठा संलग्नता',
        caption: 'पठन बानी र अन्तरक्रियात्मक विद्यार्थी सिकाइको प्रोत्साहन।',
        image: ACTIVITY_CATEGORIES[3].photos[0].image,
      },
      {
        id: 'reading-02',
        categoryFilter: 'Reading Week & Classroom Learning',
        categoryLabel: 'पठन सप्ताह तथा कक्षाकोठा सिकाइ',
        title: 'कक्षाकोठा प्रदर्शनी · ज्ञान आदानप्रदान',
        caption: 'सिर्जनात्मक कक्षा सहभागिता र सामूहिक अध्ययन।',
        image: ACTIVITY_CATEGORIES[3].photos[1].image,
      },
    ],
  },
];

const NE_ALL_ACTIVITY_PHOTOS: ActivityPhoto[] = NE_ACTIVITY_CATEGORIES.flatMap(
  (group) => group.photos
);

const NE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'सुनिता थापा',
    category: 'Parent',
    quote:
      'अभिभावकका रूपमा हामी शैलेश्वरी इङ्लिस बोर्डिङ स्कूलप्रति अत्यन्त खुशी र सन्तुष्ट छौँ। यहाँको गुणस्तरीय शिक्षा, अनुशासित वातावरण र समर्पित शिक्षकहरूको हामी उच्च प्रशंसा गर्दछौँ। विद्यालयको निरन्तर सफलता र उज्ज्वल भविष्यको कामना गर्दछौँ।',
  },
  {
    id: 'test-2',
    name: 'रमेश जोशी',
    category: 'Parent',
    quote:
      'हाम्रा बालबालिकाहरूलाई ज्ञान, अनुशासन र असल संस्कारले सिँगार्नुभएकोमा हामी शैलेश्वरी इङ्लिस बोर्डिङ स्कूलप्रति आभारी छौँ। विद्यालयको प्रयास र समर्पणको हामी हृदयदेखि नै कदर गर्दछौँ।',
  },
  {
    id: 'test-3',
    name: 'टंक शर्मा',
    category: 'Student',
    quote:
      'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलको विद्यार्थी हुन पाउँदा मलाई गर्व लाग्छ। सहयोगी शिक्षकहरू, मैत्रीपूर्ण वातावरण र गुणस्तरीय शिक्षाले सिकाइलाई रमाइलो र अर्थपूर्ण बनाएको छ।',
  },
];

const NE_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-09',
    title: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूल भवन',
    category: 'School Building',
    caption: 'धनगढी–५, कैलालीस्थित आधिकारिक विद्यालय भवन र प्राङ्गण।',
    image: GALLERY_ITEMS[0].image,
  },
  {
    id: 'gal-01',
    title: 'विद्यालय जीवन र गतिविधि',
    category: 'School Moments',
    caption: 'आधिकारिक विद्यालय तस्वीर · शैलेश्वरी इङ्लिस बोर्डिङ स्कूल।',
    image: GALLERY_ITEMS[1].image,
  },
  {
    id: 'gal-02',
    title: 'विद्यालय जीवन र गतिविधि',
    category: 'School Moments',
    caption: 'आधिकारिक विद्यालय तस्वीर · शैलेश्वरी इङ्लिस बोर्डिङ स्कूल।',
    image: GALLERY_ITEMS[2].image,
  },
  {
    id: 'gal-03',
    title: 'विद्यालय जीवन र गतिविधि',
    category: 'School Moments',
    caption: 'आधिकारिक विद्यालय तस्वीर · शैलेश्वरी इङ्लिस बोर्डिङ स्कूल।',
    image: GALLERY_ITEMS[3].image,
  },
  {
    id: 'gal-04',
    title: 'विद्यालय जीवन र गतिविधि',
    category: 'School Moments',
    caption: 'आधिकारिक विद्यालय तस्वीर · शैलेश्वरी इङ्लिस बोर्डिङ स्कूल।',
    image: GALLERY_ITEMS[4].image,
  },
  {
    id: 'gal-05',
    title: 'विद्यालय जीवन र गतिविधि',
    category: 'School Moments',
    caption: 'आधिकारिक विद्यालय तस्वीर · शैलेश्वरी इङ्लिस बोर्डिङ स्कूल।',
    image: GALLERY_ITEMS[5].image,
  },
  {
    id: 'gal-06',
    title: 'विद्यालय जीवन र गतिविधि',
    category: 'School Moments',
    caption: 'आधिकारिक विद्यालय तस्वीर · शैलेश्वरी इङ्लिस बोर्डिङ स्कूल।',
    image: GALLERY_ITEMS[6].image,
  },
  {
    id: 'gal-07',
    title: 'विद्यालय जीवन र गतिविधि',
    category: 'School Moments',
    caption: 'आधिकारिक विद्यालय तस्वीर · शैलेश्वरी इङ्लिस बोर्डिङ स्कूल।',
    image: GALLERY_ITEMS[7].image,
  },
  {
    id: 'gal-08',
    title: 'विद्यालय जीवन र गतिविधि',
    category: 'School Moments',
    caption: 'आधिकारिक विद्यालय तस्वीर · शैलेश्वरी इङ्लिस बोर्डिङ स्कूल।',
    image: GALLERY_ITEMS[8].image,
  },
  {
    id: 'gal-10',
    title: 'विद्यालय जीवन र गतिविधि',
    category: 'School Moments',
    caption: 'आधिकारिक विद्यालय तस्वीर · शैलेश्वरी इङ्लिस बोर्डिङ स्कूल।',
    image: GALLERY_ITEMS[9].image,
  },
  {
    id: 'gal-11',
    title: 'विद्यालय जीवन र गतिविधि',
    category: 'School Moments',
    caption: 'आधिकारिक विद्यालय तस्वीर · शैलेश्वरी इङ्लिस बोर्डिङ स्कूल।',
    image: GALLERY_ITEMS[10].image,
  },
  {
    id: 'gal-12',
    title: 'विद्यालय जीवन र गतिविधि',
    category: 'School Moments',
    caption: 'आधिकारिक विद्यालय तस्वीर · शैलेश्वरी इङ्लिस बोर्डिङ स्कूल।',
    image: GALLERY_ITEMS[11].image,
  },
  {
    id: 'gal-13',
    title: 'विद्यालय जीवन र गतिविधि',
    category: 'School Moments',
    caption: 'आधिकारिक विद्यालय तस्वीर · शैलेश्वरी इङ्लिस बोर्डिङ स्कूल।',
    image: GALLERY_ITEMS[12].image,
  },
  {
    id: 'gal-14',
    title: 'विद्यालय जीवन र गतिविधि',
    category: 'School Moments',
    caption: 'आधिकारिक विद्यालय तस्वीर · शैलेश्वरी इङ्लिस बोर्डिङ स्कूल।',
    image: GALLERY_ITEMS[13].image,
  },
  {
    id: 'gal-15',
    title: 'विद्यालय जीवन र गतिविधि',
    category: 'School Moments',
    caption: 'आधिकारिक विद्यालय तस्वीर · शैलेश्वरी इङ्लिस बोर्डिङ स्कूल।',
    image: GALLERY_ITEMS[14].image,
  },
  {
    id: 'gal-16',
    title: 'विद्यालय जीवन र गतिविधि',
    category: 'School Moments',
    caption: 'आधिकारिक विद्यालय तस्वीर · शैलेश्वरी इङ्लिस बोर्डिङ स्कूल।',
    image: GALLERY_ITEMS[15].image,
  },
];

const NE_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूल कहाँ अवस्थित छ?',
    answer:
      'यो विद्यालय सुदूरपश्चिम प्रदेशको कैलाली जिल्ला, धनगढी उपमहानगरपालिका–५ मा अवस्थित छ। अभिभावक तथा आगन्तुकहरू विद्यालय अवलोकन र प्रत्यक्ष परामर्शका लागि आइतबारदेखि शुक्रबारसम्म कार्यालय समयमा विद्यालय कार्यालयमा आउन सक्नुहुन्छ।',
  },
  {
    id: 'faq-2',
    question: 'यहाँको शिक्षण माध्यम कुन हो?',
    answer:
      'मुख्य शैक्षिक विषयहरू अङ्ग्रेजी माध्यममा पढाइन्छन् भने दुवै भाषामा बलियो दक्षता सुनिश्चित गर्न नेपाली भाषाको पनि विशेष र समर्पित शिक्षण गरिन्छ।',
  },
  {
    id: 'faq-3',
    question: 'कक्षा उपलब्धता र भर्नासम्बन्धी जानकारी कसरी लिन सकिन्छ?',
    answer:
      'प्रत्येक शैक्षिक सत्रअनुसार कक्षागत सिट उपलब्धता र शैक्षिक तालिका अद्यावधिक हुने भएकाले अभिभावकहरूलाई फोन, इमेल वा धनगढी–५ स्थित विद्यालय कार्यालयमा प्रत्यक्ष सम्पर्क गर्न अनुरोध गरिन्छ।',
  },
  {
    id: 'faq-4',
    question: 'पढाइसँगै कस्ता अतिरिक्त क्रियाकलापहरू सञ्चालन गरिन्छन्?',
    answer:
      'विद्यार्थीहरूले शैक्षिक पात्रोअनुसार सञ्चालन हुने अन्तर–सदन खेलकुद, सांस्कृतिक कार्यक्रम, हाजिरीजवाफ, वादविवाद, विज्ञान प्रदर्शनी र शैक्षिक अवलोकन भ्रमणहरूमा सहभागिता जनाउँछन्।',
  },
  {
    id: 'faq-5',
    question: 'के अभिभावकहरूले भर्नाअघि विद्यालय अवलोकन गर्न पाउँछन्?',
    answer:
      'अवश्य। भावी अभिभावक तथा संरक्षकहरूलाई आइतबारदेखि शुक्रबारसम्मको कार्यालय समयमा विद्यालय भ्रमण गरी कक्षाकोठा, प्रयोगशाला सुविधा र शैक्षिक प्रशासनसँग भेटघाट गर्न हार्दिक स्वागत छ।',
  },
];

const NE_CORE_VALUES: typeof CORE_VALUES = [
  {
    number: '०१',
    title: 'शैक्षिक स्पष्टता',
    description: 'घोकन्ते सिकाइभन्दा माथि उठेर चरणबद्ध रूपमा धैर्यतापूर्वक बुझिने अवधारणात्मक ज्ञान।',
  },
  {
    number: '०२',
    title: 'चरित्र र सम्मान',
    description: 'इमानदारिता, आत्म–अनुशासन, सहपाठीहरूप्रति सद्भाव र शिक्षक तथा अभिभावकप्रतिको आदर।',
  },
  {
    number: '०३',
    title: 'जिज्ञासा र अन्वेषण',
    description: 'कक्षाकोठा र प्रयोगशालाहरूमा सार्थक प्रश्न सोध्न विद्यार्थीहरूलाई निरन्तर प्रोत्साहन।',
  },
  {
    number: '०४',
    title: 'समुदायसँगको सम्बन्ध',
    description: 'कैलाली र नेपालको मूल्यमान्यता र संस्कृतिमा आधारित आत्मविश्वासी विद्यार्थीको निर्माण।',
  },
];

const NE_EDUCATION_PILLARS: EducationPillar[] = [
  {
    id: 'learning-to-do',
    number: '०१',
    title: 'गर्न सिक्नु (Learning to Do)',
    paragraphs: [
      'परिवर्तनशील कार्यसंसारमा व्यक्तिले विभिन्न किसिमका सीप र क्षमता विकास गर्नु आवश्यक हुन्छ। गर्न सिक्नु भन्नाले व्यावसायिक तालिम मात्र नभई व्यावहारिक ज्ञान, सामूहिक कार्य, सञ्चार, समस्या समाधान र सामाजिक दक्षता विकास गर्नु पनि हो, जसले पेशागत र दैनिक जीवनका चुनौतीहरू सामना गर्न मद्दत गर्दछ।',
    ],
  },
  {
    id: 'learning-to-live-together',
    number: '०२',
    title: 'मिलेर बस्न सिक्नु (Learning to Live Together)',
    paragraphs: [
      'शान्तिपूर्वक सँगै बस्नका लागि आत्म–सचेतना, पारस्परिक सम्मान, समझदारी र अरूप्रतिको कदर आवश्यक पर्दछ। शिक्षामार्फत व्यक्तिले मानिसहरूबीचका समानता र भिन्नता दुवैलाई पहिचान गरी सम्मान गर्न सिक्छ।',
      'सांस्कृतिक गतिविधि, खेलकुद, सामूहिक कार्य र साझा लक्ष्यमा सहभागिताले जात, धर्म, आर्थिक भिन्नता र पूर्वाग्रहका पर्खालहरू हटाउन मद्दत गर्दछ। यसले सहकार्य, सहिष्णुता, मित्रता र शान्तिपूर्ण सहअस्तित्वलाई प्रोत्साहन गर्दछ।',
    ],
  },
  {
    id: 'learning-to-know',
    number: '०३',
    title: 'जान्न सिक्नु (Learning to Know)',
    paragraphs: [
      'जान्न सिक्नु भन्नाले जीवनभर ज्ञान बुझ्ने, खोज्ने र आर्जन गर्ने क्षमता विकास गर्नु हो। बालबालिकाहरूले चिन्तन, स्मरणशक्ति, एकाग्रता, जिज्ञासा र समालोचनात्मक तर्कजस्ता अत्यावश्यक बौद्धिक क्षमता विकास गर्नुपर्दछ।',
      'यी क्षमताहरूले स्वतन्त्र सिकाइको आधार तयार गर्दछन् र जीवनभर नयाँ जानकारी तथा बदलिँदो परिस्थितिमा अनुकूलन हुन सहयोग गर्दछन्।',
    ],
  },
  {
    id: 'learning-to-be',
    number: '०४',
    title: 'बन्न सिक्नु (Learning to Be)',
    paragraphs: [
      'बन्न सिक्नुले प्रत्येक व्यक्तिको पूर्ण विकासमा ध्यान केन्द्रित गर्दछ। विचारको स्वतन्त्रता, कल्पनाशक्ति, सिर्जनशीलता र आत्म–अभिव्यक्तिमार्फत बालबालिकाहरूलाई आफ्नो क्षमता पहिचान र विकास गर्न प्रोत्साहित गरिनुपर्दछ।',
      'शिक्षाले प्रत्येक विद्यार्थीमा आत्मविश्वास, आत्मनिर्भरता, सही निर्णय क्षमता, व्यक्तिगत जिम्मेवारी र समाजमा सार्थक योगदान पुर्‍याउने सामर्थ्य विकास गर्न सहयोग गर्नुपर्दछ।',
    ],
  },
];

const NE_PAGE_META: Record<PageId, { title: string; description: string }> = {
  home: {
    title: 'शैलेश्वरी इङ्लिस बोर्डिङ स्कूल | धनगढी–५, कैलाली, नेपाल',
    description:
      'धनगढी–५, कैलाली, सुदूरपश्चिम प्रदेश, नेपालमा अवस्थित शैलेश्वरी इङ्लिस बोर्डिङ स्कूल — प्रेरणा, हौसला र संस्कार सहितको शिक्षा।',
  },
  about: {
    title: 'हाम्रो बारेमा | शैलेश्वरी इङ्लिस बोर्डिङ स्कूल',
    description:
      'धनगढी–५, कैलालीस्थित शैलेश्वरी इङ्लिस बोर्डिङ स्कूलको दृष्टिकोण, लक्ष्य, शैक्षिक दर्शन, आधारभूत मूल्यमान्यता र प्रधानाध्यापकको सन्देशबारे जान्नुहोस्।',
  },
  academics: {
    title: 'शैक्षिक कार्यक्रम | शैलेश्वरी इङ्लिस बोर्डिङ स्कूल',
    description:
      'शैलेश्वरी इङ्लिस बोर्डिङ स्कूलका शैक्षिक तहहरू, मुख्य विषयहरू, शिक्षण विधि र विद्यार्थी विकास कार्यक्रमहरूबारे जानकारी लिनुहोस्।',
  },
  teachers: {
    title: 'हाम्रा शिक्षकहरू | शैलेश्वरी इङ्लिस बोर्डिङ स्कूल',
    description:
      'धनगढी–५, कैलालीस्थित शैलेश्वरी इङ्लिस बोर्डिङ स्कूलका शिक्षक तथा शैक्षिक नेतृत्व र विभागगत विवरण हेर्नुहोस्।',
  },
  facilities: {
    title: 'सुविधाहरू | शैलेश्वरी इङ्लिस बोर्डिङ स्कूल',
    description:
      'कक्षाकोठा, विज्ञान र कम्प्युटर प्रयोगशाला, खेलमैदान, खेलकुद सुविधा र सुरक्षित विद्यालय वातावरणबारे जान्नुहोस्।',
  },
  events: {
    title: 'कार्यक्रम तथा गतिविधिहरू | शैलेश्वरी इङ्लिस बोर्डिङ स्कूल',
    description:
      'विद्यार्थी गतिविधि, खेलकुद प्रतियोगिता, सांस्कृतिक कार्यक्रम, प्रदर्शनी र शैक्षिक अवलोकन भ्रमणहरू हेर्नुहोस्।',
  },
  gallery: {
    title: 'तस्वीर ग्यालरी | शैलेश्वरी इङ्लिस बोर्डिङ स्कूल',
    description:
      'कक्षाकोठा, प्रयोगशाला, खेलकुद र सांस्कृतिक गतिविधिहरू समेटिएका विद्यालयका तस्वीरहरू अवलोकन गर्नुहोस्।',
  },
  contact: {
    title: 'सम्पर्क | शैलेश्वरी इङ्लिस बोर्डिङ स्कूल',
    description:
      'विद्यालय भ्रमण र सोधपुछका लागि धनगढी–५, कैलाली, सुदूरपश्चिम प्रदेश, नेपालस्थित शैलेश्वरी इङ्लिस बोर्डिङ स्कूलमा सम्पर्क गर्नुहोस्।',
  },
};

export function getSchoolData(language: Language) {
  if (language === 'en') {
    return {
      schoolInfo: SCHOOL_INFO,
      glanceHighlights: GLANCE_HIGHLIGHTS,
      principalMessage: PRINCIPAL_MESSAGE,
      academicPrograms: ACADEMIC_PROGRAMS,
      subjectAreas: SUBJECT_AREAS,
      teacherProfiles: TEACHER_PROFILES,
      leadershipStaff: LEADERSHIP_STAFF,
      seeAchievements: SEE_ACHIEVEMENTS,
      learningFacilities: LEARNING_FACILITIES,
      facilities: FACILITIES,
      activityCategories: ACTIVITY_CATEGORIES,
      allActivityPhotos: ALL_ACTIVITY_PHOTOS,
      testimonials: TESTIMONIALS,
      galleryItems: GALLERY_ITEMS,
      faqs: FAQS,
      coreValues: CORE_VALUES,
      educationPillars: EDUCATION_PILLARS,
      pageMeta: PAGE_META,
    };
  }

  return {
    schoolInfo: NE_SCHOOL_INFO,
    glanceHighlights: NE_GLANCE_HIGHLIGHTS,
    principalMessage: NE_PRINCIPAL_MESSAGE,
    academicPrograms: NE_ACADEMIC_PROGRAMS,
    subjectAreas: NE_SUBJECT_AREAS,
    teacherProfiles: NE_TEACHER_PROFILES,
    leadershipStaff: NE_LEADERSHIP_STAFF,
    seeAchievements: NE_SEE_ACHIEVEMENTS,
    learningFacilities: NE_LEARNING_FACILITIES,
    facilities: NE_FACILITIES,
    activityCategories: NE_ACTIVITY_CATEGORIES,
    allActivityPhotos: NE_ALL_ACTIVITY_PHOTOS,
    testimonials: NE_TESTIMONIALS,
    galleryItems: NE_GALLERY_ITEMS,
    faqs: NE_FAQS,
    coreValues: NE_CORE_VALUES,
    educationPillars: NE_EDUCATION_PILLARS,
    pageMeta: NE_PAGE_META,
  };
}
