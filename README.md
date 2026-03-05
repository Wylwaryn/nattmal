# Náttmál Festival

Projet web complet pour un festival immersif sur la culture nordique.
Frontend en React, backend en Django + PostgreSQL, billetterie intégrée avec Stripe.

---

## Démo en ligne

- Frontend : [https://nattmal.netlify.app](https://nattmal.netlify.app)
- Backend API : [https://nattmal-backend.onrender.com/api](https://nattmal-backend.onrender.com/api)

---

## Stack technique

- **Frontend** : React 18 + Vite + TailwindCSS
- **Backend** : Django 5.2 + Django REST Framework
- **Base de données** : PostgreSQL 13+
- **Paiement** : Stripe (checkout + webhooks)
- **Génération de tickets** : ReportLab (PDF) + qrcode (QR Code)

---

## Prérequis

### Python 3.11+
Installation : https://www.python.org/downloads/

### PostgreSQL 13+
Installation : https://www.postgresql.org/download/

Créer une base de données et un utilisateur :
```sql
CREATE DATABASE nattmal_db;
CREATE USER nattmal_user WITH PASSWORD 'yourpassword';
GRANT ALL PRIVILEGES ON DATABASE nattmal_db TO nattmal_user;
```

### Node.js 18+
Installation : https://nodejs.org/en/download

---

## Installation en local

### 1. Variables d'environnement

Copier `.env.example` en `.env` à la racine et renseigner les variables :
```env
DATABASE_URL=postgres://nattmal_user:yourpassword@localhost:5432/nattmal_db
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
SECRET_KEY=your_django_secret_key
DEBUG=True
```

### 2. Backend Django

```bash
cd server
python -m venv venv
source venv/bin/activate  # Windows : .\venv\Scripts\activate
pip install -r requirements.txt

python manage.py migrate
python manage.py runserver
```

### 3. Frontend React (Vite)

```bash
cd client
npm install
npm run dev
```

- Frontend : http://localhost:5173
- Backend API : http://localhost:8000

---

## Tests

### Tests unitaires Django

```bash
cd server
python manage.py test
```

### Test rapide de génération de ticket (sans Stripe)

1. Se connecter avec un compte existant ou en créer un via `/auth`
2. Accéder à `/account` et utiliser le formulaire "Créer un billet manuellement"
3. Le ticket est généré et visible immédiatement

---

## Structure du projet

```
nattmal/
├── client/                # Frontend React (Vite)
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── types/
│   │   └── utils/
│   ├── public/
│   └── index.html
│
├── server/                # Backend Django
│   ├── admin/             # Projet principal Django
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   │
│   ├── accounts/          # Gestion des comptes utilisateurs
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── models.py
│   │
│   ├── festival/          # Logique métier principale
│   │   ├── models.py
│   │   ├── views.py
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   ├── devtools.py
│   │   └── management/commands/
│   │
│   └── media/             # Fichiers uploadés (tickets PDF, images…)
│
├── .env                   # Variables d'environnement locales
├── render.yaml            # Configuration déploiement Render
└── README.md
```

---

## Déploiement sur Render

Voir le [guide de déploiement détaillé](./README_DEPLOY.md) pour les instructions complètes.

### Résumé

1. **Base PostgreSQL** : créée automatiquement via `render.yaml`
2. **Backend** : connecter Render à GitHub, utiliser `render.yaml`, ajouter les variables d'environnement (`DATABASE_URL`, `STRIPE_SECRET_KEY`, etc.)
3. **Frontend** : `npm run build` dans `/client`, puis déployer sur Vercel ou Netlify

---

## Ressources complémentaires

- [Dossier de veille technique](./veille_techno.md)
- [Guide de déploiement détaillé](./README_DEPLOY.md)

---

## Licences & crédits

Projet fictif dans le cadre d'une mise en situation professionnelle.
Design & code © 2025
