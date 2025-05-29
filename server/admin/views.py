from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.core.mail import send_mail
import json

@api_view(['POST'])
def submit_contact_form(request):
    data = request.data
    form_type = data.get("type")

    if form_type not in ["artiste", "partenaire", "usager", "benevole"]:
        return Response({"error": "Type de formulaire invalide"}, status=status.HTTP_400_BAD_REQUEST)

    email = data.get("email") or data.get("adresse_email")  # selon nom du champ
    if not email:
        return Response({"error": "Email requis"}, status=status.HTTP_400_BAD_REQUEST)

    # Corps du mail : contenu formaté en texte brut
    body = "\n".join(f"{key} : {value}" for key, value in data.items())

    send_mail(
        subject=f"Formulaire {form_type}",
        message=body,
        from_email="no-reply@nattmal.fr",
        recipient_list=["contact.forms@nattmal.fr"],
        fail_silently=False,
    )

    return Response({"message": "Formulaire reçu, merci !"}, status=status.HTTP_200_OK)
