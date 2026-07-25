from rest_framework.routers import DefaultRouter

from .views import CampViewSet

router = DefaultRouter(trailing_slash=True)
router.register("", CampViewSet, basename="camp")

urlpatterns = router.urls
