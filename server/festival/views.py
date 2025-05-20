from django.shortcuts import render

# Create your views here.
# festival/views.py (ajout des vues API en bas du fichier)

from rest_framework.views import APIView
from rest_framework.generics import ListAPIView
from rest_framework.response import Response
from rest_framework import status
from .models import Artist, Partner, Event, Actuality, Pass, Gallery, Snack, Zone
from .serializers import ArtistSerializer, PartnerSerializer, EventSerializer, ActualitySerializer, PassSerializer, GallerySerializer, SnackSerializer, ZoneSerializer

class ArtistListAPIView(APIView):
    def get(self, request):
        artists = Artist.objects.all()
        serializer = ArtistSerializer(artists, many=True)
        return Response(serializer.data)

class PartnerListAPIView(APIView):
    def get(self, request):
        partners = Partner.objects.all()
        serializer = PartnerSerializer(partners, many=True)
        return Response(serializer.data)

class EventListAPIView(APIView):
    def get(self, request):
        events = Event.objects.all()
        serializer = EventSerializer(events, many=True)
        return Response(serializer.data)

class ActualityListView(ListAPIView):
    queryset = Actuality.objects.all()
    serializer_class = ActualitySerializer

class PassListView(ListAPIView):
    queryset = Pass.objects.all()
    serializer_class = PassSerializer

class GalleryListView(ListAPIView):
    queryset = Gallery.objects.all()
    serializer_class = GallerySerializer

class SnackListView(ListAPIView):
    queryset = Snack.objects.all()
    serializer_class = SnackSerializer

class ZoneListView(ListAPIView):
    queryset = Zone.objects.all()
    serializer_class = ZoneSerializer

