from django.core.management.base import BaseCommand
from faker import Faker
from incidents.models import Incident
import random

class Command(BaseCommand):
    help = '200 fake incidents seed karta hai'

    def handle(self, *args, **kwargs):
        fake = Faker()
        SERVICES = ['Auth','Payments','Backend','Frontend','Database','API','CDN','Cache','Search','Notifications']
        SEVERITIES = ['SEV1','SEV2','SEV3','SEV4']
        STATUSES = ['OPEN','MITIGATED','RESOLVED']
        TITLES = [
            'Service down in production',
            'High error rate detected',
            'API response time degraded',
            'Database connection pool exhausted',
            'Memory leak causing OOM',
            'Login failures spike',
            'Payment processing failures',
            'CDN cache miss rate high',
            'Search index out of sync',
            'Deploy rollback required',
        ]

        incidents = []
        for _ in range(200):
            service = random.choice(SERVICES)
            incidents.append(Incident(
                title=f'{service} — {random.choice(TITLES)}',
                service=service,
                severity=random.choices(SEVERITIES, weights=[5,15,40,40])[0],
                status=random.choices(STATUSES, weights=[30,20,50])[0],
                owner=fake.email() if random.random() > 0.1 else None,
                summary=fake.paragraph() if random.random() > 0.2 else None,
            ))

        Incident.objects.bulk_create(incidents, batch_size=50)
        self.stdout.write(self.style.SUCCESS('✅ 200 incidents create ho gaye!'))