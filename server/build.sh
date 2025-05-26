#!/usr/bin/env bash

# Sortie en cas d'erreur
set -o errexit

cd server

# Applique les migrations Django
echo ">>> Migration de la base de données"
python manage.py migrate

# Collecte des fichiers statiques
echo ">>> Collecte des fichiers statiques"
python manage.py collectstatic --noinput

# (Optionnel) Créer un superuser si tu veux automatiser ça aussi
# echo ">>> Création du superutilisateur"
# echo "from django.contrib.auth import get_user_model; User = get_user_model(); User.objects.create_superuser('admin', 'admin@example.com', 'adminpass') if not User.objects.filter(username='admin').exists() else None" | python manage.py shell
