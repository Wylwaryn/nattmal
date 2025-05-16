import json
import os
from django.core.management.base import BaseCommand
from festival.models import Artist
from django.conf import settings

class Command(BaseCommand):
    help = 'Importe les artistes depuis artists.json'

    def handle(self, *args, **kwargs):
        # chemin vers le fichier JSON
        file_path = os.path.join(settings.BASE_DIR, 'data', 'artists.json')

        with open(file_path, 'r', encoding='utf-8') as file:
            data = json.load(file)

        for item in data:
            artist, created = Artist.objects.get_or_create(
                name=item['name'],
                defaults={'picture': item['picture']}
            )
            if created:
                self.stdout.write(self.style.SUCCESS(f"Ajouté : {artist.name}"))
            else:
                self.stdout.write(f"Déjà présent : {artist.name}")
