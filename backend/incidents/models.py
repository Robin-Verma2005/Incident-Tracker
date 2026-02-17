import uuid
from django.db import models

class Incident(models.Model):
    SEVERITY_CHOICES = [
        ('SEV1', 'SEV1 - Critical'),
        ('SEV2', 'SEV2 - High'),
        ('SEV3', 'SEV3 - Medium'),
        ('SEV4', 'SEV4 - Low'),
    ]
    STATUS_CHOICES = [
        ('OPEN', 'Open'),
        ('MITIGATED', 'Mitigated'),
        ('RESOLVED', 'Resolved'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title = models.CharField(max_length=255)
    service = models.CharField(max_length=100)
    severity = models.CharField(max_length=4, choices=SEVERITY_CHOICES)
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='OPEN')
    owner = models.CharField(max_length=100, blank=True, null=True)
    summary = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'incidents'
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['status'], name='idx_status'),
            models.Index(fields=['severity'], name='idx_severity'),
            models.Index(fields=['service'], name='idx_service'),
            models.Index(fields=['-created_at'], name='idx_created_at'),
        ]

    def __str__(self):
        return f'[{self.severity}] {self.title}'