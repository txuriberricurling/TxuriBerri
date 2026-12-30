// ============================================================
//  App C.H. Txuri-Berri · v3
//  © 2026 C.H. Txuri-Berri
// ============================================================
import { CONFIG } from './config.js';

const DEMO = !CONFIG.firebase.apiKey || CONFIG.firebase.apiKey.startsWith('PEGAR');
const $ = i => document.getElementById(i);
const esc = s => (s ?? '').toString().replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const eur = (n, m = 'EUR') => { try { return new Intl.NumberFormat('es-ES', { style: 'currency', currency: m }).format(n || 0) } catch { return (n || 0).toFixed(2) + ' ' + m } };
const r2 = n => Math.round((n + Number.EPSILON) * 100) / 100;
const fF = s => s ? s.split('-').reverse().join('/') : '';
const hoyStr = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10) };
const HOY = hoyStr();
const dd = (a, b) => Math.round(Math.abs(new Date(a) - new Date(b)) / 864e5);
const opt = (v, t, s) => `<option value="${esc(v)}"${s ? ' selected' : ''}>${esc(t ?? v)}</option>`;
const nid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const LOGO = 'logo.png';
function toast(t) { const e = $('toast'); e.textContent = t; e.classList.add('ver'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('ver'), 2800) }
function dialogo(html, botones) { return new Promise(res => { $('dlgC').innerHTML = html; $('dlgB').innerHTML = botones.map((b, i) => `<button class="btn ${b.c || ''}" data-i="${i}">${esc(b.t)}</button>`).join(''); const d = $('dlg'); $('dlgB').querySelectorAll('button').forEach(x => x.onclick = () => { const v = typeof botones[+x.dataset.i].v === 'function' ? botones[+x.dataset.i].v() : botones[+x.dataset.i].v; d.close(); res(v) }); d.showModal() }) }
const confirmar = (t, si = 'Sí', no = 'Cancelar', c = '') => dialogo(`<p>${t}</p>`, [{ t: no, c: 'sec', v: false }, { t: si, c, v: true }]);
const aviso = t => dialogo(`<p>${esc(t)}</p>`, [{ t: 'Entendido', c: '', v: true }]);

// ===== temporadas =====
const tempDe = f => { const y = +f.slice(0, 4), m = +f.slice(5, 7); const a = m >= 8 ? y : y - 1; return `${a}-${String((a + 1) % 100).padStart(2, '0')}` };
const TACT = tempDe(HOY);
const abierta = t => +t.slice(0, 4) >= +TACT.slice(0, 4) - 1;
const tempsLista = () => { const a = +TACT.slice(0, 4); const s = new Set([TACT]); for (let y = a + 1; y >= 2022; y--) s.add(`${y}-${String((y + 1) % 100).padStart(2, '0')}`); [...ACT.map(x => x.ini), ...REG.map(x => x.f)].forEach(f => f && s.add(tempDe(f))); return [...s].sort().reverse() };
const tempPMD = f => { const y = +f.slice(0, 4), m = +f.slice(5, 7); const a = m >= 9 ? y : y - 1; return `${a}-${String((a + 1) % 100).padStart(2, '0')}` };
const MESES_T = t => { const y = +t.slice(0, 4); return Array.from({ length: 12 }, (_, k) => `${k < 5 ? y : y + 1}-${String((k + 7) % 12 + 1).padStart(2, '0')}`) };
const NOM_MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const nomMes = ym => NOM_MES[+ym.slice(5, 7) - 1];

// ===== países =====
const ISO = 'ES AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW'.split(' ');
const PAISES = (() => { let dn; try { dn = new Intl.DisplayNames(['es'], { type: 'region' }) } catch { } const l = ISO.map(c => { try { return dn ? dn.of(c) : c } catch { return c } }); const [es, ...r] = l; return [es, ...r.sort((a, b) => a.localeCompare(b, 'es'))] })();
const selPais = (id, v) => `<select id="${id}">${PAISES.map(p => opt(p, p, p === (v || 'España'))).join('')}</select>`;
const MODS = ['Masculino', 'Femenino', 'Dobles mixto', 'Mixto'];
// modalidad: una actividad puede tener varias (se guarda como lista; las antiguas tienen una sola)
const modsDe = a => { const m = a?.mod; return (Array.isArray(m) ? m : m ? [m] : []).filter(x => MODS.includes(x)) };
const modTxt = a => { const m = modsDe(a); return !m.length ? '—' : m.length === MODS.length ? 'Todas las modalidades' : MODS.filter(x => m.includes(x)).join(' · ') };
const tieneMod = (a, m) => modsDe(a).includes(m);
const modsHTML = (id, sel, ro) => `<div class="mods" id="${id}">${MODS.map(m => `<label class="modck"><input type="checkbox" value="${m}" ${sel.includes(m) ? 'checked' : ''} ${ro ? 'disabled' : ''}> ${m}</label>`).join('')}<button type="button" class="btn sec peq" data-todas="${id}" ${ro ? 'disabled' : ''}>Todas</button></div>`;
const leerMods = id => [...document.querySelectorAll(`#${id} input:checked`)].map(x => x.value);
document.addEventListener('click', e => { const b = e.target.closest('[data-todas]'); if (!b) return; const cs = [...document.querySelectorAll(`#${b.dataset.todas} input`)], todas = cs.every(c => c.checked); cs.forEach(c => { c.checked = !todas; c.dispatchEvent(new Event('change', { bubbles: true })) }) });
document.head.insertAdjacentHTML('beforeend', '<style>.mods{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.modck{display:inline-flex;align-items:center;gap:5px;border:1.5px solid var(--borde,#dfe5ee);border-radius:999px;padding:5px 10px;margin:0;font-weight:600;font-size:14px;cursor:pointer;color:inherit}.modck:has(input:checked){border-color:var(--azt,#1f4e9c);background:var(--tenue,#e7eef9)}.modck input{width:auto;margin:0}</style>');

// ===== adelantos de jugadores =====
const NI = 'No incluir', C_ADEL = 'Adelantos de jugadores', C_DEV = 'Devolución de adelantos';
const esAdel = r => r.mov === 'ingreso' && r.conc === C_ADEL, esDev = r => r.mov === 'gasto' && r.conc === C_DEV;
const situAdel = () => REG.filter(esAdel).map(a => { const dv = REG.filter(r => esDev(r) && r.dev?.adel === a.id).sort((x, y) => x.f.localeCompare(y.f)); const d = r2(dv.reduce((s, r) => s + r.total, 0)); return { a, dv, d, p: r2(a.total - d) } });
function migrarAdel() {
  const k = CFG.gasto.findIndex(c => c.n === 'Adelanto jugadores'); if (k >= 0) CFG.gasto.splice(k, 1);
  if (!CFG.gasto.some(c => c.n === C_DEV)) { CFG.gasto.push({ n: C_DEV, pmd: NI, kir: NI, gv: NI, res: 'Adelanto jugadores', activo: true }); const o = CFG.gasto.findIndex(c => c.n === 'Otros gastos'); if (o >= 0) CFG.gasto.push(...CFG.gasto.splice(o, 1)); }
  if (!CFG.ingreso.some(c => c.n === C_ADEL)) { const o = CFG.ingreso.findIndex(c => c.n === 'Otros ingresos'); CFG.ingreso.splice(o >= 0 ? o : CFG.ingreso.length, 0, { n: C_ADEL, pmd: NI, kir: NI, gv: NI, activo: true }) }
}

// ===== configuración por defecto =====
const CFG_DEF = () => ({
  justificantes: ['Abono', 'Factura', 'Otros', 'Recibo', 'Ticket'],
  origenes: ['Cuotas de socios', 'Diputación Foral de Gipuzkoa', 'Gobierno Vasco', 'Patrocinio', 'Patronato Municipal de Deportes', 'Otros'],
  categorias: ['Competición', 'Concentración', 'Entrenamiento', 'Gestión del club', 'Torneo'],
  gasto: [
    ['Alojamiento', 'Alojamiento', 'Alojamiento', 'Alojamiento', 'Alojamiento'],
    ['Alquiler instalación', 'Alquiler instalaciones', 'Alquiler instalaciones', 'Otros gastos', 'Alquiler instalaciones'],
    ['Desplazamiento', 'Desplazamiento', 'Desplazamiento', 'Desplazamiento', 'Desplazamiento'],
    ['Devolución de adelantos', NI, NI, NI, 'Adelanto jugadores'],
    ['Devoluciones', 'Otros gastos', 'Otros gastos', 'Otros gastos', 'Otros gastos'],
    ['Equipaciones', 'Material deportivo', 'Material deportivo', 'Otros gastos', 'Material deportivo'],
    ['Fianzas', 'Fianzas', 'Fianzas', 'Otros gastos', 'Fianzas'],
    ['Gastos / comisiones', 'Otros gastos', 'Otros gastos', 'Otros gastos', 'Otros gastos'],
    ['Inscripción', 'Inscripciones', 'Inscripción', 'Otros gastos', 'Inscripciones'],
    ['Licencias', 'Licencias deportivas', 'Licencias', 'Otros gastos', 'Licencias deportivas'],
    ['Manutención', 'Manutención', 'Dietas', 'Otros gastos', 'Manutención'],
    ['Material deportivo', 'Material deportivo', 'Material deportivo', 'Otros gastos', 'Material deportivo'],
    ['Otros gastos', 'Otros gastos', 'Otros gastos', 'Otros gastos', 'Otros gastos']].map(([n, pmd, kir, gv, res]) => ({ n, pmd, kir, gv, res, activo: true })),
  ingreso: [
    ['Cuotas socios y deportistas', 'Cuotas socios y deportistas', 'Cuotas', 'Aportación de la entidad solicitante'],
    ['Patrocinio privado', 'Patrocinio privado', 'Patrocinio privado', 'Aportaciones de entidades privadas'],
    ['Subvención PMD', 'Subvención PMD', 'Subvención PMD', 'Aportaciones de entes públicos'],
    ['Subvención Kirolgi', 'Subvención Kirolgi', 'Fundación Kirolgi', 'Aportaciones de entidades privadas'],
    ['Subvención Gobierno Vasco', 'Subvención GV', 'Subvención Gobierno Vasco', 'Aportaciones de entes públicos'],
    ['RFEDH', 'RFEDH', 'RFEDH', 'Aportaciones de entes públicos'],
    ['Devoluciones de fianzas', 'Devoluciones fianzas', 'Otros ingresos', 'Otros ingresos'],
    ['Adelantos de jugadores', NI, NI, NI],
    ['Otros ingresos', 'Otros ingresos', 'Otros ingresos', 'Otros ingresos']].map(([n, pmd, kir, gv]) => ({ n, pmd, kir, gv, activo: true })),
  monedas: ['EUR', 'CHF', 'CZK', 'DKK', 'SEK', 'USD', 'CAD'],
  conc: { dias: 15, tol: 0.02, m15: true },
  mem: {
    agr: ['Federación Guipuzcoana de Deportes de Invierno', 'Federación Vasca de Deportes de Invierno', 'Patronato Municipal de Deportes, Donostia', 'Servicio de Deportes de la Diputación Foral de Guipúzcoa', 'Departamento de Educación, Política Lingüística y Cultura del Gobierno Vasco'],
    titD: 'MEMORIA {periodo} CURLING', titE: 'MEMORIA ECONÓMICA {periodo}',
    secD: { Portada: true, 'Licencias y técnicos': true, 'Planificación': true, 'Resumen de resultados': true, 'Resultados': true, 'Agradecimientos': true },
    secE: { Portada: true, 'Resumen': true, 'Cuenta de resultados': true, 'Financiación': true, 'Coste por actividad': true, 'España / extranjero, modalidad y representación': true, 'Presupuesto': true, 'Evolución mensual': true, 'Pendientes': true, 'Conclusiones': true }
  },
  cuotas: {}
});
const CLUB_DEF = () => ({ nombre: 'CLUB HIELO TXURI BERRI CURLING', cif: '', dir: 'Paseo de Anoeta 24 (Palacio del Hielo)', cp: '20014 DONOSTIA-SAN SEBASTIÁN', tel: '626479629', email: 'txuriberri_curling@hotmail.com' });
const PMD_G = ['Desplazamiento', 'Alojamiento', 'Manutención', 'Inscripciones', 'Alquiler instalaciones', 'Licencias deportivas', 'Material deportivo', 'Fianzas', 'Otros gastos'];
const PMD_I = ['Cuotas socios y deportistas', 'Patrocinio privado', 'Subvención Kirolgi', 'Subvención PMD', 'Subvención GV', 'RFEDH', 'Devoluciones fianzas', 'Otros ingresos'];
const KIR_G = [['Licencias', 'Jokalarien lizentziak', 'Licencias de los jugadores'], ['Inscripción', 'Lehiaketan taldeen izenematea', 'Inscripción equipos en la competición'], ['Alquiler instalaciones', 'Instalazioetako alokaerak', 'Alquiler instalaciones'], ['Alojamiento', 'Ostatua', 'Alojamiento'], ['Desplazamiento', 'Garraio gastuak', 'Desplazamiento'], ['Dietas', 'Dietak', 'Dietas'], ['Otros gastos', 'Beste gastuak', 'Otros gastos'], ['Fianzas', 'Fidantzak', 'Fianzas'], ['Material deportivo', 'Kirol ekipamenduak', 'Material deportivo']];
const KIR_I = [['Cuotas', 'Bazkide edo kirolarien kuotak', 'Cuotas de socios y deportistas'], ['Patrocinio privado', 'Babeslegoa', 'Patrocinio privado'], ['Subvención Ayuntamiento', 'Udalaren diru laguntza', 'Subvención Ayuntamiento'], ['Subvención PMD', 'KUPen diru laguntza', 'Subvención PMD'], ['Fundación Kirolgi', 'Fundación Kirolgi', 'Fundación Kirolgi'], ['Subvención Gobierno Vasco', 'Eusko Jaurlaritzaren dirulaguntza', 'Subvención Gobierno Vasco'], ['RFEDH', 'RFEDH', 'RFEDH'], ['Otros ingresos', 'Beste diru-sarrerak', 'Otros ingresos']];
const GV_G = ['Desplazamiento', 'Alojamiento', 'Otros gastos'];
const RES_C = ['Desplazamiento', 'Alojamiento', 'Manutención', 'Inscripciones', 'Alquiler instalaciones', 'Licencias deportivas', 'Material deportivo', 'Fianzas', 'Adelanto jugadores', 'Otros gastos'];

// ===== estado en memoria =====
let CFG = CFG_DEF(), CLUB = CLUB_DEF();
let ACT = [], REG = [], MED = [], USR = [], PERS = [], PRES = {}, PRESX = {}, CUO = {}, CAL = [], PROV = [];
const nP = s => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\b(s\.?\s?l\.?u?|s\.?\s?a\.?u?|s\.?\s?coop\.?|gmbh|ltd|sas)\b\.?/g, ' ').replace(/[^a-z0-9ñ]+/g, ' ').trim();
const nCif = s => (s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
let _ixP = null;
let usuario = null, rol = 'usuario';
const cg = n => CFG.gasto.find(c => c.n === n) || CFG.gasto.at(-1);
const ci = n => CFG.ingreso.find(c => c.n === n) || CFG.ingreso.at(-1);
const esPrincipal = () => (usuario?.email || '').toLowerCase() === CONFIG.adminPrincipal.toLowerCase() && (DEMO || !!fb?.auth?.currentUser?.emailVerified);
// la cuenta principal del club no crea registros (así cada registro queda a nombre de una persona real); sí puede editarlos y conciliarlos
const puedeCrearReg = () => editable() && !esPrincipal();
const AVISO_PRINC = 'La cuenta principal del club no crea registros nuevos: así cada registro queda a nombre de una persona real. Entra con tu cuenta personal para crearlos. Con esta cuenta puedes revisar, editar, corregir y conciliar los registros de todos.';
const puedeInterna = () => rol === 'miembro' || rol === 'admin';
const esAdmin = () => rol === 'admin';
const actN = id => ACT.find(a => a.id === id)?.nombre || '—';
const medio = id => MED.find(x => x.id === id);
const medN = id => { const m = medio(id); return m ? `···${m.u4} ${m.tit}` : '' };
const titDe = m => m.titular === 'club' ? 'Club' : m.titular === 'clubpersona' ? `Club - ${m.persona}` : (m.persona || '');
const pn = id => PERS.find(p => p.id === id)?.n || '';
const pnCorto = id => pn(id).split(' ')[0];

// ===== Firebase =====
let fb = null;
const limpio = o => JSON.parse(JSON.stringify(o, (k, v) => v === undefined ? null : v));
async function guardar(col, obj) { if (DEMO) return; const { id, ...d } = obj; await fb.setDoc(fb.doc(fb.db, col, id), limpio(d)) }
async function borrar(col, id) { if (DEMO) return; await fb.deleteDoc(fb.doc(fb.db, col, id)) }
async function lista(col) { if (DEMO) return []; const s = await fb.getDocs(fb.collection(fb.db, col)); return s.docs.map(d => ({ id: d.id, ...d.data() })) }
async function leerDoc(col, id) { if (DEMO) return null; const s = await fb.getDoc(fb.doc(fb.db, col, id)); return s.exists() ? s.data() : null }
function fallo(e) { console.error(e); toast('No se pudo guardar: ' + (e.code === 'permission-denied' ? 'sin permiso (¿temporada cerrada o rol?)' : e.message)) }
const G = (col, obj) => guardar(col, obj).catch(fallo);
// actividades: se guardan también en «calendario» (copia pública con los datos básicos)
const pubAct = a => ({ id: a.id, nombre: a.nombre, ini: a.ini, fin: a.fin, lugar: a.lugar, pais: a.pais, mod: a.mod, tipo: a.tipo, cat: a.cat, rep: a.rep });
async function guardarAct(a) { await guardar('actividades', a); if (!a.fija) await guardar('calendario', pubAct(a)) }
async function borrarAct(a) { await borrar('actividades', a.id); await borrar('calendario', a.id).catch(() => { }) }
async function guardarCfg(motivo) { if (motivo) await G('historial', { id: nid(), f: new Date().toISOString(), por: usuario.nombre, que: motivo }); return G('config', { id: 'app', cfg: CFG, club: CLUB }) }

async function cargarInterna() {
  if (DEMO) { asegurarSinEvento(); return }
  const [cfg, a, r, m, u, p, pr, cu, pv] = await Promise.all([leerDoc('config', 'app'), lista('actividades'), lista('registros'), lista('mediosPago'), lista('usuarios').catch(() => []), lista('personas'), lista('presupuestos'), lista('cuotas'), lista('proveedores').catch(() => [])]);
  if (cfg) { const d = CFG_DEF(); CFG = { ...d, ...cfg.cfg, mem: { ...d.mem, ...(cfg.cfg?.mem || {}) } }; CLUB = { ...CLUB_DEF(), ...cfg.club } }
  else if (esAdmin()) await guardarCfg();
  migrarAdel();
  if (!CFG.conc.m15) { const c = CFG.conc.dias === 10; CFG.conc.m15 = true; if (c) { CFG.conc.dias = 15; if (esAdmin()) guardarCfg('Margen de conciliación: ±15 días').catch(() => { }) } }
  ACT = a; REG = r; MED = m; USR = u; PERS = p; PROV = pv; _ixP = null;
  PRES = {}; PRESX = {}; pr.forEach(d => { Object.assign(PRES, d.acts || {}); PRESX[d.id] = { lineas: d.lineas || [], ingresos: d.ingresos || [], quitadas: d.quitadas || [] } });
  CUO = {}; cu.forEach(d => CUO[d.id] = d.pagos || {});
  asegurarSinEvento(); setTimeout(() => sincProv().catch(() => { }), 0);
}
function asegurarSinEvento() {
  [TACT, `${+TACT.slice(0, 4) - 1}-${TACT.slice(2, 4)}`].forEach(t => {
    const id = 'sinevento-' + t;
    if (!ACT.find(a => a.id === id)) { const y = +t.slice(0, 4); const a = { id, nombre: 'Gastos sin evento', fija: true, tipo: 'otros', cat: 'Gestión del club', mod: '—', rep: 'Club', lugar: '—', pais: 'España', ini: `${y}-08-01`, fin: `${y + 1}-07-31`, mem: { equipos: [], asis: [], staff: [], fotos: [] } }; ACT.push(a); if (puedeInterna()) guardarAct(a).catch(fallo) }
  });
}

// ===== autenticación =====
async function iniciar() {
  $('carga').classList.add('oculto');
  if (DEMO) { $('banner').classList.remove('oculto'); usuario = { uid: 'demo', nombre: 'Modo prueba', email: CONFIG.adminPrincipal }; rol = 'admin'; await cargarInterna(); return ir('inicio') }
  const V = '11.0.2';
  const app = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
  const auth = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`);
  const fs = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
  const a = app.initializeApp(CONFIG.firebase);
  fb = { ...auth, ...fs, auth: auth.getAuth(a), db: fs.getFirestore(a) };
  $('bEntrar').onclick = async () => { try { await fb.signInWithEmailAndPassword(fb.auth, $('lEmail').value.trim(), $('lPass').value) } catch (e) { toast(errAuth(e)) } };
  $('bCrear').onclick = async () => {
    if ($('bloqueNombre').classList.contains('oculto')) { $('bloqueNombre').classList.remove('oculto'); $('bCrear').textContent = 'Confirmar registro'; $('lNombre').focus(); return }
    if (!$('lNombre').value.trim()) return toast('Escribe tu nombre');
    try { const c = await fb.createUserWithEmailAndPassword(fb.auth, $('lEmail').value.trim(), $('lPass').value); await fb.updateProfile(c.user, { displayName: $('lNombre').value.trim() }); try { await fb.sendEmailVerification(c.user); toast('Te hemos enviado un correo para verificar tu cuenta') } catch (er) { } await perfil(c.user) } catch (e) { toast(errAuth(e)) }
  };
  $('bGoogle').onclick = async () => { try { await fb.signInWithPopup(fb.auth, new fb.GoogleAuthProvider()) } catch (e) { toast(errAuth(e)) } };
  $('bOlvido').onclick = async e => { e.preventDefault(); const em = $('lEmail').value.trim(); if (!em) return toast('Escribe tu correo arriba'); try { await fb.sendPasswordResetEmail(fb.auth, em); toast('Te hemos enviado un correo para cambiarla') } catch (er) { toast(errAuth(er)) } };
  fb.onAuthStateChanged(fb.auth, async u => {
    if (!u) { usuario = null; return ir('login') }
    $('carga').classList.remove('oculto');
    try {
      const p = await perfil(u);
      usuario = { uid: u.uid, nombre: p.nombre || u.displayName || u.email, email: u.email };
      rol = esPrincipal() ? 'admin' : (p.rol || 'usuario');
      if (puedeInterna()) await cargarInterna(); else CAL = await lista('calendario').catch(() => []);
      ir('inicio');
    } catch (e) { console.error(e); toast('Error al cargar: ' + e.message) }
    $('carga').classList.add('oculto');
  });
}
async function perfil(u) {
  const ref = fb.doc(fb.db, 'usuarios', u.uid); const s = await fb.getDoc(ref);
  if (s.exists()) { const d = s.data(); if (d.verificado !== !!u.emailVerified) { try { await fb.updateDoc(ref, { verificado: !!u.emailVerified }); d.verificado = !!u.emailVerified } catch (e) { } } return d }
  const princ = (u.email || '').toLowerCase() === CONFIG.adminPrincipal.toLowerCase() && u.emailVerified;
  const d = { nombre: $('lNombre').value.trim() || u.displayName || u.email, email: u.email, rol: princ ? 'admin' : 'usuario', verificado: !!u.emailVerified, creado: new Date().toISOString() };
  await fb.setDoc(ref, d); return d;
}
function errAuth(e) { const c = e.code || ''; if (/invalid-credential|wrong-password|user-not-found/.test(c)) return 'Correo o contraseña incorrectos'; if (c.includes('email-already')) return 'Ese correo ya está registrado'; if (c.includes('weak-password')) return 'La contraseña debe tener al menos 6 caracteres'; if (c.includes('invalid-email')) return 'Correo no válido'; if (c.includes('popup')) return 'Se cerró la ventana de Google'; if (c.includes('unauthorized-domain')) return 'Dominio no autorizado en Firebase (ver guía)'; return 'Error: ' + (e.message || c) }

// ===== navegación =====
const NOMROL = { usuario: 'Usuario', miembro: 'Miembro', admin: 'Administrador' };
let zona = 'gestion', vista = 'registros', temp = TACT, editando = null, actMem = null, infSel = null;
const editable = () => abierta(temp);
const actsT = () => ACT.filter(a => tempDe(a.ini) === temp);
const regsT = () => REG.filter(r => tempDe(r.f) === temp);
function ir(p) {
  ['login', 'inicio', 'zona'].forEach(x => $(x).classList.toggle('oculto', x !== p)); window.scrollTo(0, 0);
  if (p === 'inicio') { $('iUser').textContent = `${usuario.nombre} · ${NOMROL[rol]}`; document.querySelectorAll('[data-zona] .lock').forEach(l => l.classList.toggle('oculto', puedeInterna())) }
  if (p === 'zona') pintar();
}
document.querySelectorAll('[data-salir]').forEach(b => b.onclick = () => DEMO ? toast('En modo prueba no hay sesión') : fb.signOut(fb.auth));
$('bInicio').onclick = async () => { if (await puedeSalir()) ir('inicio') };
document.querySelectorAll('[data-zona]').forEach(ic => ic.onclick = ic.onkeydown = e => {
  if (e.type === 'keydown' && e.key !== 'Enter') return;
  if (!['calendario', 'palmares'].includes(ic.dataset.zona) && !puedeInterna()) return dialogo('<h2>Zona interna</h2><p>Esta sección es solo para miembros y administradores del club. Pide acceso a un administrador.</p>', [{ t: 'Entendido', v: 1 }]);
  zona = ic.dataset.zona; vista = zona === 'gestion' && esPrincipal() ? 'registros' : ZONAS[zona].tabs[0][0]; calMes = HOY.slice(0, 7); editando = null; actMem = null; infSel = null; ir('zona');
});
const ZONAS = {
  calendario: { t: 'Calendario', temp: false, tabs: [['calmes', 'Mes'], ['callista', 'Próximas'], ['calpas', 'Pasadas']] },
  gestion: { t: 'Gestión', temp: true, tabs: [['nuevo', 'Nuevo registro'], ['registros', 'Registros'], ['conciliar', 'Conciliar'], ['presupuestos', 'Presupuestos'], ['adelantos', 'Adelantos'], ['proveedores', 'Proveedores'], ['actividades', 'Actividades'], ['informes', 'Informes']] },
  memorias: { t: 'Memorias', temp: true, tabs: [['mact', 'Actividades'], ['plantilla', 'Plantilla'], ['crear', 'Crear memoria']] },
  cuotas: { t: 'Cuotas', temp: true, tabs: [['cuadricula', 'Cuotas'], ['pendientes', 'Pendientes']] },
  palmares: { t: 'Palmarés', temp: false, tabs: [['palver', 'Palmarés'], ['paledit', 'Editar resultados', 'admin'], ['paldep', 'Deportistas', 'admin']] },
  seguro: { t: 'Seguro / Accidente', temp: false, tabs: [['accidente', 'Accidente'], ['segdatos', 'Datos del seguro']] },
  ajustes: { t: 'Ajustes', temp: false, tabs: [['usuarios', 'Usuarios'], ['club', 'Datos del club'], ['socios', 'Integrantes y cuotas'], ['cgestion', 'Gestión'], ['cmemorias', 'Memorias']] }
};
function pintar() {
  const Z = ZONAS[zona];
  $('zTit').textContent = Z.t; $('zUser').textContent = `${zona === 'calendario' ? 'Actividades del club' : zona === 'seguro' ? 'Allianz · Federación Vasca de Deporte de Invierno' : zona === 'palmares' ? 'Historia del club' : 'Zona interna'} · ${NOMROL[rol]}`;
  $('tabs').innerHTML = Z.tabs.filter(t => !t[2] || (t[2] === 'admin' ? esAdmin() : puedeInterna())).map(([v, t]) => `<button data-v="${v}" class="${v === vista ? 'on' : ''}">${t}</button>`).join('');
  $('tabs').querySelectorAll('button').forEach(b => b.onclick = async () => { if (!await puedeSalir()) return; vista = b.dataset.v; editando = null; actMem = null; infSel = null; pintar(); window.scrollTo(0, 0) });
  const muestraT = Z.temp && vista !== 'crear';
  $('barTemp').classList.toggle('oculto', !muestraT);
  $('selTemp').innerHTML = tempsLista().map(t => opt(t, t, t === temp)).join('');
  $('selTemp').onchange = async () => { if (!await puedeSalir()) { $('selTemp').value = temp; return } temp = $('selTemp').value; actMem = null; editando = null; pintar() };
  $('estTemp').innerHTML = temp === TACT ? '<span class="chip ok">Actual</span>' : abierta(temp) ? (+temp.slice(0, 4) > +TACT.slice(0, 4) ? '<span class="chip inf">Próxima</span>' : '<span class="chip pend">Anterior · editable</span>') : '<span class="chip mal">Cerrada</span>';
  $('avisoCerrada').classList.toggle('oculto', editable() || !muestraT);
  VISTAS[vista]();
}
const V = html => { $('vista').innerHTML = html };
// aviso al salir de una pantalla con trabajo sin guardar (conciliación)
let salirGuard = null; const CONC_HIST = [];
async function puedeSalir() { const g = salirGuard; if (!g) return true; if (g.pendiente() && !await confirmar(g.msg || 'Hay cambios sin guardar. ¿Salir igualmente?', 'Salir sin guardar', 'Quedarme', 'rojo')) return false; salirGuard = null; try { await g.alSalir?.() } catch (e) { } return true }
window.addEventListener('beforeunload', e => { if (salirGuard?.pendiente()) { e.preventDefault(); e.returnValue = '' } });
const VISTAS = {};

// ===== zoom =====
const ZM = (() => { try { return JSON.parse(localStorage.getItem('txb_zoom') || '{}') } catch { return {} } })();
function zoomUI(inner, acciones = '') { return `<div class="zbar"><button class="btn sec peq" data-z="-" aria-label="Reducir">−</button><button class="btn sec peq" data-z="+" aria-label="Ampliar">+</button><button class="btn sec peq" data-z="fit">Ajustar</button><button class="btn sec peq" data-z="1">100 %</button><span class="aviso" id="zv"></span><span style="flex:1"></span>${acciones}</div><div class="zwrap"><div class="zin" id="zin">${inner}</div></div>` }
function initZoom(k) {
  const zin = $('zin'), zw = document.querySelector('.zwrap'); if (!zin) return;
  const set = z => { z = Math.max(.25, Math.min(2.5, z)); ZM[k] = z; zin.style.zoom = z; $('zv').textContent = Math.round(z * 100) + ' %'; try { localStorage.setItem('txb_zoom', JSON.stringify(ZM)) } catch { } };
  const fit = () => { zin.style.zoom = 1; set(Math.min(1, zw.clientWidth / zin.scrollWidth)) };
  document.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { const v = b.dataset.z; if (v === 'fit') fit(); else if (v === '1') set(1); else set((ZM[k] || 1) + (v === '+' ? .1 : -.1)) });
  ZM[k] ? set(ZM[k]) : fit();
}

// ===== exportar =====
const tdn = (v, extra = '') => `<td class="n" data-t="n" data-v="${r2(v || 0)}" data-z="#,##0.00 €" ${extra}>${eur(v)}</td>`;
function exportarExcel(nombre, hojas, fuente) {
  const wb = XLSX.utils.book_new(); const usados = new Set();
  const tablas = hojas || [...(fuente || $('zin')).querySelectorAll('table')].map((t, i) => [t.dataset.hoja || ('Hoja ' + (i + 1)), t]);
  tablas.forEach(([n, t]) => { let nm = n.replace(/[\\\/?*\[\]:]/g, '').slice(0, 31) || 'Hoja'; let k = 2; while (usados.has(nm)) nm = nm.slice(0, 28) + ' ' + k++; usados.add(nm); XLSX.utils.book_append_sheet(wb, XLSX.utils.table_to_sheet(t), nm) });
  XLSX.writeFile(wb, nombre.replace(/[^\w\- ]+/g, '_') + '.xlsx');
}
async function exportarPDF(nombre, horizontal, fuente) {
  const z = document.createElement('div'); z.className = 'export'; z.innerHTML = (fuente || $('zin')).innerHTML; if (horizontal) z.style.width = '1080px';
  z.querySelectorAll('[contenteditable]').forEach(e => e.removeAttribute('contenteditable'));
  z.querySelectorAll('button,.cerrada,.seg').forEach(e => e.remove());
  toast('Generando PDF…');
  try {
    const logo = await logoData();
    await html2pdf().set({ margin: [24, 8, 22, 8], filename: nombre.replace(/[^\w\- ]+/g, '_') + '.pdf', image: { type: 'jpeg', quality: .95 }, html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff', scrollX: 0, scrollY: 0 }, jsPDF: { unit: 'mm', format: 'a4', orientation: horizontal ? 'landscape' : 'portrait' }, pagebreak: { mode: ['css', 'legacy'], avoid: ['tr', '.item', '.barrow', '.palres', '.palkeep', '.palhero', '.depcard', 'h2', 'h3'] } })
      .from(z).toPdf().get('pdf').then(pdf => {
        const n = pdf.internal.getNumberOfPages(), W = pdf.internal.pageSize.getWidth(), H = pdf.internal.pageSize.getHeight();
        const pie = [CLUB.nombre, CLUB.dir, CLUB.cp, [CLUB.tel ? 'Tfno. ' + CLUB.tel : '', CLUB.email ? 'E-mail: ' + CLUB.email : ''].filter(Boolean).join(' - ')].filter(Boolean);
        for (let i = 1; i <= n; i++) {
          pdf.setPage(i);
          if (logo) pdf.addImage(logo, 'PNG', 8, 4, 16, 16);
          pdf.setDrawColor(31, 78, 156); pdf.setLineWidth(.4); pdf.line(8, 21, W - 8, 21);
          pdf.setFontSize(8); pdf.setTextColor(31, 78, 156); pdf.text(nombre, W - 8, 13, { align: 'right' });
          pdf.setDrawColor(217, 222, 232); pdf.line(8, H - 19, W - 8, H - 19);
          pdf.setFontSize(7); pdf.setTextColor(60, 70, 85); pie.forEach((t, k) => pdf.text(t, W / 2, H - 15 + k * 3.3, { align: 'center' }));
          pdf.text(`${i} / ${n}`, W - 8, H - 5, { align: 'right' });
        }
      }).save();
  } catch (e) { toast('No se pudo generar el PDF: ' + e.message) }
}
// HTML autónomo (se abre en cualquier navegador, sin la app)
function exportarHTML(nombre, fuente) {
  const css = `body{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#1b2430;max-width:1100px;margin:0 auto;padding:16px;font-size:13px}
.cab{display:flex;gap:12px;align-items:center;border-bottom:3px solid #1f4e9c;padding-bottom:10px;margin-bottom:12px}.cab img{width:52px;border-radius:8px}.cab b{display:block;font-size:18px;color:#1f4e9c}
.aviso{color:#5f6b7a;font-size:12px}h3{color:#1f4e9c;margin:18px 0 6px;font-size:15px}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin:10px 0}.kpis div{border:1px solid #d9dee8;border-radius:10px;padding:8px;text-align:center}.kpis b{display:block;font-size:18px}.kpis small{color:#5f6b7a;font-size:11px}
table{border-collapse:collapse;width:100%;margin-bottom:8px}th,td{border-bottom:1px solid #e3e7ee;padding:5px 6px;text-align:left;vertical-align:top}th{background:#e7edf7;font-size:11px;color:#3a4656}.n{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}tr.tot td{font-weight:700;border-top:2px solid #1b2430}
footer{margin-top:24px;border-top:1px solid #d9dee8;padding-top:8px;text-align:center;color:#3c4655;font-size:11px}@media print{body{padding:0}}`;
  const z = document.createElement('div'); z.innerHTML = fuente.innerHTML; z.querySelectorAll('button,.seg').forEach(e => e.remove());
  const pie = [CLUB.nombre, CLUB.dir, CLUB.cp, [CLUB.tel ? 'Tfno. ' + CLUB.tel : '', CLUB.email ? 'E-mail: ' + CLUB.email : ''].filter(Boolean).join(' - ')].filter(Boolean).map(esc).join('<br>');
  const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(nombre)}</title><style>${css}</style></head><body>${z.innerHTML}<footer>${pie}</footer></body></html>`;
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' })); a.download = nombre.replace(/[^\w\- ]+/g, '_') + '.html'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove() }, 2000);
}
// tabla para informes: celdas texto o número (importe)
const tablaInf = (hoja, cols, filas, tot = true) => filas.length ? `<table data-hoja="${esc(hoja)}"><tr>${cols.map((c, i) => `<th${i === cols.length - 1 ? ' class="n"' : ''}>${esc(c)}</th>`).join('')}</tr>${filas.map(f => `<tr>${f.map(v => typeof v === 'number' ? tdn(v) : `<td>${esc(v ?? '')}</td>`).join('')}</tr>`).join('')}${tot ? `<tr class="tot"><td colspan="${cols.length - 1}">Total (${filas.length})</td>${tdn(r2(filas.reduce((s, f) => s + (f.at(-1) || 0), 0)))}</tr>` : ''}</table>` : '<p class="aviso">Ninguno.</p>';
function mostrarInforme(caja, nombre, html) {
  caja.innerHTML = zoomUI(`<div class="rep">${html}</div>`, '<button class="btn peq" id="bIPDF">PDF</button><button class="btn peq sec" id="bIHTML">HTML</button><button class="btn peq verde" id="bIXLS">Excel</button>');
  initZoom('conc'); $('bIPDF').onclick = () => exportarPDF(nombre, true); $('bIHTML').onclick = () => exportarHTML(nombre, $('zin')); $('bIXLS').onclick = () => exportarExcel(nombre);
  caja.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
let _logo = null;
async function logoData() { if (_logo) return _logo; try { const img = new Image(); img.src = LOGO; await img.decode(); const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 256, 256); x.drawImage(img, 0, 0, 256, 256); _logo = c.toDataURL('image/png') } catch { _logo = '' } return _logo }
const botonesExp = (pdf = true, xls = true) => `${pdf ? '<button class="btn peq" id="bPDF">PDF</button>' : ''}${xls ? '<button class="btn peq verde" id="bXLS">Excel</button>' : ''}`;
function enlazarExp(nombre, horizontal, xls = true) { if ($('bPDF')) $('bPDF').onclick = () => exportarPDF(nombre, horizontal); if ($('bXLS')) $('bXLS').onclick = () => exportarExcel(nombre) }
const cab = (t, sub) => `<div class="cab"><img src="${LOGO}" alt=""><div><b>${esc(t)}</b><span class="aviso">${esc(CLUB.nombre)} · ${esc(sub)}</span></div></div>`;

// ===== vínculo usuario de la app ↔ integrante del club =====
const persDeUid = uid => uid ? PERS.find(p => p.uid === uid) : null;
const usrDe = uid => USR.find(u => u.id === uid);
const nomPor = r => persDeUid(r.por?.uid)?.n || r.por?.nombre || 'Sin indicar';
const correoPor = r => usrDe(r.por?.uid)?.email || r.por?.email || '';
const porYo = () => ({ uid: usuario.uid, nombre: persDeUid(usuario.uid)?.n || usuario.nombre, email: usuario.email || '', pers: persDeUid(usuario.uid)?.id || '' });

// ===== miembros que registran (colores fijos) =====
const PAL = ['#1f5fbf', '#c62828', '#2e7d32', '#7b3fb5', '#e66a00', '#00838f', '#8d5524', '#c2185b', '#827717', '#455a64', '#5e35b1', '#00695c'];
const claro = (hex, a = .16) => { const n = parseInt(hex.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255, m = c => Math.round(255 - (255 - c) * a); return `#${[m(r), m(g), m(b)].map(x => x.toString(16).padStart(2, '0')).join('')}` };
function miembros() { // en orden de su primer registro: así cada uno conserva su color
  const M = new Map(); [...REG].sort((a, b) => (a.en || '').localeCompare(b.en || '')).forEach(r => { const u = r.por?.uid || 'sin'; if (!M.has(u)) M.set(u, { uid: u, nombre: nomPor(r) }); else if (r.por?.nombre && !persDeUid(u)) M.get(u).nombre = r.por.nombre });
  return [...M.values()].map((m, i) => ({ ...m, c: PAL[i % PAL.length], bg: claro(PAL[i % PAL.length]) }));
}
const colorM = uid => miembros().find(m => m.uid === (uid || 'sin')) || { c: '#667085', bg: '#eef0f3', nombre: 'Sin indicar' };
const chipM = r => { const m = colorM(r.por?.uid); return `<span class="chipm" style="background:${m.c}" title="${esc(correoPor(r))}">✎ ${esc(nomPor(r))}</span>` };
document.head.insertAdjacentHTML('beforeend', '<style>.chipm{display:inline-block;color:#fff;border-radius:999px;padding:2px 9px;font-size:12px;font-weight:700;white-space:nowrap}.punto{display:inline-block;width:12px;height:12px;border-radius:50%;vertical-align:middle;margin-right:6px}.item.mbr{border-left:5px solid var(--mc)}.vinc{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:8px}.vinc label{margin:0;font-size:13px;width:100%}.vinc select{flex:1;min-width:180px}</style>');

// ===== visor de fotos y PDF (ampliar / reducir / cerrar) =====
const VCACHE = {};
document.head.insertAdjacentHTML('beforeend', `<style>
#visor{position:fixed;inset:0;z-index:200;background:rgba(8,12,20,.98);display:flex;flex-direction:column}
#visor .vbar{display:flex;gap:6px;align-items:center;padding:8px;padding-top:max(8px,env(safe-area-inset-top));background:#111a2b;color:#fff;flex-wrap:wrap}
#visor .vbar b{flex:1;min-width:120px;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#visor .vbar button,#visor .vbar a{background:#24324d;color:#fff;border:0;border-radius:8px;min-width:40px;height:38px;padding:0 10px;font-size:16px;font-weight:700;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center}
#visor .vbar .vx{background:#c62828}#visor .vbar span{min-width:52px;text-align:center;font-size:13px}
#visor .vz{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y}
#visor .vin{margin:0 auto;padding:8px;box-sizing:content-box}#visor .vin img,#visor .vin canvas{display:block;width:100%;height:auto;margin:0 auto 10px;background:#fff;border-radius:4px}
#visor .vmsg{color:#fff;text-align:center;padding:40px 16px}
.mini{height:44px;width:44px;object-fit:cover;border-radius:6px;cursor:zoom-in;border:1px solid var(--borde);vertical-align:middle}
.bdoc{border:0;background:var(--tenue);color:var(--azt);border-radius:8px;padding:4px 9px;font-size:13px;font-weight:700;cursor:pointer;min-height:32px}
[data-zoomimg]{cursor:zoom-in}
</style>`);
const cargarJS = src => new Promise((res, rej) => { if (document.querySelector(`script[src="${src}"]`)) return res(); const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('no se pudo cargar el lector de PDF')); document.head.appendChild(s) });
const b64aBytes = b => { const s = atob(b), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u };
// fuente: { file } | { src } (imagen dataURL/URL) | { reg } (registro guardado: pide el archivo a Drive)
async function visor(fuente, titulo = '') {
  document.getElementById('visor')?.remove();
  const url = fuente.reg?.fotoUrl || fuente.url || '';
  const el = document.createElement('div'); el.id = 'visor'; el.setAttribute('role', 'dialog');
  el.innerHTML = `<div class="vbar"><b>${esc(titulo || 'Documento')}</b><button data-z="-" aria-label="Reducir">−</button><span id="vPct">…</span><button data-z="+" aria-label="Ampliar">+</button><button data-z="fit">Ajustar</button><button data-z="1">100 %</button>${url ? `<a href="${esc(url)}" target="_blank" rel="noopener" title="Abrir en Drive">Drive ↗</a>` : ''}<button class="vx" data-z="x" aria-label="Cerrar">✕</button></div><div class="vz"><div class="vin"><div class="vmsg">Cargando…</div></div></div>`;
  document.body.appendChild(el); document.body.style.overflow = 'hidden';
  const vz = el.querySelector('.vz'), vin = el.querySelector('.vin');
  let natW = 0, natH = 0, z = 1, fitZ = 1;
  const cerrar = () => { el.remove(); document.body.style.overflow = ''; document.removeEventListener('keydown', tecla) };
  const tecla = e => { if (e.key === 'Escape') cerrar(); if (e.key === '+') zoom(z * 1.25); if (e.key === '-') zoom(z / 1.25) };
  document.addEventListener('keydown', tecla);
  const zoom = (nz, cx, cy) => {
    if (!natW) return; nz = Math.max(fitZ / 4, Math.min(8, nz));
    const fx = cx ?? vz.clientWidth / 2, fy = cy ?? vz.clientHeight / 2, rx = (vz.scrollLeft + fx) / (vin.offsetWidth || 1), ry = (vz.scrollTop + fy) / (vin.offsetHeight || 1);
    z = nz; vin.style.width = Math.round(natW * z) + 'px'; el.querySelector('#vPct').textContent = Math.round(z * 100) + ' %';
    vz.scrollLeft = rx * vin.offsetWidth - fx; vz.scrollTop = ry * vin.offsetHeight - fy;
  };
  const ajustar = (alto = true) => { const w = vz.clientWidth - 16, h = vz.clientHeight - 16; fitZ = Math.min(w / natW, alto ? h / natH : 9); zoom(fitZ) };
  el.querySelector('.vbar').onclick = e => { const k = e.target.closest('[data-z]')?.dataset.z; if (!k) return; if (k === 'x') cerrar(); else if (k === '+') zoom(z * 1.25); else if (k === '-') zoom(z / 1.25); else if (k === 'fit') ajustar(!el.dataset.pdf); else zoom(1) };
  vz.ondblclick = e => { const r = vz.getBoundingClientRect(); zoom(z > fitZ * 1.3 ? fitZ : fitZ * 2.5, e.clientX - r.left, e.clientY - r.top) };
  let d0 = 0, z0 = 1; // pellizco con dos dedos
  vz.addEventListener('touchstart', e => { if (e.touches.length === 2) { d0 = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); z0 = z } }, { passive: true });
  vz.addEventListener('touchmove', e => { if (e.touches.length === 2 && d0) { e.preventDefault(); const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY), r = vz.getBoundingClientRect(); zoom(z0 * d / d0, (e.touches[0].clientX + e.touches[1].clientX) / 2 - r.left, (e.touches[0].clientY + e.touches[1].clientY) / 2 - r.top) } }, { passive: false });
  vz.addEventListener('touchend', () => { d0 = 0 });
  const fallo2 = (m, mini) => { vin.style.width = ''; vin.innerHTML = `<div class="vmsg">${esc(m)}${mini ? `<br><br><img src="${mini}" alt="" style="max-width:320px;margin:0 auto">` : ''}${url ? `<br><br><a href="${esc(url)}" target="_blank" rel="noopener" style="color:#9cc3ff">Abrir en Google Drive ↗</a>` : ''}</div>` };
  try {
    let bytes = null, src = fuente.src || '', pdf = false, soloMini = false;
    if (fuente.pdfUrl) { pdf = true; const rr = await fetch(fuente.pdfUrl); if (!rr.ok) throw new Error('no se encontró el folleto'); bytes = new Uint8Array(await rr.arrayBuffer()) }
    else if (fuente.file) { pdf = esPDF(fuente.file); if (pdf) bytes = new Uint8Array(await fuente.file.arrayBuffer()); else src = URL.createObjectURL(fuente.file) }
    else if (fuente.reg) {
      const r = fuente.reg; pdf = !!r.esPdf;
      if (!r.fotoId && r.fotoLocal) { const d = DEMO ? null : await leerDoc('fotos', r.fotoLocal).catch(() => null); if (d?.data && /^data:application\/pdf/.test(d.data)) { pdf = true; bytes = b64aBytes(d.data.split(',')[1]) } else if (d?.data) src = d.data; else if (r.fotoMini) { src = r.fotoMini; soloMini = true } else return fallo2('No se encontró la foto guardada.') }
      else if (!r.fotoId) { if (r.fotoMini) { src = r.fotoMini; soloMini = true } else return fallo2('Este registro no tiene archivo guardado.') }
      else {
        let v = VCACHE[r.fotoId];
        if (!v) { try { v = VCACHE[r.fotoId] = await script({ accion: 'verArchivo', id: r.fotoId }, 60) } catch (e) { return fallo2(/desconocida/i.test(e.message) ? 'Para ver aquí el archivo completo hay que añadir «verArchivo» al Apps Script (ver la guía de la versión 6).' : 'No se pudo traer el archivo: ' + e.message, r.fotoMini) } }
        pdf = /pdf/i.test(v.mime); if (pdf) bytes = b64aBytes(v.datos); else src = `data:${v.mime};base64,${v.datos}`;
      }
    }
    if (pdf) {
      el.dataset.pdf = '1';
      await cargarJS('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');
      pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
      const doc = await pdfjsLib.getDocument({ data: bytes, isEvalSupported: false }).promise; vin.innerHTML = '';
      const p1 = await doc.getPage(1), v1 = p1.getViewport({ scale: 1 }); natW = v1.width; natH = v1.height; ajustar(false);
      const esc2 = Math.min(4, Math.max(2, (vz.clientWidth * (window.devicePixelRatio || 1) * 1.6) / v1.width));
      for (let i = 1; i <= Math.min(doc.numPages, 30); i++) { if (!el.isConnected) return; const pg = i === 1 ? p1 : await doc.getPage(i), vp = pg.getViewport({ scale: esc2 }), c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height; vin.appendChild(c); await pg.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise }
      if (doc.numPages > 30) vin.insertAdjacentHTML('beforeend', `<div class="vmsg">Se muestran 30 de ${doc.numPages} páginas.</div>`);
    } else {
      const img = new Image(); img.alt = titulo; await new Promise((res, rej) => { img.onload = res; img.onerror = () => rej(new Error('no se pudo abrir la imagen')); img.src = src });
      vin.innerHTML = ''; vin.appendChild(img); natW = img.naturalWidth; natH = img.naturalHeight; ajustar(true);
      if (soloMini) el.querySelector('.vbar').insertAdjacentHTML('afterend', '<div style="background:#7a5a00;color:#fff;padding:8px 12px;font-size:14px;text-align:center">⚠️ Solo existe una miniatura: la foto original no llegó a subirse a Drive. Para que se vea bien, edita el registro y vuelve a adjuntar la foto.' + (fuente.reg?.errDrive ? ' (Motivo: ' + esc(fuente.reg.errDrive) + ')' : '') + '</div>');
    }
  } catch (e) { fallo2('No se pudo mostrar: ' + e.message) }
}
const tieneDoc = r => !!(r && (r.fotoId || r.fotoMini || r.fotoLocal));
const btnDoc = r => tieneDoc(r) ? (r.fotoMini && !r.esPdf ? `<img class="mini" src="${r.fotoMini}" alt="Ver justificante" data-doc="${r.id}">` : `<button type="button" class="bdoc" data-doc="${r.id}">${r.esPdf ? '📄 Ver PDF' : '📷 Ver foto'}</button>`) : '';
// un solo escuchador para toda la app: cualquier [data-doc] o [data-zoomimg] abre el visor sin disparar el clic de la tarjeta
document.addEventListener('click', e => {
  const d = e.target.closest('[data-doc]'), im = e.target.closest('[data-zoomimg]');
  if (!d && !im) return; e.preventDefault(); e.stopPropagation();
  if (d) { const r = REG.find(x => x.id === d.dataset.doc); if (r) visor({ reg: r }, `${r.marca || r.prov || 'Justificante'} · ${fF(r.f)} · ${eur(r.total, r.moneda)}`) }
  else visor({ src: im.dataset.zoomimg || im.src }, im.dataset.tit || im.alt || 'Foto');
}, true);

// ===== Apps Script (IA y fotos a Drive) =====
async function script(cuerpo, seg = 0) {
  if (DEMO || !CONFIG.scriptUrl) throw new Error('Apps Script no configurado');
  const idToken = await fb.auth.currentUser.getIdToken();
  const ctl = new AbortController(), t = seg ? setTimeout(() => ctl.abort(), seg * 1000) : 0; let r;
  try { r = await fetch(CONFIG.scriptUrl, { method: 'POST', body: JSON.stringify({ ...cuerpo, idToken }), signal: ctl.signal }) }
  catch (e) { if (e.name === 'AbortError') throw new Error(`la IA no ha respondido en ${seg} segundos. Vuelve a intentarlo dentro de un rato o rellena los datos a mano`); throw e }
  finally { clearTimeout(t) }
  const j = await r.json(); if (!j.ok) throw new Error(j.error || 'Error del script'); return j;
}
const aB64 = f => new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result.split(',')[1]); fr.onerror = rej; fr.readAsDataURL(f) });
const esPDF = f => f && (f.type === 'application/pdf' || /\.pdf$/i.test(f.name || ''));
function comprimir(file, max = 1600, q = .82) { return new Promise((res, rej) => { const img = new Image(); img.onload = () => { const k = Math.min(1, max / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', q)) }; img.onerror = rej; img.src = URL.createObjectURL(file) }) }

// ============================================================
//  GESTIÓN · registros, formulario, actividades, presupuestos, adelantos
// ============================================================
const FR = { act: '', est: '', tipo: '', q: '', desde: '', hasta: '', conc: '', med: '', doc: '', por: '', prov: '' };
const soloMini = r => !r.fotoId && !r.fotoLocal && (r.esPdf || !!r.fotoMini);
const filtrarRegs = (F, sinPor) => regsT().filter(r => (F.doc !== 'mini' || soloMini(r)) && (!F.act || r.act === F.act) && (!F.est || estadoR(r) === F.est) && (!F.tipo || r.mov === F.tipo) && (!F.desde || fPago(r) >= F.desde) && (!F.hasta || fPago(r) <= F.hasta) && (!F.conc || r.conc === F.conc) && (!F.med || (F.med === '-' ? !r.u4 : r.u4 === F.med)) && (!F.doc || F.doc === 'mini' || (F.doc === 'si') === tieneDoc(r)) && (!F.prov || (() => { const q = nP(F.prov), pv = provDe(r); return [r.prov, r.marca, r.cif, pv?.n, pv?.marca, ...(pv?.alias || [])].some(x => nP(x).includes(q)) })()) && (sinPor || !F.por || (r.por?.uid || 'sin') === F.por) && (!F.q || qFecha(F.q, r) || [r.prov, r.marca, r.cif, r.num, r.tipo, r.conc, r.notas].join(' ').toLowerCase().includes(F.q.toLowerCase()))).sort((a, b) => fPago(b).localeCompare(fPago(a)) || (b.en || '').localeCompare(a.en || ''));
// fecha de pago (si no hay, la de la factura) y búsqueda por fecha «29/11», «29/11/2026» o «29-11-26»
function fPago(r) { return r.fp || r.f || '' }
function qFecha(q, r) { const m = /^\s*(\d{1,2})[\/.-](\d{1,2})(?:[\/.-](\d{2,4}))?\s*$/.exec(q); if (!m) return false; const d = m[1].padStart(2, '0'), mo = m[2].padStart(2, '0'), y = m[3] ? (m[3].length === 2 ? '20' + m[3] : m[3]) : ''; return [r.fp, r.f].some(x => x && x.slice(5, 7) === mo && x.slice(8, 10) === d && (!y || x.slice(0, 4) === y)) }
const nFiltrosExtra = F => ['desde', 'hasta', 'conc', 'med', 'doc', 'prov'].filter(k => F[k]).length;
function filtrosHTML(F, p) {
  const concs = [...new Set([...CFG.gasto, ...CFG.ingreso].map(c => c.n))].sort((a, b) => a.localeCompare(b, 'es')), meds = [...new Map(regsT().filter(r => r.u4).map(r => [r.u4, `···${r.u4} · ${r.nombreTit || ''}`])).entries()];
  return `<div class="g2"><div><label for="${p}por">Registrado por</label><select id="${p}por">${opt('', 'Todos los miembros')}${miembros().map(m => opt(m.uid, m.nombre, m.uid === F.por)).join('')}</select></div>
  <div><label for="${p}act">Actividad</label><select id="${p}act">${opt('', 'Todas')}${actsT().map(a => opt(a.id, a.nombre, a.id === F.act)).join('')}</select></div>
  <div><label for="${p}tipo">Tipo</label><select id="${p}tipo">${[['', 'Gastos e ingresos'], ['gasto', 'Gastos'], ['ingreso', 'Ingresos']].map(([v, t]) => opt(v, t, v === F.tipo)).join('')}</select></div>
  <div><label for="${p}est">Estado</label><select id="${p}est">${[['', 'Todos'], ['pendiente', 'Sin conciliar'], ['conciliado', 'Conciliados'], ['personal', 'Tarjeta personal']].map(([v, t]) => opt(v, t, v === F.est)).join('')}</select></div></div>
  <label for="${p}q">Buscar</label><input id="${p}q" value="${esc(F.q)}" placeholder="Empresa, CIF, nº, notas o fecha de pago (29/11)…">
  <details ${nFiltrosExtra(F) ? 'open' : ''} style="margin-top:8px"><summary style="cursor:pointer;font-weight:700;color:var(--azt)">Más filtros${nFiltrosExtra(F) ? ` (${nFiltrosExtra(F)})` : ''}</summary>
  <label for="${p}prov">Proveedor</label><input id="${p}prov" list="${p}provL" value="${esc(F.prov)}" placeholder="Nombre, marca o CIF"><datalist id="${p}provL">${[...PROV].sort((a, b) => a.n.localeCompare(b.n, 'es')).map(x => `<option value="${esc(x.n)}">`).join('')}</datalist>
  <div class="g2"><div><label for="${p}desde">Pagado desde</label><input type="date" id="${p}desde" value="${F.desde}"></div><div><label for="${p}hasta">Pagado hasta</label><input type="date" id="${p}hasta" value="${F.hasta}"></div>
  <div><label for="${p}conc">Concepto</label><select id="${p}conc">${opt('', 'Todos')}${concs.map(c => opt(c, c, c === F.conc)).join('')}</select></div>
  <div><label for="${p}med">Tarjeta / cuenta</label><select id="${p}med">${opt('', 'Todas')}${meds.map(([u, t]) => opt(u, t, u === F.med)).join('')}${opt('-', 'Sin tarjeta ni cuenta', F.med === '-')}</select></div>
  <div><label for="${p}doc">Foto / PDF</label><select id="${p}doc">${[['', 'Con y sin justificante'], ['si', 'Con foto o PDF'], ['no', 'Sin foto ni PDF'], ['mini', '⚠️ PDF no guardado o foto ilegible']].map(([v, t]) => opt(v, t, v === F.doc)).join('')}</select></div></div></details>
  ${Object.values(F).some(Boolean) ? `<button class="btn sec peq" id="${p}x" style="margin-top:8px">Quitar filtros</button>` : ''}`;
}
function enlazarFiltros(F, p, repintar) {
  ['por', 'act', 'tipo', 'est', 'desde', 'hasta', 'conc', 'med', 'doc', 'prov'].forEach(k => { const e = $(p + k); if (e) e.onchange = () => { F[k] = e.value; repintar() } });
  $(p + 'q').oninput = e => { F.q = e.target.value; clearTimeout(window._q); window._q = setTimeout(() => { repintar(); const q = $(p + 'q'); q.focus(); q.setSelectionRange(q.value.length, q.value.length) }, 400) };
  if ($(p + 'x')) $(p + 'x').onclick = () => { Object.keys(F).forEach(k => F[k] = ''); repintar() };
}
// resumen por miembro sobre una lista de registros
const resumenM = l => miembros().map(m => { const x = l.filter(r => (r.por?.uid || 'sin') === m.uid); return { ...m, n: x.length, g: r2(x.filter(r => r.mov === 'gasto' && r.moneda === 'EUR').reduce((s, r) => s + r.total, 0)), i: r2(x.filter(r => r.mov === 'ingreso' && r.moneda === 'EUR').reduce((s, r) => s + r.total, 0)) } }).filter(m => m.n);
const estadoR = r => r.estado === 'conciliado' ? 'conciliado' : r.personal ? 'personal' : 'pendiente';
const chipEstado = r => ({ conciliado: '<span class="chip ok">Conciliado</span>', personal: '<span class="chip mal">Tarjeta personal · reintegro</span>', pendiente: '<span class="chip pend">Sin conciliar</span>' })[estadoR(r)];
VISTAS.registros = function () {
  const l = filtrarRegs(FR), rm = resumenM(filtrarRegs(FR, true));
  const g = l.filter(r => r.mov === 'gasto' && r.moneda === 'EUR').reduce((s, r) => s + r.total, 0), i = l.filter(r => r.mov === 'ingreso' && r.moneda === 'EUR').reduce((s, r) => s + r.total, 0);
  V(`<div class="kpis"><div><b>${eur(g)}</b><small>Gastos</small></div><div><b>${eur(i)}</b><small>Ingresos</small></div><div><b style="color:${i - g >= 0 ? 'var(--verde)' : 'var(--rojo)'}">${eur(i - g)}</b><small>Resultado</small></div><div><b>${l.filter(r => r.estado !== 'conciliado').length}</b><small>Sin conciliar</small></div></div>
  <div class="card">${filtrosHTML(FR, 'fr_')}</div>
  ${rm.length ? `<div class="card"><h3 style="margin-top:0">Registros por miembro</h3><p class="aviso" style="margin-top:0">Toca un miembro para ver solo sus registros.</p>${rm.map(m => `<div class="item click" data-mb="${esc(m.uid)}" style="border-left:5px solid ${m.c};${FR.por === m.uid ? `background:${m.bg}` : ''}"><div class="l1"><span><span class="punto" style="background:${m.c}"></span><b>${esc(m.nombre)}</b></span><span>${m.n} registro${m.n === 1 ? '' : 's'}</span></div><div class="l2">Gastos ${eur(m.g)} · Ingresos ${eur(m.i)}</div></div>`).join('')}</div>` : ''}
  <p class="aviso">${l.length} registro${l.length === 1 ? '' : 's'}${FR.por ? ' de ' + esc(colorM(FR.por).nombre) : ''}.</p>
  ${l.map(r => `<div class="item click mbr" data-id="${r.id}" style="--mc:${colorM(r.por?.uid).c}"><div class="l1"><span>${esc(r.marca || r.prov)}</span><span class="imp" style="color:${r.mov === 'ingreso' ? 'var(--verde)' : 'inherit'}">${r.mov === 'ingreso' ? '+' : '−'}${eur(r.total, r.moneda)}</span></div>
  <div class="l2"><b style="color:var(--ink)">${r.mov === 'ingreso' ? 'Ingresado' : 'Pagado'} el ${fF(fPago(r))}</b>${r.f && r.fp && r.f !== r.fp ? ` <small>(factura ${fF(r.f)})</small>` : ''} · ${esc(r.conc)}${r.tipo ? ' (' + esc(r.tipo) + ')' : ''} · ${esc(actN(r.act))}</div>
  <div class="l2">${soloMini(r) ? `<span class="chip mal">⚠️ ${r.esPdf ? 'PDF no guardado' : 'Solo miniatura'}</span> ` : ''}${r.mov === 'ingreso' ? '<span class="chip inf">Ingreso</span> ' : ''}${chipEstado(r)} ${esAdel(r) ? (situAdel().find(x => x.a.id === r.id)?.p > 0 ? `<span class="chip mal">Adelanto de ${esc(r.persona)} pendiente</span>` : `<span class="chip ok">Adelanto de ${esc(r.persona)} devuelto</span>`) : esDev(r) ? `<span class="chip inf">Devolución a ${esc(r.persona)}</span>` : ''} ${r.u4 ? '···' + esc(r.u4) + ' ' + esc(r.nombreTit) : ''}</div><div class="l2" style="margin-top:4px">${chipM(r)}${r.en ? ` <small class="aviso">registrado el ${fF(r.en.slice(0, 10))}</small>` : ''}</div>${tieneDoc(r) ? `<div class="l2" style="margin-top:6px">${btnDoc(r)}</div>` : ''}</div>`).join('') || '<p class="aviso">No hay registros con esos filtros.</p>'}`);
  enlazarFiltros(FR, 'fr_', VISTAS.registros);
  document.querySelectorAll('[data-mb]').forEach(x => x.onclick = () => { FR.por = FR.por === x.dataset.mb ? '' : x.dataset.mb; VISTAS.registros() });
  document.querySelectorAll('.item[data-id]').forEach(x => x.onclick = () => { editando = REG.find(r => r.id === x.dataset.id); vista = 'nuevo'; pintar() });
};

// ----- formulario de registro -----
let fotoArchivo = null;
VISTAS.nuevo = function () {
  if (!editando?.id && esPrincipal()) { V(`<div class="card" style="border-left:5px solid var(--azt)"><h2 style="margin-top:0">Nuevo registro</h2><p>${AVISO_PRINC}</p><button class="btn" id="bIrReg">Ver registros</button></div>`); $('bIrReg').onclick = () => { vista = 'registros'; pintar() }; return }
  const ultAct = (() => { try { const id = localStorage.getItem('tb_ultAct_' + (usuario?.uid || '')); return actsT().some(a => a.id === id) ? id : '' } catch (e) { return '' } })();
  const r = editando || { mov: 'gasto', f: HOY, fp: HOY, just: 'Ticket', conc: 'Desplazamiento', moneda: 'EUR', act: ultAct, medio: '' };
  const ing = r.mov === 'ingreso'; const ro = !editable() || (r.id && !abierta(tempDe(r.f)));
  const conceptos = (ing ? CFG.ingreso : CFG.gasto).filter(c => c.activo || c.n === r.conc).map(c => c.n).sort((a, b) => a.localeCompare(b, 'es'));
  const otrasMon = (() => { try { return Intl.supportedValuesOf('currency').filter(c => !CFG.monedas.includes(c)) } catch { return ['GBP', 'NOK', 'PLN', 'HUF', 'RON', 'JPY', 'AUD'] } })();
  fotoArchivo = null;
  const quien = r.id ? `<p class="aviso" style="margin-top:0">${chipM(r)} ${correoPor(r) ? `<small>${esc(correoPor(r))}</small> · ` : ''}${r.en ? 'registrado el ' + fF(r.en.slice(0, 10)) : ''}${r.mod ? ` · modificado por ${esc(r.mod.nombre)} el ${fF((r.mod.en || '').slice(0, 10))}` : ''}</p>` : persDeUid(usuario.uid) ? `<p class="aviso" style="margin-top:0">Se registrará a nombre de <b>${esc(persDeUid(usuario.uid).n)}</b> (${esc(usuario.email || '')}).</p>` : `<p class="aviso" style="margin-top:0;color:var(--rojo)">Tu usuario (${esc(usuario.email || usuario.nombre)}) aún no está vinculado a ningún integrante del club. Pide a un administrador que lo vincule en Ajustes › Usuarios y roles.</p>`;
  V(`<div class="card"><h2>${r.id ? 'Editar registro' : 'Nuevo registro'}</h2>${quien}
  <div class="seg" id="segMov"><button data-m="gasto" class="${!ing ? 'on' : ''}">Gasto</button><button data-m="ingreso" class="${ing ? 'on' : ''}">Ingreso</button></div>
  <h3>Foto o PDF del justificante${ing ? ' <small class="aviso">(opcional, p. ej. el recibí del Gobierno Vasco)</small>' : ''}</h3>
  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><label class="btn sec peq" style="margin:0;color:var(--azt)">📷 Hacer foto<input type="file" id="iFoto" accept="image/*" capture="environment" class="oculto"></label><label class="btn sec peq" style="margin:0;color:var(--azt)">📁 Subir foto o PDF<input type="file" id="iArch" accept="image/*,application/pdf,.pdf" class="oculto"></label><button class="btn peq" id="bIA" disabled>Leer con IA</button>
  <span id="docGuardado">${r.id ? btnDoc(r) : ''}</span><img id="prevFoto" class="oculto mini" alt="Ver la foto elegida" style="height:60px;width:auto"><button type="button" id="prevPdf" class="bdoc oculto"></button></div>
  <p class="aviso">La IA rellena los datos del justificante (foto o PDF): revísalos antes de guardar. Toca la miniatura o «Ver» para ampliarlo.</p>
  ${ing ? `<label for="cOrig"><i>1</i>Origen del ingreso <small class="aviso">(quién paga)</small></label><select id="cOrig">${opt('', '— Selecciona —')}${[...new Set([...CFG.origenes, ...(r.prov && !PERS.some(p => p.n === r.prov) ? [r.prov] : [])])].map(o => opt(o, o, o === r.prov)).join('')}</select>` : ''}
  <label for="cAct">${ing ? 'Actividad <small class="aviso">(opcional)</small>' : `<i>1</i>Actividad${!r.id && ultAct && r.act === ultAct ? ' <small class="chip inf" style="font-weight:600">la misma que tu último ticket</small>' : ''}`}</label><select id="cAct">${ing ? '' : opt('', '— Selecciona —')}${(ing ? [...actsT()].sort((a, b) => (b.id.startsWith('sinevento') ? 1 : 0) - (a.id.startsWith('sinevento') ? 1 : 0)) : actsT()).map(a => opt(a.id, ing && a.id.startsWith('sinevento') ? 'Ingreso sin actividad' : a.nombre + (a.lugar && a.lugar !== '—' ? ' · ' + a.lugar : ''), a.id === r.act)).join('')}</select>
  <div class="${ing ? '' : 'g2'}"><div class="${ing ? 'oculto' : ''}"><label for="cJust"><i>2</i>Justificante</label><select id="cJust">${CFG.justificantes.map(j => opt(j, j, j === r.just)).join('')}</select></div>
  <div><label for="cConc">${ing ? '<i>2</i>' : '<i>3</i>'}Concepto</label><select id="cConc">${conceptos.map(c => opt(c, c, c === r.conc)).join('')}</select></div></div>
  <div id="cajaAdel" class="oculto"><div class="g2"><div><label for="cAdel">Jugador/a</label><select id="cAdel">${opt('', '— Selecciona —')}${[...PERS].sort((a, b) => a.n.localeCompare(b.n, 'es')).map(p => opt(p.n, p.n, p.n === r.persona)).join('')}</select></div><div id="cajaDevA"><label for="cDevA">Adelanto que se devuelve</label><select id="cDevA"></select></div></div><p class="aviso" id="avAdel"></p></div>
  <div class="g2 ${ing ? 'oculto' : ''}"><div><label for="cTipo"><i>4</i>Tipo</label><input id="cTipo" value="${esc(r.tipo)}" placeholder="Gasolina, peaje, hotel, cena…"></div>
  <div><label for="cNum"><i>5</i>Nº factura / ticket / recibo</label><input id="cNum" value="${esc(r.num)}"></div></div>
  <label for="cF">${ing ? '<i>3</i>Fecha del ingreso' : '<i>6</i>Fecha factura'}</label><input id="cF" type="date" value="${r.f}">
  <div class="g2 ${ing ? 'oculto' : ''}"><div><label for="cProv"><i>7</i>Proveedor (empresa)</label><input id="cProv" value="${esc(r.prov)}"></div><div><label for="cMarca">Nombre comercial / marca</label><input id="cMarca" value="${esc(r.marca)}"></div></div>
  <div class="g2 ${ing ? 'oculto' : ''}"><div><label for="cCif"><i>8</i>CIF / NIF</label><input id="cCif" value="${esc(r.cif)}" style="text-transform:uppercase"></div><div><label for="cFp"><i>9</i>Fecha de pago</label><input id="cFp" type="date" value="${r.fp || r.f}"></div></div>
  <div class="${ing ? 'g2' : 'g3'}"><div><label for="cBase">${ing ? '<i>4</i>Importe' : '<i>10</i>Base imponible'}</label><input id="cBase" type="number" step="0.01" inputmode="decimal" value="${r.base ?? ''}"></div>
  <div class="${ing ? 'oculto' : ''}"><label for="cIva"><i>11</i>IVA (€)</label><input id="cIva" type="number" step="0.01" inputmode="decimal" value="${r.ivaC ?? ''}"></div>
  <div><label for="cMon">${ing ? '' : '<i>12</i>'}Moneda</label><select id="cMon"><optgroup label="Habituales">${CFG.monedas.map(m => opt(m, m, m === r.moneda)).join('')}</optgroup><optgroup label="Resto">${otrasMon.map(m => opt(m, m, m === r.moneda)).join('')}</optgroup></select></div></div>
  <div class="${ing ? 'oculto' : ''}"><label for="cTot"><i>13</i>Total (calculado)</label><input id="cTot" readonly></div>
  <label for="cMed">${ing ? '<i>5</i>Cuenta donde entra el dinero' : '<i>14</i>Tarjeta / cuenta'}</label><select id="cMed">${opt('', '— Selecciona —')}${MED.map(m => opt(m.id, `${m.tipo} ···${m.u4} — ${m.tit}`, m.id === r.medio)).join('')}${opt('nuevo', '+ Nueva tarjeta o cuenta…')}</select>
  <div id="nuevoMed" class="card oculto" style="margin-top:8px;background:var(--tenue)"><div class="g2"><div><label for="mTipo">Tipo</label><select id="mTipo"><option>Tarjeta de crédito</option><option>Tarjeta de débito</option><option>Cuenta corriente</option></select></div><div><label for="mU">Últimos 4 dígitos</label><input id="mU" maxlength="4" inputmode="numeric" placeholder="3030"></div>
  <div><label for="mT">¿A quién corresponde?</label><select id="mT"><option value="club">Club</option><option value="clubpersona">Club - persona</option><option value="persona">Persona (no es del club)</option></select></div><div><label for="mP">Nombre de la persona</label><input id="mP"></div></div></div>
  <div class="${ing ? 'oculto' : ''}"><label for="cNom"><i>15</i>Nombre</label><input id="cNom" readonly></div>
  <label for="cNotas">Notas</label><textarea id="cNotas" rows="2">${esc(r.notas)}</textarea>
  ${r.id ? `<p class="aviso">Registrado por <b>${esc(r.por?.nombre)}</b> el ${r.en ? new Date(r.en).toLocaleString('es-ES') : ''} · ${chipEstado(r)}${r.cbanco ? ` · Banco: ${fF(r.cbanco.fecha)} «${esc(r.cbanco.concepto)}» ${eur(r.cbanco.importe)}` : ''}</p>` : ''}
  <div class="botones">${r.id && !ro ? '<button class="btn rojo" id="bDel">Borrar</button>' : ''}${r.id && !ro && r.estado === 'conciliado' ? '<button class="btn sec" id="bDesc">Marcar sin conciliar</button>' : ''}<button class="btn sec" id="bLimp">${r.id ? 'Volver' : 'Limpiar'}</button><button class="btn" id="bSave" ${ro ? 'disabled' : ''}>Guardar</button></div>
  ${ro ? '<p class="aviso">Temporada cerrada: solo consulta.</p>' : ''}</div>`);
  const calc = () => {
    const b = parseFloat($('cBase').value), iv = parseFloat($('cIva').value) || 0; $('cTot').value = isNaN(b) ? '' : eur(r2(b + iv), $('cMon').value);
    const v = $('cMed').value, m = medio(v); $('nuevoMed').classList.toggle('oculto', v !== 'nuevo');
    $('cNom').value = m ? m.tit : v === 'nuevo' ? titDe({ titular: $('mT').value, persona: $('mP').value.trim() || '…' }) : (r.nombreTit || '');
    const cc = $('cConc').value, adl = cc === C_ADEL, dvl = cc === C_DEV;
    $('cajaAdel').classList.toggle('oculto', !(adl || dvl)); if ($('cOrig')) { const sh = adl || dvl ? 'none' : ''; $('cOrig').style.display = sh; $('cOrig').previousElementSibling.style.display = sh } $('cajaDevA').classList.toggle('oculto', !dvl);
    $('avAdel').textContent = adl ? 'Dinero que el jugador/a adelanta al club. Cuenta como ingreso en las cuentas internas, pero no entra en los balances del PMD, Gobierno Vasco ni Kirolgi.' : dvl ? 'Devolución al jugador/a de su adelanto. Cuenta como gasto en las cuentas internas, pero no entra en los balances del PMD, Gobierno Vasco ni Kirolgi.' : '';
    if (dvl) { const per = $('cAdel').value, prev = $('cDevA').value || r.dev?.adel || ''; const L = situAdel().filter(x => x.a.persona === per && (x.p > 0 || x.a.id === r.dev?.adel)); $('cDevA').innerHTML = opt('', !per ? '— Elige antes el jugador/a —' : L.length ? '— Selecciona —' : 'No tiene adelantos pendientes') + L.map(x => opt(x.a.id, `${fF(x.a.f)} · ${eur(x.a.total)} · pendiente ${eur(x.a.id === r.dev?.adel ? r2(x.p + (r.total || 0)) : x.p)}`, x.a.id === prev)).join('') }
  };
  ['cBase', 'cIva', 'cMon', 'cMed', 'mT', 'mP', 'cConc', 'cAdel'].forEach(i => { $(i).oninput = calc; $(i).onchange = calc }); calc();
  $('mTipo').onchange = () => { if ($('mTipo').value === 'Cuenta corriente') $('mT').value = 'club'; calc() };
  let fpTocada = r.fp && r.fp !== r.f;
  $('cF').onchange = () => { if (!fpTocada) $('cFp').value = $('cF').value }; $('cFp').onchange = () => { fpTocada = $('cFp').value !== $('cF').value };
  $('segMov').querySelectorAll('button').forEach(b => b.onclick = () => { editando = { ...(editando || {}), mov: b.dataset.m, f: $('cF').value, fp: $('cFp').value, act: b.dataset.m === 'ingreso' ? 'sinevento-' + tempDe($('cF').value || HOY) : $('cAct').value, conc: b.dataset.m === 'ingreso' ? CFG.ingreso[0].n : 'Desplazamiento', moneda: 'EUR', just: $('cJust').value }; VISTAS.nuevo() });
  autoProv();
  $('cAdel').addEventListener('change', () => { if ($('cAdel').value && (!$('cProv').value.trim() || PERS.some(p => p.n === $('cProv').value))) $('cProv').value = $('cAdel').value });
  const iaOk = !DEMO && !!CONFIG.scriptUrl;
  const elegido = e => {
    fotoArchivo = e.target.files[0] || null; $('prevFoto').classList.add('oculto'); $('prevPdf').classList.add('oculto');
    if (fotoArchivo && esPDF(fotoArchivo) && fotoArchivo.size > 15e6) { fotoArchivo = null; toast('PDF demasiado grande (máx. 15 MB)') }
    if (fotoArchivo) { if (fotoArchivo) $('docGuardado').classList.add('oculto'); if (esPDF(fotoArchivo)) { $('prevPdf').textContent = '📄 Ver ' + fotoArchivo.name; $('prevPdf').classList.remove('oculto') } else { $('prevFoto').src = URL.createObjectURL(fotoArchivo); $('prevFoto').classList.remove('oculto') } }
    $('bIA').disabled = !(iaOk && fotoArchivo);
  };
  $('iFoto').onchange = elegido; $('iArch').onchange = elegido;
  $('prevFoto').onclick = $('prevPdf').onclick = () => fotoArchivo && visor({ file: fotoArchivo }, fotoArchivo.name || 'Justificante');
  $('bIA').onclick = async () => {
    $('bIA').disabled = true; $('bIA').textContent = 'Leyendo…';
    try {
      const pdf = esPDF(fotoArchivo), data = pdf ? await aB64(fotoArchivo) : (await comprimir(fotoArchivo)).split(',')[1];
      const { datos: d } = await script({ accion: 'leerRecibo', imagen: data, mime: pdf ? 'application/pdf' : 'image/jpeg' }, 90);
      const poner = (id, v) => { if (v !== undefined && v !== null && v !== '') { $(id).value = v; $(id).style.background = 'light-dark(#fff6c2,#4a4210)'; setTimeout(() => { if ($(id)) $(id).style.background = '' }, 1700) } };
      poner('cF', d.fecha); if (d.fecha) $('cFp').value = d.fecha;
      poner('cProv', d.proveedor); poner('cMarca', d.nombreComercial); poner('cCif', d.cif); poner('cNum', d.numero); poner('cTipo', d.tipo); normalizarProvIA();
      if (d.justificante && CFG.justificantes.includes(d.justificante)) $('cJust').value = d.justificante;
      if (d.moneda && [...$('cMon').options].some(o => o.value === d.moneda)) $('cMon').value = d.moneda;
      let base = d.base, iva = d.iva; if (base == null && typeof d.total === 'number') base = r2(d.total - (iva || 0)); if (iva == null && typeof d.total === 'number' && typeof base === 'number') iva = r2(d.total - base);
      poner('cBase', base); poner('cIva', iva); calc();
      toast('Datos leídos: revísalos antes de guardar');
    } catch (e) { toast('No se pudo leer: ' + e.message) }
    $('bIA').textContent = 'Leer con IA'; $('bIA').disabled = false;
  };
  $('bLimp').onclick = () => { if (r.id) vista = 'registros'; editando = null; pintar() };
  if ($('bDel')) $('bDel').onclick = async () => { if (!await confirmar('¿Borrar este registro? No se puede deshacer.', 'Borrar', 'Cancelar', 'rojo')) return; const nDv = esAdel(r) ? REG.filter(x => esDev(x) && x.dev?.adel === r.id).length : 0; if (nDv && !await confirmar(`Este adelanto tiene ${nDv} devolución(es) anotadas, que quedarán sin adelanto vinculado. ¿Borrar igualmente?`, 'Sí, borrar', 'Cancelar', 'rojo')) return; if (r.estado === 'conciliado' && !await confirmar(`Este registro ya está conciliado con el movimiento del banco del ${fF(r.cbanco?.fecha)} «${esc(r.cbanco?.concepto)}». Si lo borras, ese movimiento quedará sin justificante. ¿Borrar igualmente?`, 'Sí, borrar', 'Cancelar', 'rojo')) return; try { await borrar('registros', r.id); REG.splice(REG.indexOf(r), 1); toast('Registro borrado'); editando = null; vista = 'registros'; pintar() } catch (e) { fallo(e) } };
  if ($('bDesc')) $('bDesc').onclick = async () => { r.estado = 'pendiente'; delete r.cbanco; await G('registros', r); toast('Marcado sin conciliar'); VISTAS.nuevo() };
  $('bSave').onclick = async () => {
    if (!$('cAct').value) return toast('Elige la actividad'); if (!$('cF').value) return toast('Falta la fecha de factura');
    const cc = $('cConc').value, esA = cc === C_ADEL, esD = cc === C_DEV;
    if ((esA || esD) && !$('cAdel').value) return toast('Elige el jugador/a');
    if (esD && !$('cDevA').value) return toast('Elige qué adelanto se devuelve');
    if (r.mov === 'ingreso') { if ($('cAct').value.startsWith('sinevento')) $('cAct').value = [...$('cAct').options].find(o => o.value === 'sinevento-' + tempDe($('cF').value))?.value || $('cAct').value; $('cIva').value = ''; $('cFp').value = $('cF').value; $('cJust').value = fotoArchivo || tieneDoc(r) ? 'Recibo' : 'Otros'; if (!esA && !esD) { if (!$('cOrig').value) return toast('Elige el origen del ingreso'); $('cProv').value = $('cOrig').value; $('cMarca').value = ''; $('cCif').value = '' } }
    if (!$('cProv').value.trim() && !$('cMarca').value.trim()) { if (esA || esD) $('cProv').value = $('cAdel').value; else return toast('Falta el proveedor') }
    const b = parseFloat($('cBase').value); if (isNaN(b)) return toast(r.mov === 'ingreso' ? 'Falta el importe' : 'Falta la base imponible');
    if (!abierta(tempDe($('cF').value))) return toast('Esa fecha es de una temporada cerrada');
    if (ACT.find(a => a.id === $('cAct').value) && tempDe(ACT.find(a => a.id === $('cAct').value).ini) !== tempDe($('cF').value)) { if (!await confirmar('La fecha de la factura es de otra temporada distinta a la de la actividad. ¿Guardar igualmente?')) return }
    if (esD) { const x = situAdel().find(x => x.a.id === $('cDevA').value); const disp = x ? r2(x.p + (r.dev?.adel === x.a.id ? r.total : 0)) : 0; const t = r2(b + (parseFloat($('cIva').value) || 0)); if (t > disp + .005 && !await confirmar(`La devolución (${eur(t)}) supera lo pendiente de ese adelanto (${eur(disp)}). ¿Guardar igualmente?`)) return }
    let mid = $('cMed').value, u4 = '', tit = '', personal = false;
    if (mid === 'nuevo') {
      const u = $('mU').value.trim(); if (!/^\d{4}$/.test(u)) return toast('Escribe los 4 últimos dígitos');
      if ($('mT').value !== 'club' && !$('mP').value.trim()) return toast('Escribe el nombre de la persona');
      const m = { id: nid(), tipo: $('mTipo').value, u4, titular: $('mT').value, persona: $('mT').value === 'club' ? '' : $('mP').value.trim() }; m.u4 = u; m.tit = titDe(m);
      const g = await confirmar(`¿Quieres guardar ${m.tipo === 'Cuenta corriente' ? 'esta cuenta' : 'esta tarjeta'} (···${esc(u)}, ${esc(m.tit)}) para las siguientes veces?`, 'Sí, guardar', 'No');
      if (g) { MED.push(m); await G('mediosPago', m); mid = m.id } else mid = '';
      u4 = u; tit = m.tit; personal = m.titular === 'persona';
    } else if (mid) { const m = medio(mid); u4 = m.u4; tit = m.tit; personal = m.titular === 'persona' } else if (r.id) { u4 = r.u4 || ''; tit = r.nombreTit || ''; personal = !!r.personal }
    const iv = r2(parseFloat($('cIva').value) || 0);
    const o = { ...(r.id ? r : {}), id: r.id || nid(), mov: r.mov, act: $('cAct').value, just: $('cJust').value, conc: $('cConc').value, tipo: $('cTipo').value.trim(), num: $('cNum').value.trim(), f: $('cF').value, fp: $('cFp').value || $('cF').value, prov: $('cProv').value.trim(), marca: $('cMarca').value.trim(), cif: $('cCif').value.trim().toUpperCase(), base: r2(b), ivaC: iv, moneda: $('cMon').value, total: r2(b + iv), medio: mid, u4, nombreTit: tit, personal, notas: $('cNotas').value.trim() };
    if (esA || esD) o.persona = $('cAdel').value; else delete o.persona; if (esD) o.dev = { adel: $('cDevA').value }; else delete o.dev; delete o.adelanto;
    if (!r.id) { o.estado = 'pendiente'; o.por = porYo(); o.en = new Date().toISOString() } else { o.mod = { nombre: usuario.nombre, en: new Date().toISOString() } }
    $('bSave').disabled = true;
    try {
      if (fotoArchivo) {
        const pdf = esPDF(fotoArchivo);
        try { const data = pdf ? await aB64(fotoArchivo) : (await comprimir(fotoArchivo)).split(',')[1]; const f = await script({ accion: 'guardarFoto', carpeta: 'Recibos', imagen: data, mime: pdf ? 'application/pdf' : 'image/jpeg', nombre: `${o.f}_${(o.marca || o.prov).replace(/[^\w\- ]+/g, '').slice(0, 40)}_${o.total}${o.moneda}.${pdf ? 'pdf' : 'jpg'}` }); o.fotoUrl = f.fotoUrl; o.fotoId = f.fotoId; delete o.fotoLocal; delete o.errDrive } catch (e) {
          if (!pdf) { try { const id = o.fotoLocal || nid(); await guardar('fotos', { id, reg: o.id, data: await comprimir(fotoArchivo, 1500, .8), en: new Date().toISOString() }); o.fotoLocal = id; delete o.fotoId; delete o.fotoUrl; await aviso('La foto no se pudo subir a Drive (' + e.message + '). Se ha guardado una copia legible en la app, así que se verá bien. Avisa al administrador si vuelve a pasar.') } catch (e2) { await aviso('La foto no se pudo guardar (' + e.message + '). Solo queda una miniatura: vuelve a subirla más tarde.') } }
          else { const b = await aB64(fotoArchivo); if (b.length <= 950000) { try { const id = o.fotoLocal || nid(); await guardar('fotos', { id, reg: o.id, data: 'data:application/pdf;base64,' + b, en: new Date().toISOString() }); o.fotoLocal = id; delete o.fotoId; delete o.fotoUrl; await aviso('El PDF no se pudo subir a Drive (' + e.message + '). Se ha guardado una copia en la app, así que se podrá ver igualmente. Avisa al administrador si vuelve a pasar.') } catch (e2) { await aviso('El PDF no se pudo guardar (' + e.message + '). Vuelve a subirlo más tarde.') } } else await aviso('El PDF no se pudo subir a Drive (' + e.message + ') y es demasiado grande para guardarlo en la app. Vuelve a intentarlo más tarde o adjunta una foto del documento.') }
          o.errDrive = e.message }
        if (pdf) { o.esPdf = true; delete o.fotoMini } else { delete o.esPdf; o.fotoMini = await comprimir(fotoArchivo, 240, .6).catch(() => '') }
      }
      await guardar('registros', o);
      const k = REG.findIndex(x => x.id === o.id); if (k >= 0) REG[k] = o; else REG.push(o); registrarProv(o); if (!r.id && !esAdel(o) && !esDev(o)) try { localStorage.setItem('tb_ultAct_' + usuario.uid, o.act) } catch (e) { }
      toast(r.id ? 'Registro actualizado' : 'Registro guardado'); editando = null; vista = 'registros'; pintar();
    } catch (e) { fallo(e); $('bSave').disabled = false }
  };
};

// ----- actividades (formulario compartido con el calendario) -----
let actEd = null;
const formActHTML = (a = {}) => `<label for="aN">Nombre</label><input id="aN" value="${esc(a.nombre)}" placeholder="Campeonato de España femenino">
  <div class="g2"><div><label for="aT">Tipo</label><select id="aT">${opt('competicion', 'Competición (campeonato o torneo)', a.tipo !== 'otros')}${opt('otros', 'Otros (concentración o entrenamiento)', a.tipo === 'otros')}</select></div><div><label for="aC">Categoría</label><select id="aC">${CFG.categorias.map(c => opt(c, c, c === a.cat)).join('')}</select></div>
  <div style="grid-column:1/-1"><label>Modalidad (una o varias)</label>${modsHTML('aM', modsDe(a))}</div><div><label for="aR">Representación</label><select id="aR">${['Club', 'Selección española'].map(x => opt(x, x, x === a.rep)).join('')}</select></div>
  <div><label for="aL">Lugar</label><input id="aL" value="${esc(a.lugar === '—' ? '' : a.lugar)}" placeholder="Jaca"></div><div><label for="aP">País</label>${selPais('aP', a.pais)}</div>
  <div><label for="aI">Fecha inicio</label><input id="aI" type="date" value="${a.ini || ''}"></div><div><label for="aF">Fecha fin</label><input id="aF" type="date" value="${a.fin || ''}"></div></div>`;
async function guardarFormAct(a = {}) {
  const n = $('aN').value.trim(); if (!n) { toast('Escribe el nombre'); return null } const ini = $('aI').value; if (!ini) { toast('Falta la fecha de inicio'); return null } if (!abierta(tempDe(ini))) { toast('Esa fecha es de una temporada cerrada'); return null }
  if (!leerMods('aM').length) { toast('Elige al menos una modalidad'); return null }
  const o = { ...(a.id ? a : { id: nid(), mem: { equipos: [], asis: [], staff: [], fotos: [] }, creado: new Date().toISOString(), por: usuario.nombre }), nombre: n, tipo: $('aT').value, cat: $('aC').value, mod: leerMods('aM'), rep: $('aR').value, lugar: $('aL').value.trim() || '—', pais: $('aP').value, ini, fin: $('aF').value && $('aF').value >= ini ? $('aF').value : ini };
  try { await guardarAct(o); const k = ACT.findIndex(x => x.id === o.id); if (k >= 0) ACT[k] = o; else ACT.push(o); toast(a.id ? 'Actividad actualizada' : 'Actividad creada'); return o } catch (e) { fallo(e); return null }
}
async function borrarActividadFlujo(a) {
  if (!abierta(tempDe(a.ini))) { toast('Temporada cerrada'); return false }
  const regs = REG.filter(r => r.act === a.id);
  if (regs.length) {
    const ta = tempDe(a.ini); const otras = ACT.filter(x => x.id !== a.id && abierta(tempDe(x.ini))).sort((x, y) => (tempDe(y.ini) === ta) - (tempDe(x.ini) === ta) || (y.fija ? 1 : 0) - (x.fija ? 1 : 0) || x.ini.localeCompare(y.ini));
    const dest = await dialogo(`<h2>Mover registros</h2><p>«${esc(a.nombre)}» tiene <b>${regs.length}</b> registro(s). Antes de borrarla, elige a qué actividad se mueven.</p><select id="dMov">${otras.map(x => opt(x.id, x.nombre + ' · ' + fF(x.ini))).join('')}</select>`, [{ t: 'Cancelar', c: 'sec', v: null }, { t: 'Mover', v: () => $('dMov').value }]);
    if (!dest) return false;
    if (!await confirmar(`Se moverán ${regs.length} registro(s) a «${esc(actN(dest))}» y se borrará «${esc(a.nombre)}». ¿Seguro?`, 'Sí, mover y borrar', 'Cancelar', 'rojo')) return false;
    try { for (const r of regs) { r.act = dest; await guardar('registros', r) } } catch (e) { fallo(e); return false }
  } else {
    if (!await confirmar(`¿Borrar la actividad «${esc(a.nombre)}»?`, 'Borrar', 'Cancelar', 'rojo')) return false;
    if (!await confirmar('Segunda confirmación: se borrarán también sus datos de memoria y fotos. No se puede deshacer.', 'Borrar definitivamente', 'Cancelar', 'rojo')) return false;
  }
  try { for (const id of a.mem?.fotos || []) borrar('fotos', id).catch(() => { }); await borrarAct(a); ACT.splice(ACT.indexOf(a), 1); toast('Actividad borrada'); return true } catch (e) { fallo(e); return false }
}
VISTAS.actividades = function () {
  const ro = !editable(); const a = actEd || {};
  V(`${ro ? '' : `<div class="card"><h2>${a.id ? 'Editar actividad' : 'Nueva actividad'}</h2>${formActHTML(a)}
  <div class="botones">${a.id ? '<button class="btn rojo" id="bAB">Borrar</button><button class="btn sec" id="bAL">Cancelar</button>' : ''}<button class="btn" id="bAG">Guardar actividad</button></div></div>`}
  <p class="aviso">Las actividades también se ven y se crean desde el Calendario.</p>
  ${actsT().sort((x, y) => (x.fija ? -1 : 0) - (y.fija ? -1 : 0) || x.ini.localeCompare(y.ini)).map(a => {
    const rs = REG.filter(r => r.act === a.id && r.mov === 'gasto'); const g = rs.reduce((s, r) => s + r.total, 0); const p = Object.values(PRES[a.id] || {}).reduce((s, v) => s + (+v || 0), 0);
    return `<div class="item ${a.fija || ro ? '' : 'click'}" data-ae="${a.id}"><div class="l1"><span>${esc(a.nombre)} ${a.fija ? '<span class="chip inf">Fija</span>' : ''}</span><span class="imp">${eur(g)}</span></div>
    <div class="l2">${esc(a.lugar)}${a.lugar !== '—' ? ' (' + esc(a.pais) + ')' : ''} · ${fF(a.ini)}${a.fin !== a.ini ? ' – ' + fF(a.fin) : ''} · ${rs.length} gasto(s)${p ? ` · presupuesto ${eur(p)}` : ''}</div>
    ${a.fija ? '' : `<div class="l2"><span class="chip inf">${a.tipo === 'otros' ? 'Otros' : 'Competición'}</span> <span class="chip inf">${esc(modTxt(a))}</span> <span class="chip ${a.rep === 'Selección española' ? 'mal' : 'inf'}">${esc(a.rep)}</span> ${completa(a) ? '<span class="chip ok">✓ Memoria</span>' : '<span class="chip mal">✗ Memoria</span>'}</div>`}
    ${p ? `<div class="stack" style="margin-top:6px"><span style="width:${Math.min(100, g / p * 100)}%;background:${g > p ? 'var(--rojo)' : g > p * .85 ? 'var(--ambar)' : 'var(--verde)'}"></span></div>` : ''}</div>`
  }).join('')}`);
  document.querySelectorAll('.item.click[data-ae]').forEach(x => x.onclick = () => { actEd = ACT.find(a => a.id === x.dataset.ae); VISTAS.actividades(); window.scrollTo(0, 0) });
  if ($('bAL')) $('bAL').onclick = () => { actEd = null; VISTAS.actividades() };
  if ($('bAB')) $('bAB').onclick = async () => { if (await borrarActividadFlujo(a)) { actEd = null; VISTAS.actividades() } };
  if ($('bAG')) $('bAG').onclick = async () => { const o = await guardarFormAct(a); if (o) { actEd = null; if (tempDe(o.ini) !== temp) { temp = tempDe(o.ini); pintar() } else VISTAS.actividades() } };
};

// ----- presupuestos -----
let presModo = 'gasto', presVerQ = false;
// presupuestado frente a realizado (sin adelantos de jugadores ni sus devoluciones)
function datosPvR(t = temp) {
  const sev = 'sinevento-' + t, X = PRESX[t] || { lineas: [], ingresos: [], quitadas: [] }, { as: AS, M } = matriz(t);
  const RC = RES_C.filter(c => c !== 'Adelanto jugadores'), real = id => M[id] ? RC.reduce((s, c) => s + (M[id][c] || 0), 0) : 0, prev = id => Object.values(PRES[id] || {}).reduce((s, v) => s + (+v || 0), 0);
  const acts = AS.filter(a => a.id !== sev && !X.quitadas.includes(a.id)).map(a => ({ n: a.nombre, p: prev(a.id), r: real(a.id) })).filter(x => x.p || x.r);
  const gen = RC.map(c => ({ n: c, p: X.lineas.filter(l => l.c === c).reduce((s, l) => s + (+l.v || 0), 0), r: M[sev]?.[c] || 0 })).filter(x => x.p || x.r);
  const ri = REG.filter(r => r.mov === 'ingreso' && tempDe(r.f) === t && !esAdel(r)), ori = {};
  X.ingresos.forEach(l => { const k = l.o || 'Sin origen'; (ori[k] ??= { n: k, p: 0, r: 0 }).p += +l.v || 0 });
  ri.forEach(r => { const k = r.prov || 'Sin origen'; (ori[k] ??= { n: k, p: 0, r: 0 }).r += r.total });
  const ing = Object.values(ori).sort((a, b) => b.p - a.p || b.r - a.r), S = l => l.reduce((s, x) => ({ p: s.p + x.p, r: s.r + x.r }), { p: 0, r: 0 });
  const G = S([...acts, ...gen]), I = S(ing); return { acts, gen, ing, G, I, quit: AS.filter(a => X.quitadas.includes(a.id)).map(a => a.nombre) };
}
function pvrResumen(D) {
  const pc = D.G.p ? D.G.r / D.G.p * 100 : 0, col = pc > 100 ? 'var(--rojo)' : pc > 85 ? '#e08a00' : 'var(--verde)';
  return `<table class="pvr" style="width:100%;margin:6px 0"><tr><th></th><th class="n">Presupuestado</th><th class="n">Realizado hasta hoy</th><th class="n">Diferencia</th></tr>
  <tr><td><b>Ingresos</b></td>${tdn(D.I.p)}${tdn(D.I.r)}<td class="n">${D.I.p - D.I.r > 0 ? 'faltan ' + eur(D.I.p - D.I.r) : D.I.r > D.I.p ? '+' + eur(D.I.r - D.I.p) + ' más' : '—'}</td></tr>
  <tr><td><b>Gastos</b></td>${tdn(D.G.p)}${tdn(D.G.r)}<td class="n" style="color:${D.G.r > D.G.p ? 'var(--rojo)' : 'inherit'}">${D.G.r > D.G.p ? 'pasados ' + eur(D.G.r - D.G.p) : 'quedan ' + eur(D.G.p - D.G.r)}</td></tr>
  <tr class="tot"><td><b>Saldo</b></td>${tdn(D.I.p - D.G.p)}${tdn(D.I.r - D.G.r)}<td></td></tr></table>
  <div class="aviso" style="margin-top:6px">Gasto realizado: <b style="color:${col}">${Math.round(pc)} %</b> del presupuesto</div><div style="height:12px;background:#e3e8f0;border-radius:6px;overflow:hidden;margin:4px 0 10px"><div style="width:${Math.min(100, pc)}%;height:100%;background:${col}"></div></div>`;
}
VISTAS.presupuestos = function () {
  const ro = !editable(), sev = 'sinevento-' + temp, X = (PRESX[temp] ??= { lineas: [], ingresos: [], quitadas: [] });
  if (!X.lineas.length && PRES[sev] && Object.values(PRES[sev]).some(v => +v)) X.lineas = Object.entries(PRES[sev]).filter(([, v]) => +v).map(([c, v]) => ({ id: nid(), n: c, c, v: +v }));
  const todas = actsT().filter(a => a.id !== sev), as = todas.filter(a => !X.quitadas.includes(a.id)), quit = todas.filter(a => X.quitadas.includes(a.id));
  const sumA = id => Object.values(PRES[id] || {}).reduce((s, v) => s + (+v || 0), 0);
  const totG = () => as.reduce((s, a) => s + sumA(a.id), 0) + X.lineas.reduce((s, l) => s + (+l.v || 0), 0), totI = () => X.ingresos.reduce((s, l) => s + (+l.v || 0), 0);
  const recibido = o => REG.filter(r => r.mov === 'ingreso' && tempDe(r.f) === temp && r.prov === o && r.moneda === 'EUR').reduce((s, r) => s + r.total, 0);
  const dis = ro ? 'disabled' : '';
  const resumen = `<div id="pvrBox">${pvrResumen(datosPvR())}</div><p class="aviso" style="margin-top:0">Realizado = registros de la temporada (sin adelantos de jugadores ni sus devoluciones). Tienes el informe completo en Informes › Presupuesto vs. realizado.</p>`;
  const gastos = `<h3>Gastos por actividad</h3><p class="aviso" style="margin-top:0">Importe previsto de cada actividad por partida. Quita con ✕ las que el club no paga (por ejemplo, las de la RFEDH).</p>
  ${zoomUI(`<table style="min-width:980px"><tr><th>Actividad</th>${RES_C.map(c => `<th class="n">${c}</th>`).join('')}<th class="n">Total</th><th class="n">Realizado</th></tr>
  ${as.map(a => { const p = PRES[a.id] || {}; return `<tr><td>${ro ? '' : `<button class="btn sec peq" data-qpres="${a.id}" aria-label="Quitar del presupuesto" title="Quitar esta actividad del presupuesto">✕</button> `}${esc(a.nombre)}</td>${RES_C.map(c => `<td class="n"><input type="number" step="1" data-a="${a.id}" data-c="${c}" value="${p[c] ?? ''}" ${dis} aria-label="${esc(a.nombre)} ${c}"></td>`).join('')}<td class="n" id="pt_${a.id}"></td><td class="n" id="pr_${a.id}"></td></tr>` }).join('') || `<tr><td colspan="${RES_C.length + 3}" class="aviso">Ninguna actividad en el presupuesto.</td></tr>`}</table>`)}
  ${quit.length ? `<p style="margin-top:8px"><button class="btn sec peq" id="bVerQ">${presVerQ ? 'Ocultar' : 'Ver'} actividades quitadas (${quit.length})</button></p>${presVerQ ? quit.map(a => `<div class="item"><div class="l1"><span>${esc(a.nombre)}</span>${ro ? '' : `<button class="btn sec peq" data-repres="${a.id}">Volver a incluir</button>`}</div></div>`).join('') : ''}` : ''}
  <h3 style="margin-top:18px">Gastos generales (sin actividad)</h3><p class="aviso" style="margin-top:0">Licencias, material deportivo, reconocimientos médicos, equipaciones… Escribe el concepto, elige la partida y el importe.</p>
  ${X.lineas.map(l => `<div class="g3" style="align-items:end" data-ln="${l.id}"><div><label>Concepto</label><input data-lf="n" value="${esc(l.n)}" ${dis}></div><div><label>Partida</label><select data-lf="c" ${dis}>${RES_C.map(c => opt(c, c, c === l.c)).join('')}</select></div><div style="display:flex;gap:6px"><div style="flex:1"><label>Importe (€)</label><input data-lf="v" type="number" step="1" value="${l.v ?? ''}" ${dis}></div>${ro ? '' : `<button class="btn sec peq" data-qln="${l.id}" aria-label="Quitar" style="align-self:end">✕</button>`}</div></div>`).join('') || '<p class="aviso">Ninguno todavía.</p>'}
  ${ro ? '' : '<button class="btn sec peq" id="bAddLn" style="margin-top:8px">+ Añadir gasto general</button>'}`;
  const origs = [...new Set([...CFG.origenes, ...X.ingresos.map(l => l.o).filter(Boolean)])];
  const ingresos = `<h3>Ingresos previstos</h3><p class="aviso" style="margin-top:0">Lo que esperamos recibir: subvenciones, cuotas, patrocinios… «Recibido» suma los ingresos ya registrados de ese origen en la temporada.</p>
  ${X.ingresos.map(l => { const rc = recibido(l.o); return `<div class="g3" style="align-items:end" data-in="${l.id}"><div><label>Origen</label><select data-if="o" ${dis}>${opt('', '— Selecciona —')}${origs.map(o => opt(o, o, o === l.o)).join('')}</select></div><div><label>Concepto</label><select data-if="c" ${dis}>${CFG.ingreso.filter(c => c.activo || c.n === l.c).map(c => opt(c.n, c.n, c.n === l.c)).join('')}</select></div><div style="display:flex;gap:6px"><div style="flex:1"><label>Importe previsto (€)</label><input data-if="v" type="number" step="1" value="${l.v ?? ''}" ${dis}></div>${ro ? '' : `<button class="btn sec peq" data-qin="${l.id}" aria-label="Quitar" style="align-self:end">✕</button>`}</div></div><p class="aviso" style="margin:2px 0 8px">Recibido: <b>${eur(rc)}</b>${+l.v ? ` · pendiente ${eur(Math.max(0, l.v - rc))}` : ''}</p>` }).join('') || '<p class="aviso">Ninguno todavía.</p>'}
  ${ro ? '' : '<button class="btn sec peq" id="bAddIn" style="margin-top:8px">+ Añadir ingreso previsto</button>'}
  <p class="aviso">Los orígenes se cambian en Ajustes › Gestión › Orígenes de los ingresos.</p>`;
  V(`<div class="card"><h2>Presupuesto de la temporada ${temp}</h2>${resumen}
  <div class="seg" id="segPres"><button data-pm="gasto" class="${presModo === 'gasto' ? 'on' : ''}">Gastos</button><button data-pm="ingreso" class="${presModo === 'ingreso' ? 'on' : ''}">Ingresos</button></div>
  ${presModo === 'gasto' ? gastos : ingresos}<p class="aviso" style="margin-top:12px">Se guarda solo. Los gastos se usan en el resumen detallado, en el balance del Gobierno Vasco y en las memorias.</p></div>`);
  if (presModo === 'gasto') initZoom('pres');
  document.querySelectorAll('[data-pm]').forEach(b => b.onclick = () => { presModo = b.dataset.pm; VISTAS.presupuestos() });
  let tG;
  const guardarYa = () => { const acts = {}; as.forEach(a => { if (PRES[a.id]) acts[a.id] = PRES[a.id] }); const ag = {}; X.lineas.forEach(l => { if (+l.v) ag[l.c] = (ag[l.c] || 0) + +l.v }); if (Object.keys(ag).length) { PRES[sev] = ag; acts[sev] = ag } else delete PRES[sev]; return G('presupuestos', { id: temp, acts, lineas: X.lineas, ingresos: X.ingresos, quitadas: X.quitadas }) };
  const prog = () => { clearTimeout(tG); tG = setTimeout(guardarYa, 800); $('pvrBox').innerHTML = pvrResumen(datosPvR()) };
  if (presModo === 'gasto') {
    const { M } = matriz(temp), realA = id => M[id] ? RES_C.filter(c => c !== 'Adelanto jugadores').reduce((s, c) => s + (M[id][c] || 0), 0) : 0;
    const sum = () => { as.forEach(a => { const p = sumA(a.id), r = realA(a.id); $('pt_' + a.id).textContent = eur(p); $('pr_' + a.id).innerHTML = r ? `<span style="color:${p && r > p ? 'var(--rojo)' : 'inherit'}">${eur(r)}${p ? ` <small>(${Math.round(r / p * 100)} %)</small>` : ''}${p && r > p ? ' ⚠️' : ''}</span>` : '—' }) }; sum();
    document.querySelectorAll('input[data-a]').forEach(i => i.oninput = () => { (PRES[i.dataset.a] ??= {})[i.dataset.c] = parseFloat(i.value) || 0; sum(); prog() });
    document.querySelectorAll('[data-qpres]').forEach(b => b.onclick = async () => { const id = b.dataset.qpres; if (!await confirmar(`¿Quitar «${esc(actN(id))}» del presupuesto? Se borran sus importes previstos (la actividad y sus gastos reales no se tocan).`, 'Quitar', 'Cancelar', 'rojo')) return; delete PRES[id]; X.quitadas.push(id); await guardarYa(); VISTAS.presupuestos() });
    document.querySelectorAll('[data-repres]').forEach(b => b.onclick = async () => { X.quitadas = X.quitadas.filter(x => x !== b.dataset.repres); await guardarYa(); VISTAS.presupuestos() });
    if ($('bVerQ')) $('bVerQ').onclick = () => { presVerQ = !presVerQ; VISTAS.presupuestos() };
    if ($('bAddLn')) $('bAddLn').onclick = () => { X.lineas.push({ id: nid(), n: '', c: 'Otros gastos', v: '' }); VISTAS.presupuestos(); setTimeout(() => document.querySelector(`[data-ln]:last-of-type [data-lf="n"]`)?.focus(), 50) };
    document.querySelectorAll('[data-ln]').forEach(d => { const l = X.lineas.find(x => x.id === d.dataset.ln); d.querySelectorAll('[data-lf]').forEach(i => i.oninput = i.onchange = () => { const k = i.dataset.lf; l[k] = k === 'v' ? (parseFloat(i.value) || 0) : i.value; prog() }) });
    document.querySelectorAll('[data-qln]').forEach(b => b.onclick = async () => { X.lineas = X.lineas.filter(x => x.id !== b.dataset.qln); await guardarYa(); VISTAS.presupuestos() });
  } else {
    if ($('bAddIn')) $('bAddIn').onclick = () => { X.ingresos.push({ id: nid(), o: '', c: CFG.ingreso.find(c => c.activo)?.n || '', v: '' }); VISTAS.presupuestos() };
    document.querySelectorAll('[data-in]').forEach(d => { const l = X.ingresos.find(x => x.id === d.dataset.in); d.querySelectorAll('[data-if]').forEach(i => i.oninput = i.onchange = () => { const k = i.dataset.if; l[k] = k === 'v' ? (parseFloat(i.value) || 0) : i.value; prog() }) });
    document.querySelectorAll('[data-qin]').forEach(b => b.onclick = async () => { X.ingresos = X.ingresos.filter(x => x.id !== b.dataset.qin); await guardarYa(); VISTAS.presupuestos() });
  }
};

// ----- adelantos -----
VISTAS.adelantos = function () {
  const T = situAdel(), ver = T.filter(x => tempDe(x.a.f) === temp || x.p > 0), pend = T.filter(x => x.p > 0);
  const fin = `${+temp.slice(0, 4) + 1}-07-31`, dias = dd(HOY, fin), pendT = pend.filter(x => tempDe(x.a.f) === temp);
  const porP = {}; ver.forEach(x => (porP[x.a.persona] ??= []).push(x));
  const nuevoAd = per => { editando = { mov: 'ingreso', f: HOY, fp: HOY, just: 'Otros', conc: C_ADEL, moneda: 'EUR', act: 'sinevento-' + tempDe(HOY), medio: '', persona: per || '', prov: per || '' }; vista = 'nuevo'; pintar() };
  V(`<div class="kpis"><div><b style="color:${pend.length ? 'var(--rojo)' : 'inherit'}">${eur(pend.reduce((s, x) => s + x.p, 0))}</b><small>Pendiente de devolver</small></div><div><b>${eur(T.filter(x => tempDe(x.a.f) === temp).reduce((s, x) => s + x.a.total, 0))}</b><small>Adelantado en ${temp}</small></div><div><b>${eur(REG.filter(r => esDev(r) && tempDe(r.f) === temp).reduce((s, r) => s + r.total, 0))}</b><small>Devuelto en ${temp}</small></div><div><b>${pend.length}</b><small>Adelantos abiertos</small></div></div>
  ${pend.some(x => tempDe(x.a.f) < temp) ? `<div class="card" style="border-left:4px solid var(--rojo)"><b>Hay adelantos de temporadas anteriores sin devolver.</b> Revisa: ${[...new Set(pend.filter(x => tempDe(x.a.f) < temp).map(x => esc(x.a.persona)))].join(', ')}.</div>` : ''}
  ${pendT.length && temp === TACT && HOY <= fin ? `<div class="card" style="border-left:4px solid ${dias <= 60 ? 'var(--rojo)' : 'var(--azt)'}">${dias <= 60 ? '<b>⚠ Se acerca el cierre de temporada.</b> ' : ''}Quedan <b>${dias} días</b> hasta el 31 de julio para devolver ${eur(pendT.reduce((s, x) => s + x.p, 0))} de adelantos de esta temporada.</div>` : ''}
  <div class="card"><h2>Adelantos de jugadores</h2><p class="aviso" style="margin-top:0">Dinero que los jugadores meten en la cuenta del club para darle liquidez. El adelanto cuenta como <b>ingreso</b> («${C_ADEL}») y su devolución como <b>gasto</b> («${C_DEV}»). Salen en las cuentas internas (resumen detallado, memoria económica, informe visual), pero <b>no</b> en los balances del PMD, Gobierno Vasco ni Kirolgi. Ambos se concilian con el banco como cualquier registro.</p>
  ${puedeCrearReg() ? '<button class="btn peq" id="bNA">+ Registrar adelanto recibido</button>' : esPrincipal() ? '<p class="aviso">La cuenta principal del club no registra adelantos ni devoluciones: hazlo con tu cuenta personal.</p>' : ''}</div>
  ${Object.entries(porP).sort((a, b) => a[0].localeCompare(b[0], 'es')).map(([per, xs]) => { const tA = xs.reduce((s, x) => s + x.a.total, 0), tD = xs.reduce((s, x) => s + x.d, 0), tP = r2(tA - tD); return `<div class="card"><div class="l1" style="display:flex;justify-content:space-between;gap:8px"><h3 style="margin:0">${esc(per)}</h3>${tP > 0 ? `<span class="chip mal">Se le debe ${eur(tP)}</span>` : '<span class="chip ok">Saldado</span>'}</div>
    <p class="aviso">Adelantado ${eur(tA)} · devuelto ${eur(tD)}</p>
    ${xs.sort((a, b) => b.a.f.localeCompare(a.a.f)).map(x => { const ok = abierta(tempDe(HOY)) && puedeCrearReg(); return `<div class="item"><div class="l1"><span>Adelanto del ${fF(x.a.f)} ${x.a.estado === 'conciliado' ? '<span class="chip ok">Banco ✓</span>' : '<span class="chip">Sin conciliar</span>'}</span><span class="imp" style="color:var(--verde)">+${eur(x.a.total)}</span></div>
    ${x.dv.map(d => `<div class="l2">↳ Devolución ${fF(d.f)} · −${eur(d.total)} ${d.estado === 'conciliado' ? '<span class="chip ok">Banco ✓</span>' : '<span class="chip">Sin conciliar</span>'} ${btnDoc(d)} ${editable() && abierta(tempDe(d.f)) ? `<button class="btn sec peq" data-bdv="${d.id}">Borrar</button>` : ''}</div>`).join('')}
    <div class="l2">${x.p > 0 ? `<span class="chip mal">Pendiente ${eur(x.p)}</span>` : x.p < 0 ? `<span class="chip mal">Devuelto de más ${eur(-x.p)}</span>` : '<span class="chip ok">Devuelto</span>'} <a href="#" data-ver="${x.a.id}">Ver registro</a> ${btnDoc(x.a)}</div>
    ${x.p > 0 && ok ? `<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:center"><input type="number" step="0.01" value="${x.p}" id="dv_${x.a.id}" aria-label="Importe devuelto" style="max-width:130px"><input type="date" value="${HOY}" id="df_${x.a.id}" aria-label="Fecha de la devolución" style="max-width:170px"><button class="btn verde peq" data-dev="${x.a.id}">Registrar devolución</button></div>` : ''}</div>` }).join('')}
    ${puedeCrearReg() ? `<button class="btn sec peq" data-na="${esc(per)}" style="margin-top:8px">+ Otro adelanto de ${esc(per)}</button>` : ''}</div>` }).join('') || '<div class="card"><p class="aviso">No hay adelantos en esta temporada.</p></div>'}`);
  if ($('bNA')) $('bNA').onclick = () => nuevoAd('');
  document.querySelectorAll('[data-na]').forEach(b => b.onclick = () => nuevoAd(b.dataset.na));
  document.querySelectorAll('[data-ver]').forEach(b => b.onclick = e => { e.preventDefault(); editando = REG.find(r => r.id === b.dataset.ver); vista = 'nuevo'; pintar() });
  document.querySelectorAll('[data-bdv]').forEach(b => b.onclick = async () => { const d = REG.find(r => r.id === b.dataset.bdv); if (!await confirmar(`¿Borrar la devolución de ${eur(d.total)} del ${fF(d.f)}?`, 'Borrar', 'Cancelar', 'rojo')) return; if (d.estado === 'conciliado' && !await confirmar('Esta devolución ya está conciliada con el banco. Si la borras, ese movimiento quedará sin justificante. ¿Borrar igualmente?', 'Sí, borrar', 'Cancelar', 'rojo')) return; try { await borrar('registros', d.id); REG.splice(REG.indexOf(d), 1); toast('Devolución borrada'); VISTAS.adelantos() } catch (e) { fallo(e) } });
  document.querySelectorAll('[data-dev]').forEach(b => b.onclick = async () => {
    const x = T.find(y => y.a.id === b.dataset.dev), imp = r2(parseFloat($('dv_' + x.a.id).value) || 0), f = $('df_' + x.a.id).value || HOY;
    if (imp <= 0) return toast('Escribe el importe devuelto'); if (!abierta(tempDe(f))) return toast('Esa fecha es de una temporada cerrada');
    if (imp > x.p + .005 && !await confirmar(`Vas a devolver ${eur(imp)}, más de lo pendiente (${eur(x.p)}). ¿Seguir?`)) return;
    if (tempDe(f) !== tempDe(x.a.f) && !await confirmar(`El adelanto es de la temporada ${tempDe(x.a.f)} y la devolución sería de ${tempDe(f)}: el ingreso y el gasto quedarán en temporadas distintas. ¿Seguir?`)) return;
    const o = { id: nid(), mov: 'gasto', act: 'sinevento-' + tempDe(f), just: 'Otros', conc: C_DEV, tipo: 'Devolución de adelanto', num: '', f, fp: f, prov: x.a.persona, marca: '', cif: '', base: imp, ivaC: 0, moneda: 'EUR', total: imp, medio: '', u4: '', nombreTit: '', personal: false, notas: `Devolución del adelanto del ${fF(x.a.f)}`, persona: x.a.persona, dev: { adel: x.a.id }, estado: 'pendiente', por: porYo(), en: new Date().toISOString() };
    b.disabled = true; try { await guardar('registros', o); REG.push(o); toast('Devolución registrada como gasto'); VISTAS.adelantos() } catch (e) { fallo(e); b.disabled = false }
  });
};


// ============================================================
//  CONCILIACIÓN · extracto de cuenta y de tarjeta (Banco Sabadell)
// ============================================================
const nT = s => (s ?? '').toString().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const STOP = new Set(['restaurante', 'hotel', 'sociedad', 'limitada', 'anonima', 'gasolinera', 'estacion', 'servicio', 'servicios', 'compra', 'tarjeta', 'pago', 'cafeteria', 'grupo', 'espana', 'tienda', 'transferencia', 'club', 'operations']);
const toks = s => nT(s).split(' ').filter(t => t.length >= 4 && !STOP.has(t));
function aFecha(v, anioRef) {
  if (v instanceof Date && !isNaN(v)) return new Date(v.getTime() - v.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  if (typeof v === 'number' && v > 20000 && v < 80000) return new Date(Math.round((v - 25569) * 864e5)).toISOString().slice(0, 10);
  const s = (v ?? '').toString().trim();
  let m = s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/); if (m) { let y = +m[3]; if (y < 100) y += 2000; return `${y}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}` }
  m = s.match(/^(\d{1,2})\/(\d{1,2})$/); if (m && anioRef) { let y = anioRef; const f = `${y}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`; return f > HOY ? `${y - 1}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}` : f }
  m = s.match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? m[0] : null;
}
function aNum(v) { if (typeof v === 'number') return v; let s = (v ?? '').toString().replace(/[€\s]/g, '').replace(/EUR.*/i, ''); if (!s || !/\d/.test(s)) return NaN; if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.'); return parseFloat(s) }
const mesAnt = ym => { let [y, m] = ym.split('-').map(Number); m--; if (!m) { m = 12; y-- } return `${y}-${String(m).padStart(2, '0')}` };
const mesSig = ym => { let [y, m] = ym.split('-').map(Number); m++; if (m > 12) { m = 1; y++ } return `${y}-${String(m).padStart(2, '0')}` };
const tapar = t => (t ?? '').toString().replace(/\d{12,19}/g, n => '···' + n.slice(-4));
// Extracto de cuenta en PDF (el original de la banca online, con texto): se convierte en filas como las del Excel
async function pdfAFilas(file) {
  await cargarJS('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  const doc = await pdfjsLib.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false }).promise, it = [];
  for (let p = 1; p <= doc.numPages; p++) { const pg = await doc.getPage(p), h = pg.getViewport({ scale: 1 }).height; (await pg.getTextContent()).items.forEach(x => { const t = x.str.trim(); if (t) it.push({ p, x: x.transform[4], r: x.transform[4] + x.width, y: h - x.transform[5], t }) }) }
  if (!it.length) throw new Error('este PDF no tiene texto (parece escaneado). Descarga el extracto en PDF desde la banca online del Sabadell, o usa el Excel');
  const meta = k => { const e = it.find(x => new RegExp('^' + k, 'i').test(x.t)); if (!e) return ''; const v = e.t.replace(new RegExp('^' + k + '\\s*:?\\s*', 'i'), ''); return v || (it.filter(x => x.p === e.p && Math.abs(x.y - e.y) < 3 && x.x > e.r).sort((a, b) => a.x - b.x)[0]?.t || '') };
  const cabs = it.filter(x => /^concepto$/i.test(x.t)); if (!cabs.length) throw new Error('no encuentro la tabla de movimientos (columna «Concepto») en el PDF');
  const xs = p => { const c = cabs.find(x => x.p === p) || cabs[0], fila = it.filter(x => x.p === c.p && Math.abs(x.y - c.y) < 3); const g = re => fila.find(x => re.test(x.t)); return { conc: c.x, fv: g(/fecha valor/i)?.x ?? 340, imp: g(/importe/i)?.r ?? 490, sal: g(/saldo/i)?.r ?? 560, y: c.y } };
  const fecha = /^\d{2}\/\d{2}\/\d{4}$/, num = /^-?[\d.]+,\d{2}$/, movs = [];
  for (let p = 1; p <= doc.numPages; p++) {
    const X = xs(p), fin = it.find(x => x.p === p && /^saldo$/i.test(x.t) && x.x < X.conc && x.y > X.y + 3)?.y ?? 1e9, its = it.filter(x => x.p === p && x.y > X.y + 3 && x.y < fin - 4).sort((a, b) => a.y - b.y || a.x - b.x); let cur = null;
    for (const e of its) {
      if (/^saldo$/i.test(e.t) && e.x < X.conc) { cur = null; break }
      if (e.x < X.conc - 5 && fecha.test(e.t)) { cur = { f: e.t, c: [], fv: '', imp: '', sal: '', y: e.y }; movs.push(cur); continue }
      if (!cur) continue;
      if (num.test(e.t) && e.x > X.fv) { if (Math.abs(e.r - X.sal) < Math.abs(e.r - X.imp)) cur.sal ||= e.t; else cur.imp ||= e.t; continue }
      if (fecha.test(e.t) && e.x >= X.fv - 10) { cur.fv = e.t; continue }
      if (e.x >= X.conc - 5 && e.x < X.fv - 2) { let t = e.t; const m = t.match(/(\d{2}\/\d{2}\/\d{4})$/); if (m && !cur.fv) { cur.fv = m[1]; t = t.slice(0, -10).trim() } if (t) cur.c.push(t) }
    }
  }
  if (!movs.length) throw new Error('no he encontrado movimientos en el PDF');
  const filas = movs.map(m => { const c = m.c.join(' ').replace(/\s+/g, ' ').trim(), tj = (c.match(/\d{4}X{4,}\d{4}|\d{12,19}/i) || [''])[0]; return [m.f, c, m.fv || m.f, aNum(m.imp), m.sal ? aNum(m.sal) : '', tj, ''] });
  // comprobación de saldos: saldo = saldo del movimiento anterior + importe (el PDF va del más reciente al más antiguo)
  const malos = []; for (let i = 0; i < filas.length - 1; i++) { const [, c, , imp, s] = filas[i], s2 = filas[i + 1][4]; if (s === '' || s2 === '') continue; if (Math.abs(r2(s2 + imp) - s) > .005 && Math.abs(r2(s2 - imp) - s) > .005) malos.push(`${filas[i][0]} · ${c} · ${eur(imp)}`) }
  return { filas: [['Consulta de movimientos (PDF)'], ['Cuenta', meta('Cuenta')], ['Titular', meta('Titular')], [], ['F. Operativa', 'Concepto', 'F. Valor', 'Importe', 'Saldo', 'Referencia 1', 'Referencia 2'], ...filas], malos, n: filas.length };
}
let EXT = null; // extracto cargado: {tipo:'cuenta'|'tarjeta', movs, u4, titular, cab, filas}

function leerExtracto(filas, nombre) {
  const plano = filas.slice(0, 15).map(r => r.map(c => (c ?? '').toString()));
  const iT = plano.findIndex(r => /^tarjeta:?$/i.test(r[0]?.trim()));
  if (iT >= 0) { // extracto de tarjeta
    const num = (plano[iT][1] || '').replace(/\D/g, ''); const u4 = num.slice(-4);
    const titular = (plano.find(r => /titular tarjeta/i.test(r[0])) || [])[1] || '';
    const anio = +HOY.slice(0, 4); const movs = [];
    filas.forEach((r, k) => { const f = aFecha(r[0], anio); if (!f || !/^\d{1,2}\/\d{1,2}$/.test((r[0] ?? '').toString().trim())) return; let imp = NaN; for (let j = 3; j < r.length; j++) { const n = aNum(r[j]); if (!isNaN(n)) { imp = n; break } } if (isNaN(imp)) return; movs.push({ k, f, c: (r[1] ?? '').toString().trim(), l: (r[2] ?? '').toString().trim(), i: imp, aut: r.some(c => (c ?? '').toString().trim() === 'AUT') }) });
    return { tipo: 'tarjeta', u4, titular, movs, nombre };
  }
  let h = filas.findIndex(r => { const t = r.map(nT); return t.some(x => /fecha|f operativa/.test(x)) && t.some(x => /importe/.test(x)) }); if (h < 0) h = 0;
  const cab = filas[h].map((c, i) => (c ?? '').toString().trim() || `Columna ${i + 1}`);
  return { tipo: 'cuenta', cab, filas: filas.slice(h + 1).filter(r => r.some(c => c !== '' && c != null)), nombre };
}
function movsCuenta() {
  const iF = +$('mapF').value, iI = +$('mapI').value, iC = +$('mapC').value;
  const refs = EXT.cab.map((c, i) => i).filter(i => /referencia|mas datos|observ|detalle/.test(nT(EXT.cab[i])));
  return EXT.filas.map((r, k) => { const raw = refs.map(i => (r[i] ?? '').toString().trim()).filter(Boolean).join(' · '); return { k, f: aFecha(r[iF]), i: aNum(r[iI]), c: (r[iC] ?? '').toString().trim(), raw, m: tapar(raw), txt: (r[iC] ?? '') + ' ' + raw } }).filter(m => m.f && !isNaN(m.i) && m.i !== 0);
}
VISTAS.conciliar = function () {
  V(`<div class="card"><h2>Conciliación</h2><p class="aviso" style="margin-top:0">Importa el extracto del Banco Sabadell de la <b>cuenta</b> (Excel, CSV o el PDF de la banca online) o de una <b>tarjeta</b> (Excel o CSV): la app reconoce cuál es. Se comparan los registros sin conciliar por importe (±${CFG.conc.tol} €), fecha de pago (±${CFG.conc.dias} días), proveedor y tarjeta. Las tarjetas de crédito se cuadran con su cargo mensual del día 5.</p>
  <label class="btn" style="margin-top:6px;color:#fff">Elegir extracto<input type="file" id="iExt" accept=".xls,.xlsx,.csv,.pdf,application/pdf" class="oculto"></label>
  <div id="cajaMapa"></div></div><div id="resC"></div>
  <div class="card"><h3>Historial de conciliaciones</h3><div id="histC"><p class="aviso">Cargando…</p></div><div id="histInf"></div></div>`);
  pintarHistConc();
  $('iExt').onchange = async e => {
    const f = e.target.files[0]; if (!f) return; if (!await puedeSalir()) { e.target.value = ''; return }
    try {
      if (esPDF(f)) {
        toast('Leyendo el PDF…'); const P = await pdfAFilas(f); EXT = leerExtracto(P.filas, f.name);
        if (EXT.tipo !== 'cuenta') throw new Error('el PDF solo se admite para el extracto de la cuenta');
        if (P.malos.length) await dialogo(`<h2>Revisa el PDF</h2><p>He leído ${P.n} movimientos, pero en ${P.malos.length} el saldo no cuadra con el anterior. Puede que el PDF esté incompleto o que una fila se haya leído mal:</p><ul>${P.malos.map(m => `<li>${esc(m)}</li>`).join('')}</ul><p class="aviso">Puedes seguir, pero revisa esas filas en el banco.</p>`, [{ t: 'Entendido', v: true }]);
        else toast(`PDF leído: ${P.n} movimientos · saldos comprobados ✓`);
      } else { const wb = XLSX.read(await f.arrayBuffer(), { type: 'array', cellDates: true }); const filas = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: true, defval: '' }); EXT = leerExtracto(filas, f.name) }
      mostrarMapa();
    } catch (er) { toast('No se pudo leer: ' + er.message) }
  };
  if (EXT) mostrarMapa();
};
async function pintarHistConc() {
  let L = [...CONC_HIST]; if (!DEMO) { try { L = (await lista('historial')).filter(h => h.tipo === 'conc') } catch (e) { } }
  L = [...new Map(L.map(h => [h.id, h])).values()].sort((a, b) => b.f.localeCompare(a.f)).slice(0, 40); if (!$('histC')) return;
  $('histC').innerHTML = L.length ? L.map(h => `<div class="item"><div class="l1"><span>${esc(h.archivo || 'Extracto')}</span><button class="btn sec peq" data-hc="${h.id}">Ver informe</button></div><div class="l2">${new Date(h.f).toLocaleString('es-ES', { dateStyle: 'short', timeStyle: 'short' })} · ${esc(h.por)} · ${esc(h.tipoExt === 'tarjeta' ? 'Tarjeta ···' + h.u4 : 'Cuenta')}</div><div class="l2"><span class="chip ok">${h.nC} conciliados</span> <span class="chip pend">${h.nR} registros sin conciliar</span> <span class="chip mal">${h.nB} del banco sin registro</span></div></div>`).join('') : '<p class="aviso">Todavía no hay conciliaciones guardadas. Aparecerán aquí cada vez que alguien pulse «Guardar conciliación» o empareje a mano.</p>';
  document.querySelectorAll('[data-hc]').forEach(b => b.onclick = () => { const h = L.find(x => x.id === b.dataset.hc); if (h?.html) mostrarInforme($('histInf'), h.nom || 'Conciliación', h.html); else toast('Este registro no tiene informe guardado') });
}
async function guardarHistConc(I) { if (!I) return; const h = { id: nid(), tipo: 'conc', f: new Date().toISOString(), por: usuario.nombre, que: `Conciliación ${EXT?.nombre || ''}: ${I.nC} conciliados`, archivo: EXT?.nombre || '', tipoExt: EXT?.tipo || '', u4: EXT?.u4 || '', nom: I.nom, nC: I.nC, nR: I.nR, nB: I.nB, html: I.html.length < 700000 ? I.html : '' }; CONC_HIST.push(h); await G('historial', h); pintarHistConc() }
function mostrarMapa() {
  if (EXT.tipo === 'tarjeta') { $('cajaMapa').innerHTML = `<p class="aviso">${esc(EXT.nombre)}: extracto de <b>tarjeta ···${esc(EXT.u4)}</b> (${esc(EXT.titular)}), ${EXT.movs.length} compras.</p><button class="btn ancho" id="bCon" style="width:100%">Conciliar</button>`; $('bCon').onclick = concTarjeta; return }
  const busca = re => EXT.cab.findIndex(c => re.test(nT(c))); const sel = (id, idx) => `<select id="${id}">${EXT.cab.map((c, i) => opt(String(i), c, i === idx)).join('')}</select>`;
  let iF = busca(/^f operativa|^fecha operacion|^fecha$/); if (iF < 0) iF = busca(/fecha/);
  $('cajaMapa').innerHTML = `<p class="aviso">${esc(EXT.nombre)}: extracto de <b>cuenta</b>, ${EXT.filas.length} filas. Revisa las columnas.</p><div class="g3"><div><label>Fecha</label>${sel('mapF', iF)}</div><div><label>Importe</label>${sel('mapI', busca(/importe/))}</div><div><label>Concepto</label>${sel('mapC', busca(/concepto|descripcion/))}</div></div><button class="btn" id="bCon" style="width:100%;margin-top:10px">Conciliar</button>`;
  $('bCon').onclick = concCuenta;
}
const datosConc = (m, imp, extra = {}) => ({ fecha: m.f, concepto: m.c, ref: m.m || m.l || '', importe: imp, por: usuario.nombre, en: new Date().toISOString(), ...extra });
const personaEnTexto = (r, txt) => { const p = (r.nombreTit || '').replace(/^club\s*-\s*/i, '').trim(); if (!p || /^club$/i.test(r.nombreTit || '')) return false; const c = nT(txt); return nT(p).split(' ').filter(t => t.length >= 3).some(t => c.includes(t)) };
// ===== emparejado manual (dos columnas) =====
document.head.insertAdjacentHTML('beforeend', `<style>
.empg{display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:start}.empg h4{margin:0 0 6px;font-size:13px;color:var(--azt);position:sticky;top:0;background:var(--card,#fff);padding:4px 0;z-index:1}
.emp{display:block;width:100%;text-align:left;border:2px solid var(--borde);background:transparent;color:inherit;border-radius:10px;padding:7px 8px;margin:0 0 6px;font:inherit;font-size:12.5px;cursor:pointer;line-height:1.3}
.emp b{display:block;font-size:13px;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;word-break:break-word}.emp small{display:block;color:var(--gris,#667);font-size:11px}
.emp .ef{font-size:11px;color:var(--gris,#667)}.emp .ei{display:block;font-weight:800;text-align:right;font-variant-numeric:tabular-nums}
.emp.sel{border-color:var(--azt);background:color-mix(in srgb,var(--azt) 14%,transparent);box-shadow:0 0 0 2px color-mix(in srgb,var(--azt) 30%,transparent)}
.emp.izq.sel{border-color:var(--verde);background:color-mix(in srgb,var(--verde) 14%,transparent);box-shadow:0 0 0 2px color-mix(in srgb,var(--verde) 30%,transparent)}
.empcol{max-height:62vh;overflow:auto;padding-right:2px}
.empbar{position:sticky;bottom:0;margin-top:8px;padding:10px;border-radius:12px;background:var(--card,#fff);border:1px solid var(--borde);box-shadow:0 -4px 14px rgba(0,0,0,.12);display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:13px}.empbar span{flex:1;min-width:180px}
.dlgT{width:100%;border-collapse:collapse;font-size:13px}.dlgT td{padding:3px 4px;border-bottom:1px solid var(--borde)}.dlgT td.n{text-align:right;white-space:nowrap}
</style>`);
// izq/der: [{ k, f, t, sub, imp (con signo), obj }]  · izquierda: varios · derecha: uno
function emparejar(caja, izq, der, tituloD, guardarPar) {
  const selI = new Set(), selD = new Set(); izq.forEach(x => x.k = String(x.k)); der.forEach(x => x.k = String(x.k));
  const it = (x, lado, sel) => `<button type="button" class="emp ${lado === 'ei' ? 'izq' : ''}${sel ? ' sel' : ''}" data-${lado}="${esc(x.k)}"><span class="ef">${fF(x.f)}${sel ? ' · ✓' : ''}</span><b>${esc(x.t)}</b>${x.sub ? `<small>${esc(x.sub)}</small>` : ''}<span class="ei" style="color:${x.imp < 0 ? 'var(--rojo)' : 'var(--verde)'}">${eur(x.imp)}</span></button>`;
  const pinta = () => {
    const vi = izq.filter(x => !x.hecho), vd = der.filter(x => !x.hecho), si = vi.filter(x => selI.has(x.k)), sds = vd.filter(x => selD.has(x.k)), sd = sds.length ? { f: sds[0].f, t: sds.map(x => x.t).join(' + '), imp: r2(sds.reduce((s, x) => s + x.imp, 0)) } : null;
    const sumI = r2(si.reduce((s, x) => s + x.imp, 0)), dif = sd ? r2(sumI - sd.imp) : 0, cuadra = Math.abs(dif) <= CFG.conc.tol;
    if (!vi.length && !vd.length) { caja.innerHTML = '<p class="aviso">No queda nada por emparejar. ✓</p>'; return }
    caja.innerHTML = `<div class="empg"><div class="empcol"><h4>Registros de la app (${vi.length})</h4>${vi.map(x => it(x, 'ei', selI.has(x.k))).join('') || '<p class="aviso">Ninguno</p>'}</div><div class="empcol"><h4>${esc(tituloD)} (${vd.length})</h4>${vd.map(x => it(x, 'ed', selD.has(x.k))).join('') || '<p class="aviso">Ninguno</p>'}</div></div>
    <div class="empbar"><span>${si.length || sd ? `${si.length} registro(s): <b>${eur(sumI)}</b> ↔ ${sd ? `${sds.length} movimiento(s): <b>${eur(sd.imp)}</b>` : '<i>elige uno o varios a la derecha</i>'}${sd && si.length ? `<br>Diferencia: <b style="color:${cuadra ? 'var(--verde)' : 'var(--rojo)'}">${eur(dif)}</b>${cuadra ? ' ✓' : ''}` : ''}` : 'Toca uno o varios registros a la izquierda y uno o varios movimientos a la derecha.'}</span>${si.length || sd ? '<button class="btn sec peq" id="bEmpX">Limpiar</button>' : ''}<button class="btn verde peq" id="bEmp" ${si.length && sd ? '' : 'disabled'}>Conciliar</button></div>`;
    caja.querySelectorAll('[data-ei]').forEach(b => b.onclick = () => { const k = b.dataset.ei; selI.has(k) ? selI.delete(k) : selI.add(k); pinta() });
    caja.querySelectorAll('[data-ed]').forEach(b => b.onclick = () => { const k = b.dataset.ed; selD.has(k) ? selD.delete(k) : selD.add(k); pinta() });
    if ($('bEmpX')) $('bEmpX').onclick = () => { selI.clear(); selD.clear(); pinta() };
    $('bEmp').onclick = async () => {
      const signo = si.some(x => sds.some(d => Math.sign(x.imp) !== Math.sign(d.imp)));
      const tabla = `<table class="dlgT">${si.map(x => `<tr><td>${fF(x.f)}</td><td>${esc(x.t)}</td><td class="n">${eur(x.imp)}</td></tr>`).join('')}<tr><td colspan="3" style="text-align:center">↕</td></tr>${sds.map(x => `<tr><td>${fF(x.f)}</td><td>${esc(x.t)}</td><td class="n">${eur(x.imp)}</td></tr>`).join('')}</table>`;
      const av = [cuadra ? '' : `⚠ Los importes no coinciden: diferencia de <b>${eur(dif)}</b>.`, signo ? '⚠ Uno es un cobro y el otro un pago.' : '', Math.abs(dd(si[0].f, sd.f)) > CFG.conc.dias ? `⚠ Hay más de ${CFG.conc.dias} días entre las fechas.` : ''].filter(Boolean);
      if (!await dialogo(`<p><b>¿Conciliar a mano?</b></p>${tabla}${av.length ? `<p style="color:var(--rojo)">${av.join('<br>')}</p>` : ''}`, [{ t: 'Cancelar', c: 'sec', v: false }, { t: 'Sí, conciliar', v: true }])) return;
      if (!await confirmar(`Segunda confirmación: ${si.length === 1 ? 'el registro quedará conciliado' : `los ${si.length} registros quedarán conciliados`} con ${sds.length === 1 ? 'ese movimiento' : `esos ${sds.length} movimientos`}${av.length ? ', <b>aunque no cuadre</b>' : ''}. ¿Confirmas?`, 'Confirmar', 'Cancelar', av.length ? 'rojo' : 'verde')) return;
      $('bEmp').disabled = true;
      try { await guardarPar(si.map(x => x.obj), sds.map(x => x.obj)); si.forEach(x => x.hecho = true); sds.forEach(x => x.hecho = true); selI.clear(); selD.clear(); toast('Conciliado a mano ✓'); pinta() } catch (e) { fallo(e); pinta() }
    };
  };
  pinta();
}
function concCuenta() {
  const movs = movsCuenta(); if (!movs.length) return toast('No hay movimientos con fecha e importe: revisa las columnas');
  const fs = movs.map(m => m.f).sort(), desde = fs[0], hasta = fs.at(-1);
  const enR = r => { const f = r.fp || r.f; return (f >= desde || dd(f, desde) <= 45) && (f <= hasta || dd(f, hasta) <= CFG.conc.dias) };
  const cand = REG.filter(r => enR(r) && abierta(tempDe(r.f)));
  const pend = cand.filter(r => r.estado !== 'conciliado' && !r.personal), pers = cand.filter(r => r.estado !== 'conciliado' && r.personal);
  const usR = new Set(), usM = new Set(), grupos = [], antes = [], manual = [], manR = new Set(), manM = new Set(); let guardadoC = false;
  for (const m of movs) { const rs = REG.filter(r => r.estado === 'conciliado' && r.cbanco && r.cbanco.fecha === m.f && r.cbanco.concepto === m.c && !r.cbanco.via && (Math.abs((r.cbanco.liquidacion ?? r.cbanco.importe) - Math.abs(m.i)) < .005)); if (rs.length) { usM.add(m.k); antes.push({ m, rs }) } }
  const anul = [];
  for (const a of movs.filter(m => !usM.has(m.k) && m.i > 0 && /^anul/.test(nT(m.c)))) {
    const t4 = ((a.txt.match(/X{4,}(\d{4})/i) || [])[1]) || ((a.raw.match(/\d{12,19}/) || [''])[0].slice(-4));
    const c = movs.filter(m => !usM.has(m.k) && m.i < 0 && Math.abs(m.i + a.i) < .005 && m.f <= a.f && dd(m.f, a.f) <= 60 && (!t4 || m.txt.includes(t4))).sort((x, y) => y.f.localeCompare(x.f))[0];
    if (!c) continue; usM.add(a.k); usM.add(c.k);
    anul.push({ a, c, rs: pend.filter(r => r.mov === 'gasto' && Math.abs(r.total - Math.abs(c.i)) <= CFG.conc.tol && dd(r.fp || r.f, c.f) <= CFG.conc.dias + 5) });
  }
  for (const m of movs.filter(m => !usM.has(m.k) && m.i < 0 && /^tarjeta credito/.test(nT(m.c)))) {
    const n = (m.raw.match(/\d{12,19}/g) || []).at(-1) || ''; let u4 = n.slice(-4);
    const ym = mesAnt(m.f.slice(0, 7)), credito = r => { const md = MED.find(x => x.id === r.medio || x.u4 === r.u4 && x.tit === r.nombreTit); return !md || !/d[eé]bito|cuenta/i.test(md.tipo || '') };
    const cs = cand.filter(r => r.mov === 'gasto' && r.u4 && (u4 ? r.u4 === u4 : credito(r)) && personaEnTexto(r, m.c) && (r.fp || r.f).slice(0, 7) === ym && !r.cbanco?.liquidacion);
    if (!u4 && cs.length) u4 = cs[0].u4;
    if (!cs.length) continue; const suma = r2(cs.reduce((s, r) => s + r.total, 0)); cs.forEach(r => usR.add(r.id)); usM.add(m.k);
    grupos.push({ m, u4, cs, suma, ok: Math.abs(suma - Math.abs(m.i)) <= Math.max(CFG.conc.tol, .05) });
  }
  const pares = [], cands = [];
  for (const r of pend.filter(r => !usR.has(r.id))) {
    const tk = toks(`${r.prov} ${r.marca}`);
    for (const m of movs) {
      if (usM.has(m.k)) continue; if (r.mov === 'ingreso' ? m.i <= 0 : m.i >= 0) continue; const d = dd(r.fp || r.f, m.f); if (d > CFG.conc.dias) continue;
      const tx = nT(m.txt), pv = tk.some(t => tx.includes(t)), tj = !!r.u4 && m.raw.includes(r.u4); let ok = false, s = 0, mot = [];
      if (r.moneda === 'EUR') { if (Math.abs(Math.abs(m.i) - r.total) <= CFG.conc.tol) { ok = true; s = 100; mot.push(Math.abs(Math.abs(m.i) - r.total) < .005 ? 'importe exacto' : 'importe (±céntimos)') } }
      else { const T = m.txt.toUpperCase(), a = r.total.toFixed(2); if (T.includes(r.moneda) && [a, a.replace('.', ',')].some(x => T.includes(x))) { ok = true; s = 100; mot.push('importe en ' + r.moneda) } else if (pv) { ok = true; s = 40; mot.push('moneda extranjera: fecha y proveedor') } }
      if (!ok) continue; if (pv) { s += 30; mot.push('proveedor') } if (tj) { s += 20; mot.push('tarjeta ···' + r.u4) } s -= d * 2; mot.push(d ? d + ' día(s)' : 'misma fecha');
      cands.push({ r, m, s, mot: mot.join(' · ') });
    }
  }
  cands.sort((a, b) => b.s - a.s); for (const p of cands) { if (usR.has(p.r.id) || usM.has(p.m.k)) continue; usR.add(p.r.id); usM.add(p.m.k); pares.push(p) }
  const sinR = pend.filter(r => !usR.has(r.id) && (r.fp || r.f) <= hasta), sinM = movs.filter(m => !usM.has(m.k));
  const lr = r => `<b>${esc(r.marca || r.prov)}</b> · ${r.mov === 'ingreso' ? '+' : '−'}${eur(r.total, r.moneda)}<div class="l2">${fF(r.fp || r.f)} · ${esc(r.conc)} · ${esc(actN(r.act))}${r.u4 ? ' · ···' + esc(r.u4) : ''} ${btnDoc(r)}</div>`;
  const lm = m => `${fF(m.f)} · ${esc(m.c)}${m.m ? ' <span class="aviso">· ' + esc(m.m) + '</span>' : ''} · <b>${eur(m.i)}</b>`;
  const ok = grupos.filter(g => g.ok), mal = grupos.filter(g => !g.ok);
  $('resC').innerHTML = `<div class="kpis"><div><b>${pares.length + ok.reduce((s, g) => s + g.cs.length, 0)}</b><small>Encontrados</small></div><div><b>${sinR.length}</b><small>Pendientes / no encontrados</small></div><div><b>${mal.length}</b><small>Liquidaciones que no cuadran</small></div><div><b>${sinM.length}</b><small>Movimientos sin justificante</small></div></div>
  <div class="card"><h3>Encontrados en el extracto</h3>${pares.map((p, i) => `<label class="par"><input type="checkbox" checked data-p="${i}"><div>${lr(p.r)}<div class="banco">Banco: ${lm(p.m)}</div><div class="motivo">${esc(p.mot)}</div></div></label>`).join('')}
  ${ok.map(g => `<label class="par"><input type="checkbox" checked data-g="${grupos.indexOf(g)}"><div><b>Liquidación tarjeta ···${esc(g.u4)}</b> · ${g.cs.length} justificantes · ${eur(g.suma)}<div class="banco">Banco: ${lm(g.m)}</div><div class="motivo">La suma de los justificantes del mes anterior cuadra con el cargo</div></div></label>`).join('')}
  ${pares.length + ok.length ? '<button class="btn verde" style="width:100%" id="bGC">Guardar conciliación de los marcados</button>' : '<p class="aviso">Ninguno.</p>'}</div>
  ${mal.map(g => `<div class="card"><h3>Liquidación que no cuadra · ···${esc(g.u4)}</h3><div class="aviso">Banco: ${lm(g.m)}</div><p>Justificantes de esa tarjeta del mes anterior: <b>${g.cs.length}</b> por <b>${eur(g.suma)}</b> · <span class="chip mal">${Math.abs(g.m.i) > g.suma ? 'faltan' : 'sobran'} ${eur(Math.abs(r2(Math.abs(g.m.i) - g.suma)))}</span></p><p class="aviso">Importa el extracto de esa tarjeta para ver qué compras no tienen ticket, o empareja el cargo a mano más abajo seleccionando sus compras.</p></div>`).join('')}
  <div class="card"><h3>Pendientes / no encontrados</h3>${sinR.map(r => `<div class="item">${lr(r)}</div>`).join('') || '<p class="aviso">Ninguno.</p>'}</div>
  ${pers.length ? `<div class="card"><h3>Tarjeta personal · pendiente de reintegro</h3>${pers.map(r => `<div class="item">${lr(r)}<div class="l2">${esc(r.nombreTit)}</div></div>`).join('')}</div>` : ''}
  ${anul.length ? `<div class="card"><h3>Compras anuladas (${anul.length})</h3><p class="aviso" style="margin-top:0">Compra y anulación del mismo importe: se concilian entre sí, sin registro.</p>${anul.map(x => `<div class="item"><div class="l1"><span>${esc(tapar(x.c.c))}</span><span class="imp">${eur(x.c.i)}</span></div><div class="l2">Compra ${fF(x.c.f)} · anulada ${fF(x.a.f)} (+${eur(x.a.i)}) <span class="chip ok">Compra anulada</span></div>${x.rs.length ? `<div class="l2" style="color:var(--rojo)">⚠ Hay ${x.rs.length === 1 ? 'un registro' : x.rs.length + ' registros'} que podría${x.rs.length === 1 ? '' : 'n'} ser esta compra: ${x.rs.map(r => `${esc(r.marca || r.prov)} (${fF(r.f)}, ${eur(r.total)})`).join(', ')}. Como se anuló, bórralo o anota su devolución.</div>` : ''}</div>`).join('')}</div>` : ''}
  <div class="card"><h3>Movimientos del banco sin justificante</h3>${sinM.map(m => `<div class="item">${lm(m)}</div>`).join('') || '<p class="aviso">Ninguno.</p>'}</div>
  ${antes.length ? `<div class="card"><h3>Ya conciliados anteriormente (${antes.length})</h3><p class="aviso" style="margin-top:0">Movimientos de este extracto que ya se conciliaron en otra ocasión.</p></div>` : ''}
  <div class="card"><h3>Informe de la conciliación</h3><p class="aviso" style="margin-top:0">Conciliados, registros sin conciliar y movimientos del banco sin justificante, en PDF, HTML o Excel. Se genera solo al guardar; también puedes verlo antes.</p><button class="btn sec" id="bInfC" style="width:100%">Ver informe${pares.length + ok.length ? ' (propuesta sin guardar)' : ''}</button><div id="infCaja"></div></div>
  <div class="card" id="cardEmp"><h3>Emparejar a mano</h3><p class="aviso" style="margin-top:0">Para lo que no se ha conciliado solo: toca uno o varios registros a la izquierda (por ejemplo, todas las compras de una tarjeta) y uno o varios movimientos del banco a la derecha (por ejemplo, un pago hecho en dos cargos). Se pide confirmación dos veces.</p><div id="empCaja"></div></div>`;
  const abrirManual = () => {
    const selP = new Set([...document.querySelectorAll('#resC input[data-p]:checked')].map(x => +x.dataset.p)), selG = new Set([...document.querySelectorAll('#resC input[data-g]:checked')].map(x => +x.dataset.g));
    const vis = new Set(), Rs = [...sinR, ...pares.filter((p, i) => !selP.has(i)).map(p => p.r), ...grupos.filter((g, i) => !(g.ok && selG.has(i))).flatMap(g => g.cs), ...pend.filter(r => !usR.has(r.id) && (r.fp || r.f) > hasta && dd(r.fp || r.f, hasta) <= CFG.conc.dias)].filter(r => !manR.has(r.id) && !vis.has(r.id) && vis.add(r.id)).sort((a, b) => (a.fp || a.f).localeCompare(b.fp || b.f));
    const Ms = [...sinM, ...pares.filter((p, i) => !selP.has(i)).map(p => p.m), ...grupos.filter((g, i) => !(g.ok && selG.has(i))).map(g => g.m)].filter(m => !manM.has(m.k)).sort((a, b) => a.f.localeCompare(b.f));
    emparejar($('empCaja'), Rs.map(r => ({ k: r.id, f: r.fp || r.f, t: r.marca || r.prov, sub: `${r.conc}${r.u4 ? ' · ···' + r.u4 : ''}${r.estado === 'conciliado' ? ' · ya con tarjeta' : ''}`, imp: r.mov === 'ingreso' ? r.total : -r.total, obj: r })), Ms.map(m => ({ k: m.k, f: m.f, t: m.c, sub: m.m || '', imp: m.i, obj: m })), 'Movimientos del banco', async (rs, ms) => {
      const m = ms.length === 1 ? ms[0] : { ...ms[0], c: ms.map(x => x.c).join(' + '), i: r2(ms.reduce((s, x) => s + x.i, 0)), m: ms.map(x => x.m).filter(Boolean).join(' + ') };
      for (const r of rs) { const via = r.cbanco?.via; r.estado = 'conciliado'; r.cbanco = datosConc(m, rs.length > 1 ? r.total : Math.abs(m.i), { manual: true, ...(rs.length > 1 ? { liquidacion: Math.abs(m.i) } : {}), ...(via ? { tarjeta: via } : {}) }); await guardar('registros', r); manR.add(r.id) }
      ms.forEach(x => manM.add(x.k)); manual.push({ rs, m }); if ($('infCaja').innerHTML) informe(guardadoC);
    });
  };
  const informe = guardado => {
    const selP = new Set([...document.querySelectorAll('#resC input[data-p]:checked')].map(x => +x.dataset.p)), selG = new Set([...document.querySelectorAll('#resC input[data-g]:checked')].map(x => +x.dataset.g));
    const sg = r => r.mov === 'ingreso' ? r.total : -r.total, prov = r => r.marca || r.prov || '';
    const F1 = [], F2 = [], F3 = [], F4 = [], F5 = [], _F2 = F2.push.bind(F2), _F3 = F3.push.bind(F3);
    pares.forEach((p, i) => { if (selP.has(i)) F1.push([fF(p.r.fp || p.r.f), prov(p.r), p.r.conc, actN(p.r.act), fF(p.m.f), p.m.c, p.mot, p.m.i]); else { if (!manR.has(p.r.id)) _F2([fF(p.r.fp || p.r.f), prov(p.r), p.r.conc, actN(p.r.act), p.r.u4 ? '···' + p.r.u4 : '', 'Emparejamiento descartado', sg(p.r)]); if (!manM.has(p.m.k)) _F3([fF(p.m.f), p.m.c, p.m.m || '', 'Emparejamiento descartado', p.m.i]) } });
    grupos.forEach((g, i) => { if (g.ok && selG.has(i)) g.cs.forEach(r => F1.push([fF(r.fp || r.f), prov(r), r.conc, actN(r.act), fF(g.m.f), g.m.c, `Liquidación tarjeta ···${g.u4} (${eur(Math.abs(g.m.i))})`, -r.total])); else { const mot = g.ok ? 'Liquidación descartada' : `Liquidación tarjeta ···${g.u4} que no cuadra (${Math.abs(g.m.i) > g.suma ? 'faltan' : 'sobran'} ${eur(Math.abs(r2(Math.abs(g.m.i) - g.suma)))})`; g.cs.filter(r => !manR.has(r.id)).forEach(r => F2.push([fF(r.fp || r.f), prov(r), r.conc, actN(r.act), '···' + g.u4, mot, -r.total])); if (!manM.has(g.m.k)) F3.push([fF(g.m.f), g.m.c, g.m.m || '', mot, g.m.i]) } });
    sinR.filter(r => !manR.has(r.id)).forEach(r => F2.push([fF(r.fp || r.f), prov(r), r.conc, actN(r.act), r.u4 ? '···' + r.u4 : '', 'No aparece en el extracto', sg(r)]));
    sinM.filter(m => !manM.has(m.k)).forEach(m => F3.push([fF(m.f), m.c, m.m || '', 'Sin registro en la app', m.i]));
    manual.forEach(({ rs, m }) => rs.forEach(r => F1.push([fF(r.fp || r.f), prov(r), r.conc, actN(r.act), fF(m.f), m.c, `Emparejado a mano por ${usuario.nombre}${rs.length > 1 ? ` (${rs.length} registros = ${eur(Math.abs(m.i))})` : ''}`, rs.length > 1 ? sg(r) : m.i])));
    pers.forEach(r => F4.push([fF(r.fp || r.f), prov(r), r.conc, actN(r.act), r.nombreTit || '', -r.total]));
    const F6 = anul.map(x => [fF(x.c.f), tapar(x.c.c), fF(x.a.f), x.rs.length ? 'Revisar: hay un registro de este importe' : '', x.c.i]);
    antes.forEach(a => F5.push([fF(a.m.f), a.m.c, a.rs.map(prov).join(', '), a.rs[0].cbanco?.por ? `${a.rs[0].cbanco.por} · ${a.rs[0].cbanco.en ? fF(a.rs[0].cbanco.en.slice(0, 10)) : ''}` : '', a.m.i]));
    const nom = `Conciliación ${EXT.nombre.replace(/\.[^.]+$/, '')} ${fF(desde)}-${fF(hasta)}`;
    const html = `${cab('Informe de conciliación bancaria', `Banco Sabadell · ${EXT.nombre} · del ${fF(desde)} al ${fF(hasta)}`)}
    <p class="aviso">${guardado ? `<b>Conciliación guardada</b> por ${esc(usuario.nombre)} el ${new Date().toLocaleString('es-ES')}.` : '<b>Propuesta sin guardar.</b>'} Criterios: importe ±${CFG.conc.tol} €, fecha ±${CFG.conc.dias} días, proveedor y tarjeta. ${movs.length} movimientos en el extracto.</p>
    <div class="kpis"><div><b>${F1.length}</b><small>Conciliados</small></div><div><b>${F2.length}</b><small>Registros de la app sin conciliar</small></div><div><b>${F3.length}</b><small>Movimientos del banco sin conciliar</small></div><div><b>${F5.length}</b><small>Ya conciliados antes</small></div></div>
    <h3>1. Conciliados</h3>${tablaInf('Conciliados', ['Fecha registro', 'Proveedor', 'Concepto', 'Actividad', 'Fecha banco', 'Concepto banco', 'Motivo', 'Importe'], F1)}
    <h3>2. Registros de la app no conciliados</h3>${tablaInf('Registros sin conciliar', ['Fecha', 'Proveedor', 'Concepto', 'Actividad', 'Tarjeta', 'Motivo', 'Importe'], F2)}
    <h3>3. Movimientos del extracto no conciliados</h3>${tablaInf('Banco sin conciliar', ['Fecha', 'Concepto', 'Referencia', 'Motivo', 'Importe'], F3)}
    ${F4.length ? `<h3>4. Tarjeta personal · pendiente de reintegro</h3>${tablaInf('Reintegros', ['Fecha', 'Proveedor', 'Concepto', 'Actividad', 'Titular', 'Importe'], F4)}` : ''}
    ${F6.length ? `<h3>Compras anuladas</h3>${tablaInf('Compras anuladas', ['Fecha compra', 'Concepto', 'Fecha anulación', 'Aviso', 'Importe'], F6, false)}` : ''}
    ${F5.length ? `<h3>${F4.length ? 5 : 4}. Ya conciliados anteriormente</h3>${tablaInf('Ya conciliados', ['Fecha', 'Concepto banco', 'Registro(s)', 'Conciliado por', 'Importe'], F5)}` : ''}`;
    mostrarInforme($('infCaja'), nom, html); return { nom, html, nC: F1.length, nR: F2.length, nB: F3.length };
  };
  $('bInfC').onclick = () => informe(guardadoC);
  let histHecho = false;
  salirGuard = { msg: 'Hay emparejamientos propuestos que <b>no has guardado</b>. Si sales ahora no quedarán conciliados. Pulsa «Quedarme» y luego «Guardar conciliación de los marcados».', pendiente: () => !guardadoC && (pares.length + grupos.filter(g => g.ok).length) > 0, alSalir: async () => { if (!histHecho && manual.length) { histHecho = true; await guardarHistConc(informe(true)) } } };
  document.querySelectorAll('#resC input[data-p],#resC input[data-g]').forEach(x => x.onchange = abrirManual);
  abrirManual();
  if ($('bGC')) $('bGC').onclick = async () => {
    $('bGC').disabled = true; let n = 0;
    for (const x of document.querySelectorAll('#resC input[data-p]:checked')) { const p = pares[+x.dataset.p]; p.r.estado = 'conciliado'; p.r.cbanco = datosConc(p.m, Math.abs(p.m.i)); await G('registros', p.r); n++ }
    for (const x of document.querySelectorAll('#resC input[data-g]:checked')) { const g = grupos[+x.dataset.g]; for (const r of g.cs) { r.estado = 'conciliado'; r.cbanco = datosConc(g.m, r.total, { liquidacion: Math.abs(g.m.i), ...(r.cbanco?.via ? { tarjeta: r.cbanco.via } : {}) }); await G('registros', r); n++ } }
    guardadoC = true; document.querySelectorAll('#resC input[data-p],#resC input[data-g]').forEach(x => x.disabled = true);
    toast(`${n} registro(s) conciliados`); $('bGC').textContent = 'Guardado ✓'; $('bInfC').textContent = 'Ver informe'; abrirManual(); histHecho = true; await guardarHistConc(informe(true));
  };
}
function concTarjeta() {
  const regs = REG.filter(r => r.mov === 'gasto' && r.u4 === EXT.u4 && abierta(tempDe(r.f)));
  const desde = EXT.movs.map(m => m.f).sort()[0] || HOY;
  const usR = new Set(), pares = [];
  for (const t of [...EXT.movs].sort((a, b) => a.f.localeCompare(b.f))) { const c = regs.filter(r => !usR.has(r.id) && r.moneda === 'EUR' && Math.abs(r.total - t.i) <= CFG.conc.tol && dd(r.fp || r.f, t.f) <= 3).sort((a, b) => dd(a.fp || a.f, t.f) - dd(b.fp || b.f, t.f))[0]; if (c) { usR.add(c.id); pares.push({ t, r: c }) } }
  const sinT = EXT.movs.filter(t => !pares.some(p => p.t === t)), sinR = regs.filter(r => !usR.has(r.id) && (r.fp || r.f) >= desde);
  const meses = {}; EXT.movs.filter(t => !t.aut).forEach(t => { const k = t.f.slice(0, 7); meses[k] = r2((meses[k] || 0) + t.i) });
  const nm = k => `${['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'][+k.slice(5, 7) - 1]} de ${k.slice(0, 4)}`;
  $('resC').innerHTML = `<div class="card"><h3>Tarjeta ···${esc(EXT.u4)} · ${esc(EXT.titular)}</h3><table><tr><th>Compras de</th><th class="n">Total</th><th>Se carga en cuenta</th></tr>${Object.entries(meses).sort().map(([k, v]) => `<tr><td>${nm(k)}</td>${tdn(v)}<td>día 5 de ${nm(mesSig(k))}</td></tr>`).join('')}</table>${EXT.movs.some(t => t.aut) ? '<p class="aviso">Las compras «AUT» están pendientes de confirmar y aún no se han liquidado.</p>' : ''}</div>
  <div class="kpis"><div><b>${pares.length}</b><small>Compras con ticket</small></div><div><b style="color:var(--rojo)">${sinT.length}</b><small>Compras sin ticket</small></div><div><b>${eur(sinT.reduce((s, t) => s + t.i, 0))}</b><small>Importe sin justificar</small></div><div><b>${sinR.length}</b><small>Tickets sin compra</small></div></div>
  <div class="card"><h3>Compras de la tarjeta sin ticket registrado</h3>${sinT.map(t => `<div class="item"><div class="l1"><span>${esc(t.c)}</span><span class="imp">${eur(t.i)}</span></div><div class="l2">${fF(t.f)} · ${esc(t.l)}${t.aut ? ' · pendiente (AUT)' : ''}</div></div>`).join('') || '<p class="aviso">Ninguna.</p>'}</div>
  <div class="card"><h3>Emparejadas compra ↔ ticket</h3>${pares.map((p, i) => `<label class="par"><input type="checkbox" checked data-t="${i}"><div><b>${esc(p.r.marca || p.r.prov)}</b> · ${eur(p.r.total)} ${btnDoc(p.r)}<div class="banco">Tarjeta: ${fF(p.t.f)} · ${esc(p.t.c)} · ${esc(p.t.l)}</div></div></label>`).join('') || '<p class="aviso">Ninguna.</p>'}
  ${pares.length ? '<button class="btn verde" style="width:100%" id="bGT">Guardar conciliación de los marcados</button>' : ''}</div>
  ${sinR.length ? `<div class="card"><h3>Tickets con esta tarjeta que no aparecen en el extracto</h3>${sinR.map(r => `<div class="item">${esc(r.marca || r.prov)} · ${eur(r.total, r.moneda)} · ${fF(r.f)} ${btnDoc(r)}</div>`).join('')}</div>` : ''}
  <div class="card"><h3>Informe de la conciliación</h3><p class="aviso" style="margin-top:0">Conciliados, tickets sin compra y compras sin ticket, en PDF, HTML o Excel. Se genera solo al guardar; también puedes verlo antes.</p><button class="btn sec" id="bInfC" style="width:100%">Ver informe${pares.length ? ' (propuesta sin guardar)' : ''}</button><div id="infCaja"></div></div>
  <div class="card"><h3>Emparejar a mano</h3><p class="aviso" style="margin-top:0">Para lo que no se ha conciliado solo: toca el ticket (o varios) a la izquierda y la compra (o varias) de la tarjeta a la derecha. Se pide confirmación dos veces.</p><div id="empCaja"></div></div>`;
  const manual = [], manR = new Set(), manT = new Set(); let guardadoT = false;
  const abrirManual = () => {
    const sel = new Set([...document.querySelectorAll('#resC input[data-t]:checked')].map(x => +x.dataset.t));
    const Rs = [...sinR.filter(r => r.estado !== 'conciliado'), ...pares.filter((p, i) => !sel.has(i)).map(p => p.r)].filter(r => !manR.has(r.id)).sort((a, b) => (a.fp || a.f).localeCompare(b.fp || b.f));
    const Ts = [...sinT, ...pares.filter((p, i) => !sel.has(i)).map(p => p.t)].filter(t => !manT.has(t)).sort((a, b) => a.f.localeCompare(b.f));
    emparejar($('empCaja'), Rs.map(r => ({ k: r.id, f: r.fp || r.f, t: r.marca || r.prov, sub: r.conc, imp: -r.total, obj: r })), Ts.map(t => ({ k: 't' + EXT.movs.indexOf(t), f: t.f, t: t.c, sub: `${t.l || ''}${t.aut ? ' · AUT' : ''}`, imp: -t.i, obj: t })), 'Compras de la tarjeta', async (rs, ts) => {
      const t = ts.length === 1 ? ts[0] : { ...ts[0], c: ts.map(x => x.c).join(' + '), l: ts.map(x => x.l).filter(Boolean).join(' + '), i: r2(ts.reduce((s, x) => s + x.i, 0)) };
      for (const r of rs) { r.estado = 'conciliado'; r.cbanco = datosConc({ f: t.f, c: t.c, l: t.l }, rs.length > 1 ? r.total : t.i, { via: 'tarjeta ···' + EXT.u4, manual: true }); await guardar('registros', r); manR.add(r.id) }
      ts.forEach(x => manT.add(x)); manual.push({ rs, t }); if ($('infCaja').innerHTML) informe(guardadoT);
    });
  };
  const informe = guardado => {
    const sel = new Set([...document.querySelectorAll('#resC input[data-t]:checked')].map(x => +x.dataset.t)), F1 = [], F2 = [], F3 = [];
    pares.forEach((p, i) => { if (sel.has(i)) F1.push([fF(p.r.fp || p.r.f), p.r.marca || p.r.prov, p.r.conc, actN(p.r.act), fF(p.t.f), `${p.t.c} ${p.t.l}`.trim(), -p.r.total]); else { if (!manR.has(p.r.id)) F2.push([fF(p.r.fp || p.r.f), p.r.marca || p.r.prov, p.r.conc, actN(p.r.act), 'Emparejamiento descartado', -p.r.total]); if (!manT.has(p.t)) F3.push([fF(p.t.f), p.t.c, p.t.l, 'Emparejamiento descartado', -p.t.i]) } });
    sinR.filter(r => !manR.has(r.id)).forEach(r => F2.push([fF(r.fp || r.f), r.marca || r.prov, r.conc, actN(r.act), 'No aparece en el extracto', -r.total]));
    manual.forEach(({ rs, t }) => rs.forEach(r => F1.push([fF(r.fp || r.f), r.marca || r.prov, r.conc, actN(r.act), fF(t.f), `${t.c} ${t.l || ''} · a mano`.trim(), -r.total])));
    sinT.filter(t => !manT.has(t)).forEach(t => F3.push([fF(t.f), t.c, t.l, t.aut ? 'Sin ticket · pendiente (AUT)' : 'Sin ticket en la app', -t.i]));
    const fs = EXT.movs.map(m => m.f).sort(), nom = `Conciliación tarjeta ${EXT.u4} ${fF(fs[0])}-${fF(fs.at(-1))}`;
    const html = `${cab('Informe de conciliación · tarjeta ···' + EXT.u4, `Banco Sabadell · ${EXT.titular} · ${EXT.nombre}`)}
    <p class="aviso">${guardado ? `<b>Conciliación guardada</b> por ${esc(usuario.nombre)} el ${new Date().toLocaleString('es-ES')}.` : '<b>Propuesta sin guardar.</b>'} Compras del ${fF(fs[0])} al ${fF(fs.at(-1))} (${EXT.movs.length}).</p>
    <div class="kpis"><div><b>${F1.length}</b><small>Conciliados</small></div><div><b>${F2.length}</b><small>Tickets de la app sin conciliar</small></div><div><b>${F3.length}</b><small>Compras de la tarjeta sin ticket</small></div></div>
    <h3>1. Conciliados (ticket ↔ compra)</h3>${tablaInf('Conciliados', ['Fecha ticket', 'Proveedor', 'Concepto', 'Actividad', 'Fecha tarjeta', 'Comercio (extracto)', 'Importe'], F1)}
    <h3>2. Tickets de la app no conciliados</h3>${tablaInf('Tickets sin conciliar', ['Fecha', 'Proveedor', 'Concepto', 'Actividad', 'Motivo', 'Importe'], F2)}
    <h3>3. Compras del extracto no conciliadas</h3>${tablaInf('Compras sin ticket', ['Fecha', 'Comercio', 'Localidad', 'Motivo', 'Importe'], F3)}
    <h3>4. Liquidación mensual</h3>${tablaInf('Liquidación', ['Compras de', 'Se carga en cuenta', 'Total'], Object.entries(meses).sort().map(([k, v]) => [nm(k), 'día 5 de ' + nm(mesSig(k)), -v]))}`;
    mostrarInforme($('infCaja'), nom, html); return { nom, html, nC: F1.length, nR: F2.length, nB: F3.length };
  };
  $('bInfC').onclick = () => informe(guardadoT);
  let histHecho = false;
  salirGuard = { msg: 'Hay emparejamientos propuestos que <b>no has guardado</b>. Si sales ahora no quedarán conciliados. Pulsa «Quedarme» y luego «Guardar conciliación de los marcados».', pendiente: () => !guardadoT && pares.length > 0, alSalir: async () => { if (!histHecho && manual.length) { histHecho = true; await guardarHistConc(informe(true)) } } };
  document.querySelectorAll('#resC input[data-t]').forEach(x => x.onchange = abrirManual);
  abrirManual();
  if ($('bGT')) $('bGT').onclick = async () => { $('bGT').disabled = true; let n = 0; for (const x of document.querySelectorAll('#resC input[data-t]:checked')) { const p = pares[+x.dataset.t]; p.r.estado = 'conciliado'; p.r.cbanco = datosConc({ f: p.t.f, c: p.t.c, l: p.t.l }, p.t.i, { via: 'tarjeta ···' + EXT.u4 }); await G('registros', p.r); n++ } guardadoT = true; document.querySelectorAll('#resC input[data-t]').forEach(x => x.disabled = true); toast(`${n} registro(s) conciliados`); $('bGT').textContent = 'Guardado ✓'; $('bInfC').textContent = 'Ver informe'; abrirManual(); histHecho = true; await guardarHistConc(informe(true)) };
}

// ============================================================
//  INFORMES
// ============================================================
const INF = [['regs', 'Informe de registros', 'Todos los registros con filtros y por miembro · PDF, Excel y CSV'], ['conc', 'Comparativa Sabadell vs. relación de gastos', 'Encontrados y no encontrados'], ['rpmd', 'Relación de gastos · PMD', 'Temporada PMD (septiembre–agosto)'], ['rgv', 'Relación de gastos · Gobierno Vasco', 'Anexo II · año natural'], ['bpmd', 'Balance ingresos y gastos · PMD', 'Base, IVA y total por partida'], ['bgv', 'Balance · Gobierno Vasco', 'Anexo I · presupuestado, realizado y justificado'], ['bkir', 'Balance · Kirolgi', 'Bilingüe euskera / castellano'], ['res', 'Resumen detallado de gastos', 'Realizado, presupuesto y seguimiento'], ['vis', 'Informe económico de temporada', 'Gráficas para junta y asamblea'], ['pvr', 'Presupuesto vs. realizado', 'Cómo vamos respecto al presupuesto: ingresos, gastos y saldo']];
let resModo = 'seguimiento', GVS = null;
const gastos = f => REG.filter(r => r.mov === 'gasto' && f(r)), ingresos = f => REG.filter(r => r.mov === 'ingreso' && f(r));
const deTemp = r => tempDe(r.f) === temp;
function iPVR() {
  const D = datosPvR(), fila = x => [x.n, x.p, x.r, x.p ? Math.round(x.r / x.p * 100) + ' %' : '—', r2(x.p - x.r)];
  const tb = (hoja, t, L, lbl) => L.length ? `<table data-hoja="${hoja}"><tr><th>${t}</th><th class="n">Presupuestado</th><th class="n">${lbl}</th><th class="n">%</th><th class="n">Diferencia</th></tr>${L.map(x => `<tr${x.p && x.r > x.p && lbl === 'Realizado' ? ' style="color:#c62828"' : ''}><td>${esc(x.n)}${x.p && x.r > x.p && lbl === 'Realizado' ? ' ⚠️' : ''}</td>${tdn(x.p)}${tdn(x.r)}<td class="n">${x.p ? Math.round(x.r / x.p * 100) + ' %' : '—'}</td>${tdn(x.p - x.r)}</tr>`).join('')}<tr class="tot"><td>Total</td>${tdn(L.reduce((s, x) => s + x.p, 0))}${tdn(L.reduce((s, x) => s + x.r, 0))}<td></td>${tdn(L.reduce((s, x) => s + x.p - x.r, 0))}</tr></table>` : '<p class="aviso">Sin datos.</p>';
  return `<div class="rep">${cab('Presupuesto vs. realizado', 'Temporada ' + temp + ' · a ' + fF(HOY))}
  <h3>Resumen</h3>${pvrResumen(D)}
  <h3>Gastos por actividad</h3>${tb('Actividades', 'Actividad', D.acts, 'Realizado')}
  <h3>Gastos generales (sin actividad)</h3>${tb('Gastos generales', 'Partida', D.gen, 'Realizado')}
  <h3>Ingresos por origen</h3>${tb('Ingresos', 'Origen', D.ing, 'Recibido')}
  <p class="aviso">Realizado = registros de la temporada, sin adelantos de jugadores ni sus devoluciones.${D.quit.length ? ' Actividades fuera del presupuesto (no se cuentan): ' + D.quit.map(esc).join(', ') + '.' : ''}</p></div>`;
}
VISTAS.informes = function () {
  if (!infSel) {
    V(`<div class="card"><h2>Extracciones</h2><p class="aviso" style="margin-top:0">Todas se descargan en PDF y en Excel. Temporada seleccionada: <b>${temp}</b>.</p><div class="exp">${INF.map(([k, t, s]) => `<div class="item click" data-inf="${k}"><b>${t}</b><div class="l2">${s}</div></div>`).join('')}</div></div>`);
    document.querySelectorAll('[data-inf]').forEach(x => x.onclick = async () => { infSel = x.dataset.inf; if (infSel === 'rgv' || infSel === 'bgv') { if (!await prepararGV(infSel === 'bgv')) { infSel = null; return } } VISTAS.informes() }); return
  }
  if (infSel === 'regs') return vistaInfRegs();
  const F = { conc: iConc, rpmd: iRPMD, rgv: iRGV, bpmd: iBPMD, bgv: iBGV, bkir: iBKIR, res: iRES, vis: iVIS, pvr: iPVR }[infSel]; const html = F();
  const nombre = INF.find(x => x[0] === infSel)[1] + ' ' + (infSel === 'rgv' || infSel === 'bgv' ? GVS.anio : temp);
  V(`<button class="btn sec peq" id="bVol" style="margin-bottom:10px">‹ Extracciones</button>${zoomUI(html, botonesExp())}`);
  initZoom('inf_' + infSel); enlazarExp(nombre, !['vis'].includes(infSel));
  $('bVol').onclick = () => { infSel = null; VISTAS.informes() };
  document.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { resModo = b.dataset.rm; VISTAS.informes() });
  if ($('bGVd')) $('bGVd').onclick = async () => { if (await prepararGV(true, true)) VISTAS.informes() };
};
// ===== Informe de registros =====
const FI = { act: '', est: '', tipo: '', q: '', desde: '', hasta: '', conc: '', med: '', doc: '', por: '', prov: '' };
const descFiltros = F => [F.por && 'Registrado por ' + colorM(F.por).nombre, F.act && actN(F.act), F.tipo && (F.tipo === 'gasto' ? 'Gastos' : 'Ingresos'), F.est && { pendiente: 'Sin conciliar', conciliado: 'Conciliados', personal: 'Tarjeta personal' }[F.est], F.prov && 'Proveedor: ' + F.prov, F.desde && 'desde ' + fF(F.desde), F.hasta && 'hasta ' + fF(F.hasta), F.conc, F.med && (F.med === '-' ? 'Sin tarjeta ni cuenta' : '···' + F.med), F.doc && (F.doc === 'si' ? 'Con foto o PDF' : 'Sin foto ni PDF'), F.q && `«${F.q}»`].filter(Boolean).join(' · ') || 'Todos los registros';
const estTxt = r => ({ conciliado: 'Conciliado', personal: 'Tarjeta personal', pendiente: 'Sin conciliar' })[estadoR(r)];
// columnas completas (Excel y CSV), en el orden del formulario
const COLS_R = [['Gasto/Ingreso', r => r.mov === 'ingreso' ? 'Ingreso' : 'Gasto'], ['Actividad', r => actN(r.act)], ['Justificante', r => r.just || ''], ['Concepto', r => r.conc], ['Tipo', r => r.tipo || ''], ['Nº factura', r => r.num || ''], ['Fecha factura', r => r.f, 'f'], ['Proveedor', r => r.prov || ''], ['Nombre comercial', r => r.marca || ''], ['CIF/NIF', r => r.cif || ''], ['Fecha pago', r => r.fp || r.f, 'f'], ['Base imponible', r => r.base ?? '', 'n'], ['IVA (€)', r => r.ivaC ?? '', 'n'], ['Moneda', r => r.moneda || 'EUR'], ['Total', r => r.total, 'n'], ['Tarjeta/cuenta', r => r.u4 ? '···' + r.u4 : ''], ['Titular', r => r.nombreTit || ''], ['Estado', estTxt], ['Registrado por', r => nomPor(r), 'm'], ['Usuario de la app', r => correoPor(r)], ['Fecha de registro', r => (r.en || '').slice(0, 10), 'f'], ['Foto/PDF', r => tieneDoc(r) ? (r.esPdf ? 'PDF' : 'Foto') : 'No']];
function htmlInfRegs(l) {
  const rm = resumenM(l), g = rm.reduce((s, m) => s + m.g, 0), i = rm.reduce((s, m) => s + m.i, 0);
  return `<div class="rep">${cab('Informe de registros', `Temporada ${temp} · ${descFiltros(FI)}`)}
  <div class="kpis"><div><b>${l.length}</b><small>Registros</small></div><div><b>${eur(g)}</b><small>Gastos</small></div><div><b>${eur(i)}</b><small>Ingresos</small></div><div><b>${rm.length}</b><small>Miembros</small></div></div>
  <table data-hoja="Registros"><tr><th>Fecha</th><th>Tipo</th><th>Proveedor</th><th>Concepto</th><th>Actividad</th><th>Tarjeta/cuenta</th><th>Estado</th><th>Registrado por</th><th class="n">Importe</th></tr>
  ${l.map(r => { const m = colorM(r.por?.uid); return `<tr style="background:${m.bg}"><td>${fF(r.f)}</td><td>${r.mov === 'ingreso' ? 'Ingreso' : 'Gasto'}</td><td>${esc(r.marca || r.prov)}</td><td>${esc(r.conc)}</td><td>${esc(actN(r.act))}</td><td>${r.u4 ? '···' + esc(r.u4) : ''}</td><td>${estTxt(r)}</td><td style="background:${m.c};color:#fff;font-weight:700">${esc(nomPor(r))}</td>${tdn(r.mov === 'ingreso' ? r.total : -r.total)}</tr>` }).join('')}
  <tr class="tot"><td colspan="8">Resultado (${l.length})</td>${tdn(r2(i - g))}</tr></table>
  <h3>Resumen por miembro</h3><table data-hoja="Por miembro"><tr><th>Miembro</th><th class="n">Registros</th><th class="n">Gastos</th><th class="n">Ingresos</th></tr>${rm.map(m => `<tr><td><span class="punto" style="background:${m.c}"></span>${esc(m.nombre)}</td><td class="n">${m.n}</td>${tdn(m.g)}${tdn(m.i)}</tr>`).join('')}</table>
  <p class="aviso">Generado el ${new Date().toLocaleString('es-ES')} por ${esc(usuario.nombre)}.</p></div>`;
}
const serialF = f => f ? (Date.UTC(+f.slice(0, 4), +f.slice(5, 7) - 1, +f.slice(8, 10)) - Date.UTC(1899, 11, 30)) / 864e5 : '';
async function excelRegs(l, nombre) {
  const viejo = window.XLSX; await cargarJS('https://cdn.jsdelivr.net/npm/xlsx-js-style@1.2.0/dist/xlsx.bundle.js'); const XS = window.XLSX; window.XLSX = viejo || XS;
  const borde = { top: { style: 'thin', color: { rgb: 'D9DEE8' } }, bottom: { style: 'thin', color: { rgb: 'D9DEE8' } } }, hx = c => c.replace('#', '').toUpperCase();
  const cabS = { font: { bold: true, color: { rgb: 'FFFFFF' } }, fill: { fgColor: { rgb: '1F4E9C' } }, alignment: { vertical: 'center', wrapText: true }, border: borde };
  const ws = {}, put = (r, c, cell) => { ws[XS.utils.encode_cell({ r, c })] = cell };
  put(0, 0, { t: 's', v: `${CLUB.nombre} · Informe de registros · Temporada ${temp}`, s: { font: { bold: true, sz: 14, color: { rgb: '1F4E9C' } } } });
  put(1, 0, { t: 's', v: descFiltros(FI), s: { font: { italic: true, color: { rgb: '667085' } } } });
  COLS_R.forEach(([t], c) => put(3, c, { t: 's', v: t, s: cabS }));
  l.forEach((r, k) => { const m = colorM(r.por?.uid), fila = { fill: { fgColor: { rgb: hx(m.bg) } }, border: borde }; COLS_R.forEach(([, fn, ty], c) => { const v = fn(r); let cell;
    if (ty === 'm') cell = { t: 's', v, s: { fill: { fgColor: { rgb: hx(m.c) } }, font: { bold: true, color: { rgb: 'FFFFFF' } }, border: borde } };
    else if (ty === 'f' && v) cell = { t: 'n', v: serialF(v), z: 'dd/mm/yyyy', s: fila };
    else if (ty === 'n' && v !== '') cell = { t: 'n', v: (r.mov === 'gasto' && c === 14 ? -1 : 1) * v, z: '#,##0.00', s: fila };
    else cell = { t: 's', v: String(v ?? ''), s: fila };
    put(4 + k, c, cell) }) });
  ws['!ref'] = XS.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: 4 + l.length, c: COLS_R.length - 1 } });
  ws['!cols'] = COLS_R.map(([t]) => ({ wch: { 'Actividad': 30, 'Proveedor': 28, 'Concepto': 20, 'Nombre comercial': 20, 'Registrado por': 22, 'Tipo': 18 }[t] || 13 }));
  ws['!autofilter'] = { ref: XS.utils.encode_range({ s: { r: 3, c: 0 }, e: { r: 3 + l.length, c: COLS_R.length - 1 } }) };
  const rm = resumenM(l), w2 = {}, p2 = (r, c, cell) => { w2[XS.utils.encode_cell({ r, c })] = cell };
  ['Miembro', 'Registros', 'Gastos', 'Ingresos'].forEach((t, c) => p2(0, c, { t: 's', v: t, s: cabS }));
  rm.forEach((m, k) => { p2(k + 1, 0, { t: 's', v: m.nombre, s: { fill: { fgColor: { rgb: hx(m.c) } }, font: { bold: true, color: { rgb: 'FFFFFF' } } } }); p2(k + 1, 1, { t: 'n', v: m.n }); p2(k + 1, 2, { t: 'n', v: m.g, z: '#,##0.00' }); p2(k + 1, 3, { t: 'n', v: m.i, z: '#,##0.00' }) });
  w2['!ref'] = XS.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: Math.max(1, rm.length), c: 3 } }); w2['!cols'] = [{ wch: 28 }, { wch: 11 }, { wch: 13 }, { wch: 13 }];
  const wb = XS.utils.book_new(); XS.utils.book_append_sheet(wb, ws, 'Registros'); XS.utils.book_append_sheet(wb, w2, 'Por miembro');
  XS.writeFile(wb, nombre.replace(/[^\w\- ]+/g, '_') + '.xlsx');
}
function csvRegs(l, nombre) {
  const q = v => { let s = String(v ?? ''); if (/^[=+@\t\r]/.test(s) || (/^-/.test(s) && !/^-?[\d.,]+$/.test(s))) s = "'" + s; return /[;"\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s };
  const val = (r, fn, ty, c) => { const v = fn(r); if (ty === 'f') return v ? fF(v) : ''; if (ty === 'n' && v !== '') return ((r.mov === 'gasto' && c === 14 ? -1 : 1) * v).toFixed(2).replace('.', ','); return v };
  const txt = '\ufeff' + [COLS_R.map(c => q(c[0])).join(';'), ...l.map(r => COLS_R.map(([, fn, ty], c) => q(val(r, fn, ty, c))).join(';'))].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/csv;charset=utf-8' })); a.download = nombre.replace(/[^\w\- ]+/g, '_') + '.csv'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove() }, 2000);
}
function vistaInfRegs() {
  const l = filtrarRegs(FI).sort((a, b) => fPago(a).localeCompare(fPago(b))), nombre = `Informe de registros ${temp}${FI.por ? ' ' + colorM(FI.por).nombre : ''}`;
  V(`<button class="btn sec peq" id="bVol" style="margin-bottom:10px">‹ Extracciones</button><div class="card"><h3 style="margin-top:0">Filtros del informe</h3>${filtrosHTML(FI, 'fi_')}</div>
  ${zoomUI(htmlInfRegs(l), '<button class="btn peq" id="bRPDF">PDF</button><button class="btn peq verde" id="bRXLS">Excel</button><button class="btn peq sec" id="bRCSV">CSV</button>')}`);
  initZoom('inf_regs'); enlazarFiltros(FI, 'fi_', vistaInfRegs);
  $('bVol').onclick = () => { infSel = null; VISTAS.informes() };
  $('bRPDF').onclick = () => exportarPDF(nombre, true);
  $('bRXLS').onclick = async () => { if (!l.length) return toast('No hay registros con esos filtros'); try { await excelRegs(l, nombre) } catch (e) { toast('No se pudo crear el Excel: ' + e.message) } };
  $('bRCSV').onclick = () => l.length ? csvRegs(l, nombre) : toast('No hay registros con esos filtros');
}
async function prepararGV(balance, mantener) {
  const anios = [...new Set(ACT.map(a => a.ini.slice(0, 4)))].sort().reverse(); const anio0 = mantener && GVS ? GVS.anio : (anios.includes(HOY.slice(0, 4)) ? HOY.slice(0, 4) : anios[0] || HOY.slice(0, 4));
  const pinta = an => ACT.filter(a => !a.fija && a.ini.startsWith(an)).map(a => `<label class="par" style="margin:0 0 6px;font-weight:400;color:var(--ink)"><input type="checkbox" data-gva="${a.id}" ${(GVS?.ids || []).includes(a.id) || (!GVS && a.pais !== 'España') ? 'checked' : ''}><div><b>${esc(a.nombre)}</b><div class="l2">${fF(a.ini)} · ${esc(a.lugar)} (${esc(a.pais)})</div></div></label>`).join('') || '<p class="aviso">No hay actividades ese año.</p>';
  const pr = dialogo(`<h2>Gobierno Vasco</h2><label for="gvA">Año natural</label><select id="gvA">${anios.map(a => opt(a, a, a === anio0)).join('')}</select><h3>Actividades que entran</h3><div id="gvL">${pinta(anio0)}</div>`, [{ t: 'Cancelar', c: 'sec', v: false }, { t: 'Siguiente', v: () => { const ids = [...document.querySelectorAll('[data-gva]:checked')].map(x => x.dataset.gva); GVS = { ...(GVS || {}), anio: $('gvA').value, ids, datos: GVS?.datos || {} }; return ids.length > 0 } }]);
  $('gvA').onchange = () => { $('gvL').innerHTML = pinta($('gvA').value) };
  const ok = await pr;
  if (!ok) { if (GVS && GVS.ids && !GVS.ids.length) toast('Elige al menos una actividad'); return false }
  if (!balance) return true;
  const as = GVS.ids.map(id => ACT.find(a => a.id === id));
  const ok2 = await dialogo(`<h2>Datos para el Anexo I</h2><p class="aviso">Nº de personas, días y presupuesto de cada actividad (se proponen los guardados).</p>${as.map(a => { const d = GVS.datos[a.id] || {}; const p = PRES[a.id] || {}; const pers = new Set([...(a.mem?.equipos || []).flatMap(e => e.jug), ...(a.mem?.asis || []), ...(a.mem?.staff || [])]).size; return `<div class="card"><b>${esc(a.nombre)}</b><div class="g3"><div><label>Personas</label><input type="number" id="gp_${a.id}" value="${d.personas ?? a.gv?.personas ?? (pers || '')}"></div><div><label>Días</label><input type="number" id="gd_${a.id}" value="${d.dias ?? a.gv?.dias ?? (dd(a.ini, a.fin) + 1)}"></div><div></div>
  <div><label>Presup. desplazamiento</label><input type="number" id="g1_${a.id}" value="${d.p?.[0] ?? a.gv?.p?.[0] ?? (p.Desplazamiento || 0)}"></div><div><label>Presup. alojamiento</label><input type="number" id="g2_${a.id}" value="${d.p?.[1] ?? a.gv?.p?.[1] ?? (p.Alojamiento || 0)}"></div><div><label>Presup. otros</label><input type="number" id="g3_${a.id}" value="${d.p?.[2] ?? a.gv?.p?.[2] ?? RES_C.filter(c => !['Desplazamiento', 'Alojamiento'].includes(c)).reduce((s, c) => s + (+p[c] || 0), 0)}"></div></div></div>` }).join('')}`,
    [{ t: 'Cancelar', c: 'sec', v: false }, { t: 'Generar', v: () => { as.forEach(a => { GVS.datos[a.id] = { personas: +$('gp_' + a.id).value || 0, dias: +$('gd_' + a.id).value || 0, p: [1, 2, 3].map(k => +$(`g${k}_${a.id}`).value || 0) }; a.gv = GVS.datos[a.id]; if (abierta(tempDe(a.ini))) G('actividades', a) }); return true } }]);
  return ok2;
}
function iConc() { const enc = REG.filter(r => deTemp(r) && r.estado === 'conciliado'), no = REG.filter(r => deTemp(r) && r.estado !== 'conciliado');
  const t = (l, h) => `<table data-hoja="${h}"><tr><th>Fecha</th><th>Proveedor</th><th>Concepto</th><th>Actividad</th><th>Tarjeta/cuenta</th>${h === 'Encontrados' ? '<th>Movimiento del banco</th>' : ''}<th class="n">Importe</th></tr>${l.map(r => `<tr><td>${fF(r.f)}</td><td>${esc(r.marca || r.prov)}</td><td>${esc(r.conc)}</td><td>${esc(actN(r.act))}</td><td>${r.u4 ? '···' + esc(r.u4) : ''}</td>${h === 'Encontrados' ? `<td>${fF(r.cbanco?.fecha)} ${esc(r.cbanco?.concepto)}</td>` : ''}${tdn(r.total)}</tr>`).join('')}</table>`;
  return `<div class="rep">${cab('Comparativa extracto Banco Sabadell vs. relación de gastos', 'Temporada ' + temp)}<h3>Encontrados en el extracto (${enc.length})</h3>${t(enc, 'Encontrados')}<h3>No encontrados / pendientes (${no.length})</h3>${t(no, 'No encontrados')}</div>` }
document.head.insertAdjacentHTML('beforeend', '<style>.rep table.tabform{border-collapse:collapse;width:100%}.rep .tabform th,.rep .tabform td{border:1px solid #9aa6b8;padding:5px 6px;vertical-align:middle}.rep .tabform th{font-weight:400;font-size:11.5px;line-height:1.25;vertical-align:bottom;background:#e7edf7;color:#1b2430}.rep .tabform th b{color:#1f4e9c}.rep .tabform tr:nth-child(even) td{background:#f4f6fa}.rep .tabform td:nth-child(1),.rep .tabform td:nth-child(2),.rep .tabform td:nth-child(3){white-space:nowrap}.rep .tabform tr.tot td{border-top:2px solid #1b2430}</style>');
function iRPMD() { const y = +temp.slice(0, 4), ini = y + '-09-01', fin = (y + 1) + '-08-31';
  const l = gastos(r => r.f >= ini && r.f <= fin && cg(r.conc).pmd !== NI).sort((a, b) => cg(a.conc).pmd.localeCompare(cg(b.conc).pmd) || actN(a.act).localeCompare(actN(b.act)) || a.f.localeCompare(b.f));
  let B = 0, I = 0, T = 0; const rows = l.map(r => { B += r.base; I += r.ivaC || 0; T += r.total; const a = ACT.find(x => x.id === r.act); return `<tr><td data-t="s">${esc(r.num || '')}</td><td data-t="s" data-v="${fF(r.f)}">${fF(r.f)}</td><td>${esc(r.cif)}</td><td>${esc(r.prov || r.marca)}</td><td>${esc(a?.fija ? 'Gastos sin evento' : actN(r.act))}-${esc(cg(r.conc).pmd === 'Otros gastos' && r.tipo ? r.tipo : cg(r.conc).pmd)}</td>${tdn(r.base)}${r.ivaC ? tdn(r.ivaC) : '<td></td>'}${tdn(r.total)}</tr>` }).join('');
  return `<div class="rep">${cab('Relación de gastos · Patronato Municipal de Deportes', 'Temporada PMD ' + tempPMD(ini) + ' (1/9 – 31/8)')}<p class="aviso" style="margin:0 0 6px"><b>Gastua zuritzea</b> / Justificación del gasto</p><table data-hoja="Relación PMD" class="tabform"><tr><th><b>Faktura zk.</b><br>Nº factura</th><th><b>Eguna</b><br>Fecha</th><th><b>IFK</b><br>CIF</th><th><b>Hornitzailea</b><br>Proveedor-a</th><th><b>Azalpena</b><br>Concepto</th><th class="n"><b>Zenbateko garbia</b><br>Base imponible</th><th class="n"><b>BEZ</b><br>IVA</th><th class="n"><b>Guztira</b><br>Total</th></tr>${rows}<tr class="tot"><td colspan="4"></td><td>GUZTIRA / TOTAL</td>${tdn(B)}${tdn(I)}${tdn(T)}</tr></table></div>` }
function iRGV() { const as = GVS.ids.map(id => ACT.find(a => a.id === id)).filter(Boolean); let rows = '';
  as.forEach((a, ai) => { const l = gastos(r => r.act === a.id && r.f.startsWith(GVS.anio) && cg(r.conc).gv !== NI).sort((x, y) => GV_G.indexOf(cg(x.conc).gv) - GV_G.indexOf(cg(y.conc).gv) || x.f.localeCompare(y.f)); rows += l.map((r, i) => `<tr><td>${ai + 1}_${i + 1}</td><td>${cg(r.conc).gv}</td><td>${esc(r.num)}</td><td>${fF(r.f)}</td><td>${esc(r.marca || r.prov)}</td><td>${esc(r.tipo || r.conc)}</td>${tdn(r.total)}</tr>`).join('') });
  return `<div class="rep">${cab('ANEXO II · Relación de gastos realizados (total de la actividad)', 'Gobierno Vasco · año ' + GVS.anio)}<p class="aviso">${as.map((a, i) => `${i + 1}. ${esc(a.nombre)}`).join(' · ')}</p><table data-hoja="Anexo II"><tr><th>A) Orden</th><th>B) Tipo</th><th>C) Nº</th><th>D) Fecha</th><th>E) Emisor</th><th>F) Concepto</th><th class="n">G) Importe</th></tr>${rows}</table><p class="aviso">No se podrá incluir como gasto subvencionable el importe de IVA deducible.</p></div>` }
function iBPMD() { const y = +temp.slice(0, 4), ini = y + '-09-01', fin = (y + 1) + '-08-31'; const g = gastos(r => r.f >= ini && r.f <= fin), i = ingresos(r => r.f >= ini && r.f <= fin);
  const Gs = PMD_G.map(p => { const l = g.filter(r => cg(r.conc).pmd === p); return [p, l.reduce((s, r) => s + r.base, 0), l.reduce((s, r) => s + (r.ivaC || 0), 0), l.reduce((s, r) => s + r.total, 0)] });
  const Is = PMD_I.map(p => [p, i.filter(r => ci(r.conc).pmd === p).reduce((s, r) => s + r.total, 0)]); const tg = Gs.reduce((s, x) => s + x[3], 0), ti = Is.reduce((s, x) => s + x[1], 0);
  return `<div class="rep">${cab('BALANCE · Patronato Municipal de Deportes', 'Temporada PMD ' + tempPMD(ini))}<div class="g2" style="align-items:start"><table data-hoja="Gastos"><tr><th>GASTOS</th><th class="n">Base imponible</th><th class="n">IVA</th><th class="n">Total</th></tr>${Gs.map(([p, b, iv, t]) => `<tr><td>${p}</td>${tdn(b)}${tdn(iv)}${tdn(t)}</tr>`).join('')}<tr class="tot"><td>TOTAL Gastos</td>${tdn(Gs.reduce((s, x) => s + x[1], 0))}${tdn(Gs.reduce((s, x) => s + x[2], 0))}${tdn(tg)}</tr></table>
  <table data-hoja="Ingresos"><tr><th>INGRESOS</th><th class="n">Importe</th></tr>${Is.map(([p, v]) => `<tr><td>${p}</td>${tdn(v)}</tr>`).join('')}<tr class="tot"><td>TOTAL Ingresos</td>${tdn(ti)}</tr><tr class="tot"><td>DIFERENCIA</td>${tdn(ti - tg, `style="color:${ti - tg >= 0 ? 'var(--verde)' : 'var(--rojo)'}"`)}</tr></table></div></div>` }
function iBGV() { const as = GVS.ids.map(id => ACT.find(a => a.id === id)).filter(Boolean); const tit = ['Gastos de desplazamiento (lugar/es · n.º de personas desplazadas)', 'Gastos de alojamiento (lugar/es · n.º de personas · n.º de días)', 'Otros gastos (detallados)'];
  const fila = (a, i, k) => { const d = GVS.datos[a.id] || { personas: 0, dias: 0, p: [0, 0, 0] }; const real = gastos(r => r.act === a.id && r.f.startsWith(GVS.anio) && cg(r.conc).gv === GV_G[k]).reduce((s, r) => s + r.total, 0); const det = [` - ${d.personas} personas`, ` - ${d.personas} personas - ${d.dias} días`, ' - ' + [...new Set(gastos(r => r.act === a.id && cg(r.conc).gv === 'Otros gastos').map(r => cg(r.conc).res.toLowerCase()))].join('/')]; return { html: `<tr><td>${i + 1}. ${esc(a.nombre)} (${esc(a.lugar)}, ${esc(a.pais)})${det[k]}</td>${tdn(d.p[k])}${tdn(real, real > d.p[k] ? 'style="color:var(--rojo)"' : '')}${tdn(real)}</tr>`, p: d.p[k], r: real } };
  let P = 0, R = 0, body = ''; GV_G.forEach((g, k) => { body += `<tr class="sec"><td colspan="4">${tit[k]}</td></tr>`; as.forEach((a, i) => { const f = fila(a, i, k); P += f.p; R += f.r; body += f.html }) });
  const ing = ingresos(r => r.f.startsWith(GVS.anio) && ci(r.conc).gv !== NI); const grp = {}; ing.forEach(r => { const k = ci(r.conc).gv; (grp[k] ??= []).push(r) });
  return `<div class="rep">${cab('ANEXO I · Presupuesto liquidado', 'Gobierno Vasco · año ' + GVS.anio)}<h3>GASTOS</h3><table data-hoja="Anexo I gastos"><tr><th>Concepto</th><th class="n">Presupuestado</th><th class="n">Realizado</th><th class="n">Justificado</th></tr>${body}<tr class="tot"><td>Total</td>${tdn(P)}${tdn(R)}${tdn(R)}</tr></table>
  <h3>INGRESOS</h3><table data-hoja="Anexo I ingresos"><tr><th>Concepto</th><th class="n">Realizado</th></tr>${['Aportación de la entidad solicitante', 'Aportaciones de entes públicos', 'Aportaciones de entidades privadas', 'Otros ingresos'].map(k => `<tr class="sec"><td colspan="2">${k}</td></tr>${(grp[k] || []).length ? Object.entries((grp[k] || []).reduce((o, r) => (o[r.conc] = (o[r.conc] || 0) + r.total, o), {})).map(([c, v]) => `<tr><td>${esc(c)}</td>${tdn(v)}</tr>`).join('') : ''}`).join('')}<tr class="tot"><td>Total</td>${tdn(ing.reduce((s, r) => s + r.total, 0))}</tr></table>
  <h3>I. ERANSKINA · Aurrekontu gauzatuta</h3><table data-hoja="I. Eranskina"><tr><th>Kontzeptua</th><th class="n">Aurrekontuan jasotakoa</th><th class="n">Gauzatutakoa</th><th class="n">Justifikatuta</th></tr>${['Joan-etorrietarako gastuak', 'Ostatu-gastuak', 'Beste gastu batzuk (xehatuak)'].map((t, k) => { let p = 0, r = 0; as.forEach((a, i) => { const f = fila(a, i, k); p += f.p; r += f.r }); return `<tr><td>${t}</td>${tdn(p)}${tdn(r)}${tdn(r)}</tr>` }).join('')}<tr class="tot"><td>Guztira</td>${tdn(P)}${tdn(R)}${tdn(R)}</tr></table>
  <button class="btn sec peq" id="bGVd" style="margin-top:10px">Cambiar actividades, personas, días o presupuesto</button></div>` }
function iBKIR() { const g = gastos(deTemp), i = ingresos(deTemp); const Gs = KIR_G.map(([k, eu, es]) => [eu, es, g.filter(r => cg(r.conc).kir === k).reduce((s, r) => s + r.total, 0)]); const Is = KIR_I.map(([k, eu, es]) => [eu, es, i.filter(r => ci(r.conc).kir === k).reduce((s, r) => s + r.total, 0)]);
  let rows = ''; for (let k = 0; k < Math.max(Gs.length, Is.length); k++) { const a = Gs[k], b = Is[k]; rows += `<tr><td>${a ? `${a[0]} / ${a[1]}` : ''}</td>${a ? tdn(a[2]) : '<td></td>'}<td>${b ? `${b[0]} / ${b[1]}` : ''}</td>${b ? tdn(b[2]) : '<td></td>'}</tr>` }
  return `<div class="rep">${cab('BALANCE TXURI-BERRI CURLING ' + temp, 'Elkartea/Club: CLUB HIELO TXURI-BERRI CURLING · Denboraldia/Temporada ' + temp)}<table data-hoja="Balance Kirolgi"><tr><th>GASTUAK / GASTOS</th><th class="n"></th><th>DIRU-SARRERAK / INGRESOS</th><th class="n"></th></tr>${rows}<tr class="tot"><td>GUZTIRA / TOTAL</td>${tdn(Gs.reduce((s, x) => s + x[2], 0))}<td>GUZTIRA / TOTAL</td>${tdn(Is.reduce((s, x) => s + x[2], 0))}</tr></table></div>` }
function matriz(t = temp) { const as = ACT.filter(a => tempDe(a.ini) === t).sort((a, b) => (a.fija ? 1 : 0) - (b.fija ? 1 : 0) || a.ini.localeCompare(b.ini)); const M = {}; as.forEach(a => { M[a.id] = {}; RES_C.forEach(c => M[a.id][c] = 0) }); REG.filter(r => r.mov === 'gasto' && tempDe(r.f) === t).forEach(r => { if (M[r.act]) M[r.act][cg(r.conc).res] += r.total }); return { as, M } }
function iRES() { const { as, M } = matriz();
  const seg = `<div class="seg" style="margin-bottom:10px">${[['realizado', 'Realizado'], ['presupuesto', 'Presupuesto'], ['seguimiento', 'Seguimiento']].map(([k, t]) => `<button data-rm="${k}" class="${resModo === k ? 'on' : ''}">${t}</button>`).join('')}</div>`;
  const P = (a, c) => +(PRES[a] || {})[c] || 0;
  const cel = (a, c) => { const r = M[a][c], p = P(a, c); if (resModo === 'realizado') return r ? tdn(r) : '<td></td>'; if (resModo === 'presupuesto') return p ? tdn(p) : '<td></td>'; if (!r && !p) return '<td></td>'; const pc = p ? r / p : 2; const col = pc > 1 ? 'var(--rojo)' : pc > .85 ? 'var(--ambar)' : 'var(--verde)'; return `<td class="n" data-t="n" data-v="${r2(r)}"><span style="color:${col};font-weight:700">${eur(r)}</span><br><small class="aviso">de ${eur(p)}${p ? ' · ' + Math.round(pc * 100) + '%' : ''}</small></td>` };
  const tf = a => { const r = RES_C.reduce((s, c) => s + M[a][c], 0), p = RES_C.reduce((s, c) => s + P(a, c), 0); return resModo === 'presupuesto' ? tdn(p) : resModo === 'realizado' ? tdn(r) : `<td class="n" data-t="n" data-v="${r2(r)}"><b>${eur(r)}</b><br><small class="aviso">de ${eur(p)}</small></td>` };
  const tc = c => tdn(as.reduce((s, a) => s + (resModo === 'presupuesto' ? P(a.id, c) : M[a.id][c]), 0)); const GT = as.reduce((s, a) => s + RES_C.reduce((x, c) => x + (resModo === 'presupuesto' ? P(a.id, c) : M[a.id][c]), 0), 0);
  return `<div class="rep">${cab('RESUMEN DETALLADO GASTOS', 'Temporada ' + temp + (resModo === 'seguimiento' ? ' · a ' + fF(HOY) : resModo === 'presupuesto' ? ' · presupuesto' : ''))}${seg}<table data-hoja="Resumen ${resModo}"><tr><th>Actividad</th>${RES_C.map(c => `<th class="n">${c}</th>`).join('')}<th class="n">Total</th></tr>${as.map(a => `<tr><td>${esc(a.nombre)}</td>${RES_C.map(c => cel(a.id, c)).join('')}${tf(a.id)}</tr>`).join('')}<tr class="tot"><td>TOTAL</td>${RES_C.map(tc).join('')}${tdn(GT)}</tr></table>${resModo === 'seguimiento' ? '<p class="aviso">Verde: dentro de presupuesto · ámbar: por encima del 85 % · rojo: presupuesto superado.</p>' : ''}</div>` }
const COL = { Desplazamiento: '#1f4e9c', Alojamiento: '#2f6fd0', Manutención: '#d63a2f', Inscripciones: '#e88a2d', 'Alquiler instalaciones': '#7a4fb0', 'Licencias deportivas': '#2e7d32', 'Material deportivo': '#0f8b8d', Fianzas: '#8a8f98', 'Adelanto jugadores': '#c2185b', 'Otros gastos': '#5f6b7a' };
const FC = ['#1f4e9c', '#2e7d32', '#e88a2d', '#d63a2f', '#7a4fb0', '#0f8b8d', '#8a8f98', '#c2185b'];
function iVIS() { const g = gastos(deTemp), i = ingresos(deTemp), tg = g.reduce((s, r) => s + r.total, 0), ti = i.reduce((s, r) => s + r.total, 0); const tprev = `${+temp.slice(0, 4) - 1}-${temp.slice(2, 4)}`; const prev = REG.filter(r => r.mov === 'gasto' && tempDe(r.f) === tprev).reduce((s, r) => s + r.total, 0);
  const n = REG.filter(deTemp).length, conc = n ? REG.filter(r => deTemp(r) && r.estado === 'conciliado').length / n : 0;
  const porC = {}; g.forEach(r => { const k = cg(r.conc).res; porC[k] = (porC[k] || 0) + r.total }); const cs = Object.entries(porC).sort((a, b) => b[1] - a[1]); const mx = cs[0]?.[1] || 1;
  const { as, M } = matriz(); const act = as.map(a => [a, RES_C.reduce((s, c) => s + M[a.id][c], 0)]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]); const mxa = act[0]?.[1] || 1;
  const ms = MESES_T(temp), mg = ms.map(m => g.filter(r => r.f.startsWith(m)).reduce((s, r) => s + r.total, 0)), mi = ms.map(m => i.filter(r => r.f.startsWith(m)).reduce((s, r) => s + r.total, 0)), mm = Math.max(1, ...mg, ...mi);
  const fin = {}; i.forEach(r => fin[r.conc] = (fin[r.conc] || 0) + r.total); const fe = Object.entries(fin);
  const pp = as.map(a => [a, RES_C.reduce((s, c) => s + M[a.id][c], 0), Object.values(PRES[a.id] || {}).reduce((s, v) => s + (+v || 0), 0)]).filter(x => x[2] > 0);
  const ad = situAdel().filter(x => x.p > 0), adT = situAdel().filter(x => deTemp(x.a)), adP = {}; adT.forEach(x => { const o = adP[x.a.persona] ??= [0, 0, 0]; o[0] += x.a.total; o[1] += x.d; o[2] += x.p }); const topP = Object.entries(g.reduce((o, r) => (o[r.marca || r.prov] = (o[r.marca || r.prov] || 0) + r.total, o), {})).sort((a, b) => b[1] - a[1]).slice(0, 5);
  return `<div class="rep">${cab('Informe económico de la temporada ' + temp, 'Situación a ' + fF(HOY))}
  <div class="kpis"><div><b>${eur(tg)}</b><small>Gastos</small></div><div><b>${eur(ti)}</b><small>Ingresos</small></div><div><b style="color:${ti - tg >= 0 ? 'var(--verde)' : 'var(--rojo)'}">${eur(ti - tg)}</b><small>Resultado</small></div><div><b>${Math.round(conc * 100)} %</b><small>Justificantes conciliados</small></div><div><b>${eur(prev)}</b><small>Gasto total ${tprev}</small></div></div>
  <h3>¿En qué gastamos?</h3>${cs.map(([c, v]) => `<div class="barrow"><span>${c}</span><div class="bar" style="width:${v / mx * 100}%;background:${COL[c] || '#1f4e9c'}"></div><span class="imp">${eur(v)} · ${Math.round(v / tg * 100)}%</span></div>`).join('') || '<p class="aviso">Sin gastos.</p>'}
  <h3>¿Cuánto cuesta cada actividad?</h3>${act.map(([a, v]) => { const pers = new Set([...(a.mem?.equipos || []).flatMap(e => e.jug), ...(a.mem?.asis || []), ...(a.mem?.staff || [])]).size; const d = dd(a.ini, a.fin) + 1; return `<div class="barrow"><span>${esc(a.nombre)}${!a.fija && pers ? `<br><small class="aviso">${eur(v / (pers * d))} por persona y día</small>` : ''}</span><div class="stack" style="width:${v / mxa * 100}%">${RES_C.filter(c => M[a.id][c]).map(c => `<span title="${c}" style="width:${M[a.id][c] / v * 100}%;background:${COL[c]}"></span>`).join('')}</div><span class="imp">${eur(v)}</span></div>` }).join('')}
  <div class="ley">${RES_C.filter(c => porC[c]).map(c => `<span><i style="background:${COL[c]}"></i>${c}</span>`).join('')}</div>
  <h3>Evolución mensual</h3><div class="meses">${ms.map((_, k) => `<div><span style="height:${mg[k] / mm * 100}%;background:var(--rojo)" title="Gastos ${eur(mg[k])}"></span><span style="height:${mi[k] / mm * 100}%;background:var(--verde)" title="Ingresos ${eur(mi[k])}"></span></div>`).join('')}</div><div class="mlab">${ms.map(m => `<span>${nomMes(m)}</span>`).join('')}</div><div class="ley"><span><i style="background:var(--rojo)"></i>Gastos</span><span><i style="background:var(--verde)"></i>Ingresos</span></div>
  <h3>¿Cómo nos financiamos?</h3>${ti ? `<div class="stack" style="height:28px">${fe.map(([c, v], k) => `<span style="width:${v / ti * 100}%;background:${FC[k % FC.length]}"></span>`).join('')}</div><div class="ley">${fe.map(([c, v], k) => `<span><i style="background:${FC[k % FC.length]}"></i>${esc(c)} ${Math.round(v / ti * 100)}%</span>`).join('')}</div>` : '<p class="aviso">Sin ingresos.</p>'}
  <h3>Presupuesto vs. realizado</h3>${pp.map(([a, r, p]) => `<div class="barrow"><span>${esc(a.nombre)}</span><div class="stack"><span style="width:${Math.min(100, r / p * 100)}%;background:${r > p ? 'var(--rojo)' : r > p * .85 ? 'var(--ambar)' : 'var(--verde)'}"></span></div><span class="imp">${eur(r)} / ${eur(p)}</span></div>`).join('') || '<p class="aviso">Sin presupuesto.</p>'}
  <h3>Control</h3><div class="kpis"><div><b>${REG.filter(r => deTemp(r) && r.estado !== 'conciliado').length}</b><small>Justificantes sin conciliar</small></div><div><b>${eur(ad.reduce((s, x) => s + x.p, 0))}</b><small>Adelantos de jugadores pendientes</small></div></div>
  ${adT.length ? `<table data-hoja="Adelantos de jugadores"><tr><th>Adelantos de jugadores</th><th class="n">Adelantado</th><th class="n">Devuelto</th><th class="n">Pendiente</th></tr>${Object.entries(adP).sort((a, b) => a[0].localeCompare(b[0], 'es')).map(([p, v]) => `<tr><td>${esc(p)}</td>${tdn(v[0])}${tdn(v[1])}${tdn(v[2])}</tr>`).join('')}</table>` : ''}
  <table data-hoja="Principales proveedores"><tr><th>Principales proveedores</th><th class="n">Gasto</th></tr>${topP.map(([p, v]) => `<tr><td>${esc(p)}</td>${tdn(v)}</tr>`).join('')}</table></div>` }

// ============================================================
//  MEMORIAS · actividades (ficha), plantilla y creación
// ============================================================
const FOTOS = {}; // id -> dataURL
async function cargarFotos(ids) { const f = ids.filter(id => !FOTOS[id]); if (!f.length || DEMO) return; await Promise.all(f.map(async id => { const d = await leerDoc('fotos', id); if (d) FOTOS[id] = d.data })) }
const personasDe = a => new Set([...(a.mem?.equipos || []).flatMap(e => e.jug), ...(a.mem?.asis || []), ...(a.mem?.staff || [])]).size;
const FASES = ['Round robin', 'Play-off'];
const wlt = res => { const x = /^\s*(\d+)\s*-\s*(\d+)\s*$/.exec(res || ''); if (!x) return ''; const a = +x[1], b = +x[2]; return a > b ? '<b style="color:#1e7d3a">W</b>' : a < b ? '<b style="color:#c62828">L</b>' : '<b style="color:#8a6d00">T</b>' };
function tablaPartidos(ps) { const fs = [...new Set(ps.map(p => p.fase || FASES[0]))], varias = fs.length > 1 || fs[0] !== FASES[0];
  return `<table style="font-size:12px;margin:4px 0 6px"><tr><th>Rival</th><th>País</th><th class="n">Resultado</th><th style="text-align:center;width:28px"></th></tr>${FASES.concat(fs.filter(f => !FASES.includes(f))).filter(f => fs.includes(f)).map(f => (varias ? `<tr><td colspan="4" style="background:#e7edf7;font-weight:700;color:#1f4e9c">${esc(f)}</td></tr>` : '') + ps.filter(p => (p.fase || FASES[0]) === f).map(p => `<tr><td>${esc(p.rival)}</td><td>${esc(p.pais)}</td><td class="n">${esc(p.res)}</td><td style="text-align:center">${wlt(p.res)}</td></tr>`).join('')).join('')}</table>` }
function wlDe(e) { const ps = (e.partidos || []).filter(p => /^\s*\d+\s*-\s*\d+\s*$/.test(p.res || '')); if (!ps.length) return { w: e.w, l: e.l, d: e.d ?? 0 }; let w = 0, l = 0, d = 0; ps.forEach(p => { const [a, b] = p.res.split('-').map(Number); a > b ? w++ : a < b ? l++ : d++ }); return { w, l, d } }
const vedTxt = x => `${+x.w || 0}V${+x.d ? ' / ' + x.d + 'E' : ''} / ${+x.l || 0}D`;
function completa(a) { if (a.fija) return true; const m = a.mem || {}; if ((m.fotos || []).length < 1) return false; if (a.tipo === 'otros') return (m.asis || []).length > 0; return (m.equipos || []).length > 0 && m.equipos.every(e => { const x = wlDe(e); return e.nombre && e.jug.length && x.w !== '' && x.w != null && x.l !== '' && x.l != null && e.puesto }) }
const plantT = () => PERS.filter(p => (p.temps || []).includes(temp)).sort((a, b) => a.n.localeCompare(b.n, 'es'));

VISTAS.mact = function () {
  if (actMem) return editorMem();
  const as = actsT().filter(a => !a.fija).sort((a, b) => a.ini.localeCompare(b.ini)); const ok = as.filter(completa).length;
  V(`<div class="kpis"><div><b class="estado-ok">${ok}</b><small>✓ Completadas</small></div><div><b class="estado-no">${as.length - ok}</b><small>✗ Sin completar</small></div></div>
  <div class="card"><h2>Actividades de la temporada ${temp}</h2><p class="aviso" style="margin-top:0">Pulsa una actividad para rellenar sus datos de memoria. Las actividades se crean en Gestión › Actividades.</p>
  ${as.map(a => `<div class="item click" data-am="${a.id}"><div class="l1"><span>${completa(a) ? '<span class="estado-ok">✓</span>' : '<span class="estado-no">✗</span>'} ${esc(a.nombre)}</span><span class="chip ${a.tipo === 'otros' ? 'inf' : 'pend'}">${a.tipo === 'otros' ? 'Otros' : 'Competición'}</span></div><div class="l2">${fF(a.ini)} · ${esc(a.lugar)} (${esc(a.pais)}) · ${esc(modTxt(a))} · ${esc(a.rep)}</div></div>`).join('') || '<p class="aviso">No hay actividades en esta temporada.</p>'}</div>`);
  document.querySelectorAll('[data-am]').forEach(x => x.onclick = () => { actMem = x.dataset.am; VISTAS.mact(); window.scrollTo(0, 0) });
};
async function editorMem() {
  const a = ACT.find(x => x.id === actMem); a.mem ??= { equipos: [], asis: [], staff: [], fotos: [] }; const m = a.mem; m.fotos ??= []; m.staff ??= []; m.asis ??= [];
  const ro = !abierta(tempDe(a.ini)); const pl = plantT(); const jug = pl.filter(p => p.juega !== false && p.fun === 'Jugador/a'), stf = pl.filter(p => p.fun !== 'Jugador/a');
  await cargarFotos(m.fotos);
  const chk = (l, sel, name) => l.length ? `<div class="chk">${l.map(p => `<label><input type="checkbox" name="${name}" value="${p.id}" ${sel.includes(p.id) ? 'checked' : ''} ${ro ? 'disabled' : ''}>${esc(p.n)}</label>`).join('')}</div>` : '<p class="aviso">No hay nadie en la plantilla de esta temporada (Memorias › Plantilla).</p>';
  const partido = (p, i, j) => `<div class="g4" data-pt="${i}_${j}" style="align-items:end"><div><label>Fase</label><select data-pf="fase" ${ro ? 'disabled' : ''}>${FASES.map(f => opt(f, f, f === (p.fase || FASES[0]))).join('')}</select></div><div><label>Rival</label><input data-pf="rival" value="${esc(p.rival)}" ${ro ? 'disabled' : ''}></div><div><label>País del rival</label>${selPais(`pp_${i}_${j}`, p.pais).replace('<select', `<select data-pf="pais" ${ro ? 'disabled' : ''}`)}</div><div style="display:flex;gap:6px"><div style="flex:1"><label>Resultado</label><input data-pf="res" value="${esc(p.res)}" placeholder="7-5" ${ro ? 'disabled' : ''}></div>${ro ? '' : `<button class="btn sec peq" data-qp="${i}_${j}" aria-label="Quitar partido" style="align-self:end">✕</button>`}</div></div>`;
  const eqH = (e, i) => { const x = wlDe(e); const auto = (e.partidos || []).some(p => /\d+\s*-\s*\d+/.test(p.res || '')); return `<div class="eq" data-eq="${i}"><div class="g2"><div><label>Nombre del equipo</label><input data-f="nombre" value="${esc(e.nombre)}" placeholder="Team Otaegi/Unanue" ${ro ? 'disabled' : ''}></div><div><label>Puesto final</label><input data-f="puesto" value="${esc(e.puesto)}" placeholder="2º" ${ro ? 'disabled' : ''}></div></div>
  <div class="g4"><div><label>Victorias</label><input data-f="w" type="number" min="0" value="${x.w ?? ''}" ${ro || auto ? 'disabled' : ''}></div><div><label>Empates</label><input data-f="d" type="number" min="0" value="${x.d ?? 0}" ${ro || auto ? 'disabled' : ''}></div><div><label>Derrotas</label><input data-f="l" type="number" min="0" value="${x.l ?? ''}" ${ro || auto ? 'disabled' : ''}></div><div><label>Jugados</label><input readonly data-jug value="${(+x.w || 0) + (+x.d || 0) + (+x.l || 0)}"></div></div>
  ${auto ? '<p class="aviso">Victorias, empates y derrotas calculados con los resultados de los partidos (un resultado igualado, como 5-5, es empate).</p>' : ''}
  <label>Jugadores</label>${chk(jug, e.jug, 'j' + i)}
  <details ${(e.partidos || []).length ? 'open' : ''}><summary class="aviso" style="cursor:pointer">Partidos (opcional): rival, país y resultado</summary>${(e.partidos || []).map((p, j) => partido(p, i, j)).join('')}${ro ? '' : `<button class="btn sec peq" data-ap="${i}" style="margin-top:6px">+ Añadir partido</button>`}</details>
  ${ro ? '' : `<div class="botones"><button class="btn sec peq" data-qeq="${i}">Quitar equipo</button></div>`}</div>` };
  V(`<button class="btn sec peq" id="bVM" style="margin-bottom:10px">‹ Actividades</button>
  <div class="card"><h2>${completa(a) ? '<span class="estado-ok">✓</span>' : '<span class="estado-no">✗</span>'} ${esc(a.nombre)}</h2>
  <p class="aviso" style="margin-top:0">${fF(a.ini)}${a.fin !== a.ini ? ' – ' + fF(a.fin) : ''} · ${esc(a.lugar)} (${esc(a.pais)}) · ${esc(a.rep)} · ${esc(a.cat)}</p>
  <div class="g2"><div><label for="mmMod">Modalidad</label>${modsHTML('mmMod', modsDe(a), ro)}</div><div><label for="mmTipo">Tipo</label><select id="mmTipo" ${ro ? 'disabled' : ''}>${opt('competicion', 'Competición', a.tipo !== 'otros')}${opt('otros', 'Otros (concentración/entrenamiento)', a.tipo === 'otros')}</select></div></div>
  ${a.tipo === 'competicion' ? `<h3>Equipos participantes</h3><div id="eqs">${m.equipos.map(eqH).join('')}</div>${ro ? '' : '<button class="btn sec peq" id="bAddEq">+ Añadir equipo</button>'}` : `<h3>Jugadores que asistieron</h3>${chk(jug, m.asis, 'asis')}`}
  <h3>Técnicos y delegados que acudieron</h3>${stf.length ? chk(stf, m.staff, 'staff') : '<p class="aviso">No hay técnicos ni delegados en la plantilla.</p>'}
  <h3>Fotos (mínimo 1, máximo 4)</h3><div class="fotos">${m.fotos.map((id, k) => `<div>${FOTOS[id] ? `<img src="${FOTOS[id]}" alt="Foto ${k + 1}" data-zoomimg="">` : '<div class="aviso">Cargando…</div>'}${ro ? '' : `<button data-qf="${k}" aria-label="Quitar foto">✕</button>`}</div>`).join('')}</div>
  ${m.fotos.length < 4 && !ro ? '<label class="btn sec peq" style="margin:8px 0 0;color:var(--azt)">Añadir foto<input type="file" accept="image/*" id="iFA" class="oculto"></label>' : ''}${m.fotos.length ? '' : '<p class="aviso estado-no">Falta al menos una foto</p>'}
  <div class="botones">${ro ? '' : '<button class="btn" id="bGM">Guardar</button>'}</div>${ro ? '<p class="aviso">Temporada cerrada: solo consulta.</p>' : ''}</div>`);
  const leer = () => {
    a.mod = leerMods('mmMod'); a.tipo = $('mmTipo').value;
    if ($('eqs')) m.equipos = [...document.querySelectorAll('[data-eq]')].map(d => { const i = d.dataset.eq; const v = f => d.querySelector(`[data-f="${f}"]`).value; const partidos = [...d.querySelectorAll('[data-pt]')].map(x => ({ rival: x.querySelector('[data-pf="rival"]').value.trim(), pais: x.querySelector('[data-pf="pais"]').value, res: x.querySelector('[data-pf="res"]').value.trim(), fase: x.querySelector('[data-pf="fase"]').value })); const e = { nombre: v('nombre').trim(), puesto: v('puesto').trim(), w: v('w') === '' ? '' : +v('w'), d: +v('d') || 0, l: v('l') === '' ? '' : +v('l'), jug: [...d.querySelectorAll(`input[name="j${i}"]:checked`)].map(x => x.value), partidos }; const x = wlDe(e); e.w = x.w; e.l = x.l; e.d = x.d; return e });
    if (document.querySelector('input[name="asis"]')) m.asis = [...document.querySelectorAll('input[name="asis"]:checked')].map(x => x.value);
    m.staff = [...document.querySelectorAll('input[name="staff"]:checked')].map(x => x.value);
  };
  $('bVM').onclick = () => { actMem = null; VISTAS.mact() };
  $('mmTipo').onchange = () => { leer(); editorMem() };
  if ($('bAddEq')) $('bAddEq').onclick = () => { leer(); m.equipos.push({ nombre: '', jug: [], w: '', l: '', puesto: '', partidos: [] }); editorMem() };
  document.querySelectorAll('[data-qeq]').forEach(b => b.onclick = async () => { if (!await confirmar('¿Quitar este equipo y sus partidos?', 'Quitar', 'Cancelar', 'rojo')) return; leer(); m.equipos.splice(+b.dataset.qeq, 1); editorMem() });
  document.querySelectorAll('[data-ap]').forEach(b => b.onclick = () => { leer(); { const L = (m.equipos[+b.dataset.ap].partidos ??= []); L.push({ rival: '', pais: 'España', res: '', fase: L.length ? L[L.length - 1].fase || FASES[0] : FASES[0] }) } editorMem() });
  document.querySelectorAll('[data-qp]').forEach(b => b.onclick = () => { leer(); const [i, j] = b.dataset.qp.split('_').map(Number); m.equipos[i].partidos.splice(j, 1); editorMem() });
  document.querySelectorAll('[data-qf]').forEach(b => b.onclick = async () => { if (!await confirmar('¿Borrar esta foto?', 'Borrar', 'Cancelar', 'rojo')) return; leer(); const id = m.fotos.splice(+b.dataset.qf, 1)[0]; borrar('fotos', id).catch(() => { }); await guardarAct(a).catch(fallo); editorMem() });
  if ($('iFA')) $('iFA').onchange = async e => {
    const f = e.target.files[0]; if (!f) return; leer(); toast('Subiendo foto…');
    try { const data = await comprimir(f, 1000, .72); const id = nid(); await guardar('fotos', { id, act: a.id, data, en: new Date().toISOString() }); FOTOS[id] = data; m.fotos.push(id); await guardarAct(a);
      if (CONFIG.scriptUrl && !DEMO) { comprimir(f, 2400, .9).then(d => script({ accion: 'guardarFoto', carpeta: 'Actividades', imagen: d.split(',')[1], mime: 'image/jpeg', nombre: `${a.ini}_${a.nombre.replace(/[^\w\- ]+/g, '').slice(0, 40)}_${m.fotos.length}.jpg` })).catch(() => { }) }
      editorMem() } catch (er) { fallo(er) }
  };
  if ($('bGM')) $('bGM').onclick = async () => { leer(); for (const eq of m.equipos) { const x = wlDe(eq); if (eq.partidos?.length && eq.partidos.some(p => p.res && !/^\s*\d+\s*-\s*\d+\s*$/.test(p.res))) return toast('Resultado con formato 7-5 en cada partido') } try { await guardarAct(a); toast(completa(a) ? 'Memoria de la actividad completada ✓' : 'Guardado. Aún faltan datos para completarla'); actMem = null; VISTAS.mact() } catch (e) { fallo(e) } };
}

VISTAS.plantilla = function () {
  const pl = plantT(); const ro = !editable(); const fuera = PERS.filter(p => !(p.temps || []).includes(temp));
  const g = (t, f) => { const l = pl.filter(f); return `<h3>${t} (${l.length})</h3>${l.map(p => `<div class="item"><div class="l1"><span>${esc(p.n)}</span><span>${p.lic ? '<span class="chip ok">Licencia</span>' : '<span class="chip pend">Sin licencia</span>'} ${ro ? '' : `<button class="btn sec peq" data-qt="${p.id}">Quitar</button>`}</span></div><div class="l2">${esc(p.fun)} · ${p.sx === 'F' ? 'Femenino' : 'Masculino'}${p.socio ? ' · socio/a' : ''}</div></div>`).join('') || '<p class="aviso">Nadie.</p>'}` };
  V(`<div class="card"><h2>Plantilla de la temporada ${temp}</h2><p class="aviso" style="margin-top:0">De aquí salen las licencias de la memoria y las personas que se marcan en cada actividad. Las personas se dan de alta en Ajustes › Socios y cuotas.</p>
  ${g('Licencias femeninas', p => p.fun === 'Jugador/a' && p.sx === 'F')}${g('Licencias masculinas', p => p.fun === 'Jugador/a' && p.sx === 'M')}${g('Técnicos y delegados', p => p.fun !== 'Jugador/a')}</div>
  ${ro ? '' : `<div class="card"><h2>Añadir a la plantilla</h2>${fuera.length ? `<div class="chk">${fuera.map(p => `<label><input type="checkbox" data-add="${p.id}">${esc(p.n)}</label>`).join('')}</div><div class="botones"><button class="btn" id="bPA">Añadir marcados</button></div>` : '<p class="aviso">Todas las personas dadas de alta ya están en la plantilla. Para añadir una nueva, ve a Ajustes › Socios y cuotas.</p>'}${PERS.length && !pl.length ? `<button class="btn sec peq" id="bCopia">Copiar la plantilla de la temporada anterior</button>` : ''}</div>`}`);
  document.querySelectorAll('[data-qt]').forEach(b => b.onclick = async () => { const p = PERS.find(x => x.id === b.dataset.qt); p.temps = (p.temps || []).filter(t => t !== temp); await G('personas', p); VISTAS.plantilla() });
  if ($('bPA')) $('bPA').onclick = async () => { for (const c of document.querySelectorAll('[data-add]:checked')) { const p = PERS.find(x => x.id === c.dataset.add); p.temps = [...(p.temps || []), temp]; await G('personas', p) } toast('Plantilla actualizada'); VISTAS.plantilla() };
  if ($('bCopia')) $('bCopia').onclick = async () => { const ant = `${+temp.slice(0, 4) - 1}-${temp.slice(2, 4)}`; for (const p of PERS.filter(x => (x.temps || []).includes(ant))) { p.temps = [...p.temps, temp]; await G('personas', p) } VISTAS.plantilla() };
};

// ----- crear memoria -----
const MF = { tipo: 'deportiva', per: 'temp', val: '', cat: '', ori: '', mod: '', rep: '', sinEv: true, sel: null, secs: null };
function actsFiltro() { return ACT.filter(a => !a.fija && (MF.per === 'temp' ? tempDe(a.ini) === MF.val : a.ini.startsWith(MF.val)) && (!MF.cat || a.cat === MF.cat) && (!MF.ori || (MF.ori === 'España') === (a.pais === 'España')) && (!MF.mod || tieneMod(a, MF.mod)) && (!MF.rep || a.rep === MF.rep)).sort((a, b) => a.ini.localeCompare(b.ini)) }
VISTAS.crear = function () {
  const vals = MF.per === 'temp' ? tempsLista() : [...new Set([HOY.slice(0, 4), ...ACT.map(a => a.ini.slice(0, 4))])].sort().reverse(); if (!vals.includes(MF.val)) MF.val = MF.per === 'temp' ? temp : vals[0];
  const as = actsFiltro(); if (!MF.sel) MF.sel = new Set(as.map(a => a.id));
  V(`<div class="card"><h2>Crear memoria</h2>
  <div class="seg" id="segT"><button data-t="deportiva" class="${MF.tipo === 'deportiva' ? 'on' : ''}">Memoria deportiva</button><button data-t="economica" class="${MF.tipo === 'economica' ? 'on' : ''}">Memoria económica</button></div>
  <div class="g3"><div><label for="mPer">Periodo</label><select id="mPer">${opt('temp', 'Temporada', MF.per === 'temp')}${opt('anio', 'Año natural', MF.per === 'anio')}</select></div><div><label for="mVal">${MF.per === 'temp' ? 'Temporada' : 'Año'}</label><select id="mVal">${vals.map(v => opt(v, v, v === MF.val)).join('')}</select></div>
  <div><label for="mCat">Categoría</label><select id="mCat">${opt('', 'Todas')}${CFG.categorias.map(c => opt(c, c, c === MF.cat)).join('')}</select></div>
  <div><label for="mOri">Origen</label><select id="mOri">${[['', 'Todos'], ['España', 'En España'], ['Ext', 'Fuera de España']].map(([v, t]) => opt(v, t, v === MF.ori)).join('')}</select></div>
  <div><label for="mMod">Modalidad</label><select id="mMod">${opt('', 'Todas')}${MODS.map(m => opt(m, m, m === MF.mod)).join('')}</select></div>
  <div><label for="mRep">Representación</label><select id="mRep">${[['', 'Todas'], ['Club', 'Club'], ['Selección española', 'Selección española']].map(([v, t]) => opt(v, t, v === MF.rep)).join('')}</select></div></div>
  ${MF.tipo === 'economica' ? `<div class="chk" style="margin-top:10px"><label><input type="checkbox" id="mSE" ${MF.sinEv ? 'checked' : ''}>Incluir «Gastos sin evento» (licencias, comisiones…)</label></div>` : ''}
  ${MF.tipo === 'deportiva' ? `<h3>Apartados de la memoria</h3><div class="chk">${Object.keys(CFG.mem.secD).map(k => `<label><input type="checkbox" data-sec="${esc(k)}" ${(MF.secs ??= { ...CFG.mem.secD })[k] ? 'checked' : ''}>${esc(k)}</label>`).join('')}</div><p class="aviso">Solo para esta memoria. Los apartados que salen marcados por defecto se cambian en Ajustes › Memorias.</p>` : ''}
  <h3>Actividades (${as.length}) <button class="btn sec peq" id="mTodas">Todas</button> <button class="btn sec peq" id="mNing">Ninguna</button></h3>
  ${as.map(a => `<label class="par" style="font-weight:400;color:var(--ink);margin:0 0 6px"><input type="checkbox" data-sel="${a.id}" ${MF.sel.has(a.id) ? 'checked' : ''}><div><b>${completa(a) ? '<span class="estado-ok">✓</span>' : '<span class="estado-no">✗</span>'} ${esc(a.nombre)}</b><div class="l2">${fF(a.ini)} · ${esc(a.lugar)} (${esc(a.pais)}) · ${esc(modTxt(a))} · ${esc(a.rep)}</div></div></label>`).join('') || '<p class="aviso">Ninguna actividad con estos filtros.</p>'}
  <button class="btn" style="width:100%;margin-top:8px" id="bGen">Generar memoria</button></div><div id="memDoc"></div>`);
  const re = () => { MF.sel = null; VISTAS.crear() };
  $('segT').querySelectorAll('button').forEach(b => b.onclick = () => { MF.tipo = b.dataset.t; re() });
  $('mPer').onchange = e => { MF.per = e.target.value; MF.val = ''; re() }; $('mVal').onchange = e => { MF.val = e.target.value; re() };
  [['mCat', 'cat'], ['mOri', 'ori'], ['mMod', 'mod'], ['mRep', 'rep']].forEach(([i, k]) => $(i).onchange = e => { MF[k] = e.target.value; re() });
  if ($('mSE')) $('mSE').onchange = e => { MF.sinEv = e.target.checked };
  document.querySelectorAll('[data-sec]').forEach(c => c.onchange = () => { MF.secs[c.dataset.sec] = c.checked });
  document.querySelectorAll('[data-sel]').forEach(c => c.onchange = () => { c.checked ? MF.sel.add(c.dataset.sel) : MF.sel.delete(c.dataset.sel) });
  $('mTodas').onclick = () => { MF.sel = new Set(as.map(a => a.id)); VISTAS.crear() }; $('mNing').onclick = () => { MF.sel = new Set(); VISTAS.crear() };
  $('bGen').onclick = async () => {
    const sel = as.filter(a => MF.sel.has(a.id)); if (!sel.length && !(MF.tipo === 'economica' && MF.sinEv)) return toast('Elige al menos una actividad');
    $('bGen').textContent = 'Generando…'; if (MF.tipo === 'deportiva') await cargarFotos(sel.flatMap(a => a.mem?.fotos || []));
    $('memDoc').innerHTML = `<h3>Documento</h3>${zoomUI(MF.tipo === 'deportiva' ? docDep(sel) : docEco(sel), botonesExp(true, MF.tipo === 'economica'))}`;
    initZoom('mem_' + MF.tipo); enlazarExp(`Memoria ${MF.tipo} ${MF.val}`, false); $('bGen').textContent = 'Generar memoria'; $('memDoc').scrollIntoView({ behavior: 'smooth' });
  };
};
const perTxt = () => MF.per === 'temp' ? MF.val : 'AÑO ' + MF.val;
const filtTxt = () => [MF.cat, MF.ori === 'España' ? 'En España' : MF.ori === 'Ext' ? 'Fuera de España' : '', MF.mod, MF.rep].filter(Boolean).join(' · ');
const chPag = t => `<div class="ch"><span>${esc(CLUB.nombre)}</span><span>${esc(t)}</span></div>`;
const rangoF = a => { const i = a.ini.split('-'), f = a.fin.split('-'); return a.ini === a.fin ? `${i[2]}/${i[1]}/${i[0]}` : i[1] === f[1] ? `${i[2]}-${f[2]}/${f[1]}/${f[0]}` : `${i[2]}/${i[1]}-${f[2]}/${f[1]}/${f[0]}` };
function galeria(a) { const fs = (a.mem?.fotos || []).map(id => FOTOS[id]).filter(Boolean); if (!fs.length) return ''; return `<div class="fg fg${fs.length}">${fs.map(s => `<img src="${s}" alt="Foto" data-zoomimg="">`).join('')}</div>` }
function docDep(sel) {
  const S = MF.secs || CFG.mem.secD; const tit = CFG.mem.titD.replace('{periodo}', perTxt()); const temps = [...new Set(sel.map(a => tempDe(a.ini)))];
  const pl = PERS.filter(p => (p.temps || []).some(t => temps.includes(t)));
  const comp = sel.filter(a => a.tipo === 'competicion'), otr = sel.filter(a => a.tipo === 'otros'), inc = sel.filter(a => !completa(a));
  const eqs = comp.flatMap(a => (a.mem?.equipos || []).map(e => ({ ...e, ...wlDe(e), a })));
  const W = eqs.reduce((s, e) => s + (+e.w || 0), 0), L = eqs.reduce((s, e) => s + (+e.l || 0), 0), D = eqs.reduce((s, e) => s + (+e.d || 0), 0); const pod = eqs.filter(e => /^[123]\s*º?$/.test((e.puesto || '').replace('º', '').trim()));
  const paises = [...new Set(sel.map(a => a.pais))]; const lugar = a => esc(a.lugar) + (a.pais !== 'España' ? ' (' + esc(a.pais) + ')' : '');
  let h = inc.length ? `<p class="cerrada" style="width:760px;margin:0 auto 10px">${inc.length} actividad(es) sin completar: saldrán sin resultados o sin foto.</p>` : '';
  if (S.Portada) h += `<div class="pag portada"><h1>MEMORIA</h1><div style="font-size:34px;font-weight:800">${esc(perTxt())}</div><div style="font-size:28px;font-weight:700">CURLING</div>${filtTxt() ? `<p>${esc(filtTxt())}</p>` : ''}<img src="${LOGO}" alt=""></div>`;
  if (S['Licencias y técnicos']) { const verF = MF.mod !== 'Masculino', verM = MF.mod !== 'Femenino', stSel = new Set(sel.flatMap(a => a.mem?.staff || []));
    const lf = verF ? pl.filter(p => p.fun === 'Jugador/a' && p.sx === 'F' && p.lic) : [], lm = verM ? pl.filter(p => p.fun === 'Jugador/a' && p.sx === 'M' && p.lic) : [], st = pl.filter(p => p.fun !== 'Jugador/a' && (!MF.mod || stSel.has(p.id)));
    h += `<div class="pag">${chPag(tit)}<h2>Jugadores · ${esc(perTxt())}</h2><p><b>Jugadores con licencia de competición</b></p><div class="${verF && verM ? 'g2' : ''}">${verF ? `<div><b>Licencias femeninas (${lf.length})</b><ul>${lf.map(p => `<li>${esc(p.n)}</li>`).join('')}</ul></div>` : ''}${verM ? `<div><b>Licencias masculinas (${lm.length})</b><ul>${lm.map(p => `<li>${esc(p.n)}</li>`).join('')}</ul></div>` : ''}</div>${st.length ? `<p><b>Técnicos y delegados</b></p><ul>${st.map(p => `<li>${esc(p.n)} · ${esc(p.fun)}</li>`).join('')}</ul>` : ''}</div>` }
  if (S['Planificación']) h += `<div class="pag">${chPag(tit)}<h2>Resumen de planificación y participación en campeonatos y torneos</h2>${comp.length ? `<table><tr><th>Fecha</th><th>Competición</th><th>Lugar</th></tr>${comp.map(a => `<tr><td>${rangoF(a)}</td><td>${esc(a.nombre)}</td><td>${lugar(a)}</td></tr>`).join('')}</table>` : ''}${otr.length ? `<h3>${comp.length ? 'Otros' : 'Concentraciones y entrenamientos'}</h3><table><tr><th>Fecha</th><th>Evento</th><th>Lugar</th></tr>${otr.map(a => `<tr><td>${rangoF(a)}</td><td>${esc(a.nombre)}</td><td>${lugar(a)}</td></tr>`).join('')}</table>` : ''}</div>`;
  if (S['Resumen de resultados']) h += `<div class="pag">${chPag(tit)}<h2>La temporada en cifras</h2><div class="kpis">${comp.length ? `<div><b>${comp.length}</b><small>Competiciones</small></div>` : ''}${otr.length ? `<div><b>${otr.length}</b><small>Concentraciones y entrenamientos</small></div>` : ''}<div><b>${paises.length}</b><small>Países</small></div>${comp.length ? `<div><b>${W}V${D ? ' / ' + D + 'E' : ''} / ${L}D</b><small>Victorias${D ? ' / empates' : ''} / derrotas</small></div><div><b>${pod.length}</b><small>Podios</small></div>${pod.some(e => /^1/.test(e.puesto)) ? `<div><b>${pod.filter(e => /^1/.test(e.puesto)).length}</b><small>Títulos</small></div>` : ''}` : ''}</div>
  ${comp.length ? '<h3>Podios</h3>' : ''}${!comp.length ? '' : pod.map(e => `<div class="barrow"><span><b>${esc(e.puesto)}</b> ${esc(e.a.nombre)}</span><div class="bar" style="width:${/^1/.test(e.puesto) ? 100 : /^2/.test(e.puesto) ? 75 : 50}%;background:${/^1/.test(e.puesto) ? '#d4a017' : /^2/.test(e.puesto) ? '#9aa4b1' : '#b0703c'}"></div><span>${esc(e.nombre)}</span></div>`).join('') || '<p class="aviso">Sin podios.</p>'}
  ${MF.mod ? '' : '<h3>Por modalidad</h3>'}${(MF.mod ? [] : MODS).map(mo => { const n = sel.filter(a => tieneMod(a, mo)).length; return n ? `<div class="barrow"><span>${mo}</span><div class="bar" style="width:${n / sel.length * 100}%"></div><span>${n}</span></div>` : '' }).join('')}
  ${MF.rep ? '' : '<h3>Club / Selección española</h3>'}${(MF.rep ? [] : ['Club', 'Selección española']).map(r => { const n = sel.filter(a => a.rep === r).length; return !n ? '' : `<div class="barrow"><span>${r}</span><div class="bar" style="width:${n / Math.max(1, sel.length) * 100}%;background:${r === 'Club' ? '#1f4e9c' : '#d63a2f'}"></div><span>${n}</span></div>` }).join('')}</div>`;
  if (S['Resultados']) { let k = 0; h += `<div class="pag">${chPag(tit)}<h2>Torneos, campeonatos y entrenamientos: puestos y resultados</h2>${sel.map(a => { const g = galeria(a); const izq = k++ % 2 === 1; const txt = `<div><b>${esc(a.nombre)}</b> <span class="chip ${a.rep === 'Club' ? 'inf' : 'mal'}">${esc(a.rep)}</span><div class="aviso">${rangoF(a)} · ${lugar(a)} · ${esc(modTxt(a))}</div>
    ${a.tipo === 'competicion' ? ((a.mem?.equipos || []).length ? a.mem.equipos.map(e => { const x = wlDe(e); return `<div style="display:flex;justify-content:space-between;gap:8px;margin-top:4px"><span>${esc(e.nombre)}: ${e.jug.map(pnCorto).join(', ')}</span><span class="imp"><b>${vedTxt(x)}</b> · <b>${esc(e.puesto || '–')}</b></span></div>${(e.partidos || []).length ? tablaPartidos(e.partidos) : ''}` }).join('') : '<div class="estado-no">Sin resultados</div>') : ((a.mem?.asis || []).length ? `<div style="margin-top:4px">${a.mem.asis.map(pnCorto).join(', ')}</div>` : '')}
    ${(a.mem?.staff || []).length ? `<div class="aviso">${a.mem.staff.length > 1 ? 'Técnicos/as' : 'Técnico/a'}: ${a.mem.staff.map(id => esc(pn(id))).join(', ')}</div>` : ''}</div>`;
    const n = (a.mem?.fotos || []).length; const ancho = n >= 3 ? '300px' : n === 2 ? '260px' : '220px';
    return `<div style="display:grid;grid-template-columns:${g ? (izq ? `${ancho} 1fr` : `1fr ${ancho}`) : '1fr'};gap:14px;border-bottom:1px solid #d9dee8;padding:12px 0;page-break-inside:avoid">${g && izq ? g + txt : txt + g}</div>` }).join('')}</div>` }
  if (S.Agradecimientos) h += `<div class="pag">${chPag(tit)}<h2>Agradecimientos</h2><ul>${CFG.mem.agr.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p style="font-size:30px;font-weight:800;color:#1f4e9c;text-align:center;margin-top:30px">¡MUCHAS GRACIAS!<br>MILA ESKER!</p></div>`;
  return h;
}
function docEco(sel) {
  const S = CFG.mem.secE; const tit = CFG.mem.titE.replace('{periodo}', perTxt()); const ids = new Set(sel.map(a => a.id));
  const enP = r => MF.per === 'temp' ? tempDe(r.f) === MF.val : r.f.startsWith(MF.val); const okA = r => ids.has(r.act) || (MF.sinEv && ACT.find(a => a.id === r.act)?.fija);
  const g = REG.filter(r => r.mov === 'gasto' && enP(r) && okA(r)), i = REG.filter(r => r.mov === 'ingreso' && enP(r) && okA(r));
  const tg = g.reduce((s, r) => s + r.total, 0), ti = i.reduce((s, r) => s + r.total, 0), res = ti - tg;
  const porC = {}; g.forEach(r => { const k = cg(r.conc).res; porC[k] = (porC[k] || 0) + r.total }); const cs = Object.entries(porC).sort((a, b) => b[1] - a[1]);
  const porI = {}; i.forEach(r => { porI[r.conc] = (porI[r.conc] || 0) + r.total }); const is = Object.entries(porI).sort((a, b) => b[1] - a[1]);
  const subv = is.filter(([k]) => /Subvención|RFEDH/.test(k)).reduce((s, x) => s + x[1], 0), prop = is.filter(([k]) => /Cuotas|Patrocinio/.test(k)).reduce((s, x) => s + x[1], 0);
  const porA = ACT.filter(a => ids.has(a.id) || (MF.sinEv && a.fija && g.some(r => r.act === a.id))).map(a => { const v = g.filter(r => r.act === a.id).reduce((s, r) => s + r.total, 0); return { a, v, pers: personasDe(a) || a.gv?.personas || 0, dias: dd(a.ini, a.fin) + 1, p: Object.values(PRES[a.id] || {}).reduce((s, x) => s + (+x || 0), 0) } }).filter(x => x.v > 0 || x.p > 0).sort((x, y) => y.v - x.v);
  const mx = Math.max(1, ...porA.map(x => x.v));
  const grp = f => { const o = {}; porA.filter(x => !x.a.fija).forEach(x => { const k = f(x.a); o[k] = (o[k] || 0) + x.v }); return Object.entries(o).sort((a, b) => b[1] - a[1]) };
  const bars = (arr, col) => { const m = Math.max(1, ...arr.map(x => x[1])); return arr.map(([k, v], n) => `<div class="barrow"><span>${esc(k)}</span><div class="bar" style="width:${v / m * 100}%;background:${col ? col(k, n) : '#1f4e9c'}"></div><span class="imp">${eur(v)}</span></div>`).join('') || '<p class="aviso">Sin datos.</p>' };
  const ms = MF.per === 'temp' ? MESES_T(MF.val) : Array.from({ length: 12 }, (_, k) => `${MF.val}-${String(k + 1).padStart(2, '0')}`);
  const mg = ms.map(m => g.filter(r => r.f.startsWith(m)).reduce((s, r) => s + r.total, 0)), mi = ms.map(m => i.filter(r => r.f.startsWith(m)).reduce((s, r) => s + r.total, 0)), mm = Math.max(1, ...mg, ...mi);
  let acc = 0; const sal = ms.map((_, k) => acc += mi[k] - mg[k]);
  const ad = situAdel().filter(x => x.p > 0 && okA(x.a)), sc = [...g, ...i].filter(r => r.estado !== 'conciliado');
  const top = cs[0], ext = grp(a => a.pais === 'España' ? 'En España' : 'Fuera de España').find(x => x[0] === 'Fuera de España');
  const concl = [`El periodo se cierra con un resultado de ${eur(res)} (${eur(ti)} de ingresos frente a ${eur(tg)} de gastos).`, top && tg ? `La principal partida de gasto es ${top[0].toLowerCase()}, con el ${Math.round(top[1] / tg * 100)} % del total.` : '', ti ? `Las subvenciones y ayudas federativas suponen el ${Math.round(subv / ti * 100)} % de los ingresos; cuotas y patrocinio, el ${Math.round(prop / ti * 100)} %.` : '', ext ? `La actividad fuera de España concentra ${eur(ext[1])} de gasto.` : '', ad.length ? `Quedan ${eur(ad.reduce((s, x) => s + x.p, 0))} de adelantos de jugadores pendientes de devolver.` : ''].filter(Boolean);
  let h = '';
  if (S.Portada) h += `<div class="pag portada"><h1>MEMORIA ECONÓMICA</h1><div style="font-size:34px;font-weight:800">${esc(perTxt())}</div><div style="font-size:24px;font-weight:700">CLUB HIELO TXURI-BERRI · CURLING</div>${filtTxt() ? `<p>${esc(filtTxt())}</p>` : ''}<img src="${LOGO}" alt=""></div>`;
  if (S.Resumen) h += `<div class="pag">${chPag(tit)}<h2>Resumen del periodo</h2><div class="kpis"><div><b>${eur(ti)}</b><small>Ingresos</small></div><div><b>${eur(tg)}</b><small>Gastos</small></div><div><b style="color:${res >= 0 ? '#2e7d32' : '#d63a2f'}">${eur(res)}</b><small>Resultado</small></div><div><b>${sel.length}</b><small>Actividades</small></div><div><b>${ti ? Math.round(subv / ti * 100) : 0} %</b><small>Dependencia de subvenciones</small></div><div><b>${tg ? Math.round(prop / tg * 100) : 0} %</b><small>Gasto cubierto con recursos propios</small></div></div>
  ${S.Conclusiones ? `<h3>Conclusiones</h3><div contenteditable="true" style="border:1px dashed #d9dee8;border-radius:8px;padding:10px">${concl.map(c => `<p style="margin:4px 0">${esc(c)}</p>`).join('')}</div><p class="aviso">Puedes editar este texto antes de descargar el PDF.</p>` : ''}</div>`;
  if (S['Cuenta de resultados']) h += `<div class="pag">${chPag(tit)}<h2>Cuenta de resultados</h2><div class="g2" style="align-items:start"><table data-hoja="Ingresos"><tr><th>Ingresos</th><th class="n">Importe</th><th class="n">%</th></tr>${is.map(([k, v]) => `<tr><td>${esc(k)}</td>${tdn(v)}<td class="n">${Math.round(v / ti * 100)} %</td></tr>`).join('')}<tr class="tot"><td>Total ingresos</td>${tdn(ti)}<td></td></tr></table>
  <table data-hoja="Gastos"><tr><th>Gastos</th><th class="n">Importe</th><th class="n">%</th></tr>${cs.map(([k, v]) => `<tr><td>${esc(k)}</td>${tdn(v)}<td class="n">${Math.round(v / tg * 100)} %</td></tr>`).join('')}<tr class="tot"><td>Total gastos</td>${tdn(tg)}<td></td></tr></table></div>
  <p style="font-size:20px;font-weight:800;text-align:right">Resultado: <span style="color:${res >= 0 ? '#2e7d32' : '#d63a2f'}">${eur(res)}</span></p><h3>Distribución del gasto</h3>${bars(cs, k => COL[k])}</div>`;
  if (S['Financiación']) h += `<div class="pag">${chPag(tit)}<h2>¿Cómo se financia el club?</h2>${ti ? `<div class="stack" style="height:34px">${is.map(([k, v], n) => `<span style="width:${v / ti * 100}%;background:${FC[n % FC.length]}"></span>`).join('')}</div><div class="ley">${is.map(([k, v], n) => `<span><i style="background:${FC[n % FC.length]}"></i>${esc(k)} · ${Math.round(v / ti * 100)} %</span>`).join('')}</div>` : '<p class="aviso">Sin ingresos en el periodo.</p>'}
  <div class="kpis" style="margin-top:12px"><div><b>${eur(subv)}</b><small>Subvenciones y ayudas federativas</small></div><div><b>${eur(prop)}</b><small>Cuotas y patrocinio</small></div><div><b>${eur(Math.max(0, tg - ti))}</b><small>Déficit a cubrir con fondos propios</small></div></div></div>`;
  if (S['Coste por actividad']) h += `<div class="pag">${chPag(tit)}<h2>Coste por actividad</h2><table data-hoja="Coste por actividad"><tr><th>Actividad</th><th class="n">Gasto</th><th class="n">Personas</th><th class="n">Días</th><th class="n">€ persona/día</th></tr>${porA.map(x => `<tr><td>${esc(x.a.nombre)}</td>${tdn(x.v)}<td class="n">${x.a.fija ? '' : x.pers || '–'}</td><td class="n">${x.a.fija ? '' : x.dias}</td>${!x.a.fija && x.pers ? tdn(x.v / (x.pers * x.dias)) : '<td></td>'}</tr>`).join('')}</table>
  <h3>Gasto por actividad</h3>${porA.map(x => `<div class="barrow"><span>${esc(x.a.nombre)}</span><div class="bar" style="width:${x.v / mx * 100}%"></div><span class="imp">${eur(x.v)}</span></div>`).join('')}</div>`;
  if (S['España / extranjero, modalidad y representación']) h += `<div class="pag">${chPag(tit)}<h2>¿Dónde y en qué modalidad?</h2><h3>España / fuera de España</h3>${bars(grp(a => a.pais === 'España' ? 'En España' : 'Fuera de España'), k => k === 'En España' ? '#1f4e9c' : '#e88a2d')}<h3>Por país</h3>${bars(grp(a => a.pais), (k, n) => FC[n % FC.length])}<h3>Por modalidad</h3>${bars(grp(a => modTxt(a)), (k, n) => FC[(n + 1) % FC.length])}<h3>Club / Selección española</h3>${bars(grp(a => a.rep), k => k === 'Club' ? '#1f4e9c' : '#d63a2f')}<h3>Por categoría</h3>${bars(grp(a => a.cat), (k, n) => FC[(n + 2) % FC.length])}</div>`;
  if (S.Presupuesto) { const pp = porA.filter(x => x.p > 0); h += `<div class="pag">${chPag(tit)}<h2>Ejecución del presupuesto</h2>${pp.length ? `<table data-hoja="Presupuesto"><tr><th>Actividad</th><th class="n">Presupuestado</th><th class="n">Realizado</th><th class="n">Ejecución</th></tr>${pp.map(x => `<tr><td>${esc(x.a.nombre)}</td>${tdn(x.p)}${tdn(x.v)}<td class="n" style="color:${x.v > x.p ? '#d63a2f' : x.v > x.p * .85 ? '#b26a00' : '#2e7d32'};font-weight:700">${Math.round(x.v / x.p * 100)} %</td></tr>`).join('')}<tr class="tot"><td>Total</td>${tdn(pp.reduce((s, x) => s + x.p, 0))}${tdn(pp.reduce((s, x) => s + x.v, 0))}<td></td></tr></table>` : '<p class="aviso">Sin presupuesto para estas actividades.</p>'}</div>` }
  if (S['Evolución mensual']) h += `<div class="pag">${chPag(tit)}<h2>Evolución mensual</h2><div class="meses">${ms.map((_, k) => `<div><span style="height:${mg[k] / mm * 100}%;background:#d63a2f"></span><span style="height:${mi[k] / mm * 100}%;background:#2e7d32"></span></div>`).join('')}</div><div class="mlab">${ms.map(m => `<span>${nomMes(m)}</span>`).join('')}</div><div class="ley"><span><i style="background:#d63a2f"></i>Gastos</span><span><i style="background:#2e7d32"></i>Ingresos</span></div>
  <h3>Saldo acumulado</h3><table data-hoja="Saldo mensual"><tr>${ms.map(m => `<th class="n">${nomMes(m)}</th>`).join('')}</tr><tr>${sal.map(v => tdn(v, `style="color:${v >= 0 ? '#2e7d32' : '#d63a2f'}"`)).join('')}</tr></table></div>`;
  if (S.Pendientes) h += `<div class="pag">${chPag(tit)}<h2>Situación pendiente</h2><div class="kpis"><div><b>${eur(ad.reduce((s, x) => s + x.p, 0))}</b><small>Adelantos de jugadores por devolver</small></div><div><b>${sc.length}</b><small>Justificantes sin conciliar</small></div><div><b>${eur(sc.reduce((s, r) => s + r.total, 0))}</b><small>Importe sin conciliar</small></div></div>${ad.map(x => `<div class="item">${esc(x.a.persona)} · adelantó ${eur(x.a.total)} el ${fF(x.a.f)} · ${eur(x.p)} pendiente</div>`).join('')}</div>`;
  return h;
}
document.head.insertAdjacentHTML('beforeend', '<style>.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}@media(max-width:520px){.g4{grid-template-columns:repeat(2,1fr)}}</style>');
document.addEventListener('input', e => { const f = e.target.dataset?.f; if (!['w', 'd', 'l'].includes(f)) return; const eq = e.target.closest('[data-eq]'), j = eq?.querySelector('[data-jug]'); if (j) j.value = ['w', 'd', 'l'].reduce((s, k) => s + (+eq.querySelector(`[data-f="${k}"]`).value || 0), 0) });

// ============================================================
//  CALENDARIO (público: todos lo ven; miembros y administradores lo editan)
// ============================================================
let calMes = HOY.slice(0, 7), REV = [];
const COLMOD = { 'Masculino': '#1f4e9c', 'Femenino': '#d63a2f', 'Dobles mixto': '#7a4fb0', 'Mixto': '#2e7d32', 'Varias': '#e08a00' };
const colMod = a => { const m = modsDe(a); return m.length === 1 ? COLMOD[m[0]] : m.length ? COLMOD.Varias : '#5f6b7a' };
const eventos = () => (puedeInterna() ? ACT.filter(a => !a.fija) : CAL).slice().sort((a, b) => a.ini.localeCompare(b.ini));
const NOMBRE_MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const lugarTxt = a => `${esc(a.lugar)}${a.pais && a.pais !== 'España' ? ' (' + esc(a.pais) + ')' : ''}`;
const ddmm = d => d.split('-').reverse().slice(0, 2).join('/');
VISTAS.calmes = function () {
  const [y, m] = calMes.split('-').map(Number); const dias = new Date(y, m, 0).getDate(); const ini = (new Date(y, m - 1, 1).getDay() + 6) % 7;
  const ev = eventos(); const delMes = ev.filter(a => a.ini.slice(0, 7) <= calMes && a.fin.slice(0, 7) >= calMes);
  const celdas = []; for (let k = 0; k < ini; k++) celdas.push('<div class="cd vacio"></div>');
  for (let d = 1; d <= dias; d++) { const f = `${calMes}-${String(d).padStart(2, '0')}`; const es = delMes.filter(a => a.ini <= f && a.fin >= f);
    celdas.push(`<div class="cd${f === HOY ? ' hoy' : ''}${puedeInterna() ? ' click' : ''}" data-dia="${f}"><span class="nd">${d}</span>${es.slice(0, 3).map(a => `<span class="ev" data-ev="${a.id}" style="background:${colMod(a)}" title="${esc(a.nombre)}">${esc(a.nombre)}</span>`).join('')}${es.length > 3 ? `<span class="aviso" style="font-size:11px">+${es.length - 3}</span>` : ''}</div>`) }
  V(`<div class="card"><div style="display:flex;align-items:center;gap:8px;justify-content:space-between;flex-wrap:wrap"><div style="display:flex;gap:6px;align-items:center"><button class="btn sec peq" id="cPrev" aria-label="Mes anterior">‹</button><h2 style="margin:0;min-width:150px;text-align:center;text-transform:capitalize">${NOMBRE_MES[m - 1]} ${y}</h2><button class="btn sec peq" id="cNext" aria-label="Mes siguiente">›</button><button class="btn sec peq" id="cHoy">Hoy</button></div>
  ${puedeInterna() ? '<div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn peq" id="cNueva">+ Nueva actividad</button><label class="btn peq verde" style="margin:0;color:#fff">Foto de un calendario<input type="file" id="cFoto" accept="image/*,application/pdf" class="oculto"></label></div>' : ''}</div>
  <div class="cal"><div class="cdh">L</div><div class="cdh">M</div><div class="cdh">X</div><div class="cdh">J</div><div class="cdh">V</div><div class="cdh">S</div><div class="cdh">D</div>${celdas.join('')}</div>
  <div class="ley">${Object.entries(COLMOD).map(([k, c]) => `<span><i style="background:${c}"></i>${k}</span>`).join('')}</div>
  ${puedeInterna() ? '<p class="aviso">Pulsa un día para crear una actividad en esa fecha, o una actividad para verla, editarla o borrarla.</p>' : ''}</div>
  <div id="revision"></div>
  <div class="card"><h3 style="margin-top:0">Actividades de ${NOMBRE_MES[m - 1]}</h3>${delMes.map(a => itemEv(a)).join('') || '<p class="aviso">No hay actividades este mes.</p>'}</div>`);
  $('cPrev').onclick = () => { calMes = mesAnt(calMes); VISTAS.calmes() }; $('cNext').onclick = () => { calMes = mesSig(calMes); VISTAS.calmes() }; $('cHoy').onclick = () => { calMes = HOY.slice(0, 7); VISTAS.calmes() };
  enlazarEv();
  document.querySelectorAll('.cd.click').forEach(c => c.onclick = () => editarAct({ ini: c.dataset.dia, fin: c.dataset.dia, pais: 'España' }));
  if ($('cNueva')) $('cNueva').onclick = () => editarAct({ ini: HOY, fin: HOY, pais: 'España' });
  if ($('cFoto')) $('cFoto').onchange = e => leerFotoCal(e.target.files[0]);
  pintarRevision();
};
VISTAS.callista = function () {
  const ev = eventos().filter(a => a.fin >= HOY); const grupos = {}; ev.forEach(a => (grupos[a.ini.slice(0, 7)] ??= []).push(a));
  V(`<div class="card"><h2>Próximas actividades</h2>${Object.entries(grupos).map(([k, l]) => `<h3 style="text-transform:capitalize">${NOMBRE_MES[+k.slice(5, 7) - 1]} ${k.slice(0, 4)}</h3>${l.map(itemEv).join('')}`).join('') || '<p class="aviso">No hay actividades próximas.</p>'}</div>`);
  enlazarEv();
};
let calPasT = TACT;
VISTAS.calpas = function () {
  const ts = [...new Set(eventos().filter(a => a.fin < HOY).map(a => tempDe(a.ini)))].sort().reverse(); if (calPasT !== 'todas' && !ts.includes(calPasT)) calPasT = ts[0] || TACT;
  const ev = eventos().filter(a => a.fin < HOY && (calPasT === 'todas' || tempDe(a.ini) === calPasT)).sort((a, b) => b.ini.localeCompare(a.ini)); const grupos = {}; ev.forEach(a => (grupos[a.ini.slice(0, 7)] ??= []).push(a));
  V(`<div class="card"><h2>Actividades pasadas</h2><label for="cpT">Temporada</label><select id="cpT" style="width:auto">${ts.map(t => opt(t, t, t === calPasT)).join('')}${opt('todas', 'Todas', calPasT === 'todas')}</select>
  <p class="aviso">${ev.length} actividad${ev.length === 1 ? '' : 'es'}, de la más reciente a la más antigua.</p>
  ${Object.entries(grupos).map(([k, l]) => `<h3 style="text-transform:capitalize">${NOMBRE_MES[+k.slice(5, 7) - 1]} ${k.slice(0, 4)}</h3>${l.map(itemEv).join('')}`).join('') || '<p class="aviso">No hay actividades pasadas.</p>'}</div>`);
  $('cpT').onchange = e => { calPasT = e.target.value; VISTAS.calpas() };
  enlazarEv();
};
const itemEv = a => `<div class="item click" data-ev="${a.id}" style="border-left:5px solid ${colMod(a)}"><div class="l1"><span>${esc(a.nombre)}</span><span class="imp">${a.ini === a.fin ? ddmm(a.ini) : ddmm(a.ini) + ' – ' + ddmm(a.fin)}</span></div><div class="l2">${lugarTxt(a)} · ${esc(modTxt(a))} · ${a.tipo === 'otros' ? 'Concentración / entrenamiento' : esc(a.cat)}${a.rep === 'Selección española' ? ' · <span class="chip mal">Selección española</span>' : ''}</div></div>`;
function enlazarEv() { document.querySelectorAll('[data-ev]').forEach(x => x.onclick = e => { e.stopPropagation(); detalleEv(eventos().find(a => a.id === x.dataset.ev)) }) }
async function detalleEv(a) {
  if (!a) return; const edit = puedeInterna() && abierta(tempDe(a.ini));
  const r = await dialogo(`<h2>${esc(a.nombre)}</h2><p><b>${fF(a.ini)}${a.fin !== a.ini ? ' – ' + fF(a.fin) : ''}</b></p><p>${lugarTxt(a)}</p><p><span class="chip inf">${esc(modTxt(a))}</span> <span class="chip inf">${a.tipo === 'otros' ? 'Otros' : 'Competición'}</span> <span class="chip inf">${esc(a.cat)}</span> <span class="chip ${a.rep === 'Selección española' ? 'mal' : 'inf'}">${esc(a.rep)}</span></p>`,
    [...(edit ? [{ t: 'Borrar', c: 'rojo', v: 'b' }, { t: 'Editar', c: 'sec', v: 'e' }] : []), { t: 'Cerrar', v: '' }]);
  if (r === 'e') editarAct(a);
  if (r === 'b' && await borrarActividadFlujo(a)) pintar();
}
async function editarAct(a) {
  if (!puedeInterna()) return;
  const r = await dialogo(`<h2>${a.id ? 'Editar actividad' : 'Nueva actividad'}</h2>${formActHTML(a)}`, [{ t: 'Cancelar', c: 'sec', v: false }, { t: 'Guardar', v: true }]);
  if (!r) return;
  const vals = { ...a, nombre: $('aN').value, tipo: $('aT').value, cat: $('aC').value, mod: leerMods('aM'), rep: $('aR').value, lugar: $('aL').value, pais: $('aP').value, ini: $('aI').value, fin: $('aF').value };
  const o = await guardarFormAct(a.id ? a : {});
  if (!o) return editarAct(vals);
  calMes = o.ini.slice(0, 7); pintar();
}

// ----- foto de un calendario: la IA propone eventos y se aceptan uno a uno -----
async function leerFotoCal(f) {
  if (!f) return;
  if (DEMO || !CONFIG.scriptUrl) return toast('La lectura de fotos necesita el Apps Script configurado');
  toast('Leyendo el calendario…');
  try {
    let data, mime;
    if (f.type === 'application/pdf') { if (f.size > 15e6) return toast('PDF demasiado grande (máx. 15 MB)'); data = await new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result.split(',')[1]); fr.onerror = rej; fr.readAsDataURL(f) }); mime = 'application/pdf' }
    else { data = (await comprimir(f, 2200, .85)).split(',')[1]; mime = 'image/jpeg' }
    const { eventos: evs } = await script({ accion: 'leerCalendario', imagen: data, mime, hoy: HOY }, 90);
    REV = (evs || []).map(e => ({ nombre: e.nombre || '', tipo: ['competicion', 'otros'].includes(e.tipo) ? e.tipo : '', cat: CFG.categorias.includes(e.cat) ? e.cat : '', mod: Array.isArray(e.mod) ? e.mod.filter(x => MODS.includes(x)) : /^todas/i.test(e.mod || '') ? [...MODS] : MODS.includes(e.mod) ? [e.mod] : [], rep: ['Club', 'Selección española'].includes(e.rep) ? e.rep : '', lugar: e.lugar || '', pais: PAISES.includes(e.pais) ? e.pais : '', ini: /^\d{4}-\d{2}-\d{2}$/.test(e.ini || '') ? e.ini : '', fin: /^\d{4}-\d{2}-\d{2}$/.test(e.fin || '') ? e.fin : '' }));
    if (!REV.length) return toast('No se han encontrado eventos en la foto');
    toast(`${REV.length} evento(s) encontrados: revísalos`); pintarRevision(); $('revision').scrollIntoView({ behavior: 'smooth' });
  } catch (e) { toast('No se pudo leer: ' + e.message) }
}
const CAMPOS_REV = ['nombre', 'tipo', 'cat', 'mod', 'rep', 'lugar', 'pais', 'ini', 'fin'];
const okRev = e => CAMPOS_REV.every(k => k === 'mod' ? modsDe(e).length : e[k]);
function pintarRevision() {
  const cont = $('revision'); if (!cont) return; if (!REV.length) { cont.innerHTML = ''; return }
  const sel = (i, k, ops, v) => `<select data-rv="${i}|${k}" class="${v ? '' : 'falta'}">${opt('', '— pendiente —')}${ops.map(o => Array.isArray(o) ? opt(o[0], o[1], o[0] === v) : opt(o, o, o === v)).join('')}</select>`;
  const inp = (i, k, v, t = 'text') => `<input data-rv="${i}|${k}" type="${t}" value="${esc(v)}" class="${v ? '' : 'falta'}">`;
  cont.innerHTML = `<div class="card"><h2>Eventos encontrados en la foto (${REV.length})</h2><p class="aviso" style="margin-top:0">Revisa cada uno. Lo que no se ha podido leer aparece en rojo como pendiente. Solo se puede aceptar cuando no queda nada pendiente.</p>
  ${REV.map((e, i) => { const dup = ACT.find(a => !a.fija && (nT(a.nombre) === nT(e.nombre) || (a.ini === e.ini && toks(a.nombre).some(t => nT(e.nombre).includes(t))))); return `<div class="eq" data-card="${i}">
  ${dup ? `<p class="cerrada" style="margin:0 0 8px">Puede estar repetido: ya existe «${esc(dup.nombre)}» (${fF(dup.ini)}).</p>` : ''}
  <label>Nombre</label>${inp(i, 'nombre', e.nombre)}
  <div class="g2"><div><label>Tipo</label>${sel(i, 'tipo', [['competicion', 'Competición'], ['otros', 'Otros (concentración/entrenamiento)']], e.tipo)}</div><div><label>Categoría</label>${sel(i, 'cat', CFG.categorias, e.cat)}</div>
  <div style="grid-column:1/-1"><label>Modalidad (una o varias)</label><div class="${modsDe(e).length ? '' : 'falta'}" data-rvmw="${i}">${modsHTML('rvm' + i, modsDe(e))}</div></div><div><label>Representación</label>${sel(i, 'rep', ['Club', 'Selección española'], e.rep)}</div>
  <div><label>Lugar</label>${inp(i, 'lugar', e.lugar)}</div><div><label>País</label>${sel(i, 'pais', PAISES, e.pais)}</div>
  <div><label>Fecha inicio</label>${inp(i, 'ini', e.ini, 'date')}</div><div><label>Fecha fin</label>${inp(i, 'fin', e.fin, 'date')}</div></div>
  <div class="botones"><button class="btn sec" data-rvno="${i}">Cancelar</button><button class="btn verde" data-rvsi="${i}" ${okRev(e) ? '' : 'disabled'}>Aceptar</button></div></div>` }).join('')}
  <div class="botones"><button class="btn sec peq" id="rvTodo">Descartar todos</button></div></div>`;
  cont.querySelectorAll('[data-rv]').forEach(x => x.oninput = x.onchange = () => { const [i, k] = x.dataset.rv.split('|'); REV[+i][k] = x.value; if (k === 'ini' && (!REV[+i].fin || REV[+i].fin < x.value)) { REV[+i].fin = x.value; const f = cont.querySelector(`[data-rv="${i}|fin"]`); f.value = x.value; f.classList.remove('falta') } x.classList.toggle('falta', !x.value); cont.querySelector(`[data-rvsi="${i}"]`).disabled = !okRev(REV[+i]) });
  cont.querySelectorAll('[data-rvmw]').forEach(w => w.onchange = () => { const i = +w.dataset.rvmw; REV[i].mod = leerMods('rvm' + i); w.classList.toggle('falta', !REV[i].mod.length); cont.querySelector(`[data-rvsi="${i}"]`).disabled = !okRev(REV[i]) });
  cont.querySelectorAll('[data-rvno]').forEach(b => b.onclick = () => { REV.splice(+b.dataset.rvno, 1); pintarRevision() });
  $('rvTodo').onclick = async () => { if (await confirmar('¿Descartar todos los eventos encontrados?', 'Descartar', 'Cancelar')) { REV = []; pintarRevision() } };
  cont.querySelectorAll('[data-rvsi]').forEach(b => b.onclick = async () => {
    const e = REV[+b.dataset.rvsi]; if (!abierta(tempDe(e.ini))) return toast('Esa fecha es de una temporada cerrada');
    const o = { id: nid(), mem: { equipos: [], asis: [], staff: [], fotos: [] }, creado: new Date().toISOString(), por: usuario.nombre, origen: 'foto', nombre: e.nombre.trim(), tipo: e.tipo, cat: e.cat, mod: e.mod, rep: e.rep, lugar: e.lugar.trim(), pais: e.pais, ini: e.ini, fin: e.fin >= e.ini ? e.fin : e.ini };
    try { await guardarAct(o); ACT.push(o); REV.splice(+b.dataset.rvsi, 1); toast('Actividad añadida al calendario'); VISTAS.calmes() } catch (er) { fallo(er) }
  });
}

// ============================================================
//  CUOTAS
// ============================================================
const cfgCuota = t => { if (!CFG.cuotas[t]) { const ant = `${+t.slice(0, 4) - 1}-${t.slice(2, 4)}`; CFG.cuotas[t] = CFG.cuotas[ant] ? JSON.parse(JSON.stringify(CFG.cuotas[ant])) : { normal: 0, mant: 0, meses: Object.fromEntries(['08', '09', '10', '11', '12', '01', '02', '03', '04', '05', '06', '07'].map(m => [m, 'normal'])) } } return CFG.cuotas[t] };
const cuoT = t => CUO[t] ??= { pagos: {}, ing: {} };
const sociosT = t => { const ms = MESES_T(t); return PERS.filter(p => p.socio && (!p.alta || p.alta.slice(0, 7) <= ms[11]) && (!p.baja || p.baja.slice(0, 7) >= ms[0])).sort((a, b) => a.n.localeCompare(b.n, 'es')) };
const debeMes = (p, ym) => (!p.alta || p.alta.slice(0, 7) <= ym) && (!p.baja || p.baja.slice(0, 7) >= ym);
const impMes = (t, ym) => { const c = cfgCuota(t); const tipo = c.meses[ym.slice(5, 7)]; return tipo === 'normal' ? +c.normal || 0 : tipo === 'mant' ? +c.mant || 0 : 0 };
let tGuardarCuo;
const guardarCuo = t => { clearTimeout(tGuardarCuo); tGuardarCuo = setTimeout(() => G('cuotas', { id: t, ...cuoT(t) }), 700) };
VISTAS.cuadricula = function () {
  const ms = MESES_T(temp), so = sociosT(temp), C = cuoT(temp), c = cfgCuota(temp), ro = !editable();
  const pago = (p, ym) => C.pagos[p.id]?.[ym];
  let cobr = 0, pend = 0; const col = ms.map(() => 0);
  so.forEach(p => ms.forEach((ym, k) => { if (!debeMes(p, ym) || ym > HOY.slice(0, 7)) return; const x = pago(p, ym); if (x?.p) { cobr += x.imp; col[k] += x.imp } else pend += impMes(temp, ym) }));
  V(`<div class="kpis"><div><b>${eur(cobr)}</b><small>Cobrado</small></div><div><b style="color:var(--rojo)">${eur(pend)}</b><small>Pendiente hasta hoy</small></div><div><b>${so.length}</b><small>Socios</small></div><div><b>${eur(c.normal)} / ${eur(c.mant)}</b><small>Cuota normal / mantenimiento</small></div></div>
  <div class="card"><h2>Cuotas ${temp}</h2><p class="aviso" style="margin-top:0">Pulsa una casilla para marcarla como pagada (✓) o pendiente (✗). N = cuota normal, M = mantenimiento. Importes y meses en Ajustes › Socios y cuotas.</p>
  ${so.length ? zoomUI(`<table class="cuo" data-hoja="Cuotas ${temp}"><tr><th style="text-align:left">Socio/a</th>${ms.map(ym => `<th>${nomMes(ym)}<br><small class="aviso">${c.meses[ym.slice(5, 7)] === 'mant' ? 'M' : c.meses[ym.slice(5, 7)] === 'normal' ? 'N' : '—'}</small></th>`).join('')}<th class="n">Debe</th></tr>
  ${so.map(p => { let debe = 0; return `<tr><td style="text-align:left;white-space:nowrap"><b>${esc(p.n)}</b></td>${ms.map(ym => { if (!debeMes(p, ym) || !impMes(temp, ym)) return '<td><button class="na" disabled>—</button></td>'; const x = pago(p, ym); if (!x?.p && ym <= HOY.slice(0, 7)) debe += impMes(temp, ym); return `<td data-v="${x?.p ? 'Pagada' : 'Pendiente'}"><button class="${x?.p ? 'si' : 'no'}" data-c="${p.id}|${ym}" ${ro ? 'disabled' : ''} aria-label="${esc(p.n)} ${nomMes(ym)}">${x?.p ? '✓' : '✗'}</button></td>` }).join('')}${tdn(debe)}</tr>` }).join('')}
  <tr class="tot"><td style="text-align:left">Cobrado</td>${col.map(v => `<td class="n" data-t="n" data-v="${v}">${v ? Math.round(v) : ''}</td>`).join('')}<td></td></tr></table>`, botonesExp()) : '<p class="aviso">No hay socios. Dalos de alta en Ajustes › Socios y cuotas (marcando «Paga cuota»).</p>'}</div>
  ${so.length && !ro ? `<div class="card"><h2>Pasar a Gestión</h2><p class="aviso" style="margin-top:0">Crea el ingreso «Cuotas socios y deportistas» del mes con lo cobrado, para que cuente en los balances y se concilie con la remesa del banco.</p><div class="g2"><div><select id="mIng">${ms.filter(ym => ym <= HOY.slice(0, 7)).map(ym => opt(ym, `${nomMes(ym)} ${ym.slice(0, 4)} · ${eur(col[ms.indexOf(ym)])}${C.ing[ym] ? ' · ya creado' : ''}`)).join('')}</select></div><div><button class="btn" id="bIng">Crear / actualizar ingreso</button></div></div></div>` : ''}`);
  if (so.length) { initZoom('cuo'); enlazarExp('Cuotas ' + temp, true) }
  document.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const [pid, ym] = b.dataset.c.split('|'); const P = C.pagos[pid] ??= {}; if (P[ym]?.p) delete P[ym]; else P[ym] = { p: true, imp: impMes(temp, ym), f: HOY, por: usuario.nombre }; guardarCuo(temp); VISTAS.cuadricula() });
  if ($('bIng')) $('bIng').onclick = async () => {
    const ym = $('mIng').value; const tot = r2(so.reduce((s, p) => s + (C.pagos[p.id]?.[ym]?.p ? C.pagos[p.id][ym].imp : 0), 0)); if (!tot) return toast('Ese mes no hay cuotas cobradas');
    const f = HOY.slice(0, 7) === ym ? HOY : ym + '-' + String(new Date(+ym.slice(0, 4), +ym.slice(5, 7), 0).getDate()).padStart(2, '0');
    const prev = REG.find(r => r.id === C.ing[ym]); if (!prev && esPrincipal()) return dialogo(`<p>${AVISO_PRINC}</p>`, [{ t: 'Entendido', v: true }]);
    const o = { ...(prev || { id: nid(), estado: 'pendiente', por: prev?.por || porYo(), en: new Date().toISOString() }), mov: 'ingreso', act: 'sinevento-' + temp, just: 'Recibo', conc: 'Cuotas socios y deportistas', tipo: `Cuotas ${nomMes(ym)} ${ym.slice(0, 4)}`, num: '', f, fp: f, prov: 'Socios del club', marca: '', cif: '', base: tot, ivaC: 0, moneda: 'EUR', total: tot, medio: '', u4: '', nombreTit: 'Club', personal: false, notas: 'Generado desde Cuotas' };
    try { await guardar('registros', o); if (!prev) REG.push(o); else Object.assign(prev, o); C.ing[ym] = o.id; await guardar('cuotas', { id: temp, ...C }); toast('Ingreso de cuotas guardado en Gestión'); VISTAS.cuadricula() } catch (e) { fallo(e) }
  };
};
VISTAS.pendientes = function () {
  const ms = MESES_T(temp).filter(ym => ym <= HOY.slice(0, 7)), C = cuoT(temp);
  const l = sociosT(temp).map(p => { const meses = ms.filter(ym => debeMes(p, ym) && impMes(temp, ym) && !C.pagos[p.id]?.[ym]?.p); return { p, meses, debe: meses.reduce((s, ym) => s + impMes(temp, ym), 0) } }).filter(x => x.debe > 0).sort((a, b) => b.debe - a.debe);
  V(`<div class="card"><h2>Cuotas pendientes ${temp}</h2><p class="aviso" style="margin-top:0">Meses vencidos hasta ${nomMes(HOY.slice(0, 7))} sin pagar.</p>
  ${l.length ? zoomUI(`<div class="rep">${cab('Cuotas pendientes', 'Temporada ' + temp + ' · a ' + fF(HOY))}<table data-hoja="Pendientes"><tr><th>Socio/a</th><th>Meses pendientes</th><th class="n">Debe</th></tr>${l.map(x => `<tr><td>${esc(x.p.n)}</td><td>${x.meses.map(nomMes).join(', ')}</td>${tdn(x.debe)}</tr>`).join('')}<tr class="tot"><td>Total</td><td></td>${tdn(l.reduce((s, x) => s + x.debe, 0))}</tr></table></div>`, botonesExp()) : '<p class="aviso">¡Nadie debe cuotas! ✓</p>'}</div>`);
  if (l.length) { initZoom('cuop'); enlazarExp('Cuotas pendientes ' + temp, false) }
};

// ============================================================
//  AJUSTES
// ============================================================
VISTAS.usuarios = async function () {
  if (!DEMO) { try { USR = await lista('usuarios') } catch { } }
  const adm = esAdmin();
  V(`<div class="card"><h2>Usuarios y roles</h2><p class="aviso" style="margin-top:0">🔗 Vincula cada usuario con su <b>integrante del club</b>: así sus registros salen con su nombre completo y el seguro reconoce sus datos.<br><b>Usuario</b>: solo la parte pública · <b>Miembro</b>: entra en Gestión, Memorias, Cuotas y Ajustes (solo lectura) · <b>Administrador</b>: además cambia los ajustes y da o quita el rol de miembro. Solo la cuenta del club (${esc(CONFIG.adminPrincipal)}) nombra administradores.</p>
  ${USR.sort((a, b) => (a.rol === 'admin' ? 0 : a.rol === 'miembro' ? 1 : 2) - (b.rol === 'admin' ? 0 : b.rol === 'miembro' ? 1 : 2) || (a.nombre || '').localeCompare(b.nombre || '', 'es')).map(u => { const princ = (u.email || '').toLowerCase() === CONFIG.adminPrincipal.toLowerCase(); const puede = adm && !princ && u.id !== usuario.uid && (esPrincipal() || u.rol !== 'admin'); const pv = persDeUid(u.id), sug = !pv && !princ ? PERS.find(p => !p.uid && ((p.email && p.email.toLowerCase() === (u.email || '').toLowerCase()) || (u.nombre && nP(p.n).startsWith(nP(u.nombre))))) : null;
    return `<div class="item"><div class="l1"><span>${esc(u.nombre)}</span>${princ ? '<span class="chip ok">Administrador principal</span>' : `<select data-u="${u.id}" style="width:auto;padding:5px" ${puede ? '' : 'disabled'} aria-label="Rol">${['usuario', 'miembro', ...(esPrincipal() || u.rol === 'admin' ? ['admin'] : [])].map(r => opt(r, NOMROL[r], r === (u.rol || 'usuario'))).join('')}</select>`}</div><div class="l2">${esc(u.email)}${u.verificado ? '' : ' <span class="chip pend" title="No se le puede dar acceso de miembro hasta que verifique su correo">correo sin verificar</span>'}${u.id === usuario.uid ? ' · tú' : ''}${esPrincipal() && !princ ? ` · <a href="#" data-du="${u.id}" style="color:var(--rojo)">Eliminar</a>` : ''}</div>
    ${princ ? '<div class="l2">Cuenta del club: no se vincula a ningún integrante.</div>' : `<div class="vinc"><label for="vp_${u.id}">🔗 Integrante del club</label><select id="vp_${u.id}" data-vp="${u.id}" ${adm ? '' : 'disabled'}>${opt('', '— Sin vincular —')}${[...PERS].filter(p => !p.uid || p.uid === u.id || !USR.some(x => x.id === p.uid)).sort((a, b) => a.n.localeCompare(b.n, 'es')).map(p => opt(p.id, p.n + (p.dni ? ' · ' + p.dni : ''), p.id === pv?.id)).join('')}</select>${pv ? '<span class="chip ok">Vinculado</span>' : `<span class="chip pend">Sin vincular</span>${sug && adm ? ` <a href="#" data-sug="${u.id}|${sug.id}">¿Es ${esc(sug.n)}? Vincular</a>` : ''}`}</div>`}</div>` }).join('') || '<p class="aviso">Sin usuarios.</p>'}</div>`);
  document.querySelectorAll('[data-du]').forEach(x => x.onclick = async e => { e.preventDefault(); const u = USR.find(y => y.id === x.dataset.du); if (!await confirmar(`¿Eliminar el perfil de ${esc(u.nombre)}? Perderá su rol; si vuelve a entrar, quedará como Usuario.`, 'Eliminar', 'Cancelar', 'rojo')) return; if (!await confirmar('Segunda confirmación.', 'Eliminar', 'Cancelar', 'rojo')) return; try { await borrar('usuarios', u.id); VISTAS.usuarios() } catch (er) { fallo(er) } });
  const vincular = async (uid, pid) => {
    const u = USR.find(x => x.id === uid), ant = persDeUid(uid), nue = PERS.find(p => p.id === pid);
    if (nue && nue.uid && nue.uid !== uid && !await confirmar(`${esc(nue.n)} ya está vinculado a otro usuario. ¿Cambiarlo a ${esc(u.nombre)}?`)) return VISTAS.usuarios();
    try {
      if (ant && ant !== nue) { const o = { ...ant, uid: '' }; await guardar('personas', o); Object.assign(ant, o) }
      if (nue) { const o = { ...nue, uid, ...(nue.email ? {} : { email: u.email || '' }) }; await guardar('personas', o); Object.assign(nue, o) }
      G('historial', { id: nid(), f: new Date().toISOString(), por: usuario.nombre, que: nue ? `Usuario ${u.email} vinculado a ${nue.n}` : `Usuario ${u.email} desvinculado` });
      toast(nue ? `${u.nombre} ↔ ${nue.n}` : 'Usuario desvinculado'); VISTAS.usuarios();
    } catch (e) { fallo(e); VISTAS.usuarios() }
  };
  document.querySelectorAll('select[data-vp]').forEach(s => s.onchange = () => vincular(s.dataset.vp, s.value));
  document.querySelectorAll('[data-sug]').forEach(a => a.onclick = e => { e.preventDefault(); const [uid, pid] = a.dataset.sug.split('|'); vincular(uid, pid) });
  document.querySelectorAll('select[data-u]').forEach(s => s.onchange = async () => { const u = USR.find(x => x.id === s.dataset.u); if (s.value !== 'usuario' && u.rol === 'usuario' && !u.verificado) { await dialogo('<h2>Correo sin verificar</h2><p>Esta persona aún no ha verificado su correo. Por seguridad, no se le puede dar acceso a la zona interna hasta que lo verifique (debe pulsar el enlace del correo que recibió al registrarse y volver a entrar en la app).</p>', [{ t: 'Entendido', v: true }]); return VISTAS.usuarios() } try { await fb.updateDoc(fb.doc(fb.db, 'usuarios', u.id), { rol: s.value }); u.rol = s.value; G('historial', { id: nid(), f: new Date().toISOString(), por: usuario.nombre, que: `Rol de ${u.nombre}: ${NOMROL[s.value]}` }); toast('Rol actualizado') } catch (e) { fallo(e); VISTAS.usuarios() } });
};
VISTAS.club = function () {
  const adm = esAdmin(); const f = [['nombre', 'Nombre'], ['cif', 'CIF'], ['dir', 'Dirección'], ['cp', 'Código postal y ciudad'], ['tel', 'Teléfono'], ['email', 'Correo electrónico']];
  V(`<div class="card"><h2>Datos del club ${adm ? '' : '<span class="chip mal">Solo lectura</span>'}</h2><p class="aviso" style="margin-top:0">Salen en la cabecera de las memorias e informes. El logo es el archivo logo.png de GitHub.</p>
  <div class="g2">${f.map(([k, t]) => `<div><label for="club_${k}">${t}</label><input id="club_${k}" value="${esc(CLUB[k])}" ${adm ? '' : 'disabled'}></div>`).join('')}</div>${adm ? '<div class="botones"><button class="btn" id="bClub">Guardar</button></div>' : ''}</div>`);
  if ($('bClub')) $('bClub').onclick = async () => { f.forEach(([k]) => CLUB[k] = $('club_' + k).value.trim()); await guardarCfg('Datos del club'); toast('Datos del club guardados') };
};
let socEd = null, tCfgCuo = TACT;
VISTAS.socios = function () {
  const adm = esAdmin(), dis = adm ? '' : 'disabled', p = socEd || {}; const c = cfgCuota(tCfgCuo); const ms = MESES_T(tCfgCuo);
  V(`<div class="card"><h2>Cuotas ${adm ? '' : '<span class="chip mal">Solo lectura</span>'}</h2>
  <label for="tcc">Temporada</label><select id="tcc" style="width:auto">${tempsLista().map(t => opt(t, t, t === tCfgCuo)).join('')}</select>
  <div class="g2"><div><label for="cuN">Cuota normal (€/mes)</label><input id="cuN" type="number" step="0.01" value="${c.normal}" ${dis}></div><div><label for="cuM">Cuota de mantenimiento (€/mes)</label><input id="cuM" type="number" step="0.01" value="${c.mant}" ${dis}></div></div>
  <label>Tipo de cuota de cada mes</label><div class="g3">${ms.map(ym => { const m = ym.slice(5, 7); return `<div><label style="margin:4px 0">${nomMes(ym)}</label><select data-mc="${m}" ${dis}>${[['normal', 'Normal'], ['mant', 'Mantenimiento'], ['no', 'No se cobra']].map(([v, t]) => opt(v, t, c.meses[m] === v)).join('')}</select></div>` }).join('')}</div>
  <p class="aviso">Si cambias el importe, los meses ya marcados como pagados conservan lo que se cobró.</p>${adm ? '<div class="botones"><button class="btn" id="bCuo">Guardar cuotas</button></div>' : ''}</div>
  <div class="card"><h2>${p.id ? 'Editar persona' : 'Nueva persona'}</h2>${adm ? `<label for="sN">Nombre y apellidos</label><input id="sN" value="${esc(p.n)}">
  <div class="g3"><div><label for="sS">Sexo</label><select id="sS">${opt('F', 'Femenino', p.sx === 'F')}${opt('M', 'Masculino', p.sx === 'M')}</select></div><div><label for="sF">Función</label><select id="sF">${['Jugador/a', 'Técnico/a', 'Delegado/a'].map(x => opt(x, x, x === p.fun)).join('')}</select></div><div><label for="sL">Licencia</label><select id="sL">${opt('1', 'Sí', p.lic !== false)}${opt('0', 'No', p.lic === false)}</select></div>
  <div><label for="sA">Alta</label><input id="sA" type="date" value="${p.alta || ''}"></div><div><label for="sB">Baja</label><input id="sB" type="date" value="${p.baja || ''}"></div><div><label for="sE">Correo</label><input id="sE" type="email" value="${esc(p.email)}"></div></div>
  <h3 style="margin:14px 0 4px">🚑 Seguro y licencia</h3><div class="g2"><div><label for="sDni">DNI / NIE</label><input id="sDni" value="${esc(p.dni || '')}" autocapitalize="characters" placeholder="12345678Z"></div><div><label for="sNl">Nº de licencia</label><input id="sNl" value="${esc(p.nlic || '')}"></div>
  <div><label for="sTj">Tipo de tarjeta federativa</label><select id="sTj">${opt('', '— Sin indicar —')}${TARJ.map(x => opt(x[0], x[1], x[0] === p.tarj)).join('')}</select></div><div><label for="sNs">Nº de seguro propio (opcional)</label><input id="sNs" value="${esc(p.nseg || '')}" placeholder="Vacío: póliza según la tarjeta"></div></div>
  <p class="aviso" id="sPol">Nº de póliza: <b>${esc(polizaDe(p) || '—')}</b> · sale automáticamente en Seguro / Accidente.</p>
  <div class="chk" style="margin-top:10px"><label><input type="checkbox" id="sSo" ${p.socio !== false ? 'checked' : ''}>Paga cuota (socio/a)</label><label><input type="checkbox" id="sJu" ${p.juega !== false ? 'checked' : ''}>Juega (sale en las memorias)</label><label><input type="checkbox" id="sTe" ${!p.id || (p.temps || []).includes(TACT) ? 'checked' : ''}>En la plantilla ${TACT}</label></div>
  <div class="botones">${p.id ? '<button class="btn rojo" id="bSDel">Borrar</button><button class="btn sec" id="bSCan">Cancelar</button>' : ''}<button class="btn" id="bSG">Guardar</button></div>` : '<p class="aviso">Solo los administradores dan de alta personas.</p>'}</div>
  <div class="card"><h2>Integrantes del club (${PERS.length})</h2>${PERS.sort((a, b) => a.n.localeCompare(b.n, 'es')).map(x => `<div class="item ${adm ? 'click' : ''}" data-se="${x.id}"><div class="l1"><span>${esc(x.n)}</span><span>${x.socio !== false ? '<span class="chip inf">Socio/a</span>' : ''} ${x.baja ? '<span class="chip mal">Baja</span>' : ''}</span></div><div class="l2">${esc(x.fun)} · ${x.sx === 'F' ? 'Femenino' : 'Masculino'}${x.lic !== false ? ' · licencia' : ''}${x.juega === false ? ' · no juega' : ''}${x.alta ? ' · alta ' + fF(x.alta) : ''}${x.baja ? ' · baja ' + fF(x.baja) : ''}</div><div class="l2">🔗 ${usrDe(x.uid) ? `Usuario: ${esc(usrDe(x.uid).email || usrDe(x.uid).nombre)}` : '<span style="color:var(--gris)">Sin usuario de la app</span>'}</div><div class="l2">🚑 ${x.dni && x.nlic && polizaDe(x) ? `<span class="chip ok">Seguro completo</span> DNI ${esc(x.dni)} · Lic. ${esc(x.nlic)} · Póliza ${esc(polizaDe(x))}` : `<span class="chip pend">Faltan datos del seguro</span>${adm ? '' : ' · toca para completarlos'}`}</div></div>`).join('') || '<p class="aviso">Sin personas.</p>'}</div>`);
  if (!adm) document.querySelectorAll('.item[data-se]').forEach(x => { x.classList.add('click'); x.onclick = () => { segEd = PERS.find(p => p.id === x.dataset.se); zona = 'seguro'; vista = 'segdatos'; pintar(); window.scrollTo(0, 0) } });
  if ($('sTj')) { const pol = () => { $('sPol').innerHTML = `Nº de póliza: <b>${esc(polizaDe({ tarj: $('sTj').value, nseg: $('sNs').value.trim() }) || '—')}</b> · sale automáticamente en Seguro / Accidente.` }; $('sTj').onchange = pol; $('sNs').oninput = pol }
  $('tcc').onchange = () => { tCfgCuo = $('tcc').value; VISTAS.socios() };
  if ($('bCuo')) $('bCuo').onclick = async () => { c.normal = +$('cuN').value || 0; c.mant = +$('cuM').value || 0; document.querySelectorAll('[data-mc]').forEach(s => c.meses[s.dataset.mc] = s.value); await guardarCfg(`Cuotas ${tCfgCuo}: normal ${c.normal} €, mantenimiento ${c.mant} €`); toast('Cuotas guardadas') };
  document.querySelectorAll('.item.click[data-se]').forEach(x => x.onclick = () => { socEd = PERS.find(p => p.id === x.dataset.se); VISTAS.socios(); $('sN')?.closest('.card').scrollIntoView({ behavior: 'smooth', block: 'start' }) });
  if ($('bSCan')) $('bSCan').onclick = () => { socEd = null; VISTAS.socios() };
  if ($('bSDel')) $('bSDel').onclick = async () => { const usado = ACT.some(a => [...(a.mem?.equipos || []).flatMap(e => e.jug), ...(a.mem?.asis || []), ...(a.mem?.staff || [])].includes(p.id)); if (!await confirmar(`¿Borrar a ${esc(p.n)}?`, 'Borrar', 'Cancelar', 'rojo')) return; if (!await confirmar(usado ? 'Esta persona aparece en memorias de actividades y dejará de salir en ellas. Si solo ha dejado el club, mejor ponle fecha de baja. ¿Borrar igualmente?' : 'Segunda confirmación: se borrará también su historial de cuotas.', 'Borrar definitivamente', 'Cancelar', 'rojo')) return; await borrar('personas', p.id).catch(fallo); PERS.splice(PERS.indexOf(p), 1); socEd = null; VISTAS.socios() };
  if ($('bSG')) $('bSG').onclick = async () => { const n = $('sN').value.trim(); if (!n) return toast('Escribe el nombre'); let temps = p.temps || []; temps = $('sTe').checked ? [...new Set([...temps, TACT])] : temps.filter(t => t !== TACT);
    const o = { ...(p.id ? p : { id: nid() }), n, sx: $('sS').value, fun: $('sF').value, lic: $('sL').value === '1', alta: $('sA').value, baja: $('sB').value, email: $('sE').value.trim(), socio: $('sSo').checked, juega: $('sJu').checked, temps, dni: $('sDni').value.trim().toUpperCase().replace(/[\s-]/g, ''), nlic: $('sNl').value.trim(), tarj: $('sTj').value, nseg: $('sNs').value.trim() };
    if (o.dni && !/^[0-9XYZ]\d{7}[A-Z]$/.test(o.dni) && !await confirmar(`«${esc(o.dni)}» no parece un DNI/NIE español. ¿Guardar igualmente?`)) return;
    try { await guardar('personas', o); const k = PERS.findIndex(x => x.id === o.id); if (k >= 0) PERS[k] = o; else PERS.push(o); toast('Guardado'); socEd = null; VISTAS.socios() } catch (e) { fallo(e) } };
};
VISTAS.cgestion = async function () {
  const adm = esAdmin();
  const listaCfg = (k, arr) => `<div class="lista-cfg">${arr.map((v, i) => `<span>${esc(typeof v === 'object' ? v.n : v)}${typeof v === 'object' && !v.activo ? ' (desactivado)' : ''}${adm ? `<button data-k="${k}" data-i="${i}" aria-label="Quitar">✕</button>` : ''}</span>`).join('')}${adm ? `<span><input data-add="${k}" placeholder="Añadir y pulsar Intro" style="border:0;background:none;padding:4px;width:170px;font-size:14px" aria-label="Añadir"></span>` : ''}</div>`;
  let hist = []; if (!DEMO) { try { hist = (await lista('historial')).sort((a, b) => b.f.localeCompare(a.f)).slice(0, 30) } catch { } }
  V(`<div class="card"><h2>Tarjetas y cuentas guardadas</h2>${MED.map(m => `<div class="item"><div class="l1"><span>${esc(m.tipo)} ···${esc(m.u4)}</span><span>${esc(m.tit)} ${adm ? `<button class="btn sec peq" data-qm="${m.id}">Quitar</button>` : ''}</span></div></div>`).join('') || '<p class="aviso">Ninguna. Se añaden desde el formulario de registro.</p>'}<p class="aviso">Solo se guardan los 4 últimos dígitos.</p></div>
  <div class="card"><h2>Configuración de Gestión ${adm ? '' : '<span class="chip mal">Solo lectura</span>'}</h2><p class="aviso" style="margin-top:0">Un concepto en uso no se borra: se desactiva (deja de salir en el formulario, pero los registros antiguos siguen igual).</p>
  <h3>Conceptos de gasto</h3>${listaCfg('gasto', CFG.gasto)}<h3>Conceptos de ingreso</h3>${listaCfg('ingreso', CFG.ingreso)}<h3>Orígenes de los ingresos</h3><p class="aviso" style="margin:0 0 4px">Quién paga: es lo que se elige en «Origen del ingreso» al registrar un ingreso.</p>${listaCfg('origenes', CFG.origenes)}<h3>Justificantes</h3>${listaCfg('justificantes', CFG.justificantes)}<h3>Categorías de actividad</h3>${listaCfg('categorias', CFG.categorias)}<h3>Monedas habituales</h3>${listaCfg('monedas', CFG.monedas)}
  <h3>Correspondencia de los gastos con cada institución</h3><div class="scroll"><table><tr><th>Concepto</th><th>PMD</th><th>Kirolgi</th><th>Gobierno Vasco</th><th>Resumen detallado</th></tr>${CFG.gasto.map((c, i) => `<tr><td>${esc(c.n)}</td>${['pmd', 'kir', 'gv', 'res'].map(k => { const ops = k === 'pmd' ? [...PMD_G, NI] : k === 'kir' ? [...KIR_G.map(x => x[0]), NI] : k === 'gv' ? [...GV_G, NI] : RES_C; return `<td><select data-map="g|${i}|${k}" ${adm ? '' : 'disabled'}>${ops.map(o => opt(o, o, o === c[k])).join('')}</select></td>` }).join('')}</tr>`).join('')}</table></div>
  <h3>Correspondencia de los ingresos</h3><div class="scroll"><table><tr><th>Concepto</th><th>PMD</th><th>Kirolgi</th><th>Gobierno Vasco</th></tr>${CFG.ingreso.map((c, i) => `<tr><td>${esc(c.n)}</td>${['pmd', 'kir', 'gv'].map(k => { const ops = [...(k === 'pmd' ? PMD_I : k === 'kir' ? KIR_I.map(x => x[0]) : ['Aportación de la entidad solicitante', 'Aportaciones de entes públicos', 'Aportaciones de entidades privadas', 'Otros ingresos']), NI]; return `<td><select data-map="i|${i}|${k}" ${adm ? '' : 'disabled'}>${ops.map(o => opt(o, o, o === c[k])).join('')}</select></td>` }).join('')}</tr>`).join('')}</table></div>
  <h3>Conciliación</h3><div class="g2"><div><label for="cfD">Margen de días</label><input id="cfD" type="number" value="${CFG.conc.dias}" ${adm ? '' : 'disabled'}></div><div><label for="cfT">Tolerancia (€)</label><input id="cfT" type="number" step="0.01" value="${CFG.conc.tol}" ${adm ? '' : 'disabled'}></div></div>
  <p class="aviso">Periodos: temporada del club 1 agosto – 31 julio · PMD 1 septiembre – 31 agosto · Gobierno Vasco año natural · cierre automático de temporadas anteriores a la anterior.</p></div>
  <div class="card"><h2>Historial de cambios</h2>${hist.map(h => `<div class="item"><div class="l2">${new Date(h.f).toLocaleString('es-ES')} · ${esc(h.por)} · ${esc(h.que)}</div></div>`).join('') || '<p class="aviso">Sin cambios registrados.</p>'}</div>`);
  if (!adm) return;
  document.querySelectorAll('[data-qm]').forEach(b => b.onclick = async () => { if (!await confirmar('¿Quitar esta tarjeta/cuenta de la lista? Los registros ya hechos no cambian.', 'Quitar')) return; await borrar('mediosPago', b.dataset.qm).catch(fallo); MED = MED.filter(m => m.id !== b.dataset.qm); VISTAS.cgestion() });
  document.querySelectorAll('select[data-map]').forEach(s => s.onchange = () => { const [t, i, k] = s.dataset.map.split('|'); const c = (t === 'g' ? CFG.gasto : CFG.ingreso)[+i]; c[k] = s.value; guardarCfg(`«${c.n}» → ${s.value} (${k.toUpperCase()})`); toast('Correspondencia guardada') });
  document.querySelectorAll('button[data-k]').forEach(b => b.onclick = async () => { const a = CFG[b.dataset.k], v = a[+b.dataset.i]; if (typeof v === 'object') { if (REG.some(r => r.conc === v.n)) { v.activo = !v.activo; toast(v.activo ? 'Reactivado' : 'En uso: se desactiva, no se borra') } else a.splice(+b.dataset.i, 1); await guardarCfg(`Lista ${b.dataset.k}: ${v.n}`) } else { a.splice(+b.dataset.i, 1); await guardarCfg(`Quitado de ${b.dataset.k}: ${v}`) } VISTAS.cgestion() });
  document.querySelectorAll('input[data-add]').forEach(x => x.onkeydown = async e => { if (e.key !== 'Enter' || !x.value.trim()) return; const k = x.dataset.add, v = x.value.trim(); if (k === 'gasto') CFG.gasto.push({ n: v, pmd: 'Otros gastos', kir: 'Otros gastos', gv: 'Otros gastos', res: 'Otros gastos', activo: true }); else if (k === 'ingreso') CFG.ingreso.push({ n: v, pmd: 'Otros ingresos', kir: 'Otros ingresos', gv: 'Otros ingresos', activo: true }); else { CFG[k].push(k === 'monedas' ? v.toUpperCase() : v); if (k !== 'monedas') CFG[k].sort((a, b) => a.localeCompare(b, 'es')) } await guardarCfg(`Añadido a ${k}: ${v}`); VISTAS.cgestion() });
  ['cfD', 'cfT'].forEach(i => $(i).onchange = () => { CFG.conc.dias = +$('cfD').value || 15; CFG.conc.tol = +$('cfT').value || 0.02; guardarCfg('Parámetros de conciliación'); toast('Guardado') });
};
VISTAS.cmemorias = function () {
  const adm = esAdmin(), C = CFG.mem, dis = adm ? '' : 'disabled';
  const secs = (o, k) => `<div class="chk">${Object.keys(o).map(x => `<label><input type="checkbox" data-sec="${k}" value="${esc(x)}" ${o[x] ? 'checked' : ''} ${dis}>${esc(x)}</label>`).join('')}</div>`;
  V(`<div class="card"><h2>Ajustes de memorias ${adm ? '' : '<span class="chip mal">Solo lectura</span>'}</h2>
  <div class="g2"><div><label for="tD">Título memoria deportiva</label><input id="tD" value="${esc(C.titD)}" ${dis}></div><div><label for="tE">Título memoria económica</label><input id="tE" value="${esc(C.titE)}" ${dis}></div></div><p class="aviso">{periodo} se sustituye por la temporada o el año elegido.</p>
  <h3>Secciones de la memoria deportiva</h3>${secs(C.secD, 'secD')}<h3>Secciones de la memoria económica</h3>${secs(C.secE, 'secE')}
  <h3>Agradecimientos</h3>${C.agr.map((x, i) => `<div class="item" style="display:flex;justify-content:space-between;gap:8px"><span>${esc(x)}</span>${adm ? `<button class="btn sec peq" data-agr="${i}" aria-label="Quitar">✕</button>` : ''}</div>`).join('')}
  ${adm ? '<div style="display:flex;gap:8px"><input id="nAgr" placeholder="Añadir entidad…"><button class="btn sec" id="bAgr">Añadir</button></div><div class="botones"><button class="btn" id="bCM">Guardar</button></div>' : ''}
  <p class="aviso">Cada actividad necesita al menos 1 foto (máximo 4) para darse por completada.</p></div>`);
  if (!adm) return;
  document.querySelectorAll('[data-sec]').forEach(c => c.onchange = () => { C[c.dataset.sec][c.value] = c.checked });
  document.querySelectorAll('[data-agr]').forEach(b => b.onclick = () => { C.agr.splice(+b.dataset.agr, 1); VISTAS.cmemorias() });
  $('bAgr').onclick = () => { const v = $('nAgr').value.trim(); if (v) { C.agr.push(v); VISTAS.cmemorias() } };
  $('bCM').onclick = async () => { C.titD = $('tD').value; C.titE = $('tE').value; await guardarCfg('Ajustes de memorias'); toast('Ajustes de memorias guardados') };
};

// ===== arranque =====
iniciar().catch(e => { $('carga').textContent = 'No se pudo iniciar la app: ' + e.message });
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
// ============================================================
//  SEGURO / ACCIDENTE · datos del seguro de cada integrante y protocolo
// ============================================================
const TARJ = [['L', 'L · Competición', 'comp'], ['H', 'H · Entrenadores', 'comp'], ['V', 'V · Árbitros, jueces y cronometradores', 'comp'], ['A3', 'A3 · Ocio (Europa)', 'ocio'], ['TMA', 'TMA · Mixta 1', 'ocio'], ['TM1', 'TM1 · Mixta 1', 'ocio'], ['TM2', 'TM2 · Mixta 2 (Mundo)', 'ocio'], ['E1', 'E1 · Escolar', 'ocio']];
const SEG_DEF = () => ({ comp: '55687944', compVig: '1/07 – 30/06', ocio: '55667863', ocioVig: '1/10 – 30/09', tel: '900 404 444', telExt: '+34 914 522 915', email: 'allianzaccidentes.autorizaciones@hna.es', emailExt: 'sergio.remon@bmsgroup.com', doc: null });
const SEG = () => ({ ...SEG_DEF(), ...(CFG.seguro || {}) });
const polizaTipo = p => TARJ.find(t => t[0] === p?.tarj)?.[2] || '';
const polizaDe = p => p?.nseg || (polizaTipo(p) ? SEG()[polizaTipo(p)] : '');
let segEd = null, segQ = '';
const yoPers = () => persDeUid(usuario?.uid) || PERS.find(p => p.email && p.email.toLowerCase() === (usuario?.email || '').toLowerCase()) || PERS.find(p => p.id === (() => { try { return localStorage.getItem('tb_yo') } catch (e) { return null } })());
const telHref = t => 'tel:' + t.replace(/[^\d+]/g, '');
function verFolleto() { const d = SEG().doc; if (d?.fotoId) visor({ reg: { id: 'seguro', fotoId: d.fotoId, esPdf: true, fotoUrl: d.url || '' } }, 'Folleto del seguro de accidentes'); else visor({ pdfUrl: 'seguro.pdf' }, 'Folleto del seguro de accidentes') }

VISTAS.accidente = function () {
  const S = SEG(), yo = yoPers(), t = TARJ.find(x => x[0] === yo?.tarj);
  V(`<div class="card" style="border-left:6px solid var(--rojo)"><h2 style="margin-top:0">🚑 En caso de accidente</h2>
  <p style="margin:0 0 10px"><b>Antes de ir al médico, llama a la aseguradora</b> (Allianz) para abrir el expediente.</p>
  <a class="btn rojo" href="${telHref(S.tel)}" style="display:block;text-align:center;font-size:20px;padding:14px;text-decoration:none">📞 España · ${esc(S.tel)}</a>
  <a class="btn" href="${telHref(S.telExt)}" style="display:block;text-align:center;font-size:18px;padding:12px;margin-top:8px;text-decoration:none">🌍 Extranjero · ${esc(S.telExt)}</a></div>
  <div class="card"><h3 style="margin-top:0">Tus datos para la llamada</h3>
  ${yo ? `<div class="segficha"><div><small>Nombre</small><b>${esc(yo.n)}</b></div><div><small>DNI</small><b>${esc(yo.dni || '—')}</b></div><div><small>Nº de licencia</small><b>${esc(yo.nlic || '—')}</b></div><div><small>Tarjeta</small><b>${esc(t ? t[1] : '—')}</b></div><div style="grid-column:1/-1"><small>Nº de póliza</small><b style="font-size:22px">${esc(polizaDe(yo) || '—')}</b>${t && !yo.nseg ? `<small>Póliza de ${t[2] === 'comp' ? 'competición' : 'ocio'} · vigencia ${esc(S[t[2] + 'Vig'])}</small>` : ''}</div></div>
  ${!yo.dni || !yo.nlic || !polizaDe(yo) ? '<p class="aviso" style="color:var(--rojo)">Faltan datos del seguro. <button class="btn peq" id="bCompl">Completar mis datos</button></p>' : ''}<p class="aviso">¿No eres tú? <a href="#" id="bYo">Cambiar</a></p>`
    : `<label for="sYo">¿Quién eres?</label><select id="sYo">${opt('', '— Elige tu nombre —')}${[...PERS].sort((a, b) => a.n.localeCompare(b.n, 'es')).map(p => opt(p.id, p.n)).join('')}</select><p class="aviso">Se recuerda en este móvil.</p>`}</div>
  <div class="card"><h3 style="margin-top:0">Accidente en España</h3><ol class="segpasos">
  <li>Llama al <b>${esc(S.tel)}</b>: comunica el accidente y da tus datos y los del accidente.</li>
  <li>Apunta el <b>nº de expediente</b> que te den.</li>
  <li>Indica el <b>nº de póliza correcto</b> (competición u ocio).</li>
  <li>Ve al <b>centro médico concertado</b> que te indiquen. Para seguir con el tratamiento, pide siempre autorización: ${esc(S.tel)} o <a href="mailto:${esc(S.email)}">${esc(S.email)}</a> (asunto: nº de expediente).</li>
  <li>El parte de accidentes que te facilite la federación debe llegar con el nº de expediente.</li></ol>
  <h3>Accidente en el extranjero</h3><ol class="segpasos"><li>Llama al <b>${esc(S.telExt)}</b>.</li><li>Acude al centro médico que te indiquen.</li><li>Guarda <b>todas las facturas</b> y la documentación médica: Allianz hace el <b>reembolso</b>.</li><li>Reembolso a través de BMS: <a href="mailto:${esc(S.emailExt)}">${esc(S.emailExt)}</a>. Necesitarás: parte de accidentes firmado y sellado, facturas, justificantes de pago, informes médicos, prescripciones, DNI, certificado de titularidad bancaria y copia de la licencia.</li></ol>
  <button class="btn sec" id="bFol" style="width:100%;margin-top:8px">📄 Ver el folleto completo del seguro</button></div>`);
  if ($('sYo')) $('sYo').onchange = e => { try { localStorage.setItem('tb_yo', e.target.value) } catch (er) { } VISTAS.accidente() };
  if ($('bYo')) $('bYo').onclick = e => { e.preventDefault(); try { localStorage.removeItem('tb_yo') } catch (er) { } const y = yoPers(); if (y && y.email) return toast('Tu ficha está unida a tu correo: cámbialo en Ajustes › Integrantes y cuotas'); VISTAS.accidente() };
  $('bFol').onclick = verFolleto;
  if ($('bCompl')) $('bCompl').onclick = () => { segEd = yo; vista = 'segdatos'; pintar(); window.scrollTo(0, 0) };
};

VISTAS.segdatos = function () {
  const S = SEG(), adm = esAdmin(), L = [...PERS].filter(p => !segQ || nT(p.n + ' ' + (p.dni || '') + ' ' + (p.nlic || '')).includes(nT(segQ))).sort((a, b) => a.n.localeCompare(b.n, 'es'));
  const p = segEd, t = TARJ.find(x => x[0] === p?.tarj);
  V(`${p ? `<div class="card" id="segForm"><h2 style="margin-top:0">${esc(p.n)}</h2><div class="g2">
  <div><label for="gD">DNI</label><input id="gD" value="${esc(p.dni || '')}" autocapitalize="characters" placeholder="12345678Z"></div>
  <div><label for="gL">Nº de licencia</label><input id="gL" value="${esc(p.nlic || '')}"></div>
  <div><label for="gT">Tipo de tarjeta federativa</label><select id="gT">${opt('', '— Sin indicar —')}${TARJ.map(x => opt(x[0], x[1], x[0] === p.tarj)).join('')}</select></div>
  <div><label for="gS">Nº de seguro propio (opcional)</label><input id="gS" value="${esc(p.nseg || '')}" placeholder="Si se deja vacío: póliza según la tarjeta"></div></div>
  <p class="aviso" id="gPol">Nº de póliza: <b>${esc(polizaDe(p) || '—')}</b></p>
  <div class="botones"><button class="btn sec" id="gCan">Cancelar</button><button class="btn" id="gOk">Guardar</button></div></div>` : ''}
  <div class="card"><h2 style="margin-top:0">Datos del seguro (${PERS.length})</h2><p class="aviso" style="margin-top:0">Toca una persona para completar su DNI, licencia y tarjeta. El nº de póliza sale solo según la tarjeta. ${esAdmin() ? 'También se rellenan en Ajustes › Integrantes y cuotas.' : ''}</p>
  <input id="gQ" value="${esc(segQ)}" placeholder="Buscar por nombre, DNI o licencia" style="margin-bottom:8px">
  ${L.map(x => { const tt = TARJ.find(y => y[0] === x.tarj), falta = !x.dni || !x.nlic || !polizaDe(x); return `<div class="item click" data-sg="${x.id}" style="border-left:5px solid ${falta ? 'var(--naranja,#e66a00)' : 'var(--verde)'}"><div class="l1"><span>${esc(x.n)}</span>${falta ? '<span class="chip pend">Faltan datos</span>' : '<span class="chip ok">Completo</span>'}</div><div class="l2">DNI ${esc(x.dni || '—')} · Licencia ${esc(x.nlic || '—')}${tt ? ' · ' + esc(tt[0]) : ''} · Póliza ${esc(polizaDe(x) || '—')}</div></div>` }).join('') || '<p class="aviso">Sin personas. Los administradores las dan de alta en Ajustes › Integrantes y cuotas.</p>'}</div>
  ${adm ? `<div class="card"><h2 style="margin-top:0">Pólizas y folleto (administradores)</h2><div class="g2">
  <div><label for="pC">Póliza competición (L, H, V)</label><input id="pC" value="${esc(S.comp)}"></div><div><label for="pCv">Vigencia</label><input id="pCv" value="${esc(S.compVig)}"></div>
  <div><label for="pO">Póliza ocio (A3, TMA, TM1, TM2, E1)</label><input id="pO" value="${esc(S.ocio)}"></div><div><label for="pOv">Vigencia</label><input id="pOv" value="${esc(S.ocioVig)}"></div>
  <div><label for="pT">Teléfono España</label><input id="pT" value="${esc(S.tel)}"></div><div><label for="pTe">Teléfono extranjero</label><input id="pTe" value="${esc(S.telExt)}"></div>
  <div><label for="pE">Correo autorizaciones</label><input id="pE" value="${esc(S.email)}"></div><div><label for="pEe">Correo reembolsos (extranjero)</label><input id="pEe" value="${esc(S.emailExt)}"></div></div>
  <p class="aviso">Folleto actual: ${S.doc?.fotoId ? `subido el ${fF((S.doc.en || '').slice(0, 10))} (${esc(S.doc.nombre || 'PDF')})` : 'el que viene con la app'}. <a href="#" id="pVer">Ver</a></p>
  <div class="botones"><label class="btn sec" style="margin:0">📁 Subir folleto nuevo (PDF)<input type="file" id="pDoc" accept="application/pdf,.pdf" class="oculto"></label><button class="btn" id="pOk">Guardar pólizas</button></div></div>` : ''}`);
  $('gQ').oninput = e => { segQ = e.target.value; clearTimeout(window._q); window._q = setTimeout(() => { VISTAS.segdatos(); const q = $('gQ'); q.focus(); q.setSelectionRange(q.value.length, q.value.length) }, 350) };
  document.querySelectorAll('[data-sg]').forEach(x => x.onclick = () => { segEd = PERS.find(p => p.id === x.dataset.sg); VISTAS.segdatos(); window.scrollTo(0, 0) });
  if (p) {
    const pol = () => { $('gPol').innerHTML = `Nº de póliza: <b>${esc(polizaDe({ tarj: $('gT').value, nseg: $('gS').value.trim() }) || '—')}</b>` }; $('gT').onchange = pol; $('gS').oninput = pol;
    $('gCan').onclick = () => { segEd = null; VISTAS.segdatos() };
    $('gOk').onclick = async () => {
      const dni = $('gD').value.trim().toUpperCase().replace(/[\s-]/g, ''), o = { ...p, dni, nlic: $('gL').value.trim(), tarj: $('gT').value, nseg: $('gS').value.trim() };
      if (dni && !/^[0-9XYZ]\d{7}[A-Z]$/.test(dni) && !await confirmar(`«${esc(dni)}» no parece un DNI/NIE español. ¿Guardar igualmente?`)) return;
      try { await guardar('personas', o); Object.assign(p, o); toast('Datos del seguro guardados'); segEd = null; VISTAS.segdatos() } catch (e) { fallo(e) }
    };
  }
  if (adm) {
    $('pVer').onclick = e => { e.preventDefault(); verFolleto() };
    $('pOk').onclick = async () => { CFG.seguro = { ...SEG(), comp: $('pC').value.trim(), compVig: $('pCv').value.trim(), ocio: $('pO').value.trim(), ocioVig: $('pOv').value.trim(), tel: $('pT').value.trim(), telExt: $('pTe').value.trim(), email: $('pE').value.trim(), emailExt: $('pEe').value.trim() }; try { await guardarCfg('Datos de las pólizas del seguro'); toast('Pólizas guardadas'); VISTAS.segdatos() } catch (e) { fallo(e) } };
    $('pDoc').onchange = async e => { const f = e.target.files[0]; if (!f) return; if (!esPDF(f)) return toast('Tiene que ser un PDF'); if (f.size > 15e6) return toast('PDF demasiado grande (máx. 15 MB)');
      try { toast('Subiendo el folleto…'); const r = await script({ accion: 'guardarFoto', carpeta: 'Seguro', imagen: await aB64(f), mime: 'application/pdf', nombre: `Folleto_seguro_${HOY}.pdf` }); CFG.seguro = { ...SEG(), doc: { fotoId: r.fotoId, url: r.fotoUrl, nombre: f.name, en: new Date().toISOString() } }; await guardarCfg('Folleto del seguro actualizado'); toast('Folleto actualizado'); VISTAS.segdatos() } catch (er) { toast('No se pudo subir: ' + er.message) } };
  }
};
document.head.insertAdjacentHTML('beforeend', '<style>.segficha{display:grid;grid-template-columns:1fr 1fr;gap:8px}.segficha div{background:var(--tenue,#e7eef9);border-radius:10px;padding:8px 10px}.segficha small{display:block;color:var(--gris,#5f6b7a);font-size:12px}.segficha b{font-size:16px;word-break:break-word}.segpasos{padding-left:20px;margin:6px 0}.segpasos li{margin:5px 0}</style>');
// ============================================================
//  PROVEEDORES · se guardan solos al registrar; autocompletar, buscar y unir
// ============================================================
const ixProv = () => { if (_ixP) return _ixP; const c = new Map(), n = new Map(); PROV.forEach(p => { if (p.cif) c.set(nCif(p.cif), p); [p.n, p.marca, ...(p.alias || [])].filter(Boolean).forEach(x => { if (!n.has(nP(x))) n.set(nP(x), p) }) }); return _ixP = { c, n } };
const provDe = r => { const I = ixProv(); return (r.cif && I.c.get(nCif(r.cif))) || I.n.get(nP(r.prov)) || I.n.get(nP(r.marca)) || null };
const regsDeProv = p => REG.filter(r => provDe(r)?.id === p.id);
// guarda o actualiza el proveedor de un registro (sin esperar: si falla, no molesta)
async function registrarProv(r, sinGuardar) {
  if (!r.prov && !r.marca) return null; if (esAdel(r) || esDev(r)) return null;
  let p = provDe(r), cambio = false;
  if (!p) { p = { id: 'p_' + (nCif(r.cif) || nP(r.prov || r.marca).replace(/ /g, '_').slice(0, 60) || nid()), n: (r.prov || r.marca).trim(), marca: r.marca || '', cif: nCif(r.cif), conc: r.conc, mov: r.mov, alias: [], en: new Date().toISOString(), por: { uid: usuario.uid, nombre: usuario.nombre } }; PROV.push(p); cambio = true }
  else {
    if (!p.cif && r.cif) { p.cif = nCif(r.cif); cambio = true }
    if (!p.marca && r.marca) { p.marca = r.marca; cambio = true }
    const otros = [r.prov, r.marca].filter(x => x && nP(x) !== nP(p.n) && nP(x) !== nP(p.marca) && !(p.alias || []).some(a => nP(a) === nP(x)));
    if (otros.length) { p.alias = [...(p.alias || []), ...otros].slice(-20); cambio = true }
    if (r.conc && p.conc !== r.conc) { p.conc = r.conc; p.mov = r.mov; cambio = true }
  }
  _ixP = null; if (cambio && !sinGuardar) guardar('proveedores', p).catch(() => { });
  return p;
}
// la primera vez recoge los proveedores de todos los registros que ya existen
async function sincProv() {
  if (!puedeInterna()) return; const nuevos = new Set();
  [...REG].sort((a, b) => a.f.localeCompare(b.f)).forEach(r => { const antes = PROV.length, p = registrarProv(r, true); if (PROV.length > antes) nuevos.add(PROV.at(-1)) });
  for (const p of nuevos) await guardar('proveedores', p).catch(() => { });
}
// autocompletar en el formulario
function autoProv() {
  const inp = $('cProv'); if (!inp) return;
  inp.setAttribute('autocomplete', 'off'); inp.insertAdjacentHTML('afterend', '<div id="provSug" class="provsug oculto" role="listbox"></div>');
  const caja = $('provSug'), cierra = () => caja.classList.add('oculto');
  const elegir = p => { inp.value = p.n; if (p.marca) $('cMarca').value = p.marca; if (p.cif) $('cCif').value = p.cif; const sel = $('cConc'); if (p.conc && sel && [...sel.options].some(o => o.value === p.conc) && !editando?.id) { sel.value = p.conc; sel.dispatchEvent(new Event('change')) } cierra(); toast('Datos del proveedor rellenados') };
  inp.addEventListener('input', () => {
    const q = nP(inp.value); if (q.length < 2) return cierra();
    const L = PROV.map(p => ({ p, s: [p.n, p.marca, p.cif, ...(p.alias || [])].map(nP).some(x => x.startsWith(q)) ? 2 : [p.n, p.marca, p.cif, ...(p.alias || [])].map(nP).some(x => (' ' + x).includes(' ' + q)) ? 1 : 0 })).filter(x => x.s).sort((a, b) => b.s - a.s || a.p.n.localeCompare(b.p.n, 'es')).slice(0, 6);
    if (!L.length) return cierra();
    caja.innerHTML = L.map(({ p }) => `<button type="button" data-pv="${esc(p.id)}"><b>${esc(p.n)}</b><small>${[p.marca, p.cif, p.conc].filter(Boolean).map(esc).join(' · ')}</small></button>`).join(''); caja.classList.remove('oculto');
    caja.querySelectorAll('[data-pv]').forEach(b => b.onmousedown = b.ontouchstart = e => { e.preventDefault(); elegir(PROV.find(p => p.id === b.dataset.pv)) });
  });
  inp.addEventListener('blur', () => setTimeout(cierra, 150));
  $('cCif').addEventListener('change', () => { const p = ixProv().c.get(nCif($('cCif').value)); if (p && nP($('cProv').value) !== nP(p.n)) { $('cProv').value = p.n; if (p.marca && !$('cMarca').value) $('cMarca').value = p.marca; toast('Proveedor reconocido por el CIF: ' + p.n) } });
}
// tras «Leer con IA»: si el CIF ya se conoce, usar el nombre guardado
function normalizarProvIA() { const p = ixProv().c.get(nCif($('cCif')?.value)) || ixProv().n.get(nP($('cProv')?.value)); if (p) { $('cProv').value = p.n; if (p.marca && !$('cMarca').value) $('cMarca').value = p.marca; if (p.cif && !$('cCif').value) $('cCif').value = p.cif } }

let provQ = '', provEd = null;
VISTAS.proveedores = function () {
  const st = new Map(); REG.forEach(r => { const p = provDe(r); if (!p) return; const o = st.get(p.id) || { n: 0, g: 0, i: 0, u: '' }; o.n++; if (r.moneda === 'EUR') { if (r.mov === 'ingreso') o.i += r.total; else o.g += r.total } if (r.f > o.u) o.u = r.f; st.set(p.id, o) });
  const q = nP(provQ), L = PROV.filter(p => !q || [p.n, p.marca, p.cif, ...(p.alias || [])].some(x => nP(x).includes(q))).sort((a, b) => a.n.localeCompare(b.n, 'es'));
  const p = provEd, s = p ? st.get(p.id) || { n: 0, g: 0, i: 0, u: '' } : null;
  V(`${p ? `<div class="card" style="border-left:5px solid var(--azt)"><h2 style="margin-top:0">${esc(p.n)}</h2>
  <p class="aviso" style="margin-top:0">${s.n} registro${s.n === 1 ? '' : 's'} · gastos ${eur(r2(s.g))}${s.i ? ' · ingresos ' + eur(r2(s.i)) : ''}${s.u ? ' · último ' + fF(s.u) : ''}${p.alias?.length ? `<br>También escrito: ${p.alias.map(esc).join(', ')}` : ''}</p>
  <div class="g2"><div><label for="vN">Nombre (empresa)</label><input id="vN" value="${esc(p.n)}"></div><div><label for="vM">Nombre comercial / marca</label><input id="vM" value="${esc(p.marca || '')}"></div>
  <div><label for="vC">CIF / NIF</label><input id="vC" value="${esc(p.cif || '')}" style="text-transform:uppercase"></div><div><label for="vU">Unir con otro proveedor</label><select id="vU">${opt('', '— Es el mismo que… —')}${PROV.filter(x => x.id !== p.id).sort((a, b) => a.n.localeCompare(b.n, 'es')).map(x => opt(x.id, x.n + (x.cif ? ' · ' + x.cif : ''))).join('')}</select></div></div>
  <div class="botones"><button class="btn sec" id="vVer">Ver sus registros</button><button class="btn sec" id="vCan">Cerrar</button>${editable() ? '<button class="btn" id="vOk">Guardar</button>' : ''}</div></div>` : ''}
  <div class="card"><h2 style="margin-top:0">Proveedores (${PROV.length})</h2><p class="aviso" style="margin-top:0">Se guardan solos al registrar. Toca uno para ver sus registros, corregir su nombre o unirlo con otro que esté escrito distinto.</p>
  <input id="vQ" value="${esc(provQ)}" placeholder="Buscar por nombre, marca o CIF" style="margin-bottom:8px">
  ${L.map(x => { const o = st.get(x.id) || { n: 0, g: 0, u: '' }; return `<div class="item click" data-pe="${esc(x.id)}"><div class="l1"><span><b>${esc(x.n)}</b></span><span class="imp">${eur(r2(o.g))}</span></div><div class="l2">${[x.marca, x.cif, x.conc].filter(Boolean).map(esc).join(' · ')}${x.marca || x.cif || x.conc ? ' · ' : ''}${o.n} registro${o.n === 1 ? '' : 's'}${o.u ? ' · último ' + fF(o.u) : ''}</div></div>` }).join('') || '<p class="aviso">Sin proveedores todavía.</p>'}</div>`);
  $('vQ').oninput = e => { provQ = e.target.value; clearTimeout(window._q); window._q = setTimeout(() => { VISTAS.proveedores(); const i = $('vQ'); i.focus(); i.setSelectionRange(i.value.length, i.value.length) }, 300) };
  document.querySelectorAll('[data-pe]').forEach(x => x.onclick = () => { provEd = PROV.find(y => y.id === x.dataset.pe); VISTAS.proveedores(); window.scrollTo(0, 0) });
  if (!p) return;
  $('vCan').onclick = () => { provEd = null; VISTAS.proveedores() };
  $('vVer').onclick = () => { Object.keys(FR).forEach(k => FR[k] = ''); FR.prov = p.n; provEd = null; vista = 'registros'; pintar() };
  // corrige el nombre y el CIF en los registros de temporadas abiertas (las cerradas conservan el suyo y se reconocen por el alias)
  const renombrar = async (de, a) => { let n = 0; for (const r of REG.filter(r => provDe(r)?.id === de.id && abierta(tempDe(r.f)))) { const o = { ...r, prov: a.n, ...(a.cif ? { cif: a.cif } : {}), ...(a.marca && !r.marca ? { marca: a.marca } : {}) }; try { await guardar('registros', o); Object.assign(r, o); n++ } catch (e) { } } return n };
  if ($('vOk')) $('vOk').onclick = async () => {
    const dest = PROV.find(x => x.id === $('vU').value), nuevo = { n: $('vN').value.trim(), marca: $('vM').value.trim(), cif: nCif($('vC').value) };
    if (!nuevo.n) return toast('Escribe el nombre');
    if (dest) {
      if (!await confirmar(`¿Unir <b>${esc(p.n)}</b> con <b>${esc(dest.n)}</b>? Quedará solo «${esc(dest.n)}» y se guardará «${esc(p.n)}» como otra forma de escribirlo.`, 'Unir', 'Cancelar')) return;
      if (!await confirmar(`Segunda confirmación: ${s.n} registro${s.n === 1 ? '' : 's'} pasarán a «${esc(dest.n)}» (los de temporadas cerradas no se cambian, pero se reconocen igual). ¿Confirmas?`, 'Confirmar', 'Cancelar', 'rojo')) return;
      const viejo = { ...p }; dest.alias = [...new Set([...(dest.alias || []), p.n, p.marca, ...(p.alias || [])].filter(x => x && nP(x) !== nP(dest.n)))]; if (!dest.cif && p.cif) dest.cif = p.cif; if (!dest.marca && p.marca) dest.marca = p.marca;
      try { await guardar('proveedores', dest); await borrar('proveedores', p.id); PROV.splice(PROV.indexOf(p), 1); _ixP = null; const n = await renombrar({ ...viejo, id: dest.id }, dest); toast(`Unidos · ${n} registro${n === 1 ? '' : 's'} actualizados`); provEd = dest; VISTAS.proveedores() } catch (e) { fallo(e) }
      return;
    }
    const cambiaNom = nP(nuevo.n) !== nP(p.n);
    if (nuevo.cif && PROV.some(x => x.id !== p.id && x.cif === nuevo.cif)) return toast('Ese CIF ya lo tiene otro proveedor: únelos con «Unir con otro proveedor»');
    if (cambiaNom) p.alias = [...new Set([...(p.alias || []), p.n].filter(x => nP(x) !== nP(nuevo.n)))];
    Object.assign(p, nuevo); _ixP = null;
    try { await guardar('proveedores', p); let n = 0; if (cambiaNom || nuevo.cif) n = await renombrar(p, p); toast(`Proveedor guardado${n ? ` · ${n} registro${n === 1 ? '' : 's'} actualizados` : ''}`); VISTAS.proveedores() } catch (e) { fallo(e) }
  };
};
document.head.insertAdjacentHTML('beforeend', '<style>.provsug{position:relative;z-index:30;margin-top:-4px;border:1px solid var(--borde,#dfe5ee);border-radius:10px;background:var(--card,#fff);box-shadow:0 8px 20px rgba(0,0,0,.15);overflow:hidden}.provsug button{display:block;width:100%;text-align:left;border:0;border-bottom:1px solid var(--borde,#dfe5ee);background:transparent;color:inherit;padding:9px 11px;font:inherit;cursor:pointer}.provsug button:hover{background:var(--tenue,#e7eef9)}.provsug small{display:block;color:var(--gris,#667085);font-size:12px}</style>');
// ============================================================
//  PALMARÉS · nacional (lo mete el administrador) e internacional (World Curling de cada deportista)
// ============================================================
let PALMA = [], DEP = [], palCargado = false;
const FP = { amb: '', mod: '', temp: '', cat: '', dep: '' };
const COMP_P = ['Campeonato de España', 'Campeonato de España 2ª división', 'Liga Norte/Sur', 'Liga España', 'Copa España', 'Campeonato de Euskal Herria', 'Otra competición'];
const MEDP = { 1: ['🥇', 'Oro', '#c9a227', '#fff6d6'], 2: ['🥈', 'Plata', '#8f9aa8', '#f1f4f8'], 3: ['🥉', 'Bronce', '#b8733a', '#fbeee3'] };
const posTxt = p => (+p || 0) + 'º';
const compNom = e => { const b = e.comp === 'Otra competición' ? (e.titulo || 'Otra competición') : e.comp; return e.comp === 'Campeonato de España 2ª división' ? `Campeonato de España ${e.mod || ''} 2ª división`.replace('  ', ' ') : b + (e.mod ? ' ' + e.mod : '') };
const esCE = e => e.tipo ? e.tipo === 'ce' : /^Campeonato de España/.test(e.comp || '');
const AMB = { ce: ['🏆', 'Campeonatos de España'], int: ['🌍', 'Internacional'], otn: ['🇪🇸', 'Otras competiciones nacionales'] };
const depN = id => DEP.find(d => d.id === id)?.n || '¿?';
const tempsPal = () => { const a = []; for (let y = 2004; y <= +TACT.slice(0, 4); y++) a.push(`${y}-${String(y + 1).slice(2)}`); return a.reverse() };
async function cargarPal(forzar) {
  if (palCargado && !forzar) return;
  if (DEMO) { PALMA = structuredClone(window.DEMO_PAL || []); DEP = structuredClone(window.DEMO_DEP || []) }
  else { [PALMA, DEP] = await Promise.all([lista('palmares').catch(() => []), lista('deportistas').catch(() => [])]) }
  palCargado = true;
}
// ---------- internacional a partir de World Curling ----------
const OTONO = ['ECC', 'ECCA', 'ECCB', 'ECCC', 'EMCC', 'WMXCC', 'WMDQE', 'POQE', 'OQE', 'PACC', 'EJCC'];
const tempDeAnio = (y, s) => { y = +y; const ot = OTONO.includes((s || '').toUpperCase()); return ot ? `${y}-${String(y + 1).slice(2)}` : `${y - 1}-${String(y).slice(2)}` };
const modWCF = (ev, d) => { const s = (ev.siglas || '').toUpperCase(), n = (ev.evento || '').toLowerCase(); if (/^m$/i.test(ev.pos || '') || /md|mixed doubles|dobles/.test(s.toLowerCase() + ' ' + n)) return 'Dobles mixto'; if (/mx|emcc|mixed/.test(s.toLowerCase() + ' ' + n)) return 'Mixto'; return (d.wcfData?.genero || '').toLowerCase().startsWith('f') ? 'Femenino' : 'Masculino' };
const catWCF = ev => /junior|júnior|wjcc|ejcc|wjbcc/i.test((ev.evento || '') + ' ' + (ev.siglas || '')) ? 'Júnior' : 'Absoluta';
// ajustes del administrador sobre lo importado (se conservan al volver a importar): d.wcfAj = { 'año|SIGLAS': { excl, ed:{...} } }; d.desde / d.hasta = temporadas en el club
const kEv = ev => `${ev.anio}|${(ev.siglas || ev.evento || '').toUpperCase()}`;
const enClub = (d, t) => (!d.desde || t >= d.desde) && (!d.hasta || t <= d.hasta);
function campsDe(d) {
  const aj = d.wcfAj || {};
  return (d.wcfData?.campeonatos || []).map(ev => { const k = kEv(ev), a = aj[k] || {}, e = { ...ev, ...(a.ed || {}), _k: k }; e.anio = +e.anio; e.ranking = +e.ranking || null; e.temp = tempDeAnio(e.anio, e.siglas); e.mod = e.mod || modWCF(e, d); e.cat = e.cat || catWCF(e); e.excl = !!a.excl; e.fuera = e.excl || !enClub(d, e.temp); e.editado = !!(a.ed && Object.keys(a.ed).length); return e })
    .sort((a, b) => b.anio - a.anio || (a.ranking || 99) - (b.ranking || 99));
}
function intEventos(conFuera) { // eventos internacionales de todos los deportistas, agrupando a compañeros del mismo equipo
  const M = new Map();
  DEP.forEach(d => campsDe(d).forEach(ev => { if (ev.fuera && !conFuera) return; const k = `${ev.anio}|${(ev.siglas || ev.evento || '').toUpperCase()}|${ev.ranking}`; const o = M.get(k) || { anio: ev.anio, evento: ev.evento, siglas: ev.siglas, ranking: ev.ranking, mod: ev.mod, cat: ev.cat, temp: ev.temp, deps: [] }; o.deps.push({ id: d.id, n: d.n, pos: ev.pos, record: ev.record, club: ev.club, fuera: ev.fuera }); M.set(k, o) }));
  return [...M.values()].map(o => (o.fuera = o.deps.every(x => x.fuera), o)).sort((a, b) => b.anio - a.anio || (a.ranking || 99) - (b.ranking || 99));
}
const pasaFiltro = (e, F, ambito) => (!F.amb || F.amb === ambito) && (!F.mod || e.mod === F.mod) && (!F.temp || e.temp === F.temp) && (!F.cat || (e.cat || 'Absoluta') === F.cat);
// ---------- vista principal ----------
document.head.insertAdjacentHTML('beforeend', `<style>
.palhero{background:linear-gradient(150deg,#163a75,#1f4e9c 55%,#2b63b8);color:#fff;border-radius:18px;padding:18px;margin-bottom:12px;text-align:center}
.palhero h2{color:#fff;margin:0 0 4px}.medrow{margin-top:12px}.medrow h4{margin:0;color:#fff;font-size:15px;opacity:.95}.medrow .medallero{margin-top:6px}.medrow+.medrow{border-top:1px solid rgba(255,255,255,.25);padding-top:10px}.palhero small{opacity:.85}
.medallero{display:flex;justify-content:center;gap:10px;margin-top:12px;flex-wrap:wrap}.medallero div{background:rgba(255,255,255,.13);border-radius:14px;padding:8px 14px;min-width:78px}.medallero b{display:block;font-size:28px;line-height:1.1}.medallero span{font-size:22px}
.palfil{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}
.palseg{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}.palseg button{border:1.5px solid var(--borde,#dfe5ee);background:#fff;color:inherit;border-radius:999px;padding:6px 12px;font:inherit;font-weight:700;cursor:pointer}.palseg button.on{background:var(--azt,#1f4e9c);border-color:var(--azt,#1f4e9c);color:#fff}
.paltemp{margin:16px 0 6px;font-weight:800;color:var(--azt,#1f4e9c);font-size:17px;display:flex;align-items:center;gap:8px}.paltemp::after{content:'';flex:1;height:2px;background:var(--borde,#dfe5ee)}
.palres{display:flex;gap:10px;align-items:center;border:1px solid var(--borde,#dfe5ee);border-radius:12px;padding:9px 11px;margin:6px 0;background:#fff}
.palres .med{font-size:30px;line-height:1;flex:none;width:38px;text-align:center}.palres .pos{font-size:17px;font-weight:800;color:var(--gris,#5f6b7a);flex:none;width:38px;text-align:center}
.palres b{display:block}.palres small{color:var(--gris,#5f6b7a)}
.palres.podio{border-width:2px;box-shadow:0 3px 10px rgba(0,0,0,.08)}.palres.podio b{font-size:16px}
.palres .palequipo{font-size:12.5px;color:#334;margin-top:2px}
.tblmed td,.tblmed th{text-align:center}.tblmed td:first-child,.tblmed th:first-child{text-align:left}
.depcard{display:flex;gap:12px;align-items:center}.depav{width:54px;height:54px;border-radius:50%;background:var(--azt,#1f4e9c);color:#fff;display:grid;place-items:center;font-weight:800;font-size:20px;flex:none}
</style>`);
function resHTML(e, intl) {
  const p = intl ? e.ranking : +e.pos, m = MEDP[p], eq = intl ? e.deps.map(d => `${esc(d.n)}${d.pos ? ` (${esc(d.pos)})` : ''}${d.record ? ' · ' + esc(d.record) : ''}`).join(', ') : (e.jug || []).map(depN).map(esc).join(', ');
  if (intl && e.fuera) return `<div class="palres" style="opacity:.6;background:#f4f5f7"><span class="pos">${p ? posTxt(p) : '—'}</span><div style="flex:1;min-width:0"><b>${esc(`${e.evento}${e.siglas ? ' (' + e.siglas + ')' : ''}`)}</b><small>${e.anio} · ${esc(e.mod)} · ${esc(e.cat || 'Absoluta')}${m ? ' · ' + m[0] + ' ' + m[1] : ''}</small><div class="palequipo">⛔ No cuenta para el club (no era del club entonces)${eq ? ' · ' + eq : ''}</div></div></div>`;
  return `<div class="palres ${m ? 'podio' : ''}" style="${m ? `border-color:${m[2]};background:${m[3]}` : ''}">${m ? `<span class="med" title="${m[1]}">${m[0]}</span>` : `<span class="pos">${p ? posTxt(p) : '—'}</span>`}<div style="flex:1;min-width:0"><b>${esc(intl ? `${e.evento}${e.siglas ? ' (' + e.siglas + ')' : ''}` : compNom(e))}</b><small>${intl ? e.anio + ' · ' : ''}${esc(e.mod || 'Varias modalidades')} · ${esc(e.cat || 'Absoluta')}${m ? ` · <b style="display:inline;color:${m[2]}">${m[1]}</b>` : p ? ' · ' + posTxt(p) : ''}</small>${eq ? `<div class="palequipo">👥 ${eq}</div>` : ''}${!intl && e.notas ? `<div class="palequipo">${esc(e.notas)}</div>` : ''}</div></div>`;
}
VISTAS.palver = async function () {
  V('<div class="card"><p class="aviso">Cargando el palmarés…</p></div>'); try { await cargarPal() } catch (e) { return V(`<div class="card"><p class="aviso">No se pudo cargar el palmarés: ${esc(e.message)}</p></div>`) }
  const miem = puedeInterna(); if (!miem) FP.dep = '';
  const dep = FP.dep ? DEP.find(d => d.id === FP.dep) : null;
  if (FP.amb === 'nac') FP.amb = 'ce';
  const nacDe = amb => PALMA.filter(e => (amb === 'ce') === esCE(e) && pasaFiltro(e, FP, amb) && (!dep || (e.jug || []).includes(dep.id))).sort((a, b) => b.temp.localeCompare(a.temp) || a.pos - b.pos);
  const CE = nacDe('ce'), OTN = nacDe('otn'), NAC = [...CE, ...OTN];
  let INT = intEventos(!!dep).filter(e => pasaFiltro(e, FP, 'int') && (!dep || e.deps.some(d => d.id === dep.id))); if (dep) INT.forEach(e => e.fuera = e.deps.find(x => x.id === dep.id).fuera);
  const cuenta = (l, k) => [1, 2, 3].map(p => l.filter(e => +e[k] === p).length);
  const mC = cuenta(CE, 'pos'), mO = cuenta(OTN, 'pos'), mI = cuenta(INT.filter(e => !e.fuera), 'ranking');
  const medRow = (k, m) => `<div class="medrow"><h4>${AMB[k][0]} ${AMB[k][1]}</h4><div class="medallero"><div><span>🥇</span><b>${m[0]}</b>Oros</div><div><span>🥈</span><b>${m[1]}</b>Platas</div><div><span>🥉</span><b>${m[2]}</b>Bronces</div><div><span title="Podios"><svg viewBox="0 0 36 28" width="30" height="24" aria-hidden="true" style="display:block;margin:0 auto"><rect x="12" y="4" width="12" height="24" rx="1.5" fill="#f4c542"/><rect x="0" y="11" width="12" height="17" rx="1.5" fill="#c9d1dc"/><rect x="24" y="16" width="12" height="12" rx="1.5" fill="#d08a4e"/><text x="18" y="15" font-size="8" font-weight="700" text-anchor="middle" fill="#7a5a00">1</text><text x="6" y="22" font-size="8" font-weight="700" text-anchor="middle" fill="#4a5564">2</text><text x="30" y="25" font-size="7" font-weight="700" text-anchor="middle" fill="#5c3410">3</text></svg></span><b>${m[0] + m[1] + m[2]}</b>Podios</div></div></div>`;
  const temps = [...new Set([...PALMA.map(e => e.temp), ...intEventos(true).map(e => e.temp)])].sort().reverse();
  const grpT = l => { const g = {}; l.forEach(e => (g[e.temp] ??= []).push(e)); return Object.entries(g).sort((a, b) => b[0].localeCompare(a[0])) };
  const secNac = (k, L) => { const pc = {}; L.forEach(e => { const n = compNom(e), o = pc[n] ??= [0, 0, 0, 0]; if (e.pos <= 3) o[e.pos - 1]++; else o[3]++ }); const m = cuenta(L, 'pos');
    return `<div class="card"><h2 style="margin-top:0">${AMB[k][0]} ${AMB[k][1]}</h2><p class="aviso" style="margin-top:0">${L.length} resultado${L.length === 1 ? '' : 's'} · 🥇${m[0]} 🥈${m[1]} 🥉${m[2]}</p>
    ${Object.keys(pc).length ? `<table class="tblmed" data-hoja="Medallero ${k === 'ce' ? 'Ctos España' : 'otras nac'}"><tr><th>Competición</th><th>🥇</th><th>🥈</th><th>🥉</th></tr>${Object.entries(pc).filter(([, v]) => v[0] + v[1] + v[2] > 0).sort((a, b) => (b[1][0] * 100 + b[1][1] * 10 + b[1][2]) - (a[1][0] * 100 + a[1][1] * 10 + a[1][2])).map(([n, v]) => `<tr><td>${esc(n)}</td><td>${v[0] || ''}</td><td>${v[1] || ''}</td><td>${v[2] || ''}</td></tr>`).join('')}</table>` : ''}
    ${grpT(L).map(([t, l]) => `<div class="palkeep"><div class="paltemp">${t}</div>${resHTML(l[0], false)}</div>${l.slice(1).map(e => resHTML(e, false)).join('')}`).join('') || '<p class="aviso">Sin resultados con estos filtros.</p>'}</div>` };
  const seg = (k, ops) => `<div class="palseg">${ops.map(([v, t]) => `<button data-fp="${k}" data-v="${v}" class="${FP[k] === v ? 'on' : ''}">${t}</button>`).join('')}</div>`;
  const wd = dep?.wcfData;
  const html = `<div id="palRep"><div class="palhero"><img src="${LOGO}" alt="" style="width:64px;height:64px;background:#fff;border-radius:14px;padding:4px"><h2>${dep ? 'Palmarés de ' + esc(dep.n) : 'Palmarés del C.H. Txuri-Berri'}</h2><small>${[FP.amb ? AMB[FP.amb][1] : 'Campeonatos de España, internacional y otras nacionales', FP.mod, FP.temp && 'Temporada ' + FP.temp, FP.cat].filter(Boolean).join(' · ')}</small>
  ${(FP.amb ? [FP.amb] : ['ce', 'int', 'otn']).map(k => medRow(k, k === 'ce' ? mC : k === 'int' ? mI : mO)).join('')}</div>
  ${dep ? `<div class="card"><div class="depcard"><div class="depav">${esc(dep.n.split(' ').map(x => x[0]).slice(0, 2).join(''))}</div><div><b style="font-size:18px">${esc(dep.n)}</b><div class="aviso">${dep.pers ? 'Integrante del club' : 'Deportista histórico'}${wd?.genero ? ' · ' + esc(wd.genero) : ''}${wd?.resumen ? ` · ${wd.resumen.eventos ?? '?'} campeonatos internacionales` : ''}</div>${dep.wcf ? `<a href="${esc(dep.wcf)}" target="_blank" rel="noopener">Ver en World Curling ↗</a>` : ''}</div></div></div>` : ''}
  ${!FP.amb || FP.amb === 'ce' ? secNac('ce', CE) : ''}
  ${!FP.amb || FP.amb === 'int' ? `<div class="card"><h2 style="margin-top:0">🌍 Internacional${dep ? '' : ' · deportistas del club'}</h2><p class="aviso" style="margin-top:0">${dep ? 'Resultados con la selección española o con el club, según World Curling.' : 'Resultados de los deportistas del club en campeonatos internacionales (World Curling), con la selección española o con el club.'} · 🥇${mI[0]} 🥈${mI[1]} 🥉${mI[2]}</p>
    ${grpT(INT).map(([t, l]) => `<div class="palkeep"><div class="paltemp">${t}</div>${resHTML(l[0], true)}</div>${l.slice(1).map(e => resHTML(e, true)).join('')}`).join('') || `<p class="aviso">${DEP.some(d => d.wcfData) ? 'Sin resultados con estos filtros.' : 'Aún no se han importado resultados de World Curling.'}</p>`}
    ${dep && wd?.h2h?.length ? `<h3>Head to head</h3><table data-hoja="Head to head"><tr><th>Rival</th><th class="n">Victorias</th><th class="n">Derrotas</th></tr>${wd.h2h.map(h => `<tr><td>${esc(h.rival)}</td><td class="n">${h.v ?? ''}</td><td class="n">${h.d ?? ''}</td></tr>`).join('')}</table>` : ''}
    ${dep && wd?.entrenador?.length ? `<h3>Como entrenador</h3>${wd.entrenador.map(c => `<div class="palres"><span class="pos">${c.ranking ? posTxt(c.ranking) : '—'}</span><div><b>${esc(c.evento)}</b><small>${c.anio}</small></div></div>`).join('')}` : ''}</div>` : ''}
  ${!FP.amb || FP.amb === 'otn' ? secNac('otn', OTN) : ''}
  <p class="aviso" style="text-align:center">Palmarés del ${esc(CLUB.nombre || 'C.H. Txuri-Berri')} · actualizado el ${fF(HOY)}</p></div>`;
  V(`<div class="card"><h3 style="margin-top:0">Filtros</h3>${seg('amb', [['', 'Todo'], ['ce', '🏆 Ctos. de España'], ['int', '🌍 Internacional'], ['otn', '🇪🇸 Otras nacionales']])}
  <div class="palfil"><div><label for="fpMod">Modalidad</label><select id="fpMod">${opt('', 'Todas')}${MODS.map(m => opt(m, m, m === FP.mod)).join('')}</select></div>
  <div><label for="fpTemp">Temporada</label><select id="fpTemp">${opt('', 'Todas')}${temps.map(t => opt(t, t, t === FP.temp)).join('')}</select></div>
  <div><label for="fpCat">Categoría</label><select id="fpCat">${[['', 'Todas'], ['Absoluta', 'Absoluta'], ['Júnior', 'Júnior']].map(([v, t]) => opt(v, t, v === FP.cat)).join('')}</select></div>
  ${miem ? `<div><label for="fpDep">Deportista</label><select id="fpDep">${opt('', 'Todo el club')}${[...DEP].sort((a, b) => a.n.localeCompare(b.n, 'es')).map(d => opt(d.id, d.n, d.id === FP.dep)).join('')}</select></div>` : ''}</div>
  ${miem ? '<div class="botones" style="margin-top:10px"><button class="btn peq" id="bPalPDF">PDF</button><button class="btn peq sec" id="bPalHTML">HTML interactivo</button><button class="btn peq verde" id="bPalXLS">Excel</button></div>' : ''}</div>${html}`);
  document.querySelectorAll('[data-fp]').forEach(b => b.onclick = () => { FP[b.dataset.fp] = b.dataset.v; VISTAS.palver() });
  [['fpMod', 'mod'], ['fpTemp', 'temp'], ['fpCat', 'cat'], ['fpDep', 'dep']].forEach(([i, k]) => { if ($(i)) $(i).onchange = e => { FP[k] = e.target.value; VISTAS.palver() } });
  const nombre = `Palmares ${dep ? dep.n : 'Txuri-Berri'}${FP.temp ? ' ' + FP.temp : ''}`;
  if ($('bPalPDF')) $('bPalPDF').onclick = () => exportarPDF(nombre, false, $('palRep'));
  if ($('bPalHTML')) $('bPalHTML').onclick = () => palHTML(nombre);
  if ($('bPalXLS')) $('bPalXLS').onclick = () => {
    const x = document.createElement('div');
    x.innerHTML = `<table data-hoja="Nacional"><tr><th>Temporada</th><th>Tipo</th><th>Competición</th><th>Modalidad</th><th>Categoría</th><th>Posición</th><th>Medalla</th><th>Equipo</th></tr>${NAC.map(e => `<tr><td>${e.temp}</td><td>${esCE(e) ? 'Campeonato de España' : 'Otra nacional'}</td><td>${esc(compNom(e))}</td><td>${esc(e.mod || '')}</td><td>${esc(e.cat || 'Absoluta')}</td><td data-t="n" data-v="${e.pos}">${e.pos}</td><td>${MEDP[e.pos]?.[1] || ''}</td><td>${(e.jug || []).map(depN).map(esc).join(', ')}</td></tr>`).join('')}</table>
    <table data-hoja="Internacional"><tr><th>Año</th><th>Temporada</th><th>Campeonato</th><th>Siglas</th><th>Modalidad</th><th>Ranking</th><th>Medalla</th><th>Deportistas (posición · balance)</th><th>Cuenta para el club</th></tr>${INT.map(e => `<tr><td data-t="n" data-v="${e.anio}">${e.anio}</td><td>${e.temp}</td><td>${esc(e.evento)}</td><td>${esc(e.siglas || '')}</td><td>${esc(e.mod)}</td><td data-t="n" data-v="${e.ranking || ''}">${e.ranking || ''}</td><td>${MEDP[e.ranking]?.[1] || ''}</td><td>${e.deps.map(d => `${esc(d.n)}${d.pos ? ' (' + esc(d.pos) + ')' : ''}${d.record ? ' · ' + esc(d.record) : ''}`).join('; ')}</td><td>${e.fuera ? 'No' : 'Sí'}</td></tr>`).join('')}</table>
    ${[...$('palRep').querySelectorAll('.tblmed')].map(t => t.outerHTML).join('')}${$('palRep').querySelector('[data-hoja="Head to head"]')?.outerHTML || ''}`;
    exportarExcel(nombre, null, x);
  };
};
// ---------- administración: resultados nacionales ----------
let palEd = null;
const HIST_PAL = [
  ['Campeonato de España', 'Femenino', { '2020-21': [2], '2019-20': [1], '2018-19': [1], '2017-18': [1], '2016-17': [1], '2015-16': [1], '2014-15': [2], '2013-14': [1], '2012-13': [2], '2011-12': [2], '2010-11': [1], '2009-10': [3] }],
  ['Campeonato de España', 'Masculino', { '2020-21': [1], '2019-20': [1], '2018-19': [1], '2017-18': [1], '2016-17': [1], '2014-15': [1], '2012-13': [1] }],
  ['Campeonato de España 2ª división', 'Masculino', { '2015-16': [2], '2014-15': [2], '2010-11': [1] }],
  ['Campeonato de España', 'Mixto', { '2021-22': [1, 3], '2020-21': [1, 3], '2018-19': [1, 3], '2017-18': [1], '2016-17': [1, 3], '2015-16': [3], '2014-15': [1, 3], '2013-14': [2], '2012-13': [2, 3], '2011-12': [1], '2009-10': [3] }],
  ['Campeonato de España', 'Dobles mixto', { '2020-21': [1], '2019-20': [1], '2018-19': [1, 2], '2017-18': [2], '2016-17': [2, 3], '2015-16': [2, 3], '2014-15': [2, 3], '2013-14': [2, 3], '2012-13': [2, 3], '2011-12': [2] }],
  ['Liga Norte/Sur', '', { '2018-19': [1, 2], '2017-18': [1], '2016-17': [1], '2015-16': [3] }],
  ['Liga España', '', { '2021-22': [1], '2017-18': [2], '2016-17': [1], '2015-16': [1] }],
  ['Copa España', '', { '2017-18': [1], '2016-17': [2, 3] }]];
VISTAS.paledit = async function () {
  if (!esAdmin()) return V('<div class="card"><p class="aviso">Solo los administradores editan el palmarés.</p></div>');
  await cargarPal();
  const e = palEd, deps = [...DEP].sort((a, b) => a.n.localeCompare(b.n, 'es'));
  const L = [...PALMA].sort((a, b) => b.temp.localeCompare(a.temp) || compNom(a).localeCompare(compNom(b), 'es') || a.pos - b.pos);
  V(`${e ? `<div class="card" style="border-left:5px solid var(--azt)"><h2 style="margin-top:0">${e.id ? 'Editar resultado' : 'Nuevo resultado nacional'}</h2><div class="g2">
  <div><label for="pcC">Competición</label><select id="pcC">${COMP_P.map(c => opt(c, c, c === e.comp)).join('')}</select></div>
  <div id="pcTW"><label for="pcT">Título de la competición</label><input id="pcT" value="${esc(e.titulo || '')}" placeholder="Ej.: Torneo Internacional de Donostia"></div>
  <div><label for="pcTipo">Cuenta como</label><select id="pcTipo">${opt('ce', '🏆 Campeonato de España', esCE(e))}${opt('otn', '🇪🇸 Otra competición nacional', !esCE(e))}</select></div>
  <div><label for="pcM">Modalidad</label><select id="pcM">${opt('', '— Sin modalidad (Liga, Copa…) —')}${MODS.map(m => opt(m, m, m === e.mod)).join('')}</select></div>
  <div><label for="pcCat">Categoría</label><select id="pcCat">${['Absoluta', 'Júnior'].map(c => opt(c, c, c === (e.cat || 'Absoluta'))).join('')}</select></div>
  <div><label for="pcTe">Temporada</label><select id="pcTe">${tempsPal().map(t => opt(t, t, t === e.temp)).join('')}</select></div>
  <div><label for="pcP">Posición <b style="color:var(--rojo)">*</b></label><input id="pcP" type="number" min="1" value="${e.pos || ''}" placeholder="1, 2, 3…"></div></div>
  <label>Equipo (opcional)</label><div class="mods" id="pcJ">${deps.map(d => `<label class="modck"><input type="checkbox" value="${d.id}" ${(e.jug || []).includes(d.id) ? 'checked' : ''}> ${esc(d.n)}</label>`).join('') || '<span class="aviso">Aún no hay deportistas: añádelos en la pestaña Deportistas.</span>'}</div>
  <label for="pcN">Notas</label><input id="pcN" value="${esc(e.notas || '')}">
  <div class="botones"><button class="btn sec" id="pcX">Cancelar</button>${e.id ? '<button class="btn rojo" id="pcB">Borrar</button>' : ''}<button class="btn" id="pcOk">Guardar</button></div></div>` : ''}
  <div class="card"><h2 style="margin-top:0">Palmarés nacional (${PALMA.length})</h2><div class="botones" style="margin-top:0"><button class="btn" id="pcNew">+ Añadir resultado</button>${PALMA.length ? '' : '<button class="btn verde" id="pcHist">Cargar histórico 2004-2022 (67 medallas)</button>'}</div>
  ${L.map(x => `<div class="item click" data-pc="${x.id}" style="border-left:5px solid ${MEDP[x.pos]?.[2] || 'var(--borde)'}"><div class="l1"><span>${MEDP[x.pos]?.[0] || posTxt(x.pos)} ${esc(compNom(x))}</span><span>${x.temp}</span></div><div class="l2">${esCE(x) ? '🏆 Cto. de España' : '🇪🇸 Otra nacional'} · ${esc(x.cat || 'Absoluta')} · ${(x.jug || []).length ? (x.jug || []).map(depN).map(esc).join(', ') : '<span style="color:var(--naranja,#e66a00)">Sin jugadores</span>'}</div></div>`).join('') || '<p class="aviso">Sin resultados todavía.</p>'}</div>`);
  if ($('pcNew')) $('pcNew').onclick = () => { palEd = { comp: 'Campeonato de España', mod: '', cat: 'Absoluta', temp: TACT, pos: '', jug: [] }; VISTAS.paledit(); window.scrollTo(0, 0) };
  document.querySelectorAll('[data-pc]').forEach(x => x.onclick = () => { palEd = { ...PALMA.find(p => p.id === x.dataset.pc) }; VISTAS.paledit(); window.scrollTo(0, 0) });
  if ($('pcHist')) $('pcHist').onclick = async () => {
    if (!await confirmar('Se cargarán los 67 resultados del palmarés 2004-2022 (Campeonatos de España, Liga y Copa), sin jugadores. ¿Continuar?')) return;
    const nuevos = []; HIST_PAL.forEach(([comp, mod, T]) => Object.entries(T).forEach(([temp, ps]) => ps.forEach(pos => nuevos.push({ id: nid(), comp, mod, cat: 'Absoluta', temp, pos, jug: [], notas: '', en: new Date().toISOString(), por: usuario.nombre }))));
    try { for (const n of nuevos) await guardar('palmares', n); PALMA.push(...nuevos); toast(`${nuevos.length} resultados cargados`); VISTAS.paledit() } catch (er) { fallo(er) }
  };
  if (!e) return;
  const tw = () => $('pcTW').classList.toggle('oculto', $('pcC').value !== 'Otra competición'); tw(); $('pcC').onchange = () => { tw(); $('pcTipo').value = /^Campeonato de España/.test($('pcC').value) ? 'ce' : 'otn' };
  $('pcX').onclick = () => { palEd = null; VISTAS.paledit() };
  if ($('pcB')) $('pcB').onclick = async () => { if (!await confirmar(`¿Borrar «${esc(compNom(e))} ${e.temp} · ${posTxt(e.pos)}»?`, 'Borrar', 'Cancelar', 'rojo')) return; if (!await confirmar('Segunda confirmación.', 'Borrar', 'Cancelar', 'rojo')) return; try { await borrar('palmares', e.id); PALMA = PALMA.filter(p => p.id !== e.id); palEd = null; toast('Resultado borrado'); VISTAS.paledit() } catch (er) { fallo(er) } };
  $('pcOk').onclick = async () => {
    const pos = parseInt($('pcP').value, 10); if (!pos || pos < 1) return toast('La posición es obligatoria');
    if ($('pcC').value === 'Otra competición' && !$('pcT').value.trim()) return toast('Escribe el título de la competición');
    const o = { ...e, id: e.id || nid(), comp: $('pcC').value, tipo: $('pcTipo').value, titulo: $('pcT').value.trim(), mod: $('pcM').value, cat: $('pcCat').value, temp: $('pcTe').value, pos, jug: leerMods('pcJ'), notas: $('pcN').value.trim(), en: e.en || new Date().toISOString(), por: e.por || usuario.nombre };
    try { await guardar('palmares', o); const k = PALMA.findIndex(p => p.id === o.id); if (k >= 0) PALMA[k] = o; else PALMA.push(o); palEd = null; toast(MEDP[pos] ? `${MEDP[pos][0]} ¡Guardado!` : 'Resultado guardado'); VISTAS.paledit() } catch (er) { fallo(er) }
  };
};
// ---------- administración: deportistas y World Curling ----------
let depEd = null;
let wcfEd = null;
const POS_INT = ['Skip', 'Cuarto', 'Tercero', 'Segundo', 'Primero', 'Alterno', 'M'];
function intEditHTML(d) {
  const L = campsDe(d), nf = L.filter(e => e.fuera).length;
  return `<div class="card" id="intEd"><h2 style="margin-top:0">🌍 Resultados internacionales de ${esc(d.n)}</h2><p class="aviso" style="margin-top:0">${L.length} importados · ${L.length - nf} cuentan para el club${nf ? ` · ${nf} no cuentan` : ''}. Pulsa uno para corregirlo o marcar que no cuenta para el club. Tus cambios se mantienen aunque vuelvas a importar.</p>
  ${L.map(e => { const m = MEDP[e.ranking]; if (wcfEd === e._k) return `<div class="card" style="border-left:5px solid var(--azt);margin:8px 0"><b>${esc(e.evento)} · ${e.anio}</b>
    <label for="ieEv">Campeonato</label><input id="ieEv" value="${esc(e.evento || '')}">
    <div class="g2"><div><label for="ieSi">Siglas</label><input id="ieSi" value="${esc(e.siglas || '')}"></div><div><label for="ieAn">Año</label><input id="ieAn" type="number" inputmode="numeric" value="${e.anio}"></div></div>
    <div class="g2"><div><label for="ieRk">Puesto final</label><input id="ieRk" type="number" inputmode="numeric" min="1" value="${e.ranking || ''}"></div><div><label for="iePo">Posición en el equipo</label><select id="iePo">${POS_INT.map(x => opt(x, x === 'M' ? 'Dobles mixto' : x, x === e.pos)).join('')}${!POS_INT.includes(e.pos) && e.pos ? opt(e.pos, e.pos, true) : ''}</select></div></div>
    <div class="g2"><div><label for="ieMo">Modalidad</label><select id="ieMo">${MODS.map(x => opt(x, x, x === e.mod)).join('')}</select></div><div><label for="ieCa">Categoría</label><select id="ieCa">${['Absoluta', 'Júnior'].map(x => opt(x, x, x === e.cat)).join('')}</select></div></div>
    <label for="ieRe">Balance (victorias-derrotas)</label><input id="ieRe" value="${esc(e.record || '')}">
    <label style="display:flex;gap:8px;align-items:center;margin-top:10px;font-weight:700"><input type="checkbox" id="ieEx" style="width:auto" ${e.excl ? 'checked' : ''}> No cuenta para el club (no era del club entonces)</label>
    ${!e.excl && e.fuera ? '<p class="aviso">Ahora mismo no cuenta porque está fuera de sus temporadas en el club.</p>' : ''}
    <div class="botones"><button class="btn sec" id="ieX">Cancelar</button>${e.editado || e.excl ? '<button class="btn rojo" id="ieR">Volver a lo importado</button>' : ''}<button class="btn" id="ieOk">Guardar</button></div></div>`;
    return `<div class="item click" data-ie="${esc(e._k)}" style="${e.fuera ? 'opacity:.6' : ''}"><div class="l1"><span>${m ? m[0] + ' ' : ''}${esc(e.evento)}${e.siglas ? ' (' + esc(e.siglas) + ')' : ''}</span><span>${e.ranking ? posTxt(e.ranking) : '—'}</span></div><div class="l2">${e.anio} · ${e.temp} · ${esc(e.mod)} · ${esc(e.pos || '')}${e.record ? ' · ' + esc(e.record) : ''} ${e.fuera ? '<span class="chip">⛔ No cuenta</span>' : ''}${e.editado ? ' <span class="chip">✏️ Editado</span>' : ''}</div></div>` }).join('')}</div>`;
}
function intEditEnlazar(d, leerForm) {
  document.querySelectorAll('[data-ie]').forEach(x => x.onclick = () => { wcfEd = x.dataset.ie; VISTAS.paldep(); setTimeout(() => $('ieEv')?.scrollIntoView({ block: 'center' }), 50) });
  if (!$('ieOk')) return;
  const orig = (d.wcfData.campeonatos || []).find(ev => kEv(ev) === wcfEd); if (!orig) return;
  const guardarAj = async (aj, msg) => { const o = leerForm(); o.wcfAj = { ...(d.wcfAj || {}) }; if (aj) o.wcfAj[wcfEd] = aj; else delete o.wcfAj[wcfEd]; try { await guardar('deportistas', o); const k = DEP.findIndex(x => x.id === o.id); DEP[k] = o; depEd = o; wcfEd = null; toast(msg); VISTAS.paldep() } catch (er) { fallo(er) } };
  $('ieX').onclick = () => { wcfEd = null; VISTAS.paldep() };
  if ($('ieR')) $('ieR').onclick = async () => { if (await confirmar('¿Quitar tus cambios y dejar este resultado como vino de World Curling?')) guardarAj(null, 'Resultado como el importado') };
  $('ieOk').onclick = () => {
    const v = { evento: $('ieEv').value.trim(), siglas: $('ieSi').value.trim().toUpperCase(), anio: +$('ieAn').value, ranking: +$('ieRk').value || null, pos: $('iePo').value, mod: $('ieMo').value, cat: $('ieCa').value, record: $('ieRe').value.trim() };
    if (!v.evento || !/^\d{4}$/.test(String(v.anio))) return toast('Pon el campeonato y un año de 4 cifras');
    const base = { ...orig, anio: +orig.anio, ranking: +orig.ranking || null, mod: modWCF(orig, d), cat: catWCF(orig) }, ed = {};
    Object.keys(v).forEach(k => { if (String(v[k] ?? '') !== String(base[k] ?? '')) ed[k] = v[k] });
    const ex = $('ieEx').checked; guardarAj(ex || Object.keys(ed).length ? { excl: ex, ed } : null, ex ? 'Marcado: no cuenta para el club' : 'Resultado guardado');
  };
}
VISTAS.paldep = async function () {
  if (!esAdmin()) return V('<div class="card"><p class="aviso">Solo los administradores editan los deportistas.</p></div>');
  await cargarPal();
  const d = depEd, libres = PERS.filter(p => !DEP.some(x => x.pers === p.id)).sort((a, b) => a.n.localeCompare(b.n, 'es'));
  V(`${d ? `<div class="card" style="border-left:5px solid var(--azt)"><h2 style="margin-top:0">${d.id ? esc(d.n) : 'Nuevo deportista histórico'}</h2>
  <label for="dpN">Nombre y apellidos</label><input id="dpN" value="${esc(d.n || '')}" ${d.pers ? 'disabled' : ''}>${d.pers ? '<p class="aviso">Integrante actual del club (el nombre se cambia en Integrantes y cuotas).</p>' : ''}
  <label for="dpW">Enlace de World Curling</label><input id="dpW" value="${esc(d.wcf || '')}" placeholder="https://results.worldcurling.org/Person/Details/6741">
  <div class="g2"><div><label for="dpDesde">En el club desde la temporada</label><select id="dpDesde">${opt('', 'Siempre')}${tempsPal().slice().reverse().map(t => opt(t, t, t === d.desde)).join('')}</select></div><div><label for="dpHasta">Hasta la temporada</label><select id="dpHasta">${opt('', 'Hoy')}${tempsPal().map(t => opt(t, t, t === d.hasta)).join('')}</select></div></div>
  <p class="aviso" style="margin-top:4px">Los resultados internacionales de fuera de esas temporadas no cuentan para el club (se ven en gris en su palmarés personal).</p>
  <p class="aviso">${d.wcfData ? `Importado el ${fF((d.wcfData.en || '').slice(0, 10))}: ${(d.wcfData.campeonatos || []).length} campeonatos · 🥇${d.wcfData.resumen?.oro ?? '?'} 🥈${d.wcfData.resumen?.plata ?? '?'} 🥉${d.wcfData.resumen?.bronce ?? '?'}` : 'Sin datos de World Curling todavía.'}</p>
  <div class="botones"><button class="btn sec" id="dpX">Cerrar</button>${d.id ? '<button class="btn rojo" id="dpB">Borrar</button>' : ''}<button class="btn verde" id="dpI" ${d.id ? '' : 'disabled'}>🌍 Importar de World Curling</button><button class="btn" id="dpOk">Guardar</button></div></div>
  ${d.wcfData ? intEditHTML(d) : ''}` : ''}
  <div class="card"><h2 style="margin-top:0">Deportistas del palmarés (${DEP.length})</h2><p class="aviso" style="margin-top:0">Integrantes actuales e históricos que aparecen en los equipos del palmarés. A cada uno se le puede poner su enlace de World Curling para su palmarés internacional.</p>
  <div class="g2"><div><label for="dpAdd">Añadir integrante actual</label><select id="dpAdd">${opt('', '— Elegir —')}${libres.map(p => opt(p.id, p.n)).join('')}</select></div><div style="align-self:end"><button class="btn sec" id="dpHist" style="width:100%">+ Deportista histórico</button></div></div>
  ${libres.length ? `<button class="btn sec peq" id="dpTodos" style="margin-top:8px">Añadir los ${libres.filter(p => p.juega !== false).length} integrantes que juegan</button>` : ''}
  ${[...DEP].sort((a, b) => a.n.localeCompare(b.n, 'es')).map(x => { const n = PALMA.filter(p => (p.jug || []).includes(x.id)).length; return `<div class="item click" data-dp="${x.id}"><div class="l1"><span>${esc(x.n)}</span><span>${x.pers ? '<span class="chip ok">Actual</span>' : '<span class="chip">Histórico</span>'}</span></div><div class="l2">${n} resultado${n === 1 ? '' : 's'} nacional${n === 1 ? '' : 'es'} · ${x.wcfData ? `🌍 ${(x.wcfData.campeonatos || []).length} internacionales` : x.wcf ? '🌍 enlace sin importar' : 'sin enlace de World Curling'}</div></div>` }).join('') || '<p class="aviso">Sin deportistas todavía.</p>'}</div>`);
  const nuevoDep = p => ({ id: 'dep_' + (p ? p.id : nid()), n: p ? p.n : '', pers: p ? p.id : '', wcf: '', wcfData: null });
  $('dpAdd').onchange = async e => { const p = PERS.find(x => x.id === e.target.value); if (!p) return; const o = nuevoDep(p); try { await guardar('deportistas', o); DEP.push(o); depEd = o; VISTAS.paldep(); window.scrollTo(0, 0) } catch (er) { fallo(er) } };
  if ($('dpTodos')) $('dpTodos').onclick = async () => { const ps = libres.filter(p => p.juega !== false); if (!await confirmar(`¿Añadir ${ps.length} integrantes como deportistas del palmarés?`)) return; try { for (const p of ps) { const o = nuevoDep(p); await guardar('deportistas', o); DEP.push(o) } toast('Deportistas añadidos'); VISTAS.paldep() } catch (er) { fallo(er) } };
  $('dpHist').onclick = () => { depEd = nuevoDep(null); VISTAS.paldep(); window.scrollTo(0, 0) };
  document.querySelectorAll('[data-dp]').forEach(x => x.onclick = () => { wcfEd = null; depEd = DEP.find(y => y.id === x.dataset.dp); VISTAS.paldep(); window.scrollTo(0, 0) });
  if (!d) return;
  $('dpX').onclick = () => { depEd = null; VISTAS.paldep() };
  const leerForm = () => ({ ...d, n: d.pers ? (PERS.find(p => p.id === d.pers)?.n || d.n) : $('dpN').value.trim(), wcf: $('dpW').value.trim(), desde: $('dpDesde').value, hasta: $('dpHasta').value });
  if (d.wcfData) intEditEnlazar(d, leerForm);
  $('dpOk').onclick = async () => { const o = leerForm(); if (!o.n) return toast('Escribe el nombre'); if (o.wcf && !/^https:\/\/results\.worldcurling\.org\/Person\/Details\/\d+/i.test(o.wcf)) return toast('El enlace debe ser de results.worldcurling.org/Person/Details/…'); try { await guardar('deportistas', o); const k = DEP.findIndex(x => x.id === o.id); if (k >= 0) DEP[k] = o; else DEP.push(o); depEd = o; toast('Deportista guardado'); VISTAS.paldep() } catch (er) { fallo(er) } };
  if ($('dpB')) $('dpB').onclick = async () => { const n = PALMA.filter(p => (p.jug || []).includes(d.id)).length; if (!await confirmar(`¿Borrar a ${esc(d.n)} del palmarés?${n ? ` Desaparecerá de ${n} equipo${n === 1 ? '' : 's'}.` : ''}`, 'Borrar', 'Cancelar', 'rojo')) return; if (!await confirmar('Segunda confirmación.', 'Borrar', 'Cancelar', 'rojo')) return; try { await borrar('deportistas', d.id); DEP = DEP.filter(x => x.id !== d.id); for (const p of PALMA.filter(p => (p.jug || []).includes(d.id))) { p.jug = p.jug.filter(j => j !== d.id); await guardar('palmares', p) } depEd = null; toast('Deportista borrado'); VISTAS.paldep() } catch (er) { fallo(er) } };
  $('dpI').onclick = async () => {
    const o = leerForm(); if (!/^https:\/\/results\.worldcurling\.org\/Person\/Details\/\d+/i.test(o.wcf)) return toast('Pega primero el enlace de World Curling (results.worldcurling.org/Person/Details/…)');
    $('dpI').disabled = true; $('dpI').textContent = 'Leyendo World Curling…';
    try { const r = await script({ accion: 'leerWCF', url: o.wcf }, 120); o.wcfData = { ...r.datos, en: new Date().toISOString() }; await guardar('deportistas', o); const k = DEP.findIndex(x => x.id === o.id); DEP[k] = o; depEd = o; const c = o.wcfData; toast(`Importados ${(c.campeonatos || []).length} campeonatos${Object.keys(o.wcfAj || {}).length ? ' (se mantienen tus cambios)' : ''}`); VISTAS.paldep() }
    catch (er) { toast('No se pudo importar: ' + er.message); $('dpI').disabled = false; $('dpI').textContent = '🌍 Importar de World Curling' }
  };
};
// ---------- HTML interactivo descargable (con los mismos filtros, funciona sin la app) ----------
function palRuntime(D) {
  const $ = id => document.getElementById(id), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MED = { 1: ['🥇', 'Oro', '#c9a227', '#fff6d6'], 2: ['🥈', 'Plata', '#8f9aa8', '#f1f4f8'], 3: ['🥉', 'Bronce', '#b8733a', '#fbeee3'] };
  const F = Object.assign({ amb: '', mod: '', temp: '', cat: '', dep: '', q: '' }, D.filtros), _x = F.amb === 'nac' && (F.amb = 'ce'), AMB = { ce: ['🏆', 'Campeonatos de España'], int: ['🌍', 'Internacional'], otn: ['🇪🇸', 'Otras competiciones nacionales'] };
  const temps = [...new Set([...D.nac, ...D.int].map(e => e.temp))].sort().reverse();
  const opt = (v, t, s) => `<option value="${esc(v)}"${s ? ' selected' : ''}>${esc(t)}</option>`;
  $('fil').innerHTML = `<div class="seg">${[['', 'Todo'], ['ce', '🏆 Ctos. de España'], ['int', '🌍 Internacional'], ['otn', '🇪🇸 Otras nacionales']].map(([v, t]) => `<button data-a="${v}">${t}</button>`).join('')}</div>
  <div class="gf"><label>Modalidad<select id="fMod">${opt('', 'Todas')}${D.mods.map(m => opt(m, m, m === F.mod)).join('')}</select></label>
  <label>Temporada<select id="fTemp">${opt('', 'Todas')}${temps.map(t => opt(t, t, t === F.temp)).join('')}</select></label>
  <label>Categoría<select id="fCat">${[['', 'Todas'], ['Absoluta', 'Absoluta'], ['Júnior', 'Júnior']].map(([v, t]) => opt(v, t, v === F.cat)).join('')}</select></label>
  <label>Deportista<select id="fDep">${opt('', 'Todo el club')}${D.deps.map(d => opt(d.id, d.n, d.id === F.dep)).join('')}</select></label>
  <label>Buscar<input id="fQ" placeholder="Competición, nombre…" value="${esc(F.q)}"></label></div>
  <div style="margin-top:8px"><button id="bLimpiar">Quitar filtros</button> <button id="bPrint">Imprimir / PDF</button></div>`;
  const pasa = (e, amb) => (!F.amb || F.amb === amb) && (!F.mod || e.mod === F.mod) && (!F.temp || e.temp === F.temp) && (!F.cat || (e.cat || 'Absoluta') === F.cat) && (!F.q || (e.tit + ' ' + e.eq.map(x => x.n).join(' ')).toLowerCase().includes(F.q.toLowerCase()));
  const card = (e, intl) => {
    const m = MED[e.p], eq = e.eq.map(x => esc(x.n) + (x.pos ? ` (${esc(x.pos)})` : '') + (x.rec ? ' · ' + esc(x.rec) : '')).join(', ');
    if (e.fuera) return `<div class="res fuera"><span class="pos">${e.p ? e.p + 'º' : '—'}</span><div><b>${esc(e.tit)}</b><small>${e.anio} · ${esc(e.mod)} · ${esc(e.cat)}${m ? ' · ' + m[0] + ' ' + m[1] : ''}</small><div class="eq">⛔ No cuenta para el club (no era del club entonces)</div></div></div>`;
    return `<div class="res${m ? ' podio' : ''}" style="${m ? `border-color:${m[2]};background:${m[3]}` : ''}">${m ? `<span class="med">${m[0]}</span>` : `<span class="pos">${e.p ? e.p + 'º' : '—'}</span>`}<div><b>${esc(e.tit)}</b><small>${intl ? e.anio + ' · ' : ''}${esc(e.mod || 'Varias modalidades')} · ${esc(e.cat || 'Absoluta')}${m ? ` · <b style="display:inline;color:${m[2]}">${m[1]}</b>` : e.p ? ' · ' + e.p + 'º' : ''}</small>${eq ? `<div class="eq">👥 ${eq}</div>` : ''}${e.notas ? `<div class="eq">${esc(e.notas)}</div>` : ''}</div></div>`;
  };
  const grupos = (l, intl) => { const g = {}; l.forEach(e => (g[e.temp] ??= []).push(e)); return Object.entries(g).sort((a, b) => b[0].localeCompare(a[0])).map(([t, x]) => `<div class="temp">${t}</div>${x.map(e => card(e, intl)).join('')}`).join('') || '<p class="aviso">Sin resultados con estos filtros.</p>' };
  function pintar() {
    document.querySelectorAll('[data-a]').forEach(b => b.className = b.dataset.a === F.amb ? 'on' : '');
    const dep = D.deps.find(d => d.id === F.dep);
    const nac = k => D.nac.filter(e => (k === 'ce') === e.ce && pasa(e, k) && (!dep || e.eq.some(x => x.id === dep.id))), CE = nac('ce'), OTN = nac('otn');
    const INT = D.int.map(e => dep ? { ...e, fuera: (e.eq.find(x => x.id === dep.id) || {}).fuera } : { ...e, eq: e.eq.filter(x => !x.fuera) }).filter(e => e.eq.length && pasa(e, 'int') && (!dep || e.eq.some(x => x.id === dep.id)));
    const c = (l, i) => l.filter(e => !e.fuera && e.p === i).length, L = { ce: CE, int: INT, otn: OTN };
    const fila = k => { const m = [1, 2, 3].map(i => c(L[k], i)); return `<div class="medrow"><h4>${AMB[k][0]} ${AMB[k][1]}</h4><div class="medallero"><div><span>🥇</span><b>${m[0]}</b>Oros</div><div><span>🥈</span><b>${m[1]}</b>Platas</div><div><span>🥉</span><b>${m[2]}</b>Bronces</div><div><span title="Podios"><svg viewBox="0 0 36 28" width="30" height="24" aria-hidden="true" style="display:block;margin:0 auto"><rect x="12" y="4" width="12" height="24" rx="1.5" fill="#f4c542"/><rect x="0" y="11" width="12" height="17" rx="1.5" fill="#c9d1dc"/><rect x="24" y="16" width="12" height="12" rx="1.5" fill="#d08a4e"/><text x="18" y="15" font-size="8" font-weight="700" text-anchor="middle" fill="#7a5a00">1</text><text x="6" y="22" font-size="8" font-weight="700" text-anchor="middle" fill="#4a5564">2</text><text x="30" y="25" font-size="7" font-weight="700" text-anchor="middle" fill="#5c3410">3</text></svg></span><b>${m[0] + m[1] + m[2]}</b>Podios</div></div></div>` };
    const sec = (k, intl) => `<div class="card"><h3>${AMB[k][0]} ${AMB[k][1]}</h3><p class="aviso">${L[k].filter(e => !e.fuera).length} resultados · 🥇${c(L[k], 1)} 🥈${c(L[k], 2)} 🥉${c(L[k], 3)}</p>${grupos(L[k], intl)}`;
    $('out').innerHTML = `<div class="hero"><h2>${dep ? 'Palmarés de ' + esc(dep.n) : 'Palmarés del ' + esc(D.club)}</h2><small>${[F.amb ? AMB[F.amb][1] : 'Campeonatos de España, internacional y otras nacionales', F.mod, F.temp && 'Temporada ' + F.temp, F.cat].filter(Boolean).map(esc).join(' · ')}</small>
    ${(F.amb ? [F.amb] : ['ce', 'int', 'otn']).map(fila).join('')}</div>
    ${dep ? `<div class="card"><b style="font-size:18px">${esc(dep.n)}</b><div class="aviso">${dep.pers ? 'Integrante del club' : 'Deportista histórico'}${dep.gen ? ' · ' + esc(dep.gen) : ''}</div>${dep.wcf ? `<a href="${esc(dep.wcf)}" target="_blank" rel="noopener">Ver en World Curling ↗</a>` : ''}</div>` : ''}
    ${!F.amb || F.amb === 'ce' ? sec('ce', false) + '</div>' : ''}
    ${!F.amb || F.amb === 'int' ? `${sec('int', true)}
      ${dep && dep.h2h.length ? `<h3>Head to head</h3><table><tr><th>Rival</th><th class="n">Victorias</th><th class="n">Derrotas</th></tr>${dep.h2h.map(h => `<tr><td>${esc(h.rival)}</td><td class="n">${h.v ?? ''}</td><td class="n">${h.d ?? ''}</td></tr>`).join('')}</table>` : ''}
      ${dep && dep.ent.length ? `<h3>Como entrenador</h3>${dep.ent.map(x => `<div class="res"><span class="pos">${x.ranking ? x.ranking + 'º' : '—'}</span><div><b>${esc(x.evento)}</b><small>${x.anio}</small></div></div>`).join('')}` : ''}</div>` : ''}
    ${!F.amb || F.amb === 'otn' ? sec('otn', false) + '</div>' : ''}`;
  }
  document.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { F.amb = b.dataset.a; pintar() });
  [['fMod', 'mod'], ['fTemp', 'temp'], ['fCat', 'cat'], ['fDep', 'dep']].forEach(([i, k]) => $(i).onchange = e => { F[k] = e.target.value; pintar() });
  $('fQ').oninput = e => { F.q = e.target.value; pintar() };
  $('bLimpiar').onclick = () => { Object.assign(F, { amb: '', mod: '', temp: '', cat: '', dep: '', q: '' }); ['fMod', 'fTemp', 'fCat', 'fDep', 'fQ'].forEach(i => $(i).value = ''); pintar() };
  $('bPrint').onclick = () => print();
  pintar();
}
async function palHTML(nombre) {
  const logo = await logoData();
  const D = {
    club: CLUB.nombre || 'C.H. Txuri-Berri', mods: MODS, filtros: { ...FP },
    nac: PALMA.map(e => ({ ce: esCE(e), temp: e.temp, mod: e.mod || '', cat: e.cat || 'Absoluta', tit: compNom(e), p: +e.pos, notas: e.notas || '', eq: (e.jug || []).map(id => ({ id, n: depN(id) })) })),
    int: intEventos(true).map(e => ({ temp: e.temp, anio: e.anio, mod: e.mod, cat: e.cat, tit: e.evento + (e.siglas ? ` (${e.siglas})` : ''), p: e.ranking, eq: e.deps.map(d => ({ id: d.id, n: d.n, pos: d.pos || '', rec: d.record || '', fuera: !!d.fuera })) })),
    deps: [...DEP].sort((a, b) => a.n.localeCompare(b.n, 'es')).map(d => ({ id: d.id, n: d.n, pers: !!d.pers, wcf: d.wcf || '', gen: d.wcfData?.genero || '', h2h: d.wcfData?.h2h || [], ent: d.wcfData?.entrenador || [] }))
  };
  const css = `body{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#1b2430;max-width:1000px;margin:0 auto;padding:14px;font-size:14px;background:#f3f6fa}
.cab{display:flex;gap:12px;align-items:center;border-bottom:3px solid #1f4e9c;padding-bottom:10px;margin-bottom:12px}.cab img{width:56px;border-radius:10px;background:#fff}.cab b{display:block;font-size:19px;color:#1f4e9c}
.card{background:#fff;border:1px solid #dfe5ee;border-radius:14px;padding:12px 14px;margin-bottom:12px}h3{color:#1f4e9c;margin:4px 0 6px}.aviso{color:#5f6b7a;font-size:12.5px;margin:2px 0 6px}
.seg{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}button{border:1.5px solid #dfe5ee;background:#fff;border-radius:999px;padding:6px 12px;font:inherit;font-weight:700;cursor:pointer}button.on{background:#1f4e9c;border-color:#1f4e9c;color:#fff}
.gf{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}.gf label{font-size:12px;font-weight:700;color:#3a4656}.gf select,.gf input{display:block;width:100%;box-sizing:border-box;margin-top:3px;padding:7px;border:1px solid #cfd7e3;border-radius:8px;font:inherit}
.hero{background:linear-gradient(150deg,#163a75,#1f4e9c 55%,#2b63b8);color:#fff;border-radius:18px;padding:16px;margin-bottom:12px;text-align:center}.hero h2{margin:0 0 4px}.hero small{opacity:.85}
.medrow{margin-top:10px}.medrow h4{margin:0;font-size:15px}.medrow+.medrow{border-top:1px solid rgba(255,255,255,.25);padding-top:8px}
.medallero{display:flex;justify-content:center;gap:10px;margin-top:6px;flex-wrap:wrap}.medallero div{background:rgba(255,255,255,.14);border-radius:14px;padding:8px 14px;min-width:74px}.medallero b{display:block;font-size:26px}.medallero span{font-size:20px}
.temp{margin:14px 0 6px;font-weight:800;color:#1f4e9c;font-size:17px;display:flex;align-items:center;gap:8px;break-after:avoid}.temp::after{content:'';flex:1;height:2px;background:#dfe5ee}
.res{display:flex;gap:10px;align-items:center;border:1px solid #dfe5ee;border-radius:12px;padding:9px 11px;margin:6px 0;background:#fff;break-inside:avoid}.res>div{flex:1;min-width:0}.res b{display:block}.res small{color:#5f6b7a}
.res .med{font-size:30px;width:38px;text-align:center}.res .pos{font-size:17px;font-weight:800;color:#5f6b7a;width:38px;text-align:center}.res.podio{border-width:2px}.res .eq{font-size:12.5px;color:#334;margin-top:2px}.res.fuera{opacity:.6;background:#f4f5f7}
table{border-collapse:collapse;width:100%}th,td{border-bottom:1px solid #e3e7ee;padding:5px 6px;text-align:left}th{background:#e7edf7;font-size:12px}.n{text-align:right}
footer{margin-top:18px;border-top:1px solid #d9dee8;padding-top:8px;text-align:center;color:#3c4655;font-size:11px}
@media print{#fil,#bx{display:none}body{background:#fff}.hero{-webkit-print-color-adjust:exact;print-color-adjust:exact}}`;
  const pie = [CLUB.nombre, CLUB.dir, CLUB.cp, [CLUB.tel ? 'Tfno. ' + CLUB.tel : '', CLUB.email ? 'E-mail: ' + CLUB.email : ''].filter(Boolean).join(' - ')].filter(Boolean).map(esc).join('<br>');
  const json = JSON.stringify(D).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
  const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(nombre)}</title><style>${css}</style></head><body>
<div class="cab">${logo ? `<img src="${logo}" alt="">` : ''}<div><b>${esc(D.club)} · Palmarés</b><span class="aviso">Actualizado el ${fF(HOY)} · elige los filtros para ver lo que te interese</span></div></div>
<div class="card" id="fil"></div><div id="out"></div><footer>${pie}</footer>
<script>(${palRuntime.toString()})(${json});<\/script></body></html>`;
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' })); a.download = nombre.replace(/[^\w\- ]+/g, '_') + '.html'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove() }, 2000);
  toast('HTML descargado: se abre en cualquier navegador y tiene sus propios filtros');
}
