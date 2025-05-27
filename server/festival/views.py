import stripe
import io
import qrcode
from uuid import uuid4

from django.shortcuts import render
from django.conf import settings
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
from django.http import HttpResponse, JsonResponse
from django.views.decorators.http import require_GET
from django.core.mail import send_mail
from django.core.files.base import ContentFile

from rest_framework.views import APIView
from rest_framework.generics import ListAPIView
from rest_framework.response import Response
from rest_framework import status, permissions
from rest_framework.permissions import IsAuthenticated

from .models import Artist, Partner, Event, Actuality, Pass, Gallery, Snack, Zone, Order, Ticket
from .serializers import ArtistSerializer, PartnerSerializer, EventSerializer, ActualitySerializer, PassSerializer, GallerySerializer, SnackSerializer, ZoneSerializer

from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A5
from reportlab.lib.units import cm

stripe.api_key = settings.STRIPE_SECRET_KEY

class CreateCheckoutSessionView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        try:
            label = request.data.get("label", "Billet Festival Náttmál")
            price = int(request.data.get("price", 2500))
            quantity = int(request.data.get("quantity", 1))
            participants = request.data.get("participants", [])
            days = request.data.get("days", [])
            email = request.data.get("email", "")

            order = Order.objects.create(
                name=label,
                price=price,
                quantity=quantity,
                participants=participants,
                days=days if days else None,
                email=email
            )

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
        sig_header = request.META.get("HTTP_STRIPE_SIGNATURE")
        endpoint_secret = settings.STRIPE_WEBHOOK_SECRET

        try:
            event = stripe.Webhook.construct_event(payload, sig_header, endpoint_secret)
        except (ValueError, stripe.error.SignatureVerificationError):
            return Response(status=400)

        if event["type"] == "checkout.session.completed":
            session = event["data"]["object"]
            email = session.get("customer_email")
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

                for name in order.participants:
                    qr_code_str = str(uuid4())
                    qr_img = qrcode.make(qr_code_str)
                    buffer = io.BytesIO()
                    c = canvas.Canvas(buffer, pagesize=A5)
                    c.setFont("Helvetica-Bold", 16)
                    c.drawString(2 * cm, 17 * cm, "🎟 Náttmál Festival")
                    c.setFont("Helvetica", 12)
                    c.drawString(2 * cm, 15 * cm, f"Nom : {name}")
                    c.drawString(2 * cm, 14 * cm, f"Pass : {order.name}")
                    c.drawString(2 * cm, 13 * cm, f"Email : {order.email}")
                    if order.days:
                        c.drawString(2 * cm, 12 * cm, f"Jours : {', '.join(order.days)}")
                    qr_buffer = io.BytesIO()
                    qr_img.save(qr_buffer)
                    c.drawInlineImage(qr_buffer, 2 * cm, 6 * cm, 6 * cm, 6 * cm)
                    c.showPage()
                    c.save()
                    buffer.seek(0)
                    ticket = Ticket(order=order, name=name, qr_code=qr_code_str)
                    ticket.pdf.save(f"{name.replace(' ', '_')}.pdf", ContentFile(buffer.read()))
                    ticket.save()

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

class MyTicketsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        email = request.user.email
        tickets = Ticket.objects.filter(order__email=email)
        data = [
            {
                "name": ticket.name,
                "pass": ticket.order.name,
                "pdf_url": ticket.pdf.url,
            }
            for ticket in tickets
        ]
        return Response(data)

class TicketsByEmailView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request):
        email = request.query_params.get("email")
        if not email:
            return Response({"detail": "Email requis."}, status=400)

        tickets = Ticket.objects.filter(order__email=email)
        data = [
            {
                "name": ticket.name,
                "pass": ticket.order.name,
                "pdf_url": ticket.pdf.url,
            }
            for ticket in tickets
        ]
        return Response(data)

@require_GET
def fix_paths_view(request):
    def fix(model, field_name, prefix):
        for item in model.objects.all():
            field = getattr(item, field_name)
            if field and not field.name.startswith(prefix):
                field.name = f"{prefix}/{field.name.split('/')[-1]}"
                item.save()

    fix(Artist, 'picture', 'artists')
    fix(Partner, 'picture', 'partners')
    fix(Event, 'picture', 'events')
    fix(Pass, 'picture', 'passes')

    return JsonResponse({"status": "ok", "message": "Chemins corrigés"})