import { Discipline, OptativaElectivo, PPDData, CursoTipo } from '@/types';

export const cdHeaderInfo = {
  universidad: 'Universidad de Oriente',
  carrera: 'Ingeniería en Telecomunicaciones y Electrónica',
  calificacion: 'Ingeniero en Telecomunicaciones y Electrónica',
  tipoCurso: 'CD' as CursoTipo,
  duracion: '5 años',
  plan: 'Plan "E"',
  aprobadoPor: 'Dra.C. Diana Sedal Yanes, Rectora',
};

export const cdCurriculumBase: Discipline[] = [
  {
    id: 'cd-d1',
    code: '1',
    name: 'Marxismo Leninismo',
    totalHours: 152,
    laboralHours: 152,
    subjects: [
      { id: 'cd-s1-1', code: '1.1', name: 'Filosofía y Sociedad', totalHours: 42, laboralHours: 42, practInvestHours: 0, year1: 42, year2: 0, year3: 0, year4: 0, year5: 0, year6: 0 },
      { id: 'cd-s1-2', code: '1.2', name: 'Economía Política', totalHours: 78, laboralHours: 78, practInvestHours: 0, year1: 78, year2: 0, year3: 0, year4: 0, year5: 0, year6: 0 },
      { id: 'cd-s1-3', code: '1.3', name: 'Teoría Sociopolítica', totalHours: 32, laboralHours: 32, practInvestHours: 0, year1: 0, year2: 32, year3: 0, year4: 0, year5: 0, year6: 0 },
    ],
  },
  {
    id: 'cd-d2',
    code: '2',
    name: 'Historia de Cuba',
    totalHours: 52,
    laboralHours: 52,
    subjects: [
      { id: 'cd-s2-1', code: '2.1', name: 'Historia de Cuba', totalHours: 52, laboralHours: 52, practInvestHours: 0, year1: 52, year2: 0, year3: 0, year4: 0, year5: 0, year6: 0 },
    ],
  },
  {
    id: 'cd-d3',
    code: '3',
    name: 'Preparación para la Defensa',
    totalHours: 52,
    laboralHours: 52,
    subjects: [
      { id: 'cd-s3-1', code: '3.1', name: 'Seguridad y Defensa Nacional', totalHours: 52, laboralHours: 52, practInvestHours: 0, year1: 52, year2: 0, year3: 0, year4: 0, year5: 0, year6: 0 },
    ],
  },
  {
    id: 'cd-d4',
    code: '4',
    name: 'Educación Física',
    totalHours: 112,
    laboralHours: 112,
    subjects: [
      { id: 'cd-s4-1', code: '4.1', name: 'Educación Física I', totalHours: 28, laboralHours: 28, practInvestHours: 0, year1: 28, year2: 0, year3: 0, year4: 0, year5: 0, year6: 0 },
      { id: 'cd-s4-2', code: '4.2', name: 'Educación Física II', totalHours: 28, laboralHours: 28, practInvestHours: 0, year1: 0, year2: 28, year3: 0, year4: 0, year5: 0, year6: 0 },
      { id: 'cd-s4-3', code: '4.3', name: 'Educación Física III', totalHours: 28, laboralHours: 28, practInvestHours: 0, year1: 0, year2: 0, year3: 28, year4: 0, year5: 0, year6: 0 },
      { id: 'cd-s4-4', code: '4.4', name: 'Educación Física IV', totalHours: 28, laboralHours: 28, practInvestHours: 0, year1: 0, year2: 0, year3: 0, year4: 28, year5: 0, year6: 0 },
    ],
  },
  {
    id: 'cd-d5',
    code: '5',
    name: 'Matemática Superior',
    totalHours: 440,
    laboralHours: 440,
    subjects: [
      { id: 'cd-s5-1', code: '5.1', name: 'Matemática I', totalHours: 96, laboralHours: 96, practInvestHours: 0, year1: 96, year2: 0, year3: 0, year4: 0, year5: 0, year6: 0 },
      { id: 'cd-s5-2', code: '5.2', name: 'Matemática II', totalHours: 96, laboralHours: 96, practInvestHours: 0, year1: 96, year2: 0, year3: 0, year4: 0, year5: 0, year6: 0 },
      { id: 'cd-s5-3', code: '5.3', name: 'Matemática III', totalHours: 80, laboralHours: 80, practInvestHours: 0, year1: 0, year2: 80, year3: 0, year4: 0, year5: 0, year6: 0 },
      { id: 'cd-s5-4', code: '5.4', name: 'Matemática IV', totalHours: 80, laboralHours: 80, practInvestHours: 0, year1: 0, year2: 80, year3: 0, year4: 0, year5: 0, year6: 0 },
      { id: 'cd-s5-5', code: '5.5', name: 'Matemática Numérica', totalHours: 48, laboralHours: 48, practInvestHours: 0, year1: 0, year2: 0, year3: 48, year4: 0, year5: 0, year6: 0 },
      { id: 'cd-s5-6', code: '5.6', name: 'Probabilidades y Estadística', totalHours: 40, laboralHours: 40, practInvestHours: 0, year1: 0, year2: 0, year3: 40, year4: 0, year5: 0, year6: 0 },
    ],
  },
  {
    id: 'cd-d6',
    code: '6',
    name: 'Física General',
    totalHours: 240,
    laboralHours: 240,
    subjects: [
      { id: 'cd-s6-1', code: '6.1', name: 'Física I', totalHours: 96, laboralHours: 96, practInvestHours: 0, year1: 96, year2: 0, year3: 0, year4: 0, year5: 0, year6: 0 },
      { id: 'cd-s6-2', code: '6.2', name: 'Física II', totalHours: 96, laboralHours: 96, practInvestHours: 0, year1: 96, year2: 0, year3: 0, year4: 0, year5: 0, year6: 0 },
      { id: 'cd-s6-3', code: '6.3', name: 'Física III', totalHours: 48, laboralHours: 48, practInvestHours: 0, year1: 0, year2: 48, year3: 0, year4: 0, year5: 0, year6: 0 },
    ],
  },
  {
    id: 'cd-d7',
    code: '7',
    name: 'Programación',
    totalHours: 104,
    laboralHours: 104,
    subjects: [
      { id: 'cd-s7-1', code: '7.1', name: 'Programación I', totalHours: 52, laboralHours: 52, practInvestHours: 0, year1: 52, year2: 0, year3: 0, year4: 0, year5: 0, year6: 0 },
      { id: 'cd-s7-2', code: '7.2', name: 'Programación II', totalHours: 52, laboralHours: 52, practInvestHours: 0, year1: 0, year2: 52, year3: 0, year4: 0, year5: 0, year6: 0 },
    ],
  },
  {
    id: 'cd-d8',
    code: '8',
    name: 'Circuitos Eléctricos',
    totalHours: 160,
    laboralHours: 160,
    subjects: [
      { id: 'cd-s8-1', code: '8.1', name: 'Circuitos Eléctricos I', totalHours: 80, laboralHours: 80, practInvestHours: 0, year1: 0, year2: 80, year3: 0, year4: 0, year5: 0, year6: 0 },
      { id: 'cd-s8-2', code: '8.2', name: 'Circuitos Eléctricos II', totalHours: 80, laboralHours: 80, practInvestHours: 0, year1: 0, year2: 0, year3: 80, year4: 0, year5: 0, year6: 0 },
    ],
  },
  {
    id: 'cd-d9',
    code: '9',
    name: 'Electrónica',
    totalHours: 400,
    laboralHours: 400,
    subjects: [
      { id: 'cd-s9-1', code: '9.1', name: 'Electrónica Analógica I', totalHours: 80, laboralHours: 80, practInvestHours: 0, year1: 0, year2: 0, year3: 80, year4: 0, year5: 0, year6: 0 },
      { id: 'cd-s9-2', code: '9.2', name: 'Electrónica Analógica II', totalHours: 64, laboralHours: 64, practInvestHours: 0, year1: 0, year2: 0, year3: 64, year4: 0, year5: 0, year6: 0 },
      { id: 'cd-s9-3', code: '9.3', name: 'Electrónica Digital I', totalHours: 64, laboralHours: 64, practInvestHours: 0, year1: 0, year2: 0, year3: 64, year4: 0, year5: 0, year6: 0 },
      { id: 'cd-s9-4', code: '9.4', name: 'Electrónica Digital II', totalHours: 64, laboralHours: 64, practInvestHours: 0, year1: 0, year2: 0, year3: 0, year4: 64, year5: 0, year6: 0 },
      { id: 'cd-s9-5', code: '9.5', name: 'Microcontroladores', totalHours: 64, laboralHours: 64, practInvestHours: 0, year1: 0, year2: 0, year3: 0, year4: 64, year5: 0, year6: 0 },
      { id: 'cd-s9-6', code: '9.6', name: 'Instrumentación Electrónica', totalHours: 64, laboralHours: 64, practInvestHours: 0, year1: 0, year2: 0, year3: 0, year4: 64, year5: 0, year6: 0 },
    ],
  },
  {
    id: 'cd-d10',
    code: '10',
    name: 'Fundamentos de las Comunicaciones',
    totalHours: 144,
    laboralHours: 144,
    subjects: [
      { id: 'cd-s10-1', code: '10.1', name: 'Fundamentos de las Comunicaciones I', totalHours: 48, laboralHours: 48, practInvestHours: 0, year1: 0, year2: 0, year3: 0, year4: 48, year5: 0, year6: 0 },
      { id: 'cd-s10-2', code: '10.2', name: 'Fundamentos de las Comunicaciones II', totalHours: 48, laboralHours: 48, practInvestHours: 0, year1: 0, year2: 0, year3: 0, year4: 48, year5: 0, year6: 0 },
      { id: 'cd-s10-3', code: '10.3', name: 'Procesamiento Digital de Señales', totalHours: 48, laboralHours: 48, practInvestHours: 0, year1: 0, year2: 0, year3: 0, year4: 48, year5: 0, year6: 0 },
    ],
  },
  {
    id: 'cd-d11',
    code: '11',
    name: 'Redes de Telecomunicaciones',
    totalHours: 160,
    laboralHours: 160,
    subjects: [
      { id: 'cd-s11-1', code: '11.1', name: 'Redes de Telecomunicaciones I', totalHours: 48, laboralHours: 48, practInvestHours: 0, year1: 0, year2: 0, year3: 0, year4: 48, year5: 0, year6: 0 },
      { id: 'cd-s11-2', code: '11.2', name: 'Redes de Telecomunicaciones II', totalHours: 48, laboralHours: 48, practInvestHours: 0, year1: 0, year2: 0, year3: 0, year4: 0, year5: 48, year6: 0 },
      { id: 'cd-s11-3', code: '11.3', name: 'Redes de Telecomunicaciones III', totalHours: 64, laboralHours: 64, practInvestHours: 0, year1: 0, year2: 0, year3: 0, year4: 0, year5: 64, year6: 0 },
    ],
  },
  {
    id: 'cd-d12',
    code: '12',
    name: 'Sistemas de Radiocomunicaciones',
    totalHours: 144,
    laboralHours: 144,
    subjects: [
      { id: 'cd-s12-1', code: '12.1', name: 'Fundamentos de Televisión', totalHours: 48, laboralHours: 48, practInvestHours: 0, year1: 0, year2: 0, year3: 0, year4: 0, year5: 48, year6: 0 },
      { id: 'cd-s12-2', code: '12.2', name: 'Dinámica y Radiopropagación', totalHours: 48, laboralHours: 48, practInvestHours: 0, year1: 0, year2: 0, year3: 0, year4: 0, year5: 48, year6: 0 },
      { id: 'cd-s12-3', code: '12.3', name: 'Líneas de Transmisión y Antenas', totalHours: 48, laboralHours: 48, practInvestHours: 0, year1: 0, year2: 0, year3: 0, year4: 0, year5: 48, year6: 0 },
    ],
  },
  {
    id: 'cd-d13',
    code: '13',
    name: 'Telecomunicaciones y Electrónica',
    totalHours: 588,
    laboralHours: 540,
    subjects: [
      { id: 'cd-s13-1', code: '13.1', name: 'Economía Empresarial', totalHours: 48, laboralHours: 48, practInvestHours: 0, year1: 0, year2: 48, year3: 0, year4: 0, year5: 0, year6: 0 },
      { id: 'cd-s13-2', code: '13.2', name: 'Proyecto de Ingeniería I', totalHours: 80, laboralHours: 80, practInvestHours: 0, year1: 0, year2: 80, year3: 0, year4: 0, year5: 0, year6: 0 },
      { id: 'cd-s13-3', code: '13.3', name: 'Proyecto de Ingeniería II', totalHours: 100, laboralHours: 100, practInvestHours: 0, year1: 0, year2: 0, year3: 100, year4: 0, year5: 0, year6: 0 },
      { id: 'cd-s13-4', code: '13.4', name: 'Proyecto de Ingeniería III', totalHours: 120, laboralHours: 120, practInvestHours: 0, year1: 0, year2: 0, year3: 0, year4: 120, year5: 0, year6: 0 },
      { id: 'cd-s13-5', code: '13.5', name: 'Trabajo de Diploma', totalHours: 240, laboralHours: 192, practInvestHours: 48, year1: 0, year2: 0, year3: 0, year4: 0, year5: 240, year6: 0 },
    ],
  },
];

export const cdCurriculumPropio: Discipline[] = [
  {
    id: 'cd-dp-7',
    code: '7',
    name: 'Programación',
    totalHours: 48,
    laboralHours: 48,
    subjects: [
      { id: 'cd-sp-7-1', code: '7.3', name: 'Bases de Datos', totalHours: 48, laboralHours: 48, practInvestHours: 0, year1: 0, year2: 0, year3: 0, year4: 48, year5: 0, year6: 0 },
    ],
  },
  {
    id: 'cd-dp-9',
    code: '9',
    name: 'Electrónica',
    totalHours: 48,
    laboralHours: 48,
    subjects: [
      { id: 'cd-sp-9-1', code: '9.7', name: 'Dispositivos Integrados Programables', totalHours: 48, laboralHours: 48, practInvestHours: 0, year1: 0, year2: 0, year3: 0, year4: 48, year5: 0, year6: 0 },
    ],
  },
  {
    id: 'cd-dp-12',
    code: '12',
    name: 'Sistemas de Radiocomunicaciones',
    totalHours: 48,
    laboralHours: 48,
    subjects: [
      { id: 'cd-sp-12-1', code: '12.4', name: 'Sistemas de Comunicaciones Móviles', totalHours: 48, laboralHours: 48, practInvestHours: 0, year1: 0, year2: 0, year3: 0, year4: 0, year5: 48, year6: 0 },
    ],
  },
  {
    id: 'cd-dp-13a',
    code: '13',
    name: 'Telecomunicaciones y Electrónica',
    totalHours: 120,
    laboralHours: 120,
    subjects: [
      { id: 'cd-sp-13-1', code: '13.6', name: 'Proyecto de Ingeniería IV', totalHours: 40, laboralHours: 40, practInvestHours: 0, year1: 0, year2: 0, year3: 0, year4: 40, year5: 0, year6: 0 },
      { id: 'cd-sp-13-2', code: '13.7', name: 'Metodología de la Investigación', totalHours: 48, laboralHours: 48, practInvestHours: 0, year1: 0, year2: 0, year3: 0, year4: 0, year5: 48, year6: 0 },
      { id: 'cd-sp-13-3', code: '13.8', name: 'Herramientas Computacionales', totalHours: 32, laboralHours: 32, practInvestHours: 0, year1: 0, year2: 0, year3: 32, year4: 0, year5: 0, year6: 0 },
    ],
  },
];

export const cdOptativasElectivos: OptativaElectivo[] = [
  { id: 'cd-oe-1', code: 'OE-1', name: 'Electiva I', totalHours: 32, year1: 32, year2: 0, year3: 0, year4: 0, year5: 0 },
  { id: 'cd-oe-2', code: 'OE-2', name: 'Optativa I — Sistemas Digitales Avanzados / Sistemas con Microprocesadores / Aplicaciones Web', totalHours: 48, year1: 0, year2: 0, year3: 48, year4: 0, year5: 0 },
  { id: 'cd-oe-3', code: 'OE-3', name: 'Optativa II — Procesamiento Digital de Video e Imágenes / Comunicaciones Inalámbricas', totalHours: 64, year1: 0, year2: 0, year3: 0, year4: 64, year5: 0 },
  { id: 'cd-oe-4', code: 'OE-4', name: 'Electiva II', totalHours: 48, year1: 0, year2: 0, year3: 0, year4: 48, year5: 0 },
  { id: 'cd-oe-5', code: 'OE-5', name: 'Optativa III', totalHours: 48, year1: 0, year2: 0, year3: 0, year4: 0, year5: 48 },
  { id: 'cd-oe-6', code: 'OE-6', name: 'Optativa IV — Proyecto de Investigación (Electrónica / Telecomunicaciones)', totalHours: 48, year1: 0, year2: 0, year3: 0, year4: 0, year5: 48 },
];
