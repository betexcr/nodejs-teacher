import type { FlashcardDeck } from './types';

export const cloudAwsDeck: FlashcardDeck = {
  "id": "cloud-aws",
  "slug": "cloud-aws",
  "title": "Cloud & AWS",
  "cards": [
    {
      "question": "EC2 vs Lambda?",
      "explanation": "VMs always-on vs event-driven serverless functions."
    },
    {
      "question": "S3 use?",
      "explanation": "Object storage for files/assets/backups."
    },
    {
      "question": "SQS?",
      "explanation": "Managed queue; decouple producers/consumers."
    },
    {
      "question": "SNS?",
      "explanation": "Pub/sub fanout to SQS/HTTP/email…"
    },
    {
      "question": "RDS?",
      "explanation": "Managed relational databases."
    },
    {
      "question": "IAM least privilege?",
      "explanation": "Grant only needed actions/resources."
    },
    {
      "question": "VPC basics?",
      "explanation": "Private network, subnets, security groups."
    },
    {
      "question": "CloudWatch?",
      "explanation": "Metrics, logs, alarms."
    },
    {
      "question": "API Gateway?",
      "explanation": "HTTP front door to Lambda/services."
    },
    {
      "question": "ECS/Fargate vs EKS?",
      "explanation": "Containers without/with Kubernetes control plane."
    },
    {
      "question": "presigned URLs?",
      "explanation": "Temporary direct S3 upload/download."
    },
    {
      "question": "AWS SDK v3?",
      "explanation": "Modular clients for Node."
    },
    {
      "question": "cold starts?",
      "explanation": "Lambda init latency — keep packages small, provision concurrency."
    },
    {
      "question": "cost controls?",
      "explanation": "Budgets, right-sizing, lifecycle policies on S3."
    },
    {
      "question": "multi-AZ?",
      "explanation": "High availability across failure domains."
    }
  ]
};
