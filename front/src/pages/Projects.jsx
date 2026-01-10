import { useState } from 'react';
import Modal from '../Components/Modal.jsx';
import { mockProjects } from '../data/mockProjects';

// ✅ Toutes les images importées directement depuis /projets/
import projet1 from '../assets/projets/projet1.jpeg';
import photo1 from '../assets/projets/photo1.jpeg';
import projet1Img2 from '../assets/projets/photo2.jpeg';
import projet1Img3 from '../assets/projets/photo3.jpeg';
import projet1Img4 from '../assets/projets/photo4.jpeg';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

// Build a map of folder -> images using Vite glob for nested folders
let localImages = [];
try {
  const imgs1 = import.meta.globEager('../assets/projects/*.{png,jpg,jpeg,webp}');
  const imgs2 = import.meta.globEager('../assets/projets/*.{png,jpg,jpeg,webp}');
  const all = { ...imgs1, ...imgs2 };
  localImages = Object.values(all).map((m) => m.default || m);
} catch (e) {
  localImages = [];
}

const Projects = () => {
  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);

  function openProject(project) {
    setSelected(project);
    setOpen(true);
  }

  function close() {
    setOpen(false);
    setSelected(null);
  }

  return (
    <section className="pt-28 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-8 text-center">Mes Projets</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockProjects.map((project, idx) => {
            const imgSrc = project.image || localImages[idx] || '/default-project.jpg';
            return (
              <article
                key={project.id}
                className="bg-white/10 backdrop-blur rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow h-full flex flex-col"
              >
                <img src={imgSrc} alt={project.title} className="w-full h-64 object-cover" />
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                    <p className="text-concrete mb-4">{project.shortDescription}</p>
                  </div>
                  <button
                    onClick={() => openProject(project)}
                    className="text-accent font-medium hover:text-white transition-colors self-start"
                  >
                    Voir plus →
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <Modal isOpen={open} onClose={close} title={selected?.title}>
        {selected && (
          <div className="space-y-4">
            {(() => {
              const slideImages = [projet1, photo1, projet1Img2, projet1Img3, projet1Img4].filter(Boolean);
              if (slideImages.length >= 1) {
                return (
                  <Swiper
                    modules={[Autoplay, Pagination]}
                    spaceBetween={10}
                    slidesPerView={1}
                    loop={true}
                    autoplay={{ delay: 2500, disableOnInteraction: false, reverseDirection: true }}
                    pagination={{ clickable: true }}
                    className="rounded-md overflow-hidden"
                  >
                    {slideImages.map((s, i) => (
                      <SwiperSlide key={i}>
                        <img src={s} alt={`${selected.title} ${i + 1}`} className="w-full h-64 object-cover" />
                      </SwiperSlide>
                    ))}
                  </Swiper>
                );
              }
              const idx = mockProjects.findIndex((p) => p.id === selected.id);
              const img = localImages[idx] ?? selected.image;
              return <img src={img} alt={selected.title} className="w-full h-64 object-cover rounded-md" />;
            })()}
            <p className="text-gray-700">{selected.shortDescription}</p>
            <p className="text-gray-600">
              Détails du projet à compléter — localisation, durée, rôle, budget, techniques et photos supplémentaires.
            </p>
          </div>
        )}
      </Modal>
    </section>
  );
};

export default Projects;
