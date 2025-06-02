# -*- coding: utf-8 -*-
import pytest
from festival.models import Snack, Zone

@pytest.mark.django_db
def test_create_zone():
    zone = Zone.objects.create(id="z1", name="Zone A", x=10, y=20, zoneType="Concert", info="Grande scène")
    assert str(zone) == "Zone A (Concert)"

@pytest.mark.django_db
def test_create_snack():
    zone = Zone.objects.create(id="z2", name="Zone B", x=5, y=5, zoneType="Snack", info="Stand food")
    snack = Snack.objects.create(
        id="s1",
        name="Test Snack",
        type="Food",
        plats={"burger": 5},
        accompagnements={"fries": 2},
        zone=zone
    )
    assert str(snack) == "Test Snack"