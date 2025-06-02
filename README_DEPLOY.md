# Documentation de Déploiement – Backend Náttmál

## Prérequis
- Python 3.11+
- PostgreSQL
- Clé API Stripe
- Compte Render

## Variables d’environnement
Créer un fichier `.env` contenant :
- `STRIPE_SECRET_KEY=...`
- `STRIPE_PUBLISHABLE_KEY=`
- `DATABASE_URL=postgres://...`
- `EMAIL_HOST_USER=...`
- `EMAIL_HOST_PASSWORD=...`

## Installation locale
```bash
git clone <repo_url>
cd server
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

## Déploiement Render
- Ajouter un nouveau service Web (backend Django)
- Ajouter les variables d’environnement dans l’onglet "Environment"
- Configurer les commandes :
  - build command: `pip install -r requirements.txt && python manage.py migrate`
  - start command: `gunicorn admin.wsgi`
- Ajouter le domaine dans `ALLOWED_HOSTS`
- Utiliser UptimeRobot pour éviter la mise en veille

## Astuces sécurité
- Mettre `DEBUG=False` en prod
- Utiliser `whitenoise` pour les fichiers statiques
- Forcer HTTPS avec Render