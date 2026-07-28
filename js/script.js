document.addEventListener('DOMContentLoaded', () => {

  // ===========================
  // MENU MOBILE TOGGLE
  // ===========================
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      mobileMenu.classList.toggle('active');
    });
  }

  // ===========================
  // NAV SCROLL EFFECT
  // ===========================
  const nav = document.getElementById('nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    });
  }

  // ===========================
  // ANIMACIONES EN SCROLL
  // ===========================
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.hidden').forEach(el => observer.observe(el));

  // ===========================
  // BOTÓN BACK TO TOP
  // ===========================
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ===========================
  // NAVEGACIÓN SUAVE (ANCHOR LINKS)
  // ===========================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ===========================
  // MODAL DE SERVICIOS
  // ===========================
  const modal = document.getElementById("serviceModal");
  const modalBody = document.getElementById("modalBody");
  const closeModal = document.querySelector(".close-modal");

  // Diccionario con la información detallada de TODOS los servicios
  const services = {
    automatizacion: {
      titulo: "Automatización de Procesos",
      descripcion: `
        <h2>⚙️ Automatización de Procesos</h2>
        <p>Eliminamos tareas repetitivas mediante automatización con Python, Excel, Power BI, SQL Server, Oracle y APIs.</p>
        <br>
        <h3>¿Qué hacemos?</h3>
        <ul>
          <li>✔ Automatización de reportes</li>
          <li>✔ Integración entre sistemas</li>
          <li>✔ Procesamiento de datos</li>
          <li>✔ Automatizacion de correos</li>
          <li>✔ Dashboards automáticos</li>
        </ul>
        <br>
        <h3>Beneficios</h3>
        <ul>
          <li>🚀 Hasta 80% menos tiempo operativo</li>
          <li>📈 Mayor productividad</li>
          <li>🤖 Menos errores humanos</li>
          <li>🔒 Mayor control de la información</li>
        </ul>
      `
    },
    software: {
      titulo: "Desarrollo de Software",
      descripcion: `
        <h2>💻 Desarrollo de Software a la Medida</h2>
        <p>Creamos aplicaciones web, móviles y de escritorio diseñadas específicamente para resolver los desafíos únicos de tu empresa.</p>
        <br>
        <h3>¿Qué hacemos?</h3>
        <ul>
          <li>✔ Desarrollo Web Frontend y Backend</li>
          <li>✔ Aplicaciones Móviles (iOS / Android)</li>
          <li>✔ Portales de clientes y paneles administrativos</li>
          <li>✔ Refactorización de sistemas obsoletos</li>
        </ul>
        <br>
        <h3>Beneficios</h3>
        <ul>
          <li>🚀 Soluciones 100% adaptadas a tu flujo de negocio</li>
          <li>🔒 Alta seguridad y escalabilidad</li>
          <li>💻 Código limpio y mantenible</li>
        </ul>
      `
    },
    bi: {
      titulo: "Business Intelligence",
      descripcion: `
        <h2>📊 Business Intelligence & Analítica</h2>
        <p>Transformamos datos dispersos en decisiones inteligentes y estratégicas mediante paneles interactivos en tiempo real.</p>
        <br>
        <h3>¿Qué hacemos?</h3>
        <ul>
          <li>✔ Modelado de bases de datos en Excel</li>
         <!-- <li>✔ Dashboards en Power BI y Tableau</li> -->
          <li>✔ Limpieza y transformación de datos con Python</li>
          <li>✔ Indicadores de gestión (KPIs) en tiempo real</li>
        </ul>
        <br>
        <h3>Beneficios</h3>
        <ul>
          <li>📈 Toma de decisiones respaldada por datos</li>
          <li>👁️ Visibilidad total de tu empresa</li>
          <li>⚡ Detección rápida de oportunidades y fallas</li>
        </ul>
      `
    },
    procesos: {
      titulo: "Optimización de Procesos",
      descripcion: `
        <h2>🔄 Optimización de Procesos Operativos</h2>
        <p>Analizamos y rediseñamos tus flujos de trabajo actuales para eliminar cuellos de botella y maximizar el rendimiento.</p>
        <br>
        <h3>¿Qué hacemos?</h3>
        <ul>
          <li>✔ Auditoría de procesos actuales</li>
          <li>✔ Mapeo de flujos operativos</li>
          <li>✔ Rediseño orientado a la eficiencia</li>
          <li>✔ Establecimiento de métricas de control</li>
        </ul>
        <br>
        <h3>Beneficios</h3>
        <ul>
          <li>💰 Reducción de costos operativos</li>
          <li>⏱️ Tiempos de respuesta más rápidos</li>
          <li>👥 Mejor experiencia para tu equipo y tus clientes</li>
        </ul>
      `
    },
    apis: {
      titulo: "Integración de APIs",
      descripcion: `
        <h2>🔌 Integración de Sistemas</h2>
        <p>Conectamos tus programas actuales para que "hablen" entre sí y compartan información automáticamente.</p>
        <br>
        <h3>¿Qué hacemos?</h3>
        <ul>
          <li>✔ Sincronización de bases de datos</li>
          <li>✔ Integración con servicios en la nube</li>
        </ul>
        <br>
        <h3>Beneficios</h3>
        <ul>
          <li>🔄 Información centralizada y actualizada</li>
          <li>🚫 Eliminación de la doble digitación de datos</li>
          <li>🌐 Ecosistema digital unificado</li>
        </ul>
      `
    },
    consultoria: {
      titulo: "Consultoría Tecnológica",
      descripcion: `
        <h2>💡 Consultoría Tecnológica Estratégica</h2>
        <p>Te asesoramos en el diseño y ejecución de tu hoja de ruta digital para invertir inteligentemente en tecnología.</p>
        <br>
        <h3>¿Qué hacemos?</h3>
        <ul>
          <li>✔ Evaluación de arquitectura tecnológica</li>
          <li>✔ Selección de herramientas y proveedores</li>
          <li>✔ Estrategia de migración a la nube</li>
        </ul>
        <br>
        <h3>Beneficios</h3>
        <ul>
          <li>🎯 Decisiones estratégicas con menor riesgo</li>
          <li>💰 Inversión eficiente del presupuesto tecnológico</li>
          <li>🚀 Innovación acelerada para tu negocio</li>
        </ul>
      `
    }
  };

  // Abrir Modal
  document.querySelectorAll(".open-modal").forEach(btn => {
    btn.addEventListener("click", () => {
      const servicio = btn.dataset.service;

      if (services[servicio]) {
        modalBody.innerHTML = services[servicio].descripcion;
        modal.style.display = "flex";
      }
    });
  });

  // Cerrar Modal con el botón X
  if (closeModal) {
    closeModal.addEventListener("click", () => {
      modal.style.display = "none";
    });
  }

  // Cerrar Modal haciendo clic fuera del contenido
  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });

});