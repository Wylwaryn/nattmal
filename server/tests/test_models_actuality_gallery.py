# -*- coding: utf-8 -*-
import pytest
from festival.models import Actuality, Gallery

@pytest.mark.django_db
def test_create_actuality():
    act = Actuality.objects.create(
        date="2025-06-01",
        title="Annonce",
        content="Contenu",
        route="actualites",
        linkLabel="Lire"
    )
    assert str(act) == "2025-06-01 – Annonce"

@pytest.mark.django_db
def test_create_gallery():
    gal = Gallery.objects.create(
        year="2024",
        photos=["photo1.jpg"],
        videos=["video1.mp4"]
    )
    assert str(gal) == "Galerie 2024"