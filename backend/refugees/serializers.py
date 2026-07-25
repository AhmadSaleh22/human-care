from rest_framework import serializers

from .models import Refugee


class RefugeeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Refugee
        fields = ["id", "name", "age", "gender", "camp_location", "registration_date"]
        read_only_fields = ["registration_date"]
