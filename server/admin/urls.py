from django.contrib import admin
from django.conf import settings
from django.conf.urls.static import static
from django.urls import include, path
from django.http import HttpResponseRedirect, JsonResponse

from .views import submit_contact_form

# Simple endpoint pour vérifier que le backend est bien en ligne (ping/ → status ok)
def ping(request):
    return JsonResponse({"status": "ok"})

# Redirection par défaut vers /ping/ si on accède à la racine du domaine
def redirect_root(request):
    return HttpResponseRedirect("/ping/")

urlpatterns = [
    path('admin/', admin.site.urls),  # Interface d'administration Django

    # Routes liées à l'authentification, au profil, etc. (login, signup, me, etc.)
    path('api/', include('accounts.urls')),

    # Routes principales du festival (artistes, events, billets, etc.)
    path('api/', include('festival.urls')),

    # Formulaire de contact (usager, bénévole, artiste, etc.)
    path('api/contact/', submit_contact_form, name='contact-form'),

    # Route de test/monitoring (GET /ping → {"status": "ok"})
    path("ping/", ping),

    # Redirige "/" vers "/ping/"
    path("", redirect_root),
]

# Sert les fichiers médias en développement
urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
