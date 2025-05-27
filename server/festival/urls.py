# festival/urls.py
from django.urls import path
from .views import ArtistListAPIView, PartnerListAPIView, EventListAPIView,ActualityListView, PassListView, GalleryListView, SnackListView, ZoneListView, CreateCheckoutSessionView, StripeWebhookView, MyTicketsView, TicketsByEmailView, fix_paths_view
from .devtools import create_superuser

from django.http import JsonResponse

def ping(request):
    return JsonResponse({"status": "ok"})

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
    path("my-tickets/", MyTicketsView.as_view(), name="my-tickets"),
    path("tickets-by-email/", TicketsByEmailView.as_view(), name="tickets-by-email"),
    # path("simulate-webhook/", simulate_webhook, name="simulate-webhook"),
    # path("create-manual-ticket/", create_manual_ticket),
    path("create-superuser/", create_superuser),
    path("utils/fix-paths/", fix_paths_view),
    path("ping/", ping),
]

from django.http import HttpResponseRedirect

def redirect_root(request):
    return HttpResponseRedirect("/ping/")

urlpatterns += [
    path("", redirect_root),
]
