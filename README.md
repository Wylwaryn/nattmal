# Náttmál Festival

Projet web complet pour un festival immersif sur la culture nordique.
Frontend en React, backend en Django + PostgreSQL, billetterie intégrée avec Stripe.

---

## ⚙️ Prérequis

### 🐍 Python 3.11+
Installation : https://www.python.org/downloads/

### 🐘 PostgreSQL 13+
Installation : https://www.postgresql.org/download/
- Créer une base de données `nattmal_db`
- Créer un utilisateur et lui donner accès à cette base

### 📦 Node.js 18+
Installation : https://nodejs.org/en/download

---

## 📁 Structure du projet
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
│   ├── accounts/          # App Django pour gestion des comptes
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── models.py
│   │
│   ├── festival/          # App principale : logique métier
│   │   ├── models.py
│   │   ├── views.py
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   ├── devtools.py
│   │   └── management/commands/
│   │
│   └── media/             # Fichiers uploadés (tickets PDF, images…)
│
├── .env                   # Variables d’environnement locales
├── render.yaml            # Déploiement Render
└── README.md

```

---

## 🚀 Installation en local

### 1. Backend Django
```bash
cd server
python -m venv venv
source venv/bin/activate  # ou .\venv\Scripts\activate sous Windows
pip install -r requirements.txt

# Lancer la base si besoin (PostgreSQL)
# Adapter DATABASE_URL dans settings.py ou utiliser .env

python manage.py migrate
python manage.py runserver
```

### 2. Frontend React (Vite)
```bash
cd client
npm install
npm run dev
```

- React tourne sur [http://localhost:5173](http://localhost:5173)
- Django tourne sur [http://localhost:8000](http://localhost:8000)

---

## 🧪 Test rapide de génération de ticket (sans Stripe)

1. Se connecter avec un compte existant ou en créer un via `/auth`
2. Accéder à `/account` et utiliser le formulaire "Créer un billet manuellement"
3. Le ticket est généré et visible immédiatement

---

## ☁️ Déploiement sur Render

### 1. Déployer le backend
- Push du projet sur GitHub
- Connecter Render à GitHub
- Utiliser `render.yaml`
- Ajouter les env vars dans Render (`DATABASE_URL`, `STRIPE_SECRET_KEY`, etc.)

### 2. Déployer la base PostgreSQL
- Render crée la base avec `render.yaml`
- Liaison automatique avec le backend via `DATABASE_URL`

### 3. Déployer le frontend
- Faire `npm run build` dans `/client`
- Uploader sur Vercel / Netlify **ou** intégrer dans Django

---

## ✅ Stack technique
- React 18 + Vite + TailwindCSS
- Django 5.2 + PostgreSQL
- Stripe (paiement + webhooks)
- PDF (reportlab) + QR code (qrcode)

---

## 📄 Licences & crédits
Projet fictif dans le cadre d’une mise en situation professionnelle.
Design & code © 2025

## 🧪 Tests

Lancer les tests unitaires avec Django :

```bash
cd server
python manage.py test


2. **Ajout de lien vers la démo (si dispo)** :
```md
## 🌐 Démo en ligne

- Frontend : [https://nattmal.netlify.app](https://nattmal.netlify.app)
- Backend API : [https://nattmal-backend.onrender.com/api](https://nattmal-backend.onrender.com/api)



## 📚 Ressources complémentaires

- [Dossier de veille technique](./veille_techno.md)
- [Guide de déploiement détaillé](./README_DEPLOY.md)