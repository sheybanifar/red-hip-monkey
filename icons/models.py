from django.db import models
from django.urls import reverse
from django.template.defaultfilters import slugify

class IconPack(models.Model):
    pack_name = models.CharField(max_length=30, unique=True)
    styles = models.ManyToManyField("Style")

    def __str__(self):
        return self.pack_name
    
    def get_absolute_url(self):
        slugified = slugify(self.pack_name)
        return reverse('home', kwargs={'pack': slugified})
    
class Style(models.Model):
    name = models.CharField(max_length=30, unique=True)

    def __str__(self):
        return self.name
    
    def get_absolute_url(self):
        slugified = slugify(self.name)
        return reverse('home', kwargs={'style': slugified})