# Documentation de Déploiement – Projet Náttmál

## 🌐 Frontend – React (Netlify)

### Prérequis
- Node.js 18+
- Compte Netlify

### Installation locale
```bash
cd client
npm install
npm run dev
```

### Déploiement Netlify
- Lier le repo Git sur Netlify
- Configuration :
  - **Build command** : `npm run build`
  - **Publish directory** : `dist`
- Activer HTTPS (automatique)
- Ajouter un fichier `_redirects` à la racine de `dist/` :
  ```
  /* /index.html 200
  ```
- (Optionnel) Ajouter des variables d’environnement dans Netlify (par ex : `VITE_API_URL`)

---

## 🔧 Backend – Django (Render)

### Prérequis
- Python 3.11+
- PostgreSQL
- Clé API Stripe
- Compte Render

### Variables d’environnement (`.env`)
```
STRIPE_SECRET_KEY=...
STRIPE_PUBLISHABLE_KEY=...
DATABASE_URL=postgres://...
EMAIL_HOST_USER=...
EMAIL_HOST_PASSWORD=...
```

### Installation locale
```bash
git clone <repo_url>
cd server
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### Déploiement Render
- Créer un **service Web** (backend Django)
- Ajouter les variables d’environnement dans l’onglet **Environment**
- Configurer :
  - Build command :
    ```bash
    pip install -r requirements.txt && python manage.py migrate
    ```
  - Start command :
    ```bash
    gunicorn admin.wsgi
    ```
- Ajouter le domaine Render dans `ALLOWED_HOSTS`
- Activer HTTPS
- (Optionnel) UptimeRobot pour éviter la mise en veille

### Sécurité
- `DEBUG=False` en prod
- `whitenoise` activé pour les fichiers statiques
- HTTPS forcé (Render)