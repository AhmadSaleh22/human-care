from django.db import models


class Camp(models.Model):
    name = models.CharField(max_length=200)
    location = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    image = models.URLField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class CampNeed(models.Model):
    camp = models.ForeignKey(Camp, related_name="needs", on_delete=models.CASCADE)
    item = models.CharField(max_length=200)
    qty = models.PositiveIntegerField(default=0)

    def __str__(self):
        return f"{self.camp.name} - {self.item}"
