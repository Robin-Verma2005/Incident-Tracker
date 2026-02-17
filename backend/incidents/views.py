from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.db.models import Q
from .models import Incident
from .serializers import IncidentSerializer


class IncidentListCreateView(APIView):
    def get(self, request):
        qs = Incident.objects.all()

        # SEARCH
        search = request.query_params.get('search', '').strip()
        if search:
            qs = qs.filter(
                Q(title__icontains=search) |
                Q(service__icontains=search) |
                Q(owner__icontains=search)
            )

        # FILTERS
        severity = request.query_params.get('severity', '').strip()
        if severity:
            qs = qs.filter(severity=severity)

        inc_status = request.query_params.get('status', '').strip()
        if inc_status:
            qs = qs.filter(status=inc_status)

        service = request.query_params.get('service', '').strip()
        if service:
            qs = qs.filter(service__icontains=service)

        # SORTING
        ALLOWED_SORTS = ['title','-title','created_at','-created_at',
                         'severity','-severity','status','-status','service','-service']
        sort = request.query_params.get('sort', '-created_at')
        if sort in ALLOWED_SORTS:
            qs = qs.order_by(sort)

        # PAGINATION
        try:
            page = max(1, int(request.query_params.get('page', 1)))
            page_size = min(100, max(1, int(request.query_params.get('page_size', 20))))
        except (ValueError, TypeError):
            page, page_size = 1, 20

        total = qs.count()
        total_pages = max(1, (total + page_size - 1) // page_size)
        page = min(page, total_pages)
        incidents = qs[(page - 1) * page_size : page * page_size]

        serializer = IncidentSerializer(incidents, many=True)
        return Response({
            'results': serializer.data,
            'total': total,
            'page': page,
            'page_size': page_size,
            'total_pages': total_pages,
        })

    def post(self, request):
        serializer = IncidentSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response({'errors': serializer.errors}, status=status.HTTP_400_BAD_REQUEST)


class IncidentDetailView(APIView):
    def get_object(self, pk):
        try:
            return Incident.objects.get(pk=pk)
        except Exception:
            return None

    def get(self, request, pk):
        inc = self.get_object(pk)
        if not inc:
            return Response({'error': 'Not found'}, status=status.HTTP_404_NOT_FOUND)
        return Response(IncidentSerializer(inc).data)

    def patch(self, request, pk):
        inc = self.get_object(pk)
        if not inc:
            return Response({'error': 'Not found'}, status=status.HTTP_404_NOT_FOUND)
        serializer = IncidentSerializer(inc, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response({'errors': serializer.errors}, status=status.HTTP_400_BAD_REQUEST)