from django.urls import path
from .views import IncidentListCreateView, IncidentDetailView

urlpatterns = [
    path('incidents/', IncidentListCreateView.as_view()),
    path('incidents/<uuid:pk>/', IncidentDetailView.as_view()),
]