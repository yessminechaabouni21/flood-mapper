from rest_framework import serializers
from .models import FloodEvent

class FloodEventSerializer(serializers.ModelSerializer):
    class Meta:
        model = FloodEvent
        fields = '__all__'
