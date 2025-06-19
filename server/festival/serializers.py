from rest_framework import serializers
from .models import Artist, Partner, Event, Actuality, Pass, Gallery, Snack, Zone

# Sérialiseur pour le modèle Artist
# Sert à convertir les objets Artist en JSON (et inversement si besoin)
class ArtistSerializer(serializers.ModelSerializer):
    class Meta:
        model = Artist
        fields = ['id', 'name', 'picture', 'youtube']

# Sérialiseur pour le modèle Partner
class PartnerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Partner
        fields = ['id', 'name', 'description', 'website', 'url', 'picture', 'type']

# Sérialiseur pour Event, avec un champ 'artist' déjà sérialisé
# Cela permet d'inclure les infos de l'artiste directement dans l'objet Event retourné
class EventSerializer(serializers.ModelSerializer):
    artist = ArtistSerializer(read_only=True)  # empêche l'édition via API

    class Meta:
        model = Event
        fields = ['id', 'title', 'category', 'description', 'schedule', 'picture', 'artist', 'partner', 'zone']

# Sérialiseur pour les actualités (timeline)
class ActualitySerializer(serializers.ModelSerializer):
    class Meta:
        model = Actuality
        fields = '__all__'  # tous les champs

# Sérialiseur pour les Pass (billets)
class PassSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pass
        fields = '__all__'

# Sérialiseur pour les galeries photo/vidéo
class GallerySerializer(serializers.ModelSerializer):
    class Meta:
        model = Gallery
        fields = '__all__'

# Sérialiseur pour les snacks (restauration)
class SnackSerializer(serializers.ModelSerializer):
    class Meta:
        model = Snack
        fields = '__all__'

# Sérialiseur pour les zones de la carte interactive
class ZoneSerializer(serializers.ModelSerializer):
    class Meta:
        model = Zone
        fields = '__all__'
