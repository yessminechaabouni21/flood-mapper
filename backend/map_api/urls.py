from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import FloodEventViewSet

router = DefaultRouter()
router.register(r'floods', FloodEventViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
