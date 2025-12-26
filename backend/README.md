# Backend — Support d'upload sur Cloudinary

Ce backend fournit un point d'upload vers Cloudinary pour les administrateurs.

Variables d'environnement (voir `.env.example`) :

- `MONGODB_URI` : chaîne de connexion MongoDB
- `PORT` : port du serveur
- `JWT_SECRET` : secret utilisé pour signer les JWT admin
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` : configuration SMTP pour l'envoi des emails depuis la route contact
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` : identifiants Cloudinary
- `CLOUDINARY_FOLDER` : dossier Cloudinary optionnel (par défaut : `portfolio`)

Point d'upload (réservé aux admins) :

- `POST /api/uploads`
  - En-tête : `Authorization: Bearer <token>`
  - Champ de formulaire : `file` (fichier unique)
  - Retourne : JSON avec le résultat Cloudinary (par exemple `result.secure_url`)

Exemple (PowerShell) :

```powershell
$token = "<VOTRE_JWT_ADMIN>"
curl -X POST "http://localhost:4000/api/uploads" -H "Authorization: Bearer $token" -F "file=@C:/chemin/vers/image.jpg"
```

Remarques :

- La route stocke le fichier directement sur Cloudinary et renvoie l'objet de réponse de Cloudinary. Utilisez `result.secure_url` pour enregistrer l'URL du média dans vos enregistrements de projet.
- Les courtes vidéos sont prises en charge : le serveur détecte le type MIME et utilise `resource_type=video` quand nécessaire.

Prochaines étapes possibles (je peux les implémenter) :

- Faire en sorte que `POST /api/projects` accepte un multipart contenant le fichier et effectue automatiquement l'upload vers Cloudinary avant de créer l'enregistrement projet.
- Ajouter un script de création d'admin initial (seed) en lisant `ADMIN_EMAIL` / `ADMIN_PASSWORD` depuis `.env`.
- Intégrer l'upload côté frontend : uploader le fichier vers `/api/uploads`, puis fournir `secure_url` au endpoint de création de projet.
