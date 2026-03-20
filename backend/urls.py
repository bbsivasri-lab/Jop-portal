from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('', include('hello.urls')), 
    path('', include('jobs.urls')),  # your actual app name here
]
