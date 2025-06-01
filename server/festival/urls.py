# Importation des fonctions de routing
from django.urls import path

# Importation des vues liées aux différentes fonctionnalités du festival
from .views import (
    ArtistListAPIView,
    PartnerListAPIView,
    EventListAPIView,
    ActualityListView,
    PassListView,
    GalleryListView,
    SnackListView,
    ZoneListView,
    CreateCheckoutSessionView,
    StripeWebhookView,
    MyTicketsView,
    TicketsByEmailView,  # ← non utilisé dans ce fichier, peut être retiré si inutile
    fix_paths_view,
)

# Import d’un outil de dev pour créer un superuser rapidement
from .devtools import create_superuser

# Définition des routes accessibles via /api/ (inclus depuis admin/urls.py)
urlpatterns = [
    # Liste des artistes
    path("artists/", ArtistListAPIView.as_view(), name="artist-list"),

    # Liste des partenaires
    path("partners/", PartnerListAPIView.as_view(), name="partner-list"),

    # Liste des événements (concerts, ateliers, etc.)
    path("programmation/", EventListAPIView.as_view(), name="event-list"),

    # Liste des actualités du festival (timeline)
    path("actualities/", ActualityListView.as_view()),

    # Liste des pass/billets disponibles
    path("passes/", PassListView.as_view()),

    # Liste des galeries média (photos, vidéos)
    path("galleries/", GalleryListView.as_view()),

    # Liste des snacks et menus
    path("snacks/", SnackListView.as_view()),

    # Coordonnées et types des zones de la carte interactive
    path("zones/", ZoneListView.as_view()),

    # Création d’une session de paiement Stripe (POST)
    path("create-checkout-session/", CreateCheckoutSessionView.as_view(), name="create-checkout-session"),

    # Endpoint pour le webhook Stripe (notification de paiement)
    path("stripe/webhook/", StripeWebhookView.as_view(), name="stripe-webhook"),

    # Liste des tickets associés à l’utilisateur connecté
    path("my-tickets/", MyTicketsView.as_view(), name="my-tickets"),

    # Route interne pour créer un superuser en dev (optionnel)
    path("create-superuser/", create_superuser),

    # Utilitaire pour corriger les chemins de fichiers en base (PDF par exemple)
    path("utils/fix-paths/", fix_paths_view),
]
