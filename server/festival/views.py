import stripe

from django.shortcuts import render

# Create your views here.
# festival/views.py (ajout des vues API en bas du fichier)
from django.conf import settings
from rest_framework.views import APIView
from rest_framework.generics import ListAPIView
from rest_framework.response import Response
from rest_framework import status
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
from django.http import HttpResponse
from django.core.mail import send_mail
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
            order.stripe_session_id = session.id
            order.save()
            return Response({"id": session.id})

        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        
@method_decorator(csrf_exempt, name='dispatch')
class StripeWebhookView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        payload = request.body
        sig_header = request.META["HTTP_STRIPE_SIGNATURE"]
        endpoint_secret = settings.STRIPE_WEBHOOK_SECRET

        try:
            event = stripe.Webhook.construct_event(payload, sig_header, endpoint_secret)
        except ValueError as e:
            return Response(status=400)
        except stripe.error.SignatureVerificationError as e:
            return Response(status=400)

        if event["type"] == "checkout.session.completed":
            session = event["data"]["object"]
            order = Order.objects.filter(stripe_session_id=session["id"]).first()
            email = session["customer_email"]

            # Retrouver la commande (si besoin, ajoute un champ stripe_session_id dans le modèle)
            order = Order.objects.filter(email=email).order_by("-created_at").first()

            if order:
                participant_lines = "\n".join(f"• {p}" for p in order.participants)
                days = ", ".join(order.days or []) or "Non précisé"
                total_price = f"{order.price / 100:.2f} €"

                message = f"""Merci pour votre commande au Náttmál Festival ! 🎉

Ticket : {order.name}
Nombre de participants : {order.quantity}
Jours : {days}
Participants :
{participant_lines}

Montant total : {total_price}

Nous avons hâte de vous retrouver !
"""

                send_mail(
                    subject="🎟 Confirmation de commande - Náttmál Festival",
                    message=message,
                    from_email="noreply@nattmal.fr",
                    recipient_list=[email],
                    fail_silently=False,
                )

        return HttpResponse(status=200)
            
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

