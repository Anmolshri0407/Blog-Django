from django.shortcuts import render

# Create your views here.
from .models import blogmodels
from rest_framework.decorators import api_view
from rest_framework.response import Response

list=[]

@api_view(['GET'])
def getAll(request):
    return Response({'list':list})


@api_view(['POST'])
def create(request):
    data = request.data
    list.append(data)
    return Response({'message':'created successfully'})
