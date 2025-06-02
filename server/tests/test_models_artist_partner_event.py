# -*- coding: utf-8 -*-
import pytest
from festival.models import Artist, Partner, Event, Zone
from django.core.files.uploadedfile import SimpleUploadedFile

@pytest.mark.django_db
def test_create_artist():
    artist = Artist.objects.create(name="Test Artist", picture=SimpleUploadedFile("pic.jpg", b"image"))
    assert str(artist) == "Test Artist"

@pytest.mark.django_db
def test_create_partner():
    partner = Partner.objects.create(
        name="Test Partner",
        type="Sponsor",
        description="Desc",
        website="https://example.com",
        picture=SimpleUploadedFile("pic.jpg", b"image")
    )
    assert str(partner) == "Test Partner"

@pytest.mark.django_db
def test_create_event():
    artist = Artist.objects.create(name="Event Artist", picture=SimpleUploadedFile("pic.jpg", b"image"))
    zone = Zone.objects.create(id="z1", name="Zone A", x=10, y=20, zoneType="scene", info="Grande scène")
    event = Event.objects.create(
        title="Test Event",
        category="Concert",
        schedule="20:00",
        artist=artist,
        zone=zone
    )
    assert str(event) == "Test Event"