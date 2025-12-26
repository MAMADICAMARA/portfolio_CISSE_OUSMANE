import { Linkedin, Facebook, Twitter, Mail, Github } from 'lucide-react';
import { Link } from 'react-router-dom';

const social = [
	{ Icon: Linkedin, href: '#', label: 'LinkedIn' },
	{ Icon: Github, href: '#', label: 'GitHub' },
	{ Icon: Twitter, href: '#', label: 'Twitter' },
	{ Icon: Mail, href: 'mailto:contact@example.com', label: 'Email' },
];

const Footer = () => {
	return (
		<footer className="mt-12 border-t border-gray-100">
			<div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
				<div className="md:col-span-1">
					<div className="flex items-center gap-3">
						<div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-white font-semibold shadow">
							OC
						</div>
						<div>
							<div className="text-lg font-semibold">OUSMANE CISSE</div>
							<div className="text-sm muted">Ingénieur Génie Rural</div>
						</div>
					</div>
					<div className="mt-4 text-sm muted">© {new Date().getFullYear()} Tous droits réservés</div>
				</div>

				<nav className="hidden md:flex md:justify-center md:col-span-1">
					<ul className="flex flex-col sm:flex-row gap-3 text-sm">
						<li><Link to="/" className="hover:text-accent">Accueil</Link></li>
						<li><Link to="/projets" className="hover:text-accent">Projets</Link></li>
						<li><Link to="/a-propos" className="hover:text-accent">À propos</Link></li>
						<li><Link to="/contact" className="hover:text-accent">Contact</Link></li>
					</ul>
				</nav>

				<div className="flex items-center justify-end md:col-span-1">
					<div className="flex items-center gap-3">
						{social.map(({ Icon, href, label }) => (
							<a
								key={label}
								href={href}
								aria-label={label}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-gray-100 shadow hover:bg-accent/10 transition transform-gpu duration-200 hover:scale-110 hover:-translate-y-1 text-primary"
							>
								<Icon size={18} />
								<span className="sr-only">{label}</span>
							</a>
						))}
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
