from rest_framework import serializers
from .models import Incident

class IncidentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Incident
        fields = '__all__'
        read_only_fields = ['id', 'created_at', 'updated_at']

    def validate_title(self, value):
        if not value or len(value.strip()) < 3:
            raise serializers.ValidationError('Title kam se kam 3 characters ka hona chahiye.')
        return value.strip()

    def validate_severity(self, value):
        if value not in ['SEV1', 'SEV2', 'SEV3', 'SEV4']:
            raise serializers.ValidationError('Invalid severity.')
        return value

    def validate_status(self, value):
        if value not in ['OPEN', 'MITIGATED', 'RESOLVED']:
            raise serializers.ValidationError('Invalid status.')
        return value