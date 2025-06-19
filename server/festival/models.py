from django.db import models
from uuid import uuid4
from django.conf import settings

class Artist(models.Model):
    name = models.CharField(max_length=100)
    picture = models.ImageField(upload_to='artists/')
    youtube = models.CharField(max_length=100, blank=True, null=True)

    def __str__(self):
        return self.name

class Event(models.Model):
    CATEGORIES = [
        ('Concert', 'Concert'),
        ('DJ Set', 'DJ Set'),
        ('Atelier', 'Atelier'),
        ('Reconstitution', 'Reconstitution'),
        ('Danse', 'Danse'),
        ('Spectacle', 'Spectacle'),
        ('Autre', 'Autre'),
    ]

    title = models.CharField(max_length=200)
    category = models.CharField(max_length=20, choices=CATEGORIES)
    description = models.TextField(blank=True)
    schedule = models.CharField(max_length=100)
    picture = models.ImageField(upload_to='events/', blank=True)

    artist = models.ForeignKey('Artist', null=True, blank=True, on_delete=models.SET_NULL)
    partner = models.ForeignKey('Partner', null=True, blank=True, on_delete=models.SET_NULL)
    zone = models.ForeignKey('Zone', to_field='name', null=True, blank=True, on_delete=models.SET_NULL)

    def __str__(self):
        return self.title



class Partner(models.Model):
    name = models.CharField(max_length=100)
    type = models.CharField(max_length=100)
    description = models.TextField()
    website = models.CharField(max_length=200)
    url = models.URLField(blank=True)
    picture = models.ImageField(upload_to='partners/')

    def __str__(self):
        return self.name
    
class Pass(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField()
    price = models.DecimalField(max_digits=6, decimal_places=2)
    picture = models.ImageField(upload_to='passes/')

    def __str__(self):
        return self.name
    class Meta:
        verbose_name_plural = "Passes"


class Zone(models.Model):
    id = models.CharField(primary_key=True, max_length=100)
    name = models.CharField(max_length=100, unique=True)
    x = models.IntegerField()
    y = models.IntegerField()
    zoneType = models.CharField(max_length=50)
    info = models.TextField()

    def __str__(self):
        return f"{self.name} ({self.zoneType})"

class Snack(models.Model):
    id = models.CharField(primary_key=True, max_length=100)
    name = models.CharField(max_length=100)
    type = models.CharField(max_length=100)
    plats = models.JSONField()
    accompagnements = models.JSONField()
    zone = models.ForeignKey('Zone', to_field='name', null=True, blank=True, on_delete=models.SET_NULL)

    def __str__(self):
        return self.name


class Actuality(models.Model):
    date = models.CharField(max_length=100)
    title = models.CharField(max_length=200)
    content = models.TextField()
    route = models.CharField(max_length=100)
    linkLabel = models.CharField(max_length=100)

    def __str__(self):
        return f"{self.date} – {self.title}"
    class Meta:
        verbose_name_plural = "Actualities"

class Gallery(models.Model):
    year = models.CharField(max_length=4)
    photos = models.JSONField()
    videos = models.JSONField()

    def __str__(self):
        return f"Galerie {self.year}"
    class Meta:
        verbose_name_plural = "Galeries"

class Order(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, blank=True, on_delete=models.SET_NULL)
    name = models.CharField(max_length=100)
    price = models.IntegerField()  # en centimes
    quantity = models.IntegerField()
    participants = models.JSONField()
    days = models.JSONField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    email = models.EmailField()
    stripe_session_id = models.CharField(max_length=255, blank=True, null=True)

    def __str__(self):
        return f"{self.name} ({self.price/100:.2f} €)"

class Ticket(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name="tickets")
    name = models.CharField(max_length=200)
    qr_code = models.CharField(max_length=64, unique=True, default=uuid4)
    pdf = models.FileField(upload_to="tickets/")

    def __str__(self):
        return f"{self.name} – {self.order.name}"