import json
import os
from django.core.management.base import BaseCommand
from django.conf import settings
from festival.models import Partner

class Command(BaseCommand):
    help = 'Importe les partenaires depuis partners.json'

    def handle(self, *args, **kwargs):
        file_path = os.path.join(settings.BASE_DIR, 'data', 'partners.json')

        with open(file_path, 'r', encoding='utf-8') as f:
            data = json.load(f)

        for item in data:
            partner, created = Partner.objects.get_or_create(
                name=item['name'],
                defaults={
                    'type': item['type'],
                    'description': item['description'],
                    'website': item['website'],
                    'url': item['url'],
                    'picture': item['picture'],
                }
            )

            if created:
                self.stdout.write(self.style.SUCCESS(f"Ajouté : {partner.name}"))
            else:
                self.stdout.write(f"Déjà présent : {partner.name}")
