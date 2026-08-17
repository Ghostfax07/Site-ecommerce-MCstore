from rest_framework import serializers
from .models import Product

class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = '__all__' # '__all__' signifie qu'on veut exporter TOUS les champs du produit en JSON