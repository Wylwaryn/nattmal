# from rest_framework.decorators import api_view, permission_classes
# from rest_framework.permissions import IsAuthenticated
# from rest_framework.response import Response
# from uuid import uuid4
# import io
# import qrcode
# from reportlab.pdfgen import canvas
# from reportlab.lib.pagesizes import A5
# from reportlab.lib.units import cm
# from django.core.files.base import ContentFile
# from .models import Order, Ticket
# from PIL import Image

# @api_view(["POST"])
# def simulate_webhook(request):
#     try:
#         order = Order.objects.latest("created_at")
#         email = order.email

#         for name in order.participants:
#             qr_code_str = str(uuid4())
#             qr_img = qrcode.make(qr_code_str)
#             buffer = io.BytesIO()
#             c = canvas.Canvas(buffer, pagesize=A5)
#             c.setFont("Helvetica-Bold", 16)
#             c.drawString(2 * cm, 17 * cm, "🎟 Náttmál Festival")
#             c.setFont("Helvetica", 12)
#             c.drawString(2 * cm, 15 * cm, f"Nom : {name}")
#             c.drawString(2 * cm, 14 * cm, f"Pass : {order.name}")
#             c.drawString(2 * cm, 13 * cm, f"Email : {email}")
#             if order.days:
#                 c.drawString(2 * cm, 12 * cm, f"Jours : {', '.join(order.days)}")

#             qr_buffer = io.BytesIO()
#             qr_img.save(qr_buffer)
#             c.drawInlineImage(qr_buffer, 2 * cm, 6 * cm, 6 * cm, 6 * cm)
#             c.showPage()
#             c.save()

#             buffer.seek(0)
#             ticket = Ticket(order=order, name=name, qr_code=qr_code_str)
#             ticket.pdf.save(f"{name.replace(' ', '_')}.pdf", ContentFile(buffer.read()))
#             print("✅ PDF sauvegardé pour", name)
#             ticket.save()

#         return Response({"detail": "Simulation réussie. Tickets générés."})

#     except Order.DoesNotExist:
#         return Response({"detail": "Aucune commande trouvée."}, status=404)

# @api_view(["POST"])
# @permission_classes([IsAuthenticated])
# def create_manual_ticket(request):
#     name = request.data.get("name")
#     pass_name = request.data.get("pass", "Pass Test")
#     days = request.data.get("days", [])

#     if not name:
#         return Response({"detail": "Nom du participant requis."}, status=400)

#     order = Order.objects.create(
#         name=pass_name,
#         price=0,
#         quantity=1,
#         participants=[name],
#         days=days,
#         email=request.user.email,
#         stripe_session_id="manual",
#     )

#     qr_code_str = str(uuid4())
#     qr_img = qrcode.make(qr_code_str)
#     buffer = io.BytesIO()
#     c = canvas.Canvas(buffer, pagesize=A5)
#     c.setFont("Helvetica-Bold", 16)
#     c.drawString(2 * cm, 17 * cm, "🎟 Náttmál Festival")
#     c.setFont("Helvetica", 12)
#     c.drawString(2 * cm, 15 * cm, f"Nom : {name}")
#     c.drawString(2 * cm, 14 * cm, f"Pass : {pass_name}")
#     c.drawString(2 * cm, 13 * cm, f"Email : {request.user.email}")
#     if days:
#         c.drawString(2 * cm, 12 * cm, f"Jours : {', '.join(days)}")

#     qr_buffer = io.BytesIO()
#     qr_img.save(qr_buffer, format='PNG')
#     qr_buffer.seek(0)
#     pil_img = Image.open(qr_buffer)
#     c.drawInlineImage(pil_img, 2 * cm, 6 * cm, 6 * cm, 6 * cm)
#     c.showPage()
#     c.save()

#     buffer.seek(0)
#     ticket = Ticket(order=order, name=name, qr_code=qr_code_str)
#     ticket.pdf.save(f"{name.replace(' ', '_')}_manual.pdf", ContentFile(buffer.read()))
#     ticket.save()

#     return Response({"detail": "Billet généré.", "pdf_url": ticket.pdf.url})

# from django.contrib.auth import get_user_model
# from rest_framework.decorators import api_view
# from rest_framework.response import Response
# from rest_framework.decorators import permission_classes
# from rest_framework.permissions import AllowAny

# @api_view(['POST'])
# @permission_classes([AllowAny])
# def create_superuser(request):
#     from django.contrib.auth import get_user_model
#     User = get_user_model()

#     user = User.objects.filter(is_superuser=True).first()
#     if user:
#         user.set_password("D@ntrezortixcke1")
#         user.save()
#         return Response({"status": "mot de passe mis à jour"})

#     user = User.objects.create_superuser(
#         username="Wyllwaryn",
#         email="marcinmatthieu@gmail.com",
#         password="D@ntrezortixcke1"
#     )
#     return Response({"status": "superuser créé"})
