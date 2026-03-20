from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Job, Application


# 🔹 Register Serializer
class RegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['username', 'password']

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            password=validated_data['password']
        )
        return user


# 🔹 Job Serializer
class JobsSerializer(serializers.ModelSerializer):
    class Meta:
        model = Job
        fields = '__all__'


# 🔹 Application Serializer
class ApplicationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Application
        fields = '__all__'