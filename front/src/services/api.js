// Frontend mock API — disconnected from backend
// This file replaces network calls with in-memory mocks for local frontend development.

const delay = (ms = 200) => new Promise((res) => setTimeout(res, ms));

let projects = [
  {
    id: 'p1',
    title: 'Pont Communautaire',
    shortDescription: "Construction d'un pont rural pour faciliter l'accès aux marchés.",
    description: "Projet de construction d'un pont en béton armé desservant plusieurs villages, incluant études de sol et gestion des eaux pluviales.",
    image: '/vite.svg',
    tags: ['infrastructure', 'pont'],
  },
  {
    id: 'p2',
    title: 'Route Rurale',
    shortDescription: "Réhabilitation d'une route rurale de 12 km.",
    description: "Travail sur étude, nivellement et compactage, supervision des sous-traitants et contrôle qualité.",
    image: '/vite.svg',
    tags: ['route', 'transport'],
  },
];

let experiences = [
  {
    id: 'e1',
    company: 'Entreprise A',
    role: 'Ingénieur',
    period: '2018 - 2022',
    description: 'Travail sur projets d\u2019infrastructures.',
  },
];

let about = {
  content: `Je suis OUSMANE CISSE, un ingénieur en génie rural passionné par le développement durable et les infrastructures.\n\nAvec plus de 8 ans d\u2019expérience, j\u2019ai travaillé sur divers projets de construction de routes, de ponts et de bâtiments en Guinée.\n\nMon objectif est de contribuer à l\u2019amélioration des conditions de vie des communautés rurales à travers des infrastructures de qualité.`,
};

// --- PROJETS ---
export async function fetchProjects() {
  await delay();
  return projects;
}

export async function createProject(data, token) {
  await delay();
  const item = { id: String(Date.now()), ...data };
  projects = [item, ...projects];
  return item;
}

export async function updateProject(id, data, token) {
  await delay();
  projects = projects.map((p) => (p.id === id ? { ...p, ...data } : p));
  return projects.find((p) => p.id === id);
}

export async function deleteProject(id, token) {
  await delay();
  projects = projects.filter((p) => p.id !== id);
  return { ok: true };
}

// --- EXPÉRIENCES ---
export async function fetchExperiences() {
  await delay();
  return experiences;
}

export async function createExperience(data, token) {
  await delay();
  const item = { id: String(Date.now()), ...data };
  experiences = [item, ...experiences];
  return item;
}

export async function updateExperience(id, data, token) {
  await delay();
  experiences = experiences.map((e) => (e.id === id ? { ...e, ...data } : e));
  return experiences.find((e) => e.id === id);
}

export async function deleteExperience(id, token) {
  await delay();
  experiences = experiences.filter((e) => e.id !== id);
  return { ok: true };
}

// --- ABOUT ---
export async function fetchAbout() {
  await delay();
  return about;
}

export async function updateAbout(data, token) {
  await delay();
  about = { ...about, ...data };
  return about;
}

// --- CONTACT ---
export async function sendContactMessage(data) {
  await delay(300);
  // In dev mode we simply resolve — the real backend would persist and send email
  return { ok: true };
}

// --- ADMIN AUTH ---
export async function adminLogin(email, password) {
  // Call real backend for admin login (MongoDB)
  const url = 'http://localhost:4000/api/admin/login';
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Erreur serveur' }));
    throw new Error(error.error || `Erreur ${response.status}`);
  }
  
  return response.json();
}

export async function adminRegister(email, password, name) {
  // Call real backend for admin registration (MongoDB)
  const url = 'http://localhost:4000/api/admin/register';
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, name }),
  });
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Erreur serveur' }));
    throw new Error(error.error || `Erreur ${response.status}`);
  }
  
  return response.json();
}

// --- UPLOADS ---
export async function uploadFile(file, token) {
  await delay(300);
  // return a mock Cloudinary-like response
  return { secure_url: '/vite.svg', url: '/vite.svg' };
}

// End of mock API
