import lifestyleCert from "@/assets/lifestyle-medicine-certificate.jpg";
import liverTrainingCert from "@/assets/liver-hospital-training-certificate.jpg";
import liverCertSet from "@/assets/liver-hospital-certificates-set.jpg";

export const PROFILE_NAME = "Dr. Abeer Zain";
export const INSTAGRAM_HANDLE = "dietitian_abeeer";
export const ABOUT_DESCRIPTION =
  "I'm Abeer Zain, a clinical dietitian and a graduate of Mansoura University, where I graduated with honors. I completed hands-on training in the nutrition departments at Damietta Specialized Hospital and the Egyptian Liver Institute and Hospital in Sherbin. For over two years, I have been supporting clients online, creating personalized nutrition plans based on each person's calorie and nutrient needs, and guiding them step by step until they reach their goals.";
/** Opens a direct-message chat with the Instagram account. */
export const INSTAGRAM_DM_URL = `https://ig.me/m/${INSTAGRAM_HANDLE}`;
export const INSTAGRAM_PROFILE_URL =
  "https://www.instagram.com/dietitian_abeeer?srtk=dzlqdndpMXdoeTcx&utm_source=qr";
export const LINKEDIN_URL = "https://www.linkedin.com/in/abeer-zain-1a4945396";

export const stats = [
  { value: "150", suffix: "ساعة", label: "تدريب إكلينيكي معتمد" },
  { value: "+2", suffix: "سنين", label: "خبرة في المتابعة أونلاين" },
  { value: "5.5", suffix: "CME", label: "ساعات تعليم طبي مستمر" },
  { value: "2", suffix: "مستشفى", label: "تدريب في أقسام التغذية" },
];

export const journey = [
  {
    year: "2024",
    title: "مستشفى دمياط التخصصي",
    place: "قسم التغذية العلاجية",
    text: "تدريب عملي لمدة ٣–٤ أسابيع على التقييم الغذائي وتصميم الأنظمة العلاجية ومتابعة المرضى.",
  },
  {
    year: "2025",
    title: "معهد ومستشفى الكبد المصري — شربين",
    place: "قسم التغذية · 150 ساعة تدريبية",
    text: "تدريب على نظم التغذية العلاجية لمرضى الكبد، مع شهادة تقدير للتميّز العلمي والأخلاقي.",
  },
  {
    year: "2025",
    title: "Lifestyle Medicine & Food as Medicine",
    place: "American College of Lifestyle Medicine · Rush University",
    text: "إتمام برنامج «الطب بنمط الحياة والغذاء كدواء» بـ 5.5 ساعة CME معتمدة — سبتمبر 2025.",
  },
  {
    year: "2026",
    title: "التخرج من جامعة المنصورة",
    place: "بكالوريوس التغذية العلاجية",
    text: "تخرّجت بتقدير امتياز مع مرتبة الشرف.",
  },
];

export const services = [
  {
    title: "استشارة أونلاين",
    text: "استشارة تغذية متخصصة وأنت في مكانك، بخصوصية وراحة تامة.",
    icon: "video",
  },
  {
    title: "نظام غذائي مخصص",
    text: "خطة معمولة على مقاسك: أكلك، ذوقك، روتينك وهدفك.",
    icon: "clipboard",
  },
  {
    title: "حساب السعرات والماكروز",
    text: "حسابات دقيقة لاحتياجك من السعرات والبروتين والكارب والدهون.",
    icon: "calculator",
  },
  {
    title: "تغذية علاجية",
    text: "أنظمة مدروسة للحالات الصحية المختلفة، مبنية على أساس علمي.",
    icon: "stethoscope",
  },
  {
    title: "متابعة دورية",
    text: "متابعة مستمرة وتعديل الخطة حسب تقدّمك لحد ما توصل لهدفك.",
    icon: "trending",
  },
  {
    title: "توعية غذائية",
    text: "نصايح بسيطة ومفهومة تخليك تفهم جسمك وتختار أكلك صح.",
    icon: "lightbulb",
  },
] as const;

export const skills = [
  "Nutrition Assessment",
  "Therapeutic Nutrition",
  "Individualized Diet Planning",
  "Calorie & Macro Calculation",
  "Anthropometric Assessment",
  "Dietary Analysis",
  "Nutrition Counseling",
  "Client Follow-up",
  "Progress Monitoring",
  "Nutrition Education",
  "Patient-Centered Care",
  "Clinical Communication",
];

export const certificates = [
  {
    title: "Lifestyle Medicine & Food as Medicine",
    subtitle: "American College of Lifestyle Medicine · Rush University Medical Center",
    meta: "5.5 CME Credits · سبتمبر 2025",
    image: lifestyleCert,
  },
  {
    title: "شهادة تدريب التغذية العلاجية",
    subtitle: "جمعية رعاية مرضى الكبد · مستشفى الكبد المصري",
    meta: "150 ساعة تدريبية",
    image: liverTrainingCert,
  },
  {
    title: "شهادة تقدير وشهادة اجتياز",
    subtitle: "معهد ومستشفى الكبد المصري · برنامج التغذية — جامعة المنصورة",
    meta: "تميّز علمي وأخلاقي",
    image: liverCertSet,
  },
];
