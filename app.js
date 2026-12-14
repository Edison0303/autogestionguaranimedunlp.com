const VALID_USER = "1723010607";
    const VALID_PASS = "charles29";
    const NOTAS_CUADERNO = [
      { codigo: "A0001", nombre: "Anatomía", nota: "7", letra: "A", displayNota: "A (7)", estado: "Aprobado", fecha: "26/11/2024", anio: "2024", tipo: "Regularidad" },
      { codigo: "BIOL9", nombre: "Biología", nota: "6", letra: "A", displayNota: "A (6)", estado: "Aprobado", fecha: "14/02/2025", anio: "2025", tipo: "Examen" },
      { codigo: "B0001", nombre: "Bioquímica y Biología Molecular", nota: "6", letra: "A", displayNota: "A (6)", estado: "Aprobado", fecha: "14/10/2026", anio: "2026", tipo: "Regularidad" },
      { codigo: "CS001", nombre: "Ciencias Sociales y Medicina", nota: "7", letra: "A", displayNota: "A (7)", estado: "Aprobado", fecha: "04/07/2023", anio: "2023", tipo: "Examen" },
      { codigo: "H0001", nombre: "Citología, Histología y Embriología", nota: "7", letra: "A", displayNota: "A (7)", estado: "Aprobado", fecha: "24/11/2023", anio: "2023", tipo: "Examen" },
      { codigo: "EP001", nombre: "Epidemiología", nota: "8", letra: "A", displayNota: "A (8)", estado: "Aprobado", fecha: "05/06/2025", anio: "2025", tipo: "Regularidad" },
      { codigo: "FB001", nombre: "Fisiología y Física Biológica", nota: "", letra: "A", displayNota: "A (-)", estado: "Aprobado", fecha: "01/12/2026", anio: "2026", tipo: "Regularidad" },
      { codigo: "HM001", nombre: "Historia de la Medicina", nota: "8", letra: "A", displayNota: "A (8)", estado: "Aprobado", fecha: "15/08/2025", anio: "2025", tipo: "Regularidad" },
      { codigo: "IFB01", nombre: "Informática Básica", nota: "8", letra: "A", displayNota: "A (8)", estado: "Aprobado", fecha: "05/03/2025", anio: "2025", tipo: "Examen" },
      { codigo: "IFM02", nombre: "Informática Médica", nota: "8", letra: "A", displayNota: "A (8)", estado: "Aprobado", fecha: "16/10/2025", anio: "2025", tipo: "Regularidad" },
      { codigo: "PG001", nombre: "Psicología Médica", nota: "7", letra: "A", displayNota: "A (7)", estado: "Aprobado", fecha: "10/06/2025", anio: "2025", tipo: "Regularidad" }
    ];
    let inscripcionesExamenes = [
      { codigo: "EP001", nombre: "Epidemiología", fechaInscripcion: "06/12/2026 07:12:42", anio: "2026", turno: "08- 2° Diciembre", llamado: "Llamado del Turno 08- 2° Diciembre", mesa: "EPIDEMIOLOGIA", ubicacion: "Facultad de Ciencias Médicas", fechaExamen: "15/12/2026", hora: "00:00", estado: "Aceptada" },
      { codigo: "FB001", nombre: "Fisiología y Física Biológica", fechaInscripcion: "05/12/2026 04:12:29", anio: "2026", turno: "08- 2° Diciembre", llamado: "Llamado del Turno 08- 2° Diciembre", mesa: "FISIOLOGIA", ubicacion: "Facultad de Ciencias Médicas", fechaExamen: "15/12/2026", hora: "00:00", estado: "Aceptada" }
    ];
    const LISTA_ACTIVIDADES_EXAMEN = [
      "Anatomía", "Bioética", "Biología", "Bioquímica Clínica I", "Bioquímica Clínica II",
      "Bioquímica y Biología Molecular", "Calidad de la Atención Médica", "Ciencias Exactas",
      "Cirugía de Tórax", "Cirugía I", "Cirugía II", "Deontología Médica y Medicina Legal",
      "Dermatología", "Diagnóstico y Terapéutica por Imágenes - Módulo I",
      "Diagnóstico y Terapéutica por Imágenes - Módulo II", "Discapacidad Intelectual",
      "Ecología Humana y Promoción de la Salud", "Educación para la Salud",
      "El paciente con enfermedad crónica", "Enfermedades poco frecuentes",
      "Epidemiología", "Estadística Aplicada a Ciencias de la Salud",
      "Farmacología Aplicada", "Farmacología Básica", "Filosofía Médica",
      "Fisiología y Física Biológica", "Genética", "Ginecología",
      "Historia de la Medicina", "Infectología", "Informática Médica",
      "Inglés Médico", "INGRESO 2015", "Inmunología",
      "Introducción a la Epistemología", "La Informática aplicada al análisis clínico",
      "Literatura, Cine y Medicina", "Medicina General y Familiar",
      "Medicina Interna I", "Medicina Interna II", "Microbiología y Parasitología",
      "Neuroanatomía Semiológica", "Neurocirugía", "Neurología",
      "Nutrición Clínica", "Obstetricia", "Oftalmología",
      "Ortopedia y Traumatología", "Otorrinolaringología", "Patología",
      "Pediatría", "Práctica Final Obligatoria", "Proyecto de Extensión",
      "Proyecto de Investigación", "Psicología Médica",
      "Psiquiatría - Módulo I", "Psiquiatría - Módulo II", "Salud Ambiental",
      "Salud Pública - Módulo I", "Salud Pública - Módulo II",
      "Salud y Medicina Comunitaria", "Seminario en Investigación Científica",
      "Semiología", "Taller de Integración Horizontal",
      "Taller de Integración Vertical", "Taller de Salud Popular",
      "Terapia Intensiva", "Toxicología", "Trasplante de Órganos", "Urología"
    ];
    const PLAN_ESTUDIO_MATERIAS = [
      { nombre: "Anatomía (A0001)", tipo: "Materia", anio: "1", nota: "A (7) (Aprobado)", origen: "Regularidad", corr: false },
      { nombre: "Bioquímica y Biología Molecular (B0001)", tipo: "Materia", anio: "2", nota: "A (6) (Aprobado)", origen: "Regularidad", corr: true },
      { nombre: "Biología (BIOL9)", tipo: "Materia", anio: "1", nota: "A (6) (Aprobado)", origen: "Examen", corr: false },
      { nombre: "Cirugía I (C1001)", tipo: "Materia", anio: "4", nota: "", origen: "", corr: true },
      { nombre: "Cirugía II (C2001)", tipo: "Materia", anio: "5", nota: "", origen: "", corr: true },
      { nombre: "Ciencias Sociales y Medicina (CS001)", tipo: "Materia", anio: "1", nota: "A (7) (Aprobado)", origen: "Examen", corr: false },
      { nombre: "Dermatología (D0001)", tipo: "Materia", anio: "4", nota: "", origen: "", corr: true },
      { nombre: "Deontología Médica y Medicina Legal (DL001)", tipo: "Materia", anio: "5", nota: "", origen: "", corr: true },
      { nombre: "Epidemiología (EP001)", tipo: "Materia", anio: "2", nota: "A (8) (Aprobado)", origen: "Regularidad", corr: true },
      { nombre: "Farmacología Básica (F9001)", tipo: "Materia", anio: "3", nota: "", origen: "", corr: true },
      { nombre: "Farmacología Aplicada (F9002)", tipo: "Materia", anio: "4", nota: "", origen: "", corr: true },
      { nombre: "Fisiología y Física Biológica (FB001)", tipo: "Materia", anio: "2", nota: "A (-) (Aprobado)", origen: "Regularidad", corr: true },
      { nombre: "Ginecología (G0001)", tipo: "Materia", anio: "5", nota: "", origen: "", corr: true },
      { nombre: "Citología, Histología y Embriología (H0001)", tipo: "Materia", anio: "1", nota: "A (7) (Aprobado)", origen: "Examen", corr: false },
      { nombre: "Historia de la Medicina (HM001)", tipo: "Materia", anio: "2", nota: "A (8) (Aprobado)", origen: "Regularidad", corr: false },
      { nombre: "Salud Pública - Módulo I (HG001)", tipo: "Materia", anio: "4", nota: "", origen: "", corr: true },
      { nombre: "Salud Pública - Módulo II (HG002)", tipo: "Materia", anio: "5", nota: "", origen: "", corr: true },
      { nombre: "Infectología (I0001)", tipo: "Materia", anio: "4", nota: "", origen: "", corr: true },
      { nombre: "Informática Básica (IFB01)", tipo: "Materia", anio: "1", nota: "A (8) (Aprobado)", origen: "Examen", corr: false },
      { nombre: "Informática Médica (IFM02)", tipo: "Materia", anio: "3", nota: "A (8) (Aprobado)", origen: "Regularidad", corr: true },
      { nombre: "Inglés Médico (IMD01)", tipo: "Materia", anio: "1", nota: "", origen: "", corr: true },
      { nombre: "Microbiología y Parasitología (M0001)", tipo: "Materia", anio: "3", nota: "", origen: "", corr: true },
      { nombre: "Medicina Interna I (MI191)", tipo: "Materia", anio: "4", nota: "", origen: "", corr: true },
      { nombre: "Medicina Interna II (MI291)", tipo: "Materia", anio: "5", nota: "", origen: "", corr: true },
      { nombre: "Neurología (N0001)", tipo: "Materia", anio: "4", nota: "", origen: "", corr: true },
      { nombre: "Otorrinolaringología (O0001)", tipo: "Materia", anio: "4", nota: "", origen: "", corr: true },
      { nombre: "Obstetricia (OB001)", tipo: "Materia", anio: "5", nota: "", origen: "", corr: true },
      { nombre: "Oftalmología (OF001)", tipo: "Materia", anio: "3", nota: "", origen: "", corr: true },
      { nombre: "Ortopedia y Traumatología (OR001)", tipo: "Materia", anio: "4", nota: "", origen: "", corr: true },
      { nombre: "Psiquiatría - Módulo I (P9001)", tipo: "Materia", anio: "4", nota: "", origen: "", corr: true },
      { nombre: "Psiquiatría - Módulo II (P9002)", tipo: "Materia", anio: "5", nota: "", origen: "", corr: true },
      { nombre: "Pediatría (PD001)", tipo: "Materia", anio: "5", nota: "", origen: "", corr: true },
      { nombre: "Práctica Final Obligatoria (PFOFO)", tipo: "Materia", anio: "6", nota: "", origen: "", corr: true },
      { nombre: "Psicología Médica (PG001)", tipo: "Materia", anio: "2", nota: "A (7) (Aprobado)", origen: "Regularidad", corr: true },
      { nombre: "Patología (PT001)", tipo: "Materia", anio: "3", nota: "", origen: "", corr: true },
      { nombre: "Diagnóstico y Terapéutica por Imágenes - Módulo I (R9001)", tipo: "Materia", anio: "4", nota: "", origen: "", corr: true },
      { nombre: "Diagnóstico y Terapéutica por Imágenes - Módulo II (R9002)", tipo: "Materia", anio: "5", nota: "", origen: "", corr: true },
      { nombre: "Salud y Medicina Comunitaria (S0003)", tipo: "Materia", anio: "3", nota: "", origen: "", corr: true },
      { nombre: "Semiología (SEM91)", tipo: "Materia", anio: "3", nota: "", origen: "", corr: true },
      { nombre: "Toxicología (TX001)", tipo: "Materia", anio: "5", nota: "", origen: "", corr: true },
      { nombre: "Urología (U0001)", tipo: "Materia", anio: "4", nota: "", origen: "", corr: true }
    ];
    let selectedExamSubject = null;
    let examFilterOnlyInscriptas = false;
    let haChecked = { cursadaAprobada: false, examenAprobado: false };
    let haSortBy = "anio";
    let haSearchText = "";
    let datosSubSection = "Datos personales";

    function closeAllDropdowns() {
      document.querySelectorAll(".dropdown-panel, .user-dropdown-menu").forEach(el => el.classList.add("hidden"));
    }
    function toggleMenu(id) {
      const target = document.getElementById(id);
      const isHidden = target.classList.contains("hidden");
      closeAllDropdowns();
      if (isHidden) target.classList.remove("hidden");
    }
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".nav-item") && !e.target.closest(".user-dropdown-wrap")) closeAllDropdowns();
    });
    function showLoginNotice(msg) {
      const fb = document.getElementById("loginFeedback");
      fb.textContent = msg;
      fb.classList.remove("hidden");
    }
    function showLoginInfo(tab, btn) {
      document.querySelectorAll("#loginScreen .nav-btn").forEach(b => b.classList.remove("active"));
      if (btn) btn.classList.add("active");
      const panel = document.getElementById("loginRightPanel");
      if (tab === "acceso") {
        panel.innerHTML = `<h2>SIU Guaraní</h2><p>Algunas de las cosas que podés hacer con este sistema son:</p><ul><li>Inscribirte a materias y exámenes.</li><li>Consultar el plan de tu propuesta.</li><li>Consultar tu historia académica.</li><li>Actualizar tus datos personales.</li><li>Recibir alertas sobre períodos de inscripción o vencimiento de exámenes finales.</li></ul>`;
      } else if (tab === "fechas") {
        panel.innerHTML = `<h2>Fechas de Examen</h2><div class="alert-beige">Turno 08 - 2° Diciembre (04/12/2026 al 26/12/2026) - Facultad de Ciencias Médicas.</div>`;
      } else if (tab === "horarios") {
        panel.innerHTML = `<h2>Horarios de Cursadas</h2><div class="alert-beige">Consultá las comisiones vigentes iniciando sesión con tu usuario institucional.</div>`;
      } else if (tab === "validador") {
        panel.innerHTML = `<h2>Validador de Certificados</h2><p>Ingresá el código de validación impreso en el certificado emitido por SIU Guaraní UNLP.</p><input class="form-control" style="max-width:320px;margin-bottom:10px;" placeholder="Código de validación"><br><button class="btn-primary-siu" onclick="alert('Ingrese un código válido de certificado.')">Validar</button>`;
      } else {
        panel.innerHTML = `<h2>Ayuda</h2><p>Ante inconvenientes con tu usuario o contraseña, comunicate con la Dirección de Enseñanza de la Facultad de Ciencias Médicas (UNLP).</p>`;
      }
    }
    function handleLogin(e) {
      e.preventDefault();
      const u = document.getElementById("usernameInput").value.trim();
      const p = document.getElementById("passwordInput").value;
      if (u.length > 0 && p.length > 0) enterPortal();
      else showLoginNotice("Usuario o contraseña incorrectos. Usá 1723010607 y charles29, o el botón de Acceso Único.");
    }
    function directSsoLogin() {
      enterPortal();
    }
    function enterPortal() {
      document.getElementById("loginScreen").classList.add("hidden");
      document.getElementById("portalApp").classList.remove("hidden");
      document.getElementById("headerUserArea").classList.remove("hidden");
      navigatePortal("inicio");
    }
    function logoutPortal() {
      closeAllDropdowns();
      document.getElementById("portalApp").classList.add("hidden");
      document.getElementById("headerUserArea").classList.add("hidden");
      document.getElementById("loginScreen").classList.remove("hidden");
      document.getElementById("passwordInput").value = "";
      document.getElementById("loginFeedback").classList.add("hidden");
    }
    function openModalMaterias() {
      closeAllDropdowns();
      document.getElementById("modalMaterias").classList.remove("hidden");
    }
    function closeModalMaterias() {
      document.getElementById("modalMaterias").classList.add("hidden");
    }
    function renderMiniCalendar(title) {
      return `<div class="mini-cal-title">${title}</div><table class="mini-cal-table"><thead><tr><th></th><th>lu</th><th>ma</th><th>mi</th><th>ju</th><th>vi</th><th>sá</th></tr></thead><tbody><tr><td>0 - 8 hs</td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>8 - 16 hs</td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>16 - 24 hs</td><td></td><td></td><td></td><td></td><td></td><td></td></tr></tbody></table>`;
    }
    function renderRightSidebar() {
      const itemsHtml = inscripcionesExamenes.map(ex => `<li>(${ex.codigo}) ${ex.nombre} - ${ex.fechaExamen}</li>`).join("");
      return `<aside class="right-sidebar-box"><div class="box-section-title">Inscripciones</div><select class="form-control" style="height:30px;font-size:12px;"><option>Cuatrimestre</option><option>Anual</option></select>${renderMiniCalendar("Enero - Abril")}${renderMiniCalendar("Mayo - Agosto")}<div style="margin-top:10px;font-weight:600;color:#666;font-size:12px;">Materias:</div><div class="pager-row"><button type="button" class="pager-circle">←</button><button type="button" class="pager-circle">→</button></div><div class="box-section-title">Inscripción a exámenes</div><ul class="exam-list-side">${itemsHtml}</ul></aside>`;
    }
    function setActiveTopNav(key) {
      document.querySelectorAll("#portalApp .main-nav-bar .nav-btn").forEach(b => b.classList.remove("active"));
      const el = document.getElementById(key);
      if (el) el.classList.add("active");
    }
    function navigatePortal(section) {
      closeAllDropdowns();
      const main = document.getElementById("portalMainContent");
      if (section === "inicio") {
        setActiveTopNav("");
        main.innerHTML = `<h1 class="page-title-blue">Hola Carlos GUANOLEMA GUAMAN</h1><div class="home-grid"><div><div class="box-section-title">Períodos lectivos</div><div class="periodo-card"><strong>08- Anual Medicina</strong><ul><li>Tipo: anual</li><li>Fechas del período lectivo:<ul><li>Inicio: 05/04/2027</li><li>Finalización: 04/12/2027</li></ul></li><li>Período de inscripción #1:<ul><li>Inicio: 04/12/2026</li><li>Finalización: 04/12/2026</li></ul></li></ul><button type="button" class="btn-agendalo" onclick="alert('Recordatorio agregado a tu calendario local.')">📅 Agendalo!</button></div><div class="box-section-title">Turnos de examen</div><div class="periodo-card"><strong>08- 2° Diciembre</strong><ul><li>Fecha de inicio: 04/12/2026</li><li>Fecha de finalización: 26/12/2026</li></ul></div></div><div><div class="box-section-title">Encuestas pendientes</div><div class="alert-beige">No hay encuestas pendientes para completar</div></div>${renderRightSidebar()}</div>`;
        return;
      }
      if (section === "examenes") { setActiveTopNav("nav-examenes"); selectedExamSubject = null; renderExamenesView(); return; }
      if (section === "actuacion") { setActiveTopNav("nav-reportes"); main.innerHTML = `<h1 class="page-title-blue">Actuación provisoria</h1><div class="box-section-title">Cursadas</div><div class="alert-beige" style="margin-bottom:18px;">No hay información sobre actuaciones provisorias en cursadas</div><div class="box-section-title">Promociones</div><div class="alert-beige" style="margin-bottom:18px;">No hay información sobre actuaciones provisorias en promociones</div><div class="box-section-title">Exámenes</div><div class="alert-beige">No hay información sobre actuaciones provisorias en exámenes</div>`; return; }
      if (section === "agenda") {
        setActiveTopNav("nav-reportes");
        const itemsHtml = inscripcionesExamenes.map(ex => `<li>(${ex.codigo}) ${ex.nombre} - ${ex.fechaExamen}</li>`).join("");
        main.innerHTML = `<div class="right-sidebar-box" style="background:#f8f9fa;"><div class="box-section-title" style="font-size:16px;">Inscripciones</div><select class="form-control" style="margin-bottom:14px;"><option>Cuatrimestre</option><option>Anual</option></select><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:20px;"><div>${renderMiniCalendar("Enero - Abril")}</div><div>${renderMiniCalendar("Septiembre - Diciembre")}</div><div>${renderMiniCalendar("Mayo - Agosto")}</div></div><div style="margin-top:14px;font-weight:600;color:#666;">Materias:</div><div class="pager-row"><button type="button" class="pager-circle">←</button><button type="button" class="pager-circle">→</button></div><div class="box-section-title" style="font-size:15px;">Inscripción a exámenes</div><ul class="exam-list-side">${itemsHtml}</ul></div>`;
        return;
      }
      if (section === "historia") { setActiveTopNav("nav-reportes"); renderHistoriaAcademica(); return; }
      if (section === "inasistencias") { setActiveTopNav("nav-reportes"); main.innerHTML = `<h1 class="page-title-blue">Reporte de inasistencias</h1><div class="alert-beige">No se registran inasistencias correspondientes a los períodos lectivos vigentes.</div>`; return; }
      if (section === "mis_inscripciones") {
        setActiveTopNav("nav-reportes");
        const rows = inscripcionesExamenes.map(ex => `<tr><td>${ex.fechaInscripcion}</td><td>${ex.anio}</td><td>${ex.turno}</td><td>${ex.llamado}</td><td>Medicina</td><td>${ex.nombre} (${ex.codigo})</td><td>${ex.mesa}</td><td>${ex.ubicacion}</td><td></td><td>${ex.fechaExamen}</td><td>${ex.estado}</td><td><button type="button" class="btn-inscribirse" onclick="alert('Comprobante de inscripción generado.')">Generar</button></td><td></td></tr>`).join("");
        main.innerHTML = `<h1 class="page-title-blue">Mis inscripciones</h1><div style="font-weight:600;color:#555;margin-bottom:6px;">Cursadas - <span style="color:#0088cc;font-weight:400;">Períodos lectivos vigentes</span></div><label style="display:block;font-size:12px;margin-bottom:6px;"><input type="checkbox"> Inscripciones históricas</label><p style="color:#555;margin-bottom:18px;">No hay información sobre cursadas</p><div style="font-weight:600;color:#555;margin-bottom:6px;">Exámenes - <span style="color:#0088cc;font-weight:400;">Turnos de exámenes vigentes</span></div><label style="display:block;font-size:12px;margin-bottom:8px;"><input type="checkbox"> Inscripciones históricas</label><div style="overflow-x:auto;"><table class="siu-table"><thead><tr><th>Fecha inscripción</th><th>Año</th><th>Turno</th><th>Llamado</th><th>Propuesta</th><th>Actividad</th><th>Mesa</th><th>Ubicación</th><th>Lugar</th><th>Fecha de examen</th><th>Estado</th><th>Comprobantes</th><th>Moodle</th></tr></thead><tbody>${rows}</tbody></table></div>`;
        return;
      }
      if (section === "cronograma") { setActiveTopNav("nav-reportes"); main.innerHTML = `<h1 class="page-title-blue">Cronograma de evaluaciones</h1><div class="alert-beige">No se encontraron evaluaciones</div>`; return; }
      if (section === "oferta") { setActiveTopNav("nav-reportes"); main.innerHTML = `<h1 class="page-title-blue">Oferta de comisiones</h1><div class="alert-beige">No hay ofertas disponibles</div>`; return; }
      if (section === "plan") {
        setActiveTopNav("nav-reportes");
        const rows = PLAN_ESTUDIO_MATERIAS.map(m => `<tr><td>${m.nombre}</td><td>${m.tipo}</td><td>${m.anio}</td><td></td><td>${m.nota}</td><td>${m.origen}</td><td></td><td></td><td>${m.corr ? `<button type="button" class="btn-ver-corr" onclick="alert('Correlativas verificadas.')">Ver</button>` : ""}</td></tr>`).join("");
        main.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;"><h1 class="page-title-blue" style="margin:0;">Plan de estudio</h1><div class="export-icons"><button type="button" class="btn-icon-sq" style="color:#c9302c;" onclick="window.print()">PDF</button><button type="button" class="btn-icon-sq" style="color:#2b8a3e;" onclick="exportPlanCSV()">X</button></div></div><div class="plan-meta"><div><strong>Propuesta:</strong> (002) Medicina</div><div><strong>Plan:</strong> (2004) 2004</div><div><strong>Versión:</strong> 18</div></div><div style="text-align:right;margin:10px 0;"><button type="button" class="btn-primary-siu" style="padding:4px 10px;font-size:12px;">Expandir</button><button type="button" class="btn-inscribirse" style="padding:4px 10px;font-size:12px;">Contraer</button></div><div class="module-bar">Módulo: Plan basico</div><div class="module-subbar">Módulo: Ciclo materias oblig. plan 2004 (KOBLI)</div><div style="overflow-x:auto;"><table class="plan-table"><thead><tr><th>Actividad</th><th>Tipo</th><th>Año</th><th>Período</th><th>Nota</th><th>Origen</th><th>Créditos</th><th>Puntaje</th><th>Correlativas</th></tr></thead><tbody>${rows}</tbody></table></div><div class="module-bar" style="margin-top:16px;">Materia Genérica: Optativas Plan 2019 (OPT19)</div>`;
        return;
      }
      if (section === "titulo") { setActiveTopNav("nav-reportes"); main.innerHTML = `<h1 class="page-title-blue">Seguimiento de Solicitud de Título</h1><div class="alert-beige">No existen solicitudes de título registradas para la propuesta Medicina.</div>`; return; }
      if (section === "readmision") { setActiveTopNav("nav-reportes"); main.innerHTML = `<h1 class="page-title-blue">Reporte de solicitudes de readmisión</h1><table class="siu-table"><thead><tr><th>Año</th><th>Fecha solicitud</th><th>Estado</th><th>Obsevaciones</th></tr></thead><tbody><tr><td>2025</td><td>06/05/2025</td><td>Aceptado</td><td>Se aceptó automáticamente</td></tr><tr><td>2024</td><td>30/05/2024</td><td>Aceptado</td><td>Se aceptó automáticamente</td></tr></tbody></table>`; return; }
      if (section.startsWith("encuestas")) { setActiveTopNav("nav-encuestas"); main.innerHTML = `<h1 class="page-title-blue">${section === "encuestas_pend" ? "Encuestas pendientes" : "Encuestas respondidas"}</h1><div class="alert-beige">No hay encuestas disponibles en esta sección.</div>`; return; }
      if (section.startsWith("tramite_")) {
        setActiveTopNav("nav-tramites");
        if (section === "tramite_requisitos") { main.innerHTML = `<h1 class="page-title-blue">Requisitos de ingreso</h1><div class="alert-beige">No posees requisitos de ingreso</div>`; }
        else { const titulosTramites = { tramite_constancias: "Solicitar Constancias y Certificados", tramite_preinscripcion: "Preinscripción a Propuestas", tramite_certificacion: "Solicitar Certificación", tramite_becas: "Convocatorias a Becas", tramite_boleto: "Boleto estudiantil", tramite_usuario: "Solicitar Usuario UNLP" }; main.innerHTML = `<h1 class="page-title-blue">${titulosTramites[section] || "Trámites"}</h1><div class="alert-beige">No hay trámites activos o convocatorias abiertas en este momento.</div>`; }
        return;
      }
      if (section === "datos") { setActiveTopNav("nav-datos"); renderDatosPersonales(); }
    }
    function renderExamenesView() {
      const main = document.getElementById("portalMainContent");
      const query = (document.getElementById("examSearchInput")?.value || "").toLowerCase();
      const inscriptasNames = inscripcionesExamenes.map(i => i.nombre);
      const filteredList = LISTA_ACTIVIDADES_EXAMEN.filter(act => act.toLowerCase().includes(query) && (!examFilterOnlyInscriptas || inscriptasNames.includes(act)));
      const listHtml = filteredList.map(act => {
        const isInscripta = inscriptasNames.includes(act);
        const isSel = selectedExamSubject === act;
        return `<li class="${isSel ? "selected" : ""}" data-act="${encodeURIComponent(act)}" onclick="selectExamActivity(decodeURIComponent(this.dataset.act))"><span>${isInscripta ? "📝 " : ""}${act}</span>${isSel ? `<span style="color:#0088cc;">➤</span>` : ""}</li>`;
      }).join("");
      let centerHtml = "";
      if (!selectedExamSubject) {
        const activasHtml = inscripcionesExamenes.map(ex => `<div style="padding:8px 0;border-bottom:1px solid #eee;font-size:12.5px;">${ex.nombre} - ${ex.fechaExamen} ${ex.hora} - ${ex.mesa}</div>`).join("");
        centerHtml = `<h3 style="margin:0 0 8px;font-size:16px;color:#555;font-weight:500;">Comenzar inscripción</h3><p style="font-size:12.5px;color:#555;margin:0 0 14px;">← Seleccioná una actividad del listado para ver aquí las mesas a las que te podés inscribir</p><div class="box-section-title">Inscripciones activas</div>${activasHtml}`;
      } else if (selectedExamSubject === "Anatomía") {
        const yaInscriptoAnat = inscripcionesExamenes.some(i => i.nombre === "Anatomía");
        centerHtml = `<h3 style="margin:0 0 6px;font-size:16px;color:#444;">Anatomía</h3><div style="font-weight:600;color:#555;margin-bottom:6px;">18/12/2026 00:00</div><div class="mesa-card"><div><strong>Turno:</strong> 08- 2° Diciembre</div><div><strong>Mesa:</strong> ANATOMIA C</div><div><strong>Llamado:</strong> Llamado del Turno 08- 2° Diciembre</div><div><strong>Tipo de inscripción:</strong> Regular</div><div><strong>Ubicación:</strong> Facultad de Ciencias Médicas</div><div><strong>Lugar:</strong> -</div><div><strong>Cátedra:</strong> C</div><div><strong>Docentes:</strong> Busquets Marcelo Pablo (Suplente), Ravello Sabrina Belen (Suplente)</div><div style="text-align:right;margin-top:10px;">${yaInscriptoAnat ? `<button type="button" class="btn-inscribirse" onclick="toggleInscripcionAnatomia()">Dar de baja</button>` : `<button type="button" class="btn-inscribirse" onclick="toggleInscripcionAnatomia()">Inscribirse</button>`}</div></div>`;
      } else if (inscriptasNames.includes(selectedExamSubject)) {
        const ex = inscripcionesExamenes.find(i => i.nombre === selectedExamSubject);
        centerHtml = `<h3 style="margin:0 0 6px;font-size:16px;color:#444;">${ex.nombre}</h3><div class="mesa-card"><div><strong>Inscripción activa:</strong> ${ex.nombre} - ${ex.fechaExamen} ${ex.hora} - ${ex.mesa}</div><div><strong>Turno:</strong> ${ex.turno}</div><div><strong>Ubicación:</strong> ${ex.ubicacion}</div><div><strong>Estado:</strong> ${ex.estado}</div></div>`;
      } else {
        centerHtml = `<h3 style="margin:0 0 10px;font-size:16px;color:#444;">${selectedExamSubject}</h3><div class="alert-beige">No hay mesas habilitadas para esta actividad</div>`;
      }
      main.innerHTML = `<h1 class="page-title-blue">Inscripción a exámenes</h1><div class="exams-layout"><div><div class="search-box-wrap"><input id="examSearchInput" type="text" value="${query}" placeholder="Buscar actividad..." oninput="renderExamenesView()" /><button type="button" class="search-clear-btn" onclick="document.getElementById('examSearchInput').value='';renderExamenesView()">×</button></div><div class="filter-pills"><span>Ver</span><button type="button" class="pill-btn ${!examFilterOnlyInscriptas ? "active" : ""}" onclick="examFilterOnlyInscriptas=false;renderExamenesView()">Todas</button><button type="button" class="pill-btn ${examFilterOnlyInscriptas ? "active" : ""}" onclick="examFilterOnlyInscriptas=true;renderExamenesView()">Sólo inscriptas</button></div><ul class="subject-list-panel">${listHtml}</ul></div><div>${centerHtml}</div>${renderRightSidebar()}</div>`;
      const inp = document.getElementById("examSearchInput");
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    }
    function selectExamActivity(name) {
      selectedExamSubject = name;
      renderExamenesView();
    }
    function toggleInscripcionAnatomia() {
      const idx = inscripcionesExamenes.findIndex(i => i.nombre === "Anatomía");
      if (idx >= 0) inscripcionesExamenes.splice(idx, 1);
      else inscripcionesExamenes.push({ codigo: "A0001", nombre: "Anatomía", fechaInscripcion: "13/12/2026 23:44:00", anio: "2026", turno: "08- 2° Diciembre", llamado: "Llamado del Turno 08- 2° Diciembre", mesa: "ANATOMIA C", ubicacion: "Facultad de Ciencias Médicas", fechaExamen: "18/12/2026", hora: "00:00", estado: "Aceptada" });
      renderExamenesView();
    }
    function renderHistoriaAcademica() {
      const main = document.getElementById("portalMainContent");
      const showRecords = haChecked.cursadaAprobada || haChecked.examenAprobado;
      let rightContent = "";
      if (!showRecords) {
        rightContent = `<h1 class="page-title-blue">Historia académica</h1><div class="ha-habituales"><h5>Consultas habituales:</h5><ul><li><a href="#" onclick="haChecked.cursadaAprobada=true;renderHistoriaAcademica();return false;">Materias en curso</a></li><li><a href="#" onclick="haChecked.examenAprobado=true;renderHistoriaAcademica();return false;">Materias aprobadas</a></li><li><a href="#" onclick="haChecked.cursadaAprobada=true;renderHistoriaAcademica();return false;">Cursadas aprobadas</a></li><li><a href="#" onclick="haChecked.cursadaAprobada=true;haChecked.examenAprobado=true;renderHistoriaAcademica();return false;">Historia completa</a></li></ul></div><div class="alert-beige">O utilice los filtros para personalizar su búsqueda</div>`;
      } else {
        let list = [...NOTAS_CUADERNO].filter(m => (m.nombre + " " + m.codigo).toLowerCase().includes(haSearchText.toLowerCase()));
        if (haSortBy === "nombre") list.sort((a, b) => a.nombre.localeCompare(b.nombre));
        const cardsHtml = list.map(m => `<div><div class="ha-subject-bar">${m.nombre} (${m.codigo})</div><div class="ha-subject-row">${m.tipo} - ${m.displayNota} (${m.estado}) Aprobado ${m.fecha}</div></div>`).join("");
        rightContent = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><h1 class="page-title-blue" style="margin:0;">Historia académica</h1><div class="export-icons"><button type="button" class="btn-icon-sq" style="color:#2b8a3e;" onclick="exportHistoriaCSV()">X</button><button type="button" class="btn-icon-sq" style="color:#c9302c;" onclick="window.print()">PDF</button></div></div><div class="ha-toolbar"><span>Ver por</span><div><button type="button" class="ha-seg-btn ${haSortBy === "anio" ? "active" : ""}" onclick="haSortBy='anio';renderHistoriaAcademica()">Año</button><button type="button" class="ha-seg-btn ${haSortBy === "nombre" ? "active" : ""}" onclick="haSortBy='nombre';renderHistoriaAcademica()">Actividad/Reconocimiento</button></div><input id="haSearchInput" class="form-control" style="max-width:220px;height:30px;font-size:12px;" value="${haSearchText}" placeholder="Ingrese texto a buscar..." oninput="haSearchText=this.value;renderHistoriaAcademica()" /></div>${cardsHtml || '<div class="alert-beige">No se encontraron materias con ese criterio.</div>'}`;
      }
      main.innerHTML = `<div class="ha-layout"><aside class="ha-filter-box"><h4>Filtre por:</h4><div style="font-size:12px;margin-bottom:8px;"><a href="#" onclick="haChecked.cursadaAprobada=true;haChecked.examenAprobado=true;renderHistoriaAcademica();return false;">Todos</a> / <a href="#" onclick="haChecked.cursadaAprobada=false;haChecked.examenAprobado=false;renderHistoriaAcademica();return false;">Ninguno</a></div><div class="ha-group-title">Cursadas</div><label class="ha-check"><input type="checkbox" onclick="haChecked.cursadaAprobada=true;renderHistoriaAcademica()"> Promocionada</label><label class="ha-check"><input type="checkbox" ${haChecked.cursadaAprobada ? "checked" : ""} onchange="haChecked.cursadaAprobada=this.checked;renderHistoriaAcademica()"> Aprobada</label><label class="ha-check"><input type="checkbox"> Desaprobada</label><label class="ha-check"><input type="checkbox"> Ausente / Libre</label><label class="ha-check"><input type="checkbox"> En curso</label><div class="ha-group-title">Exámenes</div><label class="ha-check"><input type="checkbox" ${haChecked.examenAprobado ? "checked" : ""} onchange="haChecked.examenAprobado=this.checked;renderHistoriaAcademica()"> Aprobado</label><label class="ha-check"><input type="checkbox"> Desaprobado</label><label class="ha-check"><input type="checkbox"> Ausente</label><div class="ha-group-title">Reconocimientos</div><label class="ha-check"><input type="checkbox"> Equivalencias aprobadas</label><label class="ha-check"><input type="checkbox"> Equivalencias desaprobadas</label><label class="ha-check"><input type="checkbox"> Aprobaciones por resolución</label><label class="ha-check"><input type="checkbox"> Créditos</label></aside><div>${rightContent}</div></div>`;
      const inp = document.getElementById("haSearchInput");
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    }
    function setDatosTab(encodedTab) {
      datosSubSection = decodeURIComponent(encodedTab);
      renderDatosPersonales();
    }
    function renderDatosPersonales() {
      const main = document.getElementById("portalMainContent");
      const tabs = ["Datos personales", "Domicilio", "Datos de contacto", "Financiamiento", "Datos laborales", "Deportes", "Datos de salud", "Preferencias de Institución y Propuesta", "Actuación docente / no docente", "Actuación profesional", "Allegados", "Discapacidad"];
      const sideHtml = tabs.map(t => `<button type="button" class="${datosSubSection === t ? "active" : ""}" data-tab="${encodeURIComponent(t)}" onclick="setDatosTab(this.dataset.tab)">${t}</button>`).join("");
      main.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;"><h1 class="page-title-blue" style="margin:0;">Mis datos personales</h1><button type="button" class="btn-confirmar-top" onclick="alert('Datos personales confirmados correctamente.')">✓ Confirmar</button></div><div class="datos-layout"><div><div class="datos-side-menu">${sideHtml}</div><div class="datos-info-card"><div style="margin-bottom:8px;"><strong>Última confirmación: 19/11/2023</strong></div><div style="margin-bottom:8px;">Los campos marcados con (*) son obligatorios.</div><div>Una vez que hayas actualizado tus datos, presioná el botón <strong>"Confirmar"</strong>.</div></div></div><div><div class="warning-banner-datos"><div class="warning-circle-icon">!</div><div style="font-size:12.5px;color:#444;">Tus datos no están vigentes. Si tenés algún dato para actualizar modificalo. Para finalizar, hayas o no realizado cambios, debés presionar el botón "Confirmar" para indicar que están actualizados.</div></div><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;"><h2 style="margin:0;font-size:18px;color:#666;font-weight:400;">${datosSubSection}</h2><button type="button" class="btn-guardar-celeste" onclick="alert('Cambios guardados en la sesión actual.')">Guardar</button></div><div class="avatar-placeholder"><svg width="82" height="82" viewBox="0 0 64 64" fill="#ffffff"><circle cx="32" cy="22" r="13"/><path d="M10 60 C10 43, 54 43, 54 60 Z"/></svg></div><div class="datos-grid-2"><div class="form-group"><label>Apellido</label><input class="form-control" style="background:#f2f2f2;" value="GUANOLEMA GUAMAN" readonly /></div><div class="form-group"><label>Nombres</label><input class="form-control" style="background:#f2f2f2;" value="CARLOS STEVEN" readonly /></div><div class="form-group"><label>Nombre de Pila Elegido<br><span style="font-weight:400;font-size:11.5px;">Ley de Identidad de Género 26.743</span></label><input class="form-control" value="Carlos" /></div><div></div><div class="form-group"><label>Tipo de documento</label><input class="form-control" style="background:#f2f2f2;" value="Doc. Nac. de Identidad Temporario" readonly /></div><div class="form-group"><label>Número de documento</label><input class="form-control" style="background:#f2f2f2;" value="96261794" readonly /></div><div class="form-group"><label>Número de CUIL (sin guiones)</label><input class="form-control" style="background:#f2f2f2;" value="20962617949" readonly /></div><div class="form-group"><label>Género</label><select class="form-control" style="background:#f2f2f2;" disabled><option selected>Masculino</option></select></div><div class="form-group"><label>Identidad de Género y Diversidad: ¿Cuál de estas opciones considerás que te describe mejor?</label><select class="form-control"><option selected>Varón</option><option>Mujer</option><option>No binario</option><option>Prefiero no responder</option></select></div></div><div class="datos-panel-card"><div class="datos-panel-head"><span>Situación familiar</span><span>⇅</span></div><div class="datos-panel-body"><div class="datos-grid-2" style="margin-bottom:0;"><div class="form-group"><label>Estado civil (*)</label><select class="form-control"><option selected>Soltero</option><option>Casado</option></select></div><div class="form-group"><label>¿Estás unido de hecho?</label><input type="checkbox" style="margin-top:8px;" /></div><div class="form-group"><label>Cantidad de hijos</label><select class="form-control"><option selected>No tiene</option><option>1</option><option>2 o más</option></select></div><div class="form-group"><label>Cantidad de familiares a cargo</label><select class="form-control"><option selected>No tiene</option><option>1</option><option>2 o más</option></select></div><div class="form-group"><label>Situación de tu padre</label><select class="form-control"><option selected>Vive</option><option>No vive</option></select></div><div class="form-group"><label>Situación de tu madre</label><select class="form-control"><option selected>Vive</option><option>No vive</option></select></div></div></div></div><div class="datos-panel-card"><div class="datos-panel-head"><span>Pueblos originarios</span><span>⇅</span></div><div class="datos-panel-body"><div class="form-group" style="max-width:340px;margin-bottom:0;"><label>¿Pertenecés a algún pueblo originario?</label><select class="form-control"><option selected>No desea responder</option><option>Sí</option><option>No</option></select></div></div></div><div style="text-align:right;"><button type="button" class="btn-guardar-celeste" onclick="alert('Cambios guardados en la sesión actual.')">Guardar</button></div></div></div>`;
    }
    function exportHistoriaCSV() {
      const header = ["Código", "Actividad", "Calificación", "Estado", "Fecha", "Origen"];
      const lines = [header.join(",")].concat(NOTAS_CUADERNO.map(m => `"${m.codigo}","${m.nombre}","${m.displayNota}","${m.estado}","${m.fecha}","${m.tipo}"`));
      downloadCSV(lines.join("\n"), "historia_academica_unlp.csv");
    }
    function exportPlanCSV() {
      const header = ["Actividad", "Tipo", "Año", "Nota", "Origen"];
      const lines = [header.join(",")].concat(PLAN_ESTUDIO_MATERIAS.map(m => `"${m.nombre}","${m.tipo}","${m.anio}","${m.nota}","${m.origen}"`));
      downloadCSV(lines.join("\n"), "plan_estudio_medicina_unlp.csv");
    }
    function downloadCSV(content, filename) {
      const blob = new Blob(["\ufeff" + content], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    }
