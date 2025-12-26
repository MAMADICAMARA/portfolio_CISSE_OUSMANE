import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { mockProjects } from '../data/mockProjects';
import HeroPhoto from '../assets/projets/pont-kankan.png';

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-6 bg-gradient-to-b from-white to-concrete/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Photo à gauche */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="order-2 md:order-1"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-accent/20 rounded-3xl blur-3xl -z-10 translate-x-4 translate-y-4"></div>
                <img
                  src={HeroPhoto}
                  alt="OUSMANE C. - Ingénieur Génie Rural"
                  className="rounded-3xl shadow-2xl w-full object-cover max-h-[600px]"
                />
              </div>
            </motion.div>

            {/* Texte à droite */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="order-1 md:order-2 text-center md:text-left"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                OUSMANE <span className="text-accent">CISSE</span>
              </h1>
              <h2 className="text-2xl md:text-3xl text-gray-700 mb-6">
                Ingénieur en Génie Rural<br />
                Spécialisé en Construction de Bâtiments & Routes
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl">
                Passionné par les infrastructures durables et l'impact positif sur les communautés rurales.
                Plus de 8 ans d'expérience dans la conception, la supervision et la réalisation de projets structurants en Guinée.
              </p>
              <Link to="/a-propos" className="btn-primary text-lg">
                En savoir plus sur moi
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Carrousel Projets */}
      <section className="py-16 px-6 bg-dark text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Mes Projets Phares</h2>
            <p className="text-xl text-concrete">
              Découvrez quelques réalisations concrètes sur le terrain
            </p>
          </motion.div>

          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            loop={true}
            pagination={{ clickable: true }}
            className="pb-12"
          >
            {mockProjects.map((project) => (
              <SwiperSlide key={project.id}>
                <div className="bg-white/10 backdrop-blur rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow h-full flex flex-col">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover"
            />
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                      <p className="text-concrete mb-4">{project.shortDescription}</p>
                    </div>
                    <Link
                      to="/projets"
                      className="text-accent font-medium hover:text-white transition-colors self-start"
                    >
                      Voir plus →
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="text-center mt-8">
            <Link to="/projets" className="btn-accent text-lg">
              Voir tous mes projets
            </Link>
        </div>
        </div>
      </section>
    </>
  );
};

export default Home;