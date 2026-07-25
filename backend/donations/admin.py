from django.contrib import admin

from .models import Donation, Donor


@admin.register(Donor)
class DonorAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "phone", "created_at")


@admin.register(Donation)
class DonationAdmin(admin.ModelAdmin):
    list_display = ("name", "amount", "currency", "camp", "status", "created_at")
    list_filter = ("status", "currency")
