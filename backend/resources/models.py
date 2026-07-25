from django.conf import settings
from django.db import models

from camps.models import Camp


class Resource(models.Model):
    name = models.CharField(max_length=200)
    quantity = models.PositiveIntegerField(default=0)
    unit = models.CharField(max_length=50, blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.name} ({self.quantity} {self.unit})".strip()


class Allocation(models.Model):
    resource = models.ForeignKey(Resource, related_name="allocations", on_delete=models.CASCADE)
    camp = models.ForeignKey(Camp, related_name="allocations", on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField()
    allocated_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, null=True, on_delete=models.SET_NULL, related_name="allocations"
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.quantity} x {self.resource.name} -> {self.camp.name}"
