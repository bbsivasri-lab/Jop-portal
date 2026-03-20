from django.shortcuts import redirect
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth import authenticate

from .serializers import RegisterSerializer, JobsSerializer, ApplicationSerializer
from .models import Job


# ✅ Home
def home(request):
    return redirect('/hello/')


# ✅ Hello API
@api_view(['GET'])
def hello_api(request):
    return Response({"message": "Hello from Django API"})


# ✅ Register
@api_view(['POST'])
def register_user(request):
    serializer = RegisterSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response({"message": "User Registered Successfully!"}, status=status.HTTP_201_CREATED)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# ✅ Login
@api_view(['POST'])
def basic_login(request):
    username = request.data.get('username', '').strip()
    password = request.data.get('password', '').strip()

    user = authenticate(request, username=username, password=password)

    if user:
        return Response({"message": "Login Successful"}, status=status.HTTP_200_OK)
    else:
        return Response({"message": "Invalid Username or Password"}, status=status.HTTP_401_UNAUTHORIZED)


# ✅ Job List
@api_view(['GET'])
def job_list(request):
    jobs = Job.objects.all()
    serializer = JobsSerializer(jobs, many=True)
    return Response(serializer.data)


# ✅ FINAL APPLY JOB (CORRECT 🔥)
@api_view(['POST'])
def apply_job(request):
    serializer = ApplicationSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save(applicant=request.user)   # ✅ correct place
        return Response({"message": "Applied successfully"}, status=201)

    return Response(serializer.errors, status=400)