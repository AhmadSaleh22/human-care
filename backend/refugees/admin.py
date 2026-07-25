from django.contrib import admin

from .models import Refugee


@admin.register(Refugee)
class RefugeeAdmin(admin.ModelAdmin):
    list_display = ("name", "age", "gender", "camp_location", "registration_date")
    list_filter = ("camp_location", "gender")
    search_fields = ("name",)
