from django.contrib.auth import get_user_model
from django.db import transaction
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework_simplejwt.tokens import RefreshToken

from donations.models import Donor
from refugees.models import Refugee

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "email", "first_name", "last_name", "role"]


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)

    # Optional profile fields, used depending on role.
    phone = serializers.CharField(write_only=True, required=False, allow_blank=True)
    age = serializers.IntegerField(write_only=True, required=False)
    gender = serializers.ChoiceField(choices=Refugee.Gender.choices, write_only=True, required=False)
    camp_location = serializers.CharField(write_only=True, required=False, allow_blank=True)

    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "email",
            "password",
            "first_name",
            "last_name",
            "role",
            "phone",
            "age",
            "gender",
            "camp_location",
        ]

    def validate(self, attrs):
        role = attrs.get("role")
        if role == User.Role.REFUGEE:
            for field in ("age", "gender", "camp_location"):
                if not attrs.get(field):
                    raise serializers.ValidationError({field: "This field is required for refugees."})
        return attrs

    def create(self, validated_data):
        password = validated_data.pop("password")
        phone = validated_data.pop("phone", "")
        age = validated_data.pop("age", None)
        gender = validated_data.pop("gender", "")
        camp_location = validated_data.pop("camp_location", "")

        with transaction.atomic():
            user = User(**validated_data)
            user.set_password(password)
            user.save()

            if user.role == User.Role.DONOR:
                Donor.objects.create(user=user, name=user.username, email=user.email, phone=phone)
            elif user.role == User.Role.REFUGEE:
                Refugee.objects.create(
                    user=user,
                    name=user.username,
                    age=age,
                    gender=gender,
                    camp_location=camp_location,
                )

        return user

    def to_representation(self, instance):
        refresh = RefreshToken.for_user(instance)
        refresh["role"] = instance.role
        refresh["username"] = instance.username
        return {
            "user": UserSerializer(instance).data,
            "access": str(refresh.access_token),
            "refresh": str(refresh),
        }


class RoleTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token["role"] = user.role
        token["username"] = user.username
        return token

    def validate(self, attrs):
        data = super().validate(attrs)
        data["user"] = UserSerializer(self.user).data
        return data
