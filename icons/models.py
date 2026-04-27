from django.db import models

class IconPack(models.Model):
    pack_name = models.CharField(max_length=30, unique=True)
    styles = models.ManyToManyField("Style")

    def __str__(self):
        return self.pack_name
    
class Style(models.Model):
    name = models.CharField(max_length=30, unique=True)

    def __str__(self):
        return self.name