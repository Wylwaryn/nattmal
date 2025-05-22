import stripe

from django.shortcuts import render

# Create your views here.
# festival/views.py (ajout des vues API en bas du fichier)
from django.conf import settings
from rest_framework.views import APIView
from rest_framework.generics import ListAPIView
from rest_framework.response import Response
from rest_framework import status
from .models import Artist, Partner, Event, Actuality, Pass, Gallery, Snack, Zone, Order
from .serializers import ArtistSerializer, PartnerSerializer, EventSerializer, ActualitySerializer, PassSerializer, GallerySerializer, SnackSerializer, ZoneSerializer
from rest_framework import status, permissions

stripe.api_key = settings.STRIPE_SECRET_KEY

class CreateCheckoutSessionView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        try:
            # Récupération des infos
            label = request.data.get("label", "Billet Festival Náttmál")
            price = int(request.data.get("price", 2500))  # en centimes
            quantity = int(request.data.get("quantity", 1))
            participants = request.data.get("participants", [])
            days = request.data.get("days", [])
            email = request.data.get("email", "")

            # Création de la commande dans la base
            order = Order.objects.create(
                name=label,
                price=price,
                quantity=quantity,
                participants=participants,
                days=days if days else None,
                email=email
            )

            # Création de la session Stripe
            session = stripe.checkout.Session.create(
                payment_method_types=["card"],
                line_items=[{
                    "price_data": {
                        "currency": "eur",
                        "product_data": {
                            "name": label,
                        },
                        "unit_amount": price,
                    },
                    "quantity": quantity,
                }],
                mode="payment",
                success_url="http://localhost:5173/success",
                cancel_url="http://localhost:5173/cancel",
            )

            return Response({"id": session.id})

        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        
class ArtistListAPIView(APIView):
    def get(self, request):
        artists = Artist.objects.all()
        serializer = ArtistSerializer(artists, many=True)
        return Response(serializer.data)

class PartnerListAPIView(APIView):
    def get(self, request):
        partners = Partner.objects.all()
        serializer = PartnerSerializer(partners, many=True)
        return Response(serializer.data)

class EventListAPIView(APIView):
    def get(self, request):
        events = Event.objects.all()
        serializer = EventSerializer(events, many=True)
        return Response(serializer.data)

class ActualityListView(ListAPIView):
    queryset = Actuality.objects.all()
    serializer_class = ActualitySerializer

class PassListView(ListAPIView):
    queryset = Pass.objects.all()
    serializer_class = PassSerializer

class GalleryListView(ListAPIView):
    queryset = Gallery.objects.all()
    serializer_class = GallerySerializer

class SnackListView(ListAPIView):
    queryset = Snack.objects.all()
    serializer_class = SnackSerializer

class ZoneListView(ListAPIView):
    queryset = Zone.objects.all()
    serializer_class = ZoneSerializer

