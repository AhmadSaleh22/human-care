from django.urls import path
from rest_framework.routers import DefaultRouter

from .views import DonationViewSet, DonorRegisterView

router = DefaultRouter(trailing_slash=True)
router.register("", DonationViewSet, basename="donation")

urlpatterns = router.urls

donor_urlpatterns = [
    path("register/", DonorRegisterView.as_view(), name="donor-register"),
]
