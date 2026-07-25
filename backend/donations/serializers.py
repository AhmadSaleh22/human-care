from rest_framework import serializers

from .models import Donation, Donor


class DonorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Donor
        fields = ["id", "name", "email", "phone", "created_at"]
        read_only_fields = ["created_at"]


class DonationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Donation
        fields = [
            "id",
            "donor",
            "name",
            "email",
            "amount",
            "currency",
            "camp",
            "note",
            "source",
            "saved_as_draft",
            "status",
            "created_at",
        ]
        read_only_fields = ["donor", "status", "created_at"]


class ProcessDonationSerializer(serializers.Serializer):
    id = serializers.IntegerField()
