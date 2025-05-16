import json
import os
from django.core.management.base import BaseCommand
from django.conf import settings
from festival.models import Event, Artist, Partner

class Command(BaseCommand):
    help = 'Importe les événements depuis programmation.json'

    def handle(self, *args, **kwargs):
        file_path = os.path.join(settings.BASE_DIR, 'data', 'programmation.json')

        with open(file_path, 'r', encoding='utf-8') as f:
            data = json.load(f)

        for item in data:
            artist = Artist.objects.filter(id=item['artist_id']).first() if item['artist_id'] else None
            partner = Partner.objects.filter(id=item['partner_id']).first() if item['partner_id'] else None

            event, created = Event.objects.get_or_create(
                title=item['title'],
                defaults={
                    'category': item['category'],
                    'description': item['description'],
                    'schedule': item['schedule'],
                    'scene': item['scene'],
                    'picture': item['picture'],
                    'artist': artist,
                    'partner': partner,
                }
            )

            if created:
                self.stdout.write(self.style.SUCCESS(f"Ajouté : {event.title}"))
            else:
                self.stdout.write(f"Déjà présent : {event.title}")
