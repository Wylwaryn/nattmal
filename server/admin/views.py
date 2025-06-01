from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.core.mail import send_mail

@api_view(['POST'])
def submit_contact_form(request):
    data = request.data
    form_type = data.get("type")

    # Vérifie que le type de formulaire est valide
    if form_type not in ["artiste", "partenaire", "usager", "benevole"]:
        return Response({"error": "Type de formulaire invalide"}, status=status.HTTP_400_BAD_REQUEST)

    # Récupère l'email — certains formulaires utilisent "email", d'autres "adresse_email"
    email = data.get("email") or data.get("adresse_email")
    if not email:
        return Response({"error": "Email requis"}, status=status.HTTP_400_BAD_REQUEST)

    # Construit le corps du message à partir des données reçues
    body = "\n".join(f"{key} : {value}" for key, value in data.items())

    # Envoie l'email à l'adresse de réception configurée
    send_mail(
        subject=f"Formulaire {form_type}",
        message=body,
        from_email="no-reply@nattmal.fr",
        recipient_list=["contact.forms@nattmal.fr"],
        fail_silently=False,
    )

    return Response({"message": "Formulaire reçu, merci !"}, status=status.HTTP_200_OK)
