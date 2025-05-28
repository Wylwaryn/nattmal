from rest_framework import serializers
from .models import Artist, Partner, Event, Actuality, Pass, Gallery, Snack, Zone

class ArtistSerializer(serializers.ModelSerializer):
    class Meta:
        model = Artist
        fields = ['id', 'name', 'picture']

class PartnerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Partner
        fields = ['id', 'name', 'description', 'website', 'url', 'picture', 'type']

class EventSerializer(serializers.ModelSerializer):
    artist = ArtistSerializer(read_only=True)
    class Meta:
        model = Event
        fields = ['id', 'title', 'category', 'description', 'schedule', 'picture', 'artist', 'partner', 'zone']

class ActualitySerializer(serializers.ModelSerializer):
    class Meta:
        model = Actuality
        fields = '__all__'

class PassSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pass
        fields = '__all__'

class GallerySerializer(serializers.ModelSerializer):
    class Meta:
        model = Gallery
        fields = '__all__'

class SnackSerializer(serializers.ModelSerializer):
    class Meta:
        model = Snack
        fields = '__all__'

class ZoneSerializer(serializers.ModelSerializer):
    class Meta:
        model = Zone
        fields = '__all__'
