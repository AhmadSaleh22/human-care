from django.contrib import admin

from .models import Camp, CampNeed


class CampNeedInline(admin.TabularInline):
    model = CampNeed
    extra = 1


@admin.register(Camp)
class CampAdmin(admin.ModelAdmin):
    list_display = ("name", "location")
    inlines = [CampNeedInline]
