# -*- coding: utf-8 -*-
import pytest
from festival.models import Pass, Order, Ticket
from django.contrib.auth import get_user_model
from django.core.files.uploadedfile import SimpleUploadedFile

User = get_user_model()

@pytest.mark.django_db
def test_create_pass():
    pass_obj = Pass.objects.create(
        name="Weekend",
        description="Pass complet",
        price=49.99,
        picture=SimpleUploadedFile("pic.jpg", b"image")
    )
    assert str(pass_obj) == "Weekend"

@pytest.mark.django_db
def test_create_order():
    user = User.objects.create_user(username="user", password="test")
    order = Order.objects.create(
        user=user,
        name="Commande Test",
        price=9900,
        quantity=2,
        participants=["Alice", "Bob"],
        days=["samedi", "dimanche"],
        email="test@example.com"
    )
    assert str(order) == "Commande Test (99.00 €)"

@pytest.mark.django_db
def test_create_ticket():
    order = Order.objects.create(
        name="Commande T",
        price=2500,
        quantity=1,
        participants=["Charlie"],
        email="ticket@example.com"
    )
    ticket = Ticket.objects.create(
        order=order,
        name="Charlie Ticket",
        pdf=SimpleUploadedFile("ticket.pdf", b"PDF content")
    )
    assert ticket.qr_code is not None
    assert str(ticket) == "Charlie Ticket – Commande T"