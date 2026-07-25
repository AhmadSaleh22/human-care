from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    class Role(models.TextChoices):
        MANAGER = "manager", "Manager"
        DONOR = "donor", "Donor"
        REFUGEE = "refugee", "Refugee"

    role = models.CharField(max_length=20, choices=Role.choices, default=Role.DONOR)

    @property
    def is_manager(self):
        return self.role == self.Role.MANAGER

    @property
    def is_donor(self):
        return self.role == self.Role.DONOR

    @property
    def is_refugee(self):
        return self.role == self.Role.REFUGEE
