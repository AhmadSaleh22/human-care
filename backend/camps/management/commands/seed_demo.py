from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand

from assistance.models import AssistanceRequest
from camps.models import Camp, CampNeed
from donations.models import Donation, Donor
from refugees.models import Refugee
from resources.models import Resource

User = get_user_model()

CAMPS = [
    {
        "name": "مخيم أ - الشمال",
        "location": "الشمال",
        "description": "مخيم يضم أسر نازحة بحاجة للمأوى والمواد الغذائية.",
        "image": "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=80",
        "needs": [
            {"item": "ماء", "qty": 1200},
            {"item": "وجبات جاهزة", "qty": 800},
            {"item": "أغطية", "qty": 400},
        ],
    },
    {
        "name": "مخيم ب - الجنوب",
        "location": "الجنوب",
        "description": "مخيم صغير يركز على الدعم الطبي والأسري.",
        "image": "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80",
        "needs": [
            {"item": "أدوية", "qty": 300},
            {"item": "حمالات", "qty": 50},
        ],
    },
    {
        "name": "مخيم ج - الشرق",
        "location": "الشرق",
        "description": "مخيم مختلط لعائلات متعددة مع حاجة لصيانة المرافق.",
        "image": "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
        "needs": [
            {"item": "مواد بناء", "qty": 200},
            {"item": "خيام", "qty": 150},
        ],
    },
]


class Command(BaseCommand):
    help = "Seed demo camps, resources, and one user per role for local development."

    def handle(self, *args, **options):
        for camp_data in CAMPS:
            needs = camp_data.pop("needs")
            camp, created = Camp.objects.get_or_create(
                name=camp_data["name"], defaults=camp_data
            )
            if created:
                for need in needs:
                    CampNeed.objects.create(camp=camp, **need)
                self.stdout.write(self.style.SUCCESS(f"Created camp {camp.name}"))

        first_camp = Camp.objects.first()

        manager, created = User.objects.get_or_create(
            username="manager",
            defaults={"email": "manager@example.com", "role": User.Role.MANAGER, "is_staff": True},
        )
        if created:
            manager.set_password("password123")
            manager.save()
            self.stdout.write(self.style.SUCCESS("Created manager user (manager / password123)"))

        donor_user, created = User.objects.get_or_create(
            username="donor", defaults={"email": "donor@example.com", "role": User.Role.DONOR}
        )
        if created:
            donor_user.set_password("password123")
            donor_user.save()
            Donor.objects.get_or_create(
                user=donor_user, defaults={"name": "Demo Donor", "email": donor_user.email}
            )
            self.stdout.write(self.style.SUCCESS("Created donor user (donor / password123)"))

        refugee_user, created = User.objects.get_or_create(
            username="refugee", defaults={"email": "refugee@example.com", "role": User.Role.REFUGEE}
        )
        if created:
            refugee_user.set_password("password123")
            refugee_user.save()
            Refugee.objects.get_or_create(
                user=refugee_user,
                defaults={
                    "name": "Demo Refugee",
                    "age": 30,
                    "gender": Refugee.Gender.MALE,
                    "camp_location": first_camp.location if first_camp else "الشمال",
                },
            )
            self.stdout.write(self.style.SUCCESS("Created refugee user (refugee / password123)"))

        for name, qty, unit in [
            ("ماء", 5000, "لتر"),
            ("وجبات جاهزة", 3000, "وجبة"),
            ("أدوية", 1000, "علبة"),
        ]:
            Resource.objects.get_or_create(name=name, defaults={"quantity": qty, "unit": unit})

        refugee_profile = Refugee.objects.filter(user__username="refugee").first()
        if refugee_profile:
            AssistanceRequest.objects.get_or_create(
                refugee=refugee_profile,
                item="بطانيات",
                defaults={"description": "نحتاج بطانيات لفصل الشتاء"},
            )

        self.stdout.write(self.style.SUCCESS("Seed complete."))
