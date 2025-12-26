import { useState } from 'react';
import Modal from '../Components/Modal.jsx';

const mockExperiences = [
	{
		id: 1,
		role: 'Ingénieur de projet',
		company: 'Société Générale de Travaux',
		period: '2018 - 2021',
		details: 'Conception et supervision de la réhabilitation de routes rurales (80 km). Gestion d’équipes et coordination avec les sous-traitants.'
	},
	{
		id: 2,
		role: 'Chef de chantier',
		company: 'BTP Guinée',
		period: '2015 - 2018',
		details: 'Supervision de la construction d’un bâtiment administratif R+2. Contrôle qualité, planning et sécurité.'
	},
	{
		id: 3,
		role: 'Ingénieur junior',
		company: 'Office National',
		period: '2012 - 2015',
		details: 'Assistance à la conception et études d’impact environnemental pour projets ruraux.'
	}
];

const Experiences = () => {
	const [open, setOpen] = useState(false);
	const [selected, setSelected] = useState(null);

	function openItem(item) {
		setSelected(item);
		setOpen(true);
	}

	function close() {
		setOpen(false);
		setSelected(null);
	}

	return (
		<section className="pt-28 pb-16 px-6">
			<div className="max-w-5xl mx-auto">
				<h2 className="text-4xl font-bold mb-8 text-center">Mes Expériences</h2>

				<ol className="relative border-l border-gray-200">
					{mockExperiences.map((exp) => (
						<li key={exp.id} className="mb-10 ml-6">
							<span className="absolute -left-3 flex items-center justify-center w-6 h-6 bg-accent rounded-full ring-8 ring-white"> </span>
							<div className="flex items-center justify-between">
								<h3 className="text-xl font-semibold">{exp.role} — {exp.company}</h3>
								<span className="text-sm text-gray-500">{exp.period}</span>
							</div>
							<p className="text-gray-700 mt-2 line-clamp-3">{exp.details}</p>
							<button onClick={() => openItem(exp)} className="mt-3 text-accent font-medium">Voir détails</button>
						</li>
					))}
				</ol>

				<Modal isOpen={open} onClose={close} title={selected?.role + ' — ' + selected?.company}>
					{selected && (
						<div className="space-y-3">
							<p className="text-gray-700"><strong>Période :</strong> {selected.period}</p>
							<p className="text-gray-700">{selected.details}</p>
							<p className="text-gray-600">Autres informations : responsabilités, outils utilisés, photos, certificats, etc.</p>
						</div>
					)}
				</Modal>
			</div>
		</section>
	);
};

export default Experiences;
