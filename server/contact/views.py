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

    # Construction du corps du message
    body_lines = [f"{k}: {v}" for k, v in data.items()]
    body_lines.append(f"(Adresse de contact de l’expéditeur : {email})")
    body = "\n".join(body_lines)

    # Simulation d’un email
    simulated_email = f"""\
===== SIMULATION ENVOI EMAIL =====
À      : contact-festival@nattmal.fr
De     : no-reply.contact@nattmal.fr
Objet  : Nouveau message [{form_type}]

Contenu :
{body}
==================================
"""

    return JsonResponse({"message": simulated_email})
