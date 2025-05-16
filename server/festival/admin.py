from django.contrib import admin
from .models import Artist
from .models import Event
from .models import Partner

admin.site.register(Artist)
admin.site.register(Event)
admin.site.register(Partner)