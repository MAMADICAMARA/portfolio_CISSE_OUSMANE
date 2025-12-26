// src/data/mockProjects.js

import pontKankan from '../assets/projets/pont-kankan.png';
import routeKindia from '../assets/projets/route-kindia.png';
import batimentLabe from '../assets/projets/batiment-labe.png';
import ecoleFaranah from '../assets/projets/ecole-faranah.png';
import autreProjet from '../assets/projets/batiment-labe.png'; // remplace par ton 5e projet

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
];