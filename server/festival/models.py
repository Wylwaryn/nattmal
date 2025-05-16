from django.db import models

class Artist(models.Model):
    name = models.CharField(max_length=100)
    picture = models.ImageField(upload_to='artists/')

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
    scene = models.CharField(max_length=100)
    picture = models.ImageField(upload_to='events/', blank=True)

    artist = models.ForeignKey('Artist', null=True, blank=True, on_delete=models.SET_NULL)
    partner = models.ForeignKey('Partner', null=True, blank=True, on_delete=models.SET_NULL)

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
