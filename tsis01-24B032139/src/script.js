// === Translations ===
const translations = {
  en: {
    nav_brand: "MySite",
    nav_home: "Home",
    nav_education: "Education",
    nav_achievements: "Achievements",
    nav_subjects: "Subjects",
    nav_extra: "Extracurricular",
    nav_future: "Future",
    nav_contacts: "Contacts",
    hero_name: "Kalysh Gulzhamal",
    hero_major: "Information Systems Student at KBTU",
    hero_desc: "Welcome to my personal website. Here you can learn about my education, achievements and future plans.",
    hero_btn: "Contact Me",
    edu_title: "Education",
    edu_kbtu: "KBTU",
    edu_kbtu_desc: "Kazakh-British Technical University, Information Systems.",
    edu_major: "Major",
    edu_major_desc: "Information Systems, 3rd year.",
    edu_school: "Previous School",
    edu_school_desc: "Amangeldi Imanov average school.",
    ach_title: "Achievements",
    ach_1: "Course Project Participant",
    ach_1_desc: "Course Project Participant — Took part in a team course project on web development.",
    ach_2: "Programming Project",
    ach_2_desc: "Personal Website Project — Designed and built this personal website as part of a software engineering course.",
    ach_3: "Certificate",
    ach_3_desc: "Coursera, nFactorial, netAcad",
    sub_title: "Completed Subjects",
    sub_1: "Programming Principles",
    sub_2: "Discrete Mathematics",
    sub_3: "Computer Architecture",
    sub_4: "Database Systems",
    sub_5: "Web Development",
    extra_title: "Extracurricular Activities",
    extra_1: "Student Club",
    extra_1_desc: "Member of the English Speaking Club.",
    extra_2: "Volunteering",
    extra_2_desc: "Volunteered at the university open day.",
    fut_title: "Future Plans",
    fut_short: "Short-term",
    fut_short_desc: "Finish 3-4 year with good grades, Learn React, Build a portfolio website",
    fut_long: "Long-term",
    fut_long_desc: "Improve my English, Start a small project, Get an internship",
    con_title: "Contacts",
    con_desc: "Feel free to reach out:",
    footer_text: "All rights reserved."
  },
  ru: {
    nav_brand: "МойСайт",
    nav_home: "Главная",
    nav_education: "Образование",
    nav_achievements: "Достижения",
    nav_subjects: "Предметы",
    nav_extra: "Внеучебная",
    nav_future: "Планы",
    nav_contacts: "Контакты",
    hero_name: "Калыш Гулжамал",
    hero_major: "Студент Information Systems в КБТУ",
    hero_desc: "Добро пожаловать на мой персональный сайт. Здесь вы узнаете о моём образовании, достижениях и планах.",
    hero_btn: "Связаться",
    edu_title: "Образование",
    edu_kbtu: "КБТУ",
    edu_kbtu_desc: "Казахстанско-Британский Технический Университет, Information Systems.",
    edu_major: "Специальность",
    edu_major_desc: "Information Systems, 3 курс.",
    edu_school: "Предыдущая школа",
    edu_school_desc: "Средняя школа Амангелды Иманов",
    ach_title: "Достижения",
    ach_1: "Участник курсового проекта",
    ach_1_desc: "Участник курсового проекта — принимал участие в командном курсовом проекте по веб-разработке.",
    ach_2: "Проект по программированию",
    ach_2_desc: "Проект «Личный веб-сайт» — разработал и создал этот личный сайт в рамках курса по программной инженерии.",
    ach_3: "Сертификат",
    ach_3_desc: "Coursera, nFactorial, netAcad",
    sub_title: "Пройденные предметы",
    sub_1: "Основы программирования",
    sub_2: "Дискретная математика",
    sub_3: "Архитектура компьютера",
    sub_4: "Базы данных",
    sub_5: "Веб-разработка",
    extra_title: "Внеучебная деятельность",
    extra_1: "Студенческий клуб",
    extra_1_desc: "Участник клуба английского языка.",
    extra_2: "Волонтёрство",
    extra_2_desc: "Был волонтёром на дне открытых дверей в университете.",
    fut_title: "Планы на будущее",
    fut_short: "Краткосрочные",
    fut_short_desc: "Закончить 3–4-й курс с хорошими оценками, изучить React, создать сайт-портфолио",
    fut_long: "Долгосрочные",
    fut_long_desc: "Улучшить свой английский, запустить небольшой проект, пройти стажировку",
    con_title: "Контакты",
    con_desc: "Свяжитесь со мной:",
    footer_text: "Все права защищены."
  },
  kz: {
    nav_brand: "МеніңСайтым",
    nav_home: "Басты",
    nav_education: "Білім",
    nav_achievements: "Жетістіктер",
    nav_subjects: "Пәндер",
    nav_extra: "Сыныптан тыс",
    nav_future: "Жоспарлар",
    nav_contacts: "Байланыс",
    hero_name: "Қалыш Гүлжамал",
    hero_major: "КБТУ-да Information Systems студенті",
    hero_desc: "Жеке сайтыма қош келдіңіз. Мұнда білімім, жетістіктерім және жоспарларым туралы біле аласыз.",
    hero_btn: "Байланысу",
    edu_title: "Білім",
    edu_kbtu: "КБТУ",
    edu_kbtu_desc: "Қазақстан-Британ Техникалық Университеті, Information Systems.",
    edu_major: "Мамандық",
    edu_major_desc: "Ақпарраттық жүйелер, 3 курс.",
    edu_school: "Бұрынғы мектеп",
    edu_school_desc: "Амангелді Иманов орта мектеп",
    ach_title: "Жетістіктер",
    ach_1: "Курстық жоба қатысушысы",
    ach_1_desc: "Курстық жоба қатысушысы — веб-әзірлеу бойынша топтық курстық жобаға қатысты.",
    ach_2: "Бағдарламалау жобасы",
    ach_2_desc: "«Жеке веб-сайт» жобасы — мен бұл жеке веб-сайтты бағдарламалық қамтамасыз ету инженериясы курсы аясында әзірлеп, жасап шығардым.",
    ach_3: "Сертификат",
    ach_3_desc: "Coursera, nFactorial, netAcad",
    sub_title: "Өткен пәндер",
    sub_1: "Бағдарламалау негіздері",
    sub_2: "Дискретті математика",
    sub_3: "Компьютер архитектурасы",
    sub_4: "Деректер қоры",
    sub_5: "Веб-әзірлеу",
    extra_title: "Сыныптан тыс іс-шаралар",
    extra_1: "Студенттік клуб",
    extra_1_desc: "Ағылшын тілі клубының мүшесі.",
    extra_2: "Волонтёрлік",
    extra_2_desc: "Университеттегі «ашық есік күнінде» ерікті болдым.",
    fut_title: "Болашақ жоспарлары",
    fut_short: "Қысқа мерзімді",
    fut_short_desc: "3-ші немесе 4-ші курсты жақсы бағалармен аяқтау, React-ті меңгеру және портфолио сайттар жасау.",
    fut_long: "Ұзақ мерзімді",
    fut_long_desc: "Ағылшын тілін жақсарту, шағын жоба бастау, тағылымдамадан өту",
    con_title: "Байланыс",
    con_desc: "Маған хабарласыңыз:",
    footer_text: "Барлық құқықтар қорғалған."
  }
};

// === Language switcher ===
function setLanguage(lang) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  document.documentElement.lang = (lang === 'kz') ? 'kk' : lang;
  localStorage.setItem('lang', lang);
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

// Load saved language
const savedLang = localStorage.getItem('lang') || 'en';
setLanguage(savedLang);

// === Scroll animations ===
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
