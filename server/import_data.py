import json
from pathlib import Path
from festival.models import Artist, Partner, Event, Pass, Zone, Snack, Actuality, Gallery

BASE = Path("data")  # tu peux adapter selon l’endroit où tu mets tes fichiers

# 1. ARTISTS
with open(BASE / "artists.json", encoding="utf-8") as f:
    for item in json.load(f):
        Artist.objects.update_or_create(
            id=item.get("id"),
            name=item["name"],
            picture=item["picture"]
        )

# 2. PARTNERS
with open(BASE / "partners.json", encoding="utf-8") as f:
    for item in json.load(f):
        Partner.objects.update_or_create(
            id=item.get("id"),
            name=item["name"],
            type=item["type"],
            description=item["description"],
            website=item["website"],
            url=item["url"],
            picture=item["picture"]
        )

# 3. ZONES
with open(BASE / "zones_final.json", encoding="utf-8") as f:
    for item in json.load(f):
        Zone.objects.update_or_create(
            id=item["id"],
            name=item["name"],
            x=item["x"],
            y=item["y"],
            zoneType=item["zoneType"],
            info=item["info"]
        )

# 4. EVENTS (programmation)
with open(BASE / "programmation.json", encoding="utf-8") as f:
    for item in json.load(f):
        Event.objects.update_or_create(
            id=item["id"],
            defaults={
                "title": item["title"],
                "category": item["category"],
                "description": item["description"],
                "schedule": item["schedule"],
                "picture": item["picture"],
                "artist": Artist.objects.filter(id=item.get("artist_id")).first() if item.get("artist_id") else None,
                "partner": Partner.objects.filter(id=item.get("partner_id")).first() if item.get("partner_id") else None,
                "zone": Zone.objects.filter(name=item.get("zone_name")).first() if item.get("zone_name") else None,
            }
        )


# 5. PASSES
with open(BASE / "pass.json", encoding="utf-8") as f:
    for item in json.load(f):
        Pass.objects.update_or_create(
            id=item["id"],  # 👈 important
            defaults={
                "name": item["name"],
                "description": item["description"],
                "price": item["price"],
                "picture": item["picture"]
            }
        )

# 6. SNACKS
with open(BASE / "snacks.json", encoding="utf-8") as f:
    for item in json.load(f):
        Snack.objects.update_or_create(
            id=item["id"],
            name=item["name"],
            type=item["type"],
            plats=item["menu"]["plats"],
            accompagnements=item["menu"]["accompagnements"],
            zone=Zone.objects.filter(name=item["zone_name"]).first()
        )

# 7. ACTUALITIES
with open(BASE / "actualities.json", encoding="utf-8") as f:
    for item in json.load(f):
        Actuality.objects.update_or_create(
            date=item["date"],
            title=item["title"],
            content=item["content"],
            route=item["route"],
            linkLabel=item["linkLabel"]
        )

# 8. GALLERIES
with open(BASE / "galeries.json", encoding="utf-8") as f:
    for item in json.load(f):
        Gallery.objects.update_or_create(
            year=item["year"],
            photos=item["photos"],
            videos=item["videos"]
        )

print("✅ Importation terminée.")
