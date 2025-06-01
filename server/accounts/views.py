from django.contrib.auth import get_user_model, authenticate
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from rest_framework_simplejwt.tokens import RefreshToken
import re

User = get_user_model()

# Fonction utilitaire pour valider la robustesse d’un mot de passe
def is_strong_password(password: str) -> bool:
    return (
        len(password) >= 8 and
        re.search(r"[A-Z]", password) and         # majuscule
        re.search(r"[a-z]", password) and         # minuscule
        re.search(r"[0-9]", password) and         # chiffre
        re.search(r"[!@#$%^&*(),.?\":{}|<>]", password)  # spécial
    )

# Connexion d’un utilisateur avec identifiant (nom ou email)
class LoginView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        identify = request.data.get("identify")
        password = request.data.get("password")

        user = authenticate(request, username=identify, password=password)

        if user is None:
            # Si pas trouvé par username, tentative via email
            try:
                user_obj = User.objects.get(email=identify)
                user = authenticate(request, username=user_obj.username, password=password)
            except User.DoesNotExist:
                pass

        if user is not None:
            refresh = RefreshToken.for_user(user)
            return Response({
                "refresh": str(refresh),
                "access": str(refresh.access_token),
            })

        return Response({"detail": "Identifiants invalides."}, status=status.HTTP_401_UNAUTHORIZED)

# Vue de récupération des infos du profil connecté
class ProfileView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user
        return Response({
            "username": user.username,
            "email": user.email,
            "category": user.category,
        })

# Inscription d’un utilisateur
class SignupView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        data = request.data
        username = data.get("username")
        email = data.get("email")
        password = data.get("password")
        category = data.get("category", "user")

        if not all([username, email, password]):
            return Response({"detail": "Champs manquants."}, status=400)

        if not is_strong_password(password):
            return Response({
                "detail": "Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial."
            }, status=400)

        if User.objects.filter(username=username).exists():
            return Response({"detail": "Nom d'utilisateur déjà utilisé."}, status=400)

        if User.objects.filter(email=email).exists():
            return Response({"detail": "Email déjà utilisé."}, status=400)

        user = User.objects.create_user(username=username, email=email, password=password, category=category)
        refresh = RefreshToken.for_user(user)

        return Response({
            "refresh": str(refresh),
            "access": str(refresh.access_token),
        }, status=status.HTTP_201_CREATED)

# Suppression de compte avec vérification du mot de passe
class DeleteAccountView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def delete(self, request):
        user = request.user
        password = request.data.get("password")

        if not password or not user.check_password(password):
            return Response({"detail": "Mot de passe incorrect."}, status=403)

        user.delete()
        return Response({"detail": "Compte supprimé"}, status=status.HTTP_204_NO_CONTENT)

# Mise à jour de la catégorie de l’utilisateur (visiteur, bénévole, etc.)
class UpdateCategoryView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def patch(self, request):
        user = request.user
        new_category = request.data.get("category")
        valid_categories = dict(User.CATEGORY_CHOICES).keys()

        if new_category not in valid_categories:
            return Response({"detail": "Catégorie invalide"}, status=400)

        user.category = new_category
        user.save()
        return Response({"detail": "Catégorie mise à jour"}, status=200)

# Mise à jour du nom d’utilisateur
class UpdateUsernameView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def patch(self, request):
        new_username = request.data.get("username")
        if not new_username:
            return Response({"detail": "Nom d'utilisateur requis."}, status=400)

        if User.objects.filter(username=new_username).exists():
            return Response({"detail": "Ce nom d'utilisateur est déjà utilisé."}, status=400)

        user = request.user
        user.username = new_username
        user.save()
        return Response({"detail": "Nom d'utilisateur mis à jour."}, status=200)

class UpdateEmailView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def patch(self, request):
        new_email = request.data.get("email")
        if not new_email:
            return Response({"detail": "Email requis."}, status=400)

        if User.objects.filter(email=new_email).exists():
            return Response({"detail": "Cet email est déjà lié à un compte"}, status=400)

        user = request.user
        user.email = new_email
        user.save()
        return Response({"detail": "Email mis à jour."}, status=200)

# Modification du mot de passe
class ChangePasswordView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        user = request.user
        old_password = request.data.get("old_password")
        new_password = request.data.get("new_password")

        if not user.check_password(old_password):
            return Response({"detail": "Mot de passe actuel incorrect."}, status=403)

        # vérification de la robustesse du mot de passe.
        if not is_strong_password(new_password):
            return Response({
                "detail": "Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial."
            }, status=400)

        user.set_password(new_password)
        user.save()
        return Response({"detail": "Mot de passe mis à jour avec succès."}, status=200)
