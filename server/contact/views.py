from django.http import JsonResponse, HttpResponseBadRequest
from django.views.decorators.csrf import csrf_exempt
import json

@csrf_exempt
def submit_contact_form(request):
    if request.method != "POST":
        return HttpResponseBadRequest("Méthode non autorisée")

    try:
        data = json.loads(request.body)
    except Exception:
        return HttpResponseBadRequest("Format JSON invalide")

    form_type = data.get("type")
    email = data.get("email") or data.get("adresse_email")
    if form_type not in ["artiste", "partenaire", "usager", "benevole"] or not email:
        return HttpResponseBadRequest("Champs invalides")

    # Pour test : afficher les données dans la console au lieu d’envoyer un mail
    print("===== FORMULAIRE REÇU =====")
    print(f"Type: {form_type}")
    print(f"Email: {email}")
    print("Contenu complet :")
    for k, v in data.items():
        print(f"{k}: {v}")
    print("============================")

    return JsonResponse({"message": "Formulaire reçu (test local sans envoi)!"})
