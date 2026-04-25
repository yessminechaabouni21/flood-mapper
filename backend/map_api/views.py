from rest_framework import viewsets
from .models import FloodEvent
from .serializers import FloodEventSerializer

class FloodEventViewSet(viewsets.ModelViewSet):
    queryset = FloodEvent.objects.all()
    serializer_class = FloodEventSerializer
