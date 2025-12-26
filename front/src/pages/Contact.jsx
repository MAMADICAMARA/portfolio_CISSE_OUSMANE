import { useState } from 'react';
import { sendContactMessage } from '../services/api.js';

const Contact = () => {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(null);

    function update(field) {
        return (e) => setForm((s) => ({ ...s, [field]: e.target.value }));
    }

    async function submit(e) {
        e.preventDefault();
        if (loading) return;
        if (!form.name || !form.email || !form.message) {
            setStatus({ type: 'error', message: 'Veuillez remplir les champs requis.' });
            return;
        }

        setLoading(true);
        setStatus(null);
        try {
            await sendContactMessage(form);
            setStatus({ type: 'success', message: 'Votre message a été envoyé. Merci !' });
            setForm({ name: '', email: '', subject: '', message: '' });
        } catch (err) {
            console.error(err);
            setStatus({ type: 'error', message: "Une erreur est survenue, veuillez réessayer plus tard." });
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="pt-28 pb-16 px-6">
            <div className="max-w-3xl mx-auto">
                <h2 className="text-4xl font-bold mb-6 text-center">Contactez-moi</h2>

                {status && (
                    <div className={`mb-4 p-3 rounded ${status.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {status.message}
                    </div>
                )}

                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium">Nom *</label>
                        <input value={form.name} onChange={update('name')} className="mt-1 block w-full rounded-md border-gray-200" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium">Email *</label>
                        <input type="email" value={form.email} onChange={update('email')} className="mt-1 block w-full rounded-md border-gray-200" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium">Sujet</label>
                        <input value={form.subject} onChange={update('subject')} className="mt-1 block w-full rounded-md border-gray-200" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium">Message *</label>
                        <textarea value={form.message} onChange={update('message')} rows={6} className="mt-1 block w-full rounded-md border-gray-200" />
                    </div>

                    <div className="text-right">
                        <button type="submit" disabled={loading} className="btn-primary">
                            {loading ? 'Envoi...' : 'Envoyer le message'}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default Contact;