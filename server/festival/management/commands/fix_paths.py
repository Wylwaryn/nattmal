from django.core.management.base import BaseCommand
from festival.models import Artist, Partner, Event, Pass

def fix(model, field_name, prefix):
    items = model.objects.all()
    for item in items:
        field = getattr(item, field_name)
        if field and not field.name.startswith(prefix):
            field.name = f"{prefix}/{field.name.split('/')[-1]}"
            item.save()

class Command(BaseCommand):
    def handle(self, *args, **kwargs):
        fix(Artist, 'picture', 'artists')
        fix(Partner, 'picture', 'partners')
        fix(Event, 'picture', 'events')
        fix(Pass, 'picture', 'passes')
        self.stdout.write(self.style.SUCCESS("Tous les chemins d’images corrigés."))
