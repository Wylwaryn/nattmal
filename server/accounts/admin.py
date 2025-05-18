from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import CustomUser

@admin.register(CustomUser)
class CustomUserAdmin(UserAdmin):
    model = CustomUser

    # Colonnes affichées dans la liste des utilisateurs
    list_display = ("username", "email", "first_name", "last_name", "is_staff", "category")

    # Champs sur lesquels on peut faire une recherche
    search_fields = ("username", "email", "first_name", "last_name")

    # Filtres dans la colonne droite
    list_filter = ("is_staff", "is_superuser", "is_active", "category")

    # Ajout de notre champ "category" dans la fiche utilisateur
    fieldsets = UserAdmin.fieldsets + (
        ("Rôle festival", {"fields": ("category",)}),
    )
