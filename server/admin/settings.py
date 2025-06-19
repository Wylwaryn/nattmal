from pathlib import Path
from decouple import config
from dotenv import load_dotenv
import os
import dj_database_url
from datetime import timedelta

# === BASE & ENVIRONNEMENT ===

BASE_DIR = Path(__file__).resolve().parent.parent
SECRET_KEY = 'django-insecure-dwu!a+^^k%+ho$4c8t(0)c@^3251l71)q3e26q8x&+j_3nkz@o'  # ⚠️ à cacher en prod
DEBUG = True  # ⚠️ mettre False en production
ALLOWED_HOSTS = ["nattmal.onrender.com", "127.0.0.1", "localhost",]

# CORS autorisé depuis le frontend hébergé
CORS_ALLOWED_ORIGINS = [
    "https://nattmal.netlify.app",
     "http://localhost:5173",
]

# === APPS ===

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',

    'corsheaders',               # CORS pour React
    'rest_framework',            # API Django REST
    'festival',                  # app principale
    'accounts',                  # gestion utilisateurs
    "contact",                   # gestion de l'envoie des formulaires
]

# === MIDDLEWARE ===

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',  # pour servir les fichiers statiques
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

# === ROUTING ===

ROOT_URLCONF = 'admin.urls'
WSGI_APPLICATION = 'admin.wsgi.application'

# === TEMPLATES (non utilisés ici) ===

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

# === BASE DE DONNÉES (via DATABASE_URL) ===

BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")

DATABASES = {
    'default': dj_database_url.config(default=None, conn_max_age=600)
}
# if DATABASES['default'] is None:
#     raise Exception("🚨 La variable d'environnement DATABASE_URL est manquante !")

# === VALIDATEURS DE MOT DE PASSE ===

AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator'},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator'},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]

# === INTERNATIONALISATION ===

LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'UTC'
USE_I18N = True
USE_TZ = True

# === FICHIERS STATIQUES & MÉDIAS ===

STATIC_URL = 'static/'
STATIC_ROOT = os.path.join(BASE_DIR, 'staticfiles')
STATICFILES_STORAGE = "whitenoise.storage.CompressedManifestStaticFilesStorage"

MEDIA_URL = '/media/'
MEDIA_ROOT = os.path.join(BASE_DIR, 'media')

# === UTILISATEUR CUSTOM ===

AUTH_USER_MODEL = 'accounts.CustomUser'

# === STRIPE ===

STRIPE_SECRET_KEY = config("STRIPE_SECRET_KEY")
STRIPE_PUBLISHABLE_KEY = config("STRIPE_PUBLISHABLE_KEY")
STRIPE_WEBHOOK_SECRET = "whsec_..."  # à sécuriser

# === EMAIL SMTP ===

EMAIL_BACKEND = 'django.core.mail.backends.smtp.EmailBackend'
EMAIL_HOST = 'smtp.gmail.com'
EMAIL_PORT = 587
EMAIL_USE_TLS = True
EMAIL_HOST_USER = config("EMAIL_HOST_USER")
EMAIL_HOST_PASSWORD = config("EMAIL_HOST_PASSWORD")
DEFAULT_FROM_EMAIL = "no-reply@nattmal.fr"

# === AUTHENTIFICATION API (JWT) ===

REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': (
        'rest_framework_simplejwt.authentication.JWTAuthentication',
    )
}

SIMPLE_JWT = {
    'ACCESS_TOKEN_LIFETIME': timedelta(days=7),
    'REFRESH_TOKEN_LIFETIME': timedelta(days=30),
}

# === CLÉ AUTO PAR DÉFAUT ===

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'
