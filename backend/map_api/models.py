from django.db import models

class FloodEvent(models.Model):
    zone_id = models.CharField(max_length=20, unique=True)
    location_name = models.CharField(max_length=255)
    severity_status = models.CharField(max_length=20)
    water_area_ha = models.FloatField()
    ndwi_score = models.FloatField()
    elevation_m = models.FloatField()
    last_updated = models.CharField(max_length=50) # using CharField to match '2 mins ago' string format for now

    def __str__(self):
        return f"{self.zone_id} - {self.location_name} ({self.severity_status})"
