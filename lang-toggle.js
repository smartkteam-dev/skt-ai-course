const langToggleBtn = document.querySelector('.lang-toggle');
const bodyEl = document.body;

function setLanguage(lang) {
  const isZh = lang === 'zh';
  bodyEl.classList.toggle('lang-zh', isZh);
  localStorage.setItem('courseLanguage', lang);
  langToggleBtn.textContent = isZh ? 'English / 中文' : 'English / 中文';
}

if (langToggleBtn) {
  const savedLang = localStorage.getItem('courseLanguage');
  if (savedLang === 'zh') {
    setLanguage('zh');
  }

  langToggleBtn.addEventListener('click', () => {
    const isZh = bodyEl.classList.toggle('lang-zh');
    localStorage.setItem('courseLanguage', isZh ? 'zh' : 'en');
  });
}
