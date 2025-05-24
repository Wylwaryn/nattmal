# festival/urls.py
from django.urls import path
from .views import ArtistListAPIView, PartnerListAPIView, EventListAPIView,ActualityListView, PassListView, GalleryListView, SnackListView, ZoneListView, CreateCheckoutSessionView, StripeWebhookView

urlpatterns = [
    path("artists/", ArtistListAPIView.as_view(), name="artist-list"),
    path("partners/", PartnerListAPIView.as_view(), name="partner-list"),
    path("programmation/", EventListAPIView.as_view(), name="event-list"),
    path("actualities/", ActualityListView.as_view()),
    path("passes/", PassListView.as_view()),
    path("galleries/", GalleryListView.as_view()),
    path("snacks/", SnackListView.as_view()),
    path("zones/", ZoneListView.as_view()),
    path("create-checkout-session/", CreateCheckoutSessionView.as_view(), name="create-checkout-session"),
    path("stripe/webhook/", StripeWebhookView.as_view(), name="stripe-webhook"),
]
