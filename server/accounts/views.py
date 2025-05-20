from django.contrib.auth import get_user_model, authenticate
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from rest_framework_simplejwt.tokens import RefreshToken

User = get_user_model()

class LoginView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        identify = request.data.get("identify")
        password = request.data.get("password")

        user = authenticate(request, username=identify, password=password)

        if user is None:
            # tentative via email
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

class ProfileView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user
        return Response({
            "username": user.username,
            "email": user.email,
            "category": user.category,
        })
    
class DeleteAccountView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def delete(self, request):
        user = request.user
        user.delete()
        return Response({"detail": "Compte supprimé"}, status=status.HTTP_204_NO_CONTENT)

class SignupView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        data = request.data
        username = data.get("username")
        email = data.get("email")
        password = data.get("password")
        category = data.get("category", "user")

        if not all([username, email, password]):
            return Response({"detail": "Champs manquants."}, status=status.HTTP_400_BAD_REQUEST)

        if User.objects.filter(username=username).exists():
            return Response({"detail": "Nom d'utilisateur déjà utilisé."}, status=status.HTTP_400_BAD_REQUEST)
        if User.objects.filter(email=email).exists():
            return Response({"detail": "Email déjà utilisé."}, status=status.HTTP_400_BAD_REQUEST)

        user = User.objects.create_user(username=username, email=email, password=password, category=category)
        refresh = RefreshToken.for_user(user)
        return Response({
            "refresh": str(refresh),
            "access": str(refresh.access_token),
        }, status=status.HTTP_201_CREATED)

class DeleteAccountView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def delete(self, request):
        user = request.user
        password = request.data.get("password")

        if not password or not user.check_password(password):
            return Response({"detail": "Mot de passe incorrect."}, status=status.HTTP_403_FORBIDDEN)

        user.delete()
        return Response({"detail": "Compte supprimé"}, status=status.HTTP_204_NO_CONTENT)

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
