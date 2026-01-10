// src/data/mockProjects.js

import pontKankan from '../assets/projets/projet1.jpeg';
import routeKindia from '../assets/projets/projet2.jpeg';
import batimentLabe from '../assets/projets/projet3.jpeg';
import ecoleFaranah from '../assets/projets/photo 1.jpeg';
import autreProjet from '../assets/projets/photo 2.jpeg'; // remplace par ton 5e projet
import projetimage from '../assets/projets/photo 3.jpeg';
export const mockProjects = [
  {
    id: 1,
    title: "Construction Pont Rural – Région de Kankan",
    shortDescription: "Pont en béton armé de 45m sur rivière, capacité 40 tonnes.",
    image: pontKankan,
  },
  {
    id: 2,
    title: "Route Bitumée Conakry – Kindia",
    shortDescription: "Réhabilitation de 80km de route nationale avec drainage.",
    image: routeKindia,
  },
  {
    id: 3,
    title: "Bâtiment Administratif – Labé",
    shortDescription: "Construction R+2 pour préfecture, normes parasismiques.",
    image: batimentLabe,
  },
  {
    id: 4,
    title: "École Primaire – Faranah",
    shortDescription: "6 salles de classe + bloc sanitaire, matériaux locaux.",
    image: ecoleFaranah,
  },
  {
    id: 5,
    title: "Ton Cinquième Projet", // à personnaliser
    shortDescription: "Description courte de ce projet.",
    image: autreProjet,
  },
  {
    id: 6,
    title: "Ton sixieme Projet", // à personnaliser
    shortDescription: "Description courte de ce projet.",
    image: projetimage,
  },
];