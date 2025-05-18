from django.contrib.auth.models import AbstractUser
from django.db import models

class CustomUser(AbstractUser):
    CATEGORY_CHOICES = [
        ('user', 'User'),
        ('volunteer', 'Volunteer'),
        ('artist', 'Artist'),
        ('partner', 'Partner'),
    ]
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='user')
