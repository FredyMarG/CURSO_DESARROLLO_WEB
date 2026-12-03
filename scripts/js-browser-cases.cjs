'use strict';

// Recorrido específico de las presentaciones registradas, reutiliza el navegador y servidor común.
module.exports = async function visitJavaScript({ go, page, browser, frame, check, waitFor }) {
  await go('JAVASCRIPT/index.html');
  const registry = browser().ACADEMY_PORTAL_REGISTRY;
  const modules = registry.resources.filter(item => item.courseId === 'js' && item.kind === 'module')
    .sort((a, b) => a.studyOrder - b.studyOrder);
  check('JavaScript: 57 módulos registrados', modules.length === 57);
  const failures = [];
  for (const module of modules) {
    try {
      frame.style.width = '1366px';
      await go(module.href);
      await waitFor(module.title + ' motor compartido', () => Boolean(browser().AcademySlides && page().getElementById('btnNext')));
      const slides = [...page().querySelectorAll('.presentation-wrapper .slide')];
      if (slides.length < 2) throw new Error('No hay suficientes diapositivas.');
      const active = () => slides.findIndex(slide => slide.classList.contains('active'));
      const required = condition => { if (!condition) throw new Error('El control de navegación no responde.'); };
      required(active() === 0);
      page().getElementById('btnNext').click();
      required(active() === 1);
      page().getElementById('btnPrev').click();
      required(active() === 0);
      const lab = slides.findIndex(slide => slide.dataset.lab === 'true');
      required(lab > 0);
      browser().AcademySlides.goToSlide(lab + 1);
      required(active() === lab);
      browser().AcademySlides.goToSlide(1);
      const accent = browser().getComputedStyle(page().body).getPropertyValue('--tech-accent').trim();
      if (accent !== '#facc15') throw new Error('Tema incorrecto: ' + accent);
      const sheets = [...page().querySelectorAll('link[rel="stylesheet"]')];
      if (sheets.length !== 1 || !sheets[0].href.endsWith('/academy.css')) throw new Error('Dependencia visual fuera de la plantilla.');
      frame.style.width = '375px';
      await new Promise(resolve => setTimeout(resolve, 50));
      if (page().documentElement.scrollWidth > browser().innerWidth + 1) throw new Error('Desbordamiento horizontal a 375 px.');
      check(module.title + ' · navegación, laboratorio, tema y portada adaptable', true);
    } catch (error) {
      failures.push(module.title + ': ' + error.message);
    }
  }
  check('JavaScript: recorrido completo sin fallos: ' + failures.join(' | '), failures.length === 0);
};
