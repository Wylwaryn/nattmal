from django.urls import path
from .views import SignupView, LoginView, ProfileView, DeleteAccountView, UpdateCategoryView, UpdateUsernameView, UpdateEmailView, ChangePasswordView

urlpatterns = [
    path("signup/", SignupView.as_view(), name="signup"),
    path("login/", LoginView.as_view(), name="login"),
    path("me/", ProfileView.as_view(), name="me"),
    path("delete-account/", DeleteAccountView.as_view(), name="delete-account"),
    path("update-category/", UpdateCategoryView.as_view(), name="update-category"),
    path("update-username/", UpdateUsernameView.as_view(), name="update-username"),
    path("update-email/", UpdateEmailView.as_view(), name="update-email"),
    path("change-password/", ChangePasswordView.as_view(), name="change-password"),
]
