// src/data/mockProjects.js

// Vérifie bien que tes images sont placées dans src/assets/projets/
// et que leurs noms correspondent exactement (casse et extension)

import projet1 from '../assets/projets/projet1.jpeg';
import projet2 from '../assets/projets/projet2.jpeg';
import projet4 from '../assets/projets/projet4.jpeg';
import photo1 from '../assets/projets/photo1.jpeg';
import photo2 from '../assets/projets/photo2.jpeg';
import photo3 from '../assets/projets/photo3.jpeg';

export const mockProjects = [
  {
    id: 1,
    title: "Construction Pont Rural – Région de Kankan",
    shortDescription: "Pont en béton armé de 45m sur rivière, capacité 40 tonnes.",
    image: projet1,
  },
  {
    id: 2,
    title: "Route Bitumée Conakry – Kindia",
    shortDescription: "Réhabilitation de 80km de route nationale avec drainage.",
    image: projet2,
  },
  {
    id: 3,
    title: "Bâtiment Administratif – Labé",
    shortDescription: "Construction R+2 pour préfecture, normes parasismiques.",
    image: photo1,
  },
  {
    id: 4,
    title: "École Primaire – Faranah",
    shortDescription: "6 salles de classe + bloc sanitaire, matériaux locaux.",
    image: photo2,
  },
  {
    id: 5,
    title: "Marché Local – Nzérékoré",
    shortDescription: "Construction de 50 boutiques avec hangar central.",
    image: photo3,
  },
  {
    id: 6,
    title: "Centre de Santé – Mamou",
    shortDescription: "Bloc opératoire, maternité et pharmacie intégrée.",
    image: projet4,
  },
];
