// AWS Compute Optimizer FinOps Studio - Client-Side Standalone Engine
// Auto-generated for zero-server / GitHub Pages deployment.
(function(window) {
  'use strict';

  window.STUDIO_DEMO_RAW = {"metadata": {"accountId": "123456789012", "accountAlias": "prod-core-workloads", "region": "ap-northeast-2", "collectedAt": "2026-12-28T07:31:54.185955+00:00", "sourceMode": "demo", "lookBackPeriodInDays": 14, "enhancedInfrastructureMetrics": "Active", "computeOptimizerStatus": "Active", "computeOptimizerNote": "Compute Optimizer 정상 활성화됨 (최근 14일 CloudWatch 메트릭 수집 중)"}, "costExplorer": {"lastMonthTotalUsd": 28450.0, "savingsPlansCoveragePct": 68.4, "riCoveragePct": 54.2, "billingPeriod": "최근 30일 청구 기준"}, "exchangeRateInfo": {"rate": 1384.5, "source": "AWS Invoice (직전 마감 청구서 확정 환율)", "mode": "aws_invoice", "invoiceId": "KR-INV-202609-88412", "billingPeriod": "2026-09", "updatedAt": "2026-12-28T07:31:54.185955+00:00"}, "ec2": [{"instanceArn": "arn:aws:ec2:ap-northeast-2:123456789012:instance/i-0a1b2c3d4e5f60001", "accountId": "123456789012", "instanceName": "prd-order-api-was-01", "currentInstanceType": "m5.2xlarge", "finding": "Overprovisioned", "findingReasonCodes": ["CPUOverprovisioned", "MemoryOverprovisioned"], "lookBackPeriodInDays": 14.0, "utilizationMetrics": [{"name": "CPU", "statistic": "MAXIMUM", "value": 18.4}, {"name": "MEMORY", "statistic": "MAXIMUM", "value": 31.2}, {"name": "NETWORK_IN_BYTES_PER_SECOND", "statistic": "MAXIMUM", "value": 12450000}], "currentPerformanceRisk": "VeryLow", "effectiveRecommendationPreferences": {"cpuVendorArchitectures": ["AWS_ARM64", "CURRENT"], "enhancedInfrastructureMetrics": "Active", "lookBackPeriod": "DAYS_14"}, "recommendationOptions": [{"instanceType": "m7g.xlarge", "rank": 1, "performanceRisk": 1.0, "migrationEffort": "Medium", "platformDifferences": ["Architecture"], "projectedUtilizationMetrics": [{"name": "CPU", "statistic": "MAXIMUM", "value": 32.1}, {"name": "MEMORY", "statistic": "MAXIMUM", "value": 62.4}], "savingsOpportunity": {"savingsOpportunityPercentage": 54.2, "estimatedMonthlySavings": {"currency": "USD", "value": 186.4}}, "savingsOpportunityAfterDiscounts": {"savingsOpportunityPercentage": 54.2, "estimatedMonthlySavings": {"currency": "USD", "value": 142.1}}}, {"instanceType": "m6i.xlarge", "rank": 2, "performanceRisk": 1.0, "migrationEffort": "VeryLow", "platformDifferences": [], "projectedUtilizationMetrics": [{"name": "CPU", "statistic": "MAXIMUM", "value": 35.8}, {"name": "MEMORY", "statistic": "MAXIMUM", "value": 62.4}], "savingsOpportunity": {"savingsOpportunityPercentage": 50.0, "estimatedMonthlySavings": {"currency": "USD", "value": 172.0}}}], "tags": [{"key": "Environment", "value": "Production"}, {"key": "Service", "value": "Order-API"}, {"key": "Owner", "value": "commerce-platform-team"}]}, {"instanceArn": "arn:aws:ec2:ap-northeast-2:123456789012:instance/i-0a1b2c3d4e5f60002", "accountId": "123456789012", "instanceName": "prd-payment-batch-worker-01", "currentInstanceType": "c5.4xlarge", "finding": "Overprovisioned", "findingReasonCodes": ["CPUOverprovisioned", "NetworkBandwidthOverprovisioned"], "lookBackPeriodInDays": 14.0, "utilizationMetrics": [{"name": "CPU", "statistic": "MAXIMUM", "value": 14.2}, {"name": "MEMORY", "statistic": "MAXIMUM", "value": 24.8}], "currentPerformanceRisk": "VeryLow", "recommendationOptions": [{"instanceType": "c6i.xlarge", "rank": 1, "performanceRisk": 1.0, "migrationEffort": "VeryLow", "platformDifferences": [], "projectedUtilizationMetrics": [{"name": "CPU", "statistic": "MAXIMUM", "value": 51.0}, {"name": "MEMORY", "statistic": "MAXIMUM", "value": 49.6}], "savingsOpportunity": {"savingsOpportunityPercentage": 75.0, "estimatedMonthlySavings": {"currency": "USD", "value": 412.5}}}], "tags": [{"key": "Environment", "value": "Production"}, {"key": "Service", "value": "Payment-Batch"}, {"key": "Owner", "value": "fin-settlement-team"}]}, {"instanceArn": "arn:aws:ec2:ap-northeast-2:123456789012:instance/i-0a1b2c3d4e5f60003", "accountId": "123456789012", "instanceName": "prd-search-indexer-node-02", "currentInstanceType": "r5.large", "finding": "Underprovisioned", "findingReasonCodes": ["MemoryUnderprovisioned", "CPUUnderprovisioned"], "lookBackPeriodInDays": 14.0, "utilizationMetrics": [{"name": "CPU", "statistic": "MAXIMUM", "value": 94.6}, {"name": "MEMORY", "statistic": "MAXIMUM", "value": 92.1}], "currentPerformanceRisk": "High", "recommendationOptions": [{"instanceType": "r6i.xlarge", "rank": 1, "performanceRisk": 1.0, "migrationEffort": "VeryLow", "platformDifferences": [], "projectedUtilizationMetrics": [{"name": "CPU", "statistic": "MAXIMUM", "value": 45.2}, {"name": "MEMORY", "statistic": "MAXIMUM", "value": 46.0}], "savingsOpportunity": {"savingsOpportunityPercentage": 0.0, "estimatedMonthlySavings": {"currency": "USD", "value": 0.0}}}], "tags": [{"key": "Environment", "value": "Production"}, {"key": "Service", "value": "Search-Engine"}, {"key": "Owner", "value": "search-ai-team"}]}, {"instanceArn": "arn:aws:ec2:ap-northeast-2:123456789012:instance/i-0a1b2c3d4e5f60004", "accountId": "123456789012", "instanceName": "stg-analytics-etl-01", "currentInstanceType": "r5.2xlarge", "finding": "Overprovisioned", "findingReasonCodes": ["CPUOverprovisioned", "MemoryOverprovisioned"], "lookBackPeriodInDays": 14.0, "utilizationMetrics": [{"name": "CPU", "statistic": "MAXIMUM", "value": 21.5}, {"name": "MEMORY", "statistic": "MAXIMUM", "value": 28.0}], "currentPerformanceRisk": "VeryLow", "recommendationOptions": [{"instanceType": "r7g.large", "rank": 1, "performanceRisk": 1.5, "migrationEffort": "Medium", "platformDifferences": ["Architecture"], "projectedUtilizationMetrics": [{"name": "CPU", "statistic": "MAXIMUM", "value": 68.4}, {"name": "MEMORY", "statistic": "MAXIMUM", "value": 74.2}], "savingsOpportunity": {"savingsOpportunityPercentage": 76.8, "estimatedMonthlySavings": {"currency": "USD", "value": 345.8}}}, {"instanceType": "r6i.large", "rank": 2, "performanceRisk": 1.0, "migrationEffort": "VeryLow", "platformDifferences": [], "projectedUtilizationMetrics": [{"name": "CPU", "statistic": "MAXIMUM", "value": 72.1}, {"name": "MEMORY", "statistic": "MAXIMUM", "value": 74.2}], "savingsOpportunity": {"savingsOpportunityPercentage": 73.5, "estimatedMonthlySavings": {"currency": "USD", "value": 330.9}}}], "tags": [{"key": "Environment", "value": "Staging"}, {"key": "Service", "value": "Data-ETL"}, {"key": "Owner", "value": "data-eng-team"}]}, {"instanceArn": "arn:aws:ec2:ap-northeast-2:123456789012:instance/i-0a1b2c3d4e5f60005", "accountId": "123456789012", "instanceName": "prd-auth-gateway-01", "currentInstanceType": "m6i.large", "finding": "Optimized", "findingReasonCodes": [], "lookBackPeriodInDays": 14.0, "utilizationMetrics": [{"name": "CPU", "statistic": "MAXIMUM", "value": 64.2}, {"name": "MEMORY", "statistic": "MAXIMUM", "value": 58.9}], "currentPerformanceRisk": "Low", "recommendationOptions": [{"instanceType": "m6i.large", "rank": 1, "performanceRisk": 1.0, "migrationEffort": "VeryLow", "platformDifferences": [], "projectedUtilizationMetrics": [{"name": "CPU", "statistic": "MAXIMUM", "value": 64.2}, {"name": "MEMORY", "statistic": "MAXIMUM", "value": 58.9}], "savingsOpportunity": {"savingsOpportunityPercentage": 0.0, "estimatedMonthlySavings": {"currency": "USD", "value": 0.0}}}], "tags": [{"key": "Environment", "value": "Production"}, {"key": "Service", "value": "Auth-Gateway"}, {"key": "Owner", "value": "sec-platform-team"}]}], "ebs": [{"volumeArn": "arn:aws:ec2:ap-northeast-2:123456789012:volume/vol-0987654321fedcba1", "accountId": "123456789012", "currentConfiguration": {"volumeType": "gp2", "volumeSize": 2000, "volumeBaselineIOPS": 6000, "volumeBurstIOPS": 6000, "volumeBaselineThroughput": 250, "volumeBurstThroughput": 250, "rootVolume": false}, "finding": "NotOptimized", "utilizationMetrics": [{"name": "VolumeReadOpsPerSecond", "statistic": "MAXIMUM", "value": 850.0}, {"name": "VolumeWriteOpsPerSecond", "statistic": "MAXIMUM", "value": 1120.0}], "lookBackPeriodInDays": 14.0, "currentPerformanceRisk": "Low", "volumeRecommendationOptions": [{"configuration": {"volumeType": "gp3", "volumeSize": 2000, "volumeBaselineIOPS": 3000, "volumeBurstIOPS": 3000, "volumeBaselineThroughput": 125, "volumeBurstThroughput": 125}, "rank": 1, "performanceRisk": 1.0, "savingsOpportunity": {"savingsOpportunityPercentage": 20.0, "estimatedMonthlySavings": {"currency": "USD", "value": 45.6}}}], "tags": [{"key": "Name", "value": "prd-order-db-backup-vol"}, {"key": "Environment", "value": "Production"}, {"key": "Owner", "value": "commerce-platform-team"}]}, {"volumeArn": "arn:aws:ec2:ap-northeast-2:123456789012:volume/vol-0987654321fedcba2", "accountId": "123456789012", "currentConfiguration": {"volumeType": "io1", "volumeSize": 1000, "volumeBaselineIOPS": 10000, "volumeBurstIOPS": 10000, "volumeBaselineThroughput": 500, "volumeBurstThroughput": 500, "rootVolume": false}, "finding": "NotOptimized", "utilizationMetrics": [{"name": "VolumeReadOpsPerSecond", "statistic": "MAXIMUM", "value": 1400.0}, {"name": "VolumeWriteOpsPerSecond", "statistic": "MAXIMUM", "value": 980.0}], "lookBackPeriodInDays": 14.0, "currentPerformanceRisk": "VeryLow", "volumeRecommendationOptions": [{"configuration": {"volumeType": "gp3", "volumeSize": 1000, "volumeBaselineIOPS": 4000, "volumeBurstIOPS": 4000, "volumeBaselineThroughput": 250, "volumeBurstThroughput": 250}, "rank": 1, "performanceRisk": 1.0, "savingsOpportunity": {"savingsOpportunityPercentage": 84.5, "estimatedMonthlySavings": {"currency": "USD", "value": 642.0}}}], "tags": [{"key": "Name", "value": "prd-legacy-log-store"}, {"key": "Environment", "value": "Production"}, {"key": "Owner", "value": "infra-ops-team"}]}], "rds": [{"resourceArn": "arn:aws:rds:ap-northeast-2:123456789012:db:prd-member-mysql-01", "accountId": "123456789012", "engine": "mysql", "engineVersion": "8.0.35", "promotionTier": 1, "currentDBInstanceClass": "db.r5.4xlarge", "dbClusterIdentifier": "", "instanceFinding": "Overprovisioned", "storageFinding": "NotOptimized", "instanceFindingReasonCodes": ["CPUOverprovisioned", "EBSIOPSOverprovisioned"], "storageFindingReasonCodes": ["EBSVolumeAllocatedStorageUnderprovisioned"], "currentStorageConfiguration": {"storageType": "io1", "allocatedStorage": 1500, "iops": 12000, "maxAllocatedStorage": 3000}, "utilizationMetrics": [{"name": "CPU", "statistic": "MAXIMUM", "value": 19.8}, {"name": "Memory", "statistic": "MAXIMUM", "value": 41.2}, {"name": "DatabaseConnections", "statistic": "MAXIMUM", "value": 142.0}], "instanceRecommendationOptions": [{"dbInstanceClass": "db.r6g.2xlarge", "rank": 1, "performanceRisk": 1.0, "projectedUtilizationMetrics": [{"name": "CPU", "statistic": "MAXIMUM", "value": 36.4}], "savingsOpportunity": {"savingsOpportunityPercentage": 55.4, "estimatedMonthlySavings": {"currency": "USD", "value": 980.2}}}], "storageRecommendationOptions": [{"storageConfiguration": {"storageType": "gp3", "allocatedStorage": 1500, "iops": 6000, "storageThroughput": 250}, "rank": 1, "savingsOpportunity": {"savingsOpportunityPercentage": 62.0, "estimatedMonthlySavings": {"currency": "USD", "value": 510.0}}}], "tags": [{"key": "Environment", "value": "Production"}, {"key": "Service", "value": "Member-Core"}, {"key": "Owner", "value": "dba-team"}]}, {"resourceArn": "arn:aws:rds:ap-northeast-2:123456789012:db:prd-catalog-aurora-pg-writer", "accountId": "123456789012", "engine": "aurora-postgresql", "engineVersion": "15.4", "promotionTier": 1, "currentDBInstanceClass": "db.r6g.2xlarge", "dbClusterIdentifier": "prd-catalog-aurora-cluster", "instanceFinding": "Overprovisioned", "storageFinding": "Optimized", "instanceFindingReasonCodes": ["CPUOverprovisioned"], "storageFindingReasonCodes": [], "utilizationMetrics": [{"name": "CPU", "statistic": "MAXIMUM", "value": 24.1}, {"name": "Memory", "statistic": "MAXIMUM", "value": 52.0}], "instanceRecommendationOptions": [{"dbInstanceClass": "db.r6g.xlarge", "rank": 1, "performanceRisk": 1.0, "projectedUtilizationMetrics": [{"name": "CPU", "statistic": "MAXIMUM", "value": 48.2}], "savingsOpportunity": {"savingsOpportunityPercentage": 50.0, "estimatedMonthlySavings": {"currency": "USD", "value": 445.0}}}], "storageRecommendationOptions": [], "tags": [{"key": "Environment", "value": "Production"}, {"key": "Service", "value": "Catalog"}, {"key": "Owner", "value": "catalog-dev-team"}]}], "ecs": [{"serviceArn": "arn:aws:ecs:ap-northeast-2:123456789012:service/prd-eks-fargate-cluster/notification-dispatcher-svc", "accountId": "123456789012", "currentServiceConfiguration": {"memory": 8192, "cpu": 4096, "AutoScalingConfiguration": "TARGET_TRACKING_SCALING", "taskDefinitionArn": "arn:aws:ecs:ap-northeast-2:123456789012:task-definition/notification-dispatcher:28"}, "finding": "Overprovisioned", "findingReasonCodes": ["CPUOverprovisioned", "MemoryOverprovisioned"], "utilizationMetrics": [{"name": "CPU", "statistic": "MAXIMUM", "value": 22.4}, {"name": "Memory", "statistic": "MAXIMUM", "value": 26.8}], "serviceRecommendationOptions": [{"memory": 2048, "cpu": 1024, "SavingsOpportunity": {"savingsOpportunityPercentage": 75.0, "estimatedMonthlySavings": {"currency": "USD", "value": 218.4}}, "projectedUtilizationMetrics": [{"name": "CPU", "statistic": "MAXIMUM", "value": 78.2}, {"name": "Memory", "statistic": "MAXIMUM", "value": 79.5}]}], "tags": [{"key": "Environment", "value": "Production"}, {"key": "Service", "value": "Notification"}, {"key": "Owner", "value": "messaging-team"}]}], "lambda": [{"functionArn": "arn:aws:lambda:ap-northeast-2:123456789012:function:prd-image-thumbnail-resizer:$LATEST", "accountId": "123456789012", "functionVersion": "$LATEST", "currentConfiguration": {"memorySize": 3008, "timeout": 60}, "finding": "NotOptimized", "findingReasonCodes": ["MemoryOverprovisioned"], "numberOfInvocations": 4850000, "utilizationMetrics": [{"name": "Duration", "statistic": "AVERAGE", "value": 340.5}, {"name": "Memory", "statistic": "MAXIMUM", "value": 612.0}], "memorySizeRecommendationOptions": [{"rank": 1, "memorySize": 1024, "projectedUtilizationMetrics": [{"name": "DurationLowerBound", "statistic": "AVERAGE", "value": 355.0}, {"name": "DurationUpperBound", "statistic": "AVERAGE", "value": 390.0}], "savingsOpportunity": {"savingsOpportunityPercentage": 61.5, "estimatedMonthlySavings": {"currency": "USD", "value": 164.8}}}], "tags": [{"key": "Environment", "value": "Production"}, {"key": "Service", "value": "Media-Pipeline"}, {"key": "Owner", "value": "media-team"}]}], "idle": [{"resourceArn": "arn:aws:ec2:ap-northeast-2:123456789012:instance/i-0idle998877665544", "resourceId": "i-0idle998877665544", "resourceType": "EC2Instance", "accountId": "123456789012", "finding": "Idle", "findingDescription": "Instance CPU utilization has been consistently < 1% and network I/O < 5MB/day over the past 14 days.", "lookBackPeriodInDays": 14.0, "savingsOpportunity": {"savingsOpportunityPercentage": 100.0, "estimatedMonthlySavings": {"currency": "USD", "value": 284.0}}, "utilizationMetrics": [{"name": "CPU", "statistic": "MAXIMUM", "value": 0.6}, {"name": "Network", "statistic": "MAXIMUM", "value": 0.1}], "tags": [{"key": "Name", "value": "dev-old-poc-server-2025"}, {"key": "Environment", "value": "Development"}, {"key": "Owner", "value": "ai-lab-team"}]}, {"resourceArn": "arn:aws:ec2:ap-northeast-2:123456789012:volume/vol-0idle112233445566", "resourceId": "vol-0idle112233445566", "resourceType": "EBSVolume", "accountId": "123456789012", "finding": "Unattached", "findingDescription": "EBS volume (500 GB gp3) has been unattached and had zero read/write IOPS for 14 days.", "lookBackPeriodInDays": 14.0, "savingsOpportunity": {"savingsOpportunityPercentage": 100.0, "estimatedMonthlySavings": {"currency": "USD", "value": 45.6}}, "utilizationMetrics": [{"name": "VolumeReadOpsPerSecond", "statistic": "MAXIMUM", "value": 0.0}, {"name": "VolumeWriteOpsPerSecond", "statistic": "MAXIMUM", "value": 0.0}], "tags": [{"key": "Name", "value": "unattached-snapshot-restore-test"}, {"key": "Environment", "value": "Staging"}, {"key": "Owner", "value": "infra-ops-team"}]}, {"resourceArn": "arn:aws:rds:ap-northeast-2:123456789012:db:stg-abandoned-qa-db", "resourceId": "stg-abandoned-qa-db", "resourceType": "RDSDBInstance", "accountId": "123456789012", "finding": "Idle", "findingDescription": "RDS instance has had 0 active database connections for 14 consecutive days.", "lookBackPeriodInDays": 14.0, "savingsOpportunity": {"savingsOpportunityPercentage": 100.0, "estimatedMonthlySavings": {"currency": "USD", "value": 318.0}}, "utilizationMetrics": [{"name": "DatabaseConnections", "statistic": "MAXIMUM", "value": 0.0}, {"name": "CPU", "statistic": "MAXIMUM", "value": 2.1}], "tags": [{"key": "Environment", "value": "Staging"}, {"key": "Service", "value": "QA-Test"}, {"key": "Owner", "value": "qa-automation-team"}]}], "extendedSupport": [{"resourceArn": "arn:aws:eks:ap-northeast-2:123456789012:cluster/prd-legacy-eks-cluster-v127", "resourceId": "prd-legacy-eks-cluster-v127", "resourceName": "prd-legacy-eks-cluster-v127", "serviceType": "EKS", "engineOrPlatform": "Amazon EKS", "currentVersion": "1.27", "recommendedVersion": "1.31+ (Standard Support)", "finding": "ExtendedSupport", "statusDetail": "EKS 1.27 표준 지원 종료 — 클러스터당 시간당 $0.50 추가 과금 (총 $0.60/hr vs 표준 $0.10/hr)", "monthlySurchargeUsd": 365.0, "savingsPercentage": 83.3, "environment": "Production", "owner": "container-platform-team", "actionGuidance": "EKS 클러스터 버전을 1.31 이상(Standard Support)으로 인플레이스 업그레이드하여 월 $365.00 추가 요금 제거"}, {"resourceArn": "arn:aws:rds:ap-northeast-2:123456789012:db:prd-legacy-mysql57-core", "resourceId": "prd-legacy-mysql57-core", "resourceName": "prd-legacy-mysql57-core", "serviceType": "RDS", "engineOrPlatform": "RDS MySQL (db.r5.2xlarge, 8 vCPU, Multi-AZ)", "currentVersion": "5.7.44", "recommendedVersion": "MySQL 8.0 LTS", "finding": "ExtendedSupport", "statusDetail": "RDS MySQL 5.7 Extended Support 과금 중 — 16 vCPU(Multi-AZ) × $0.10/vCPU-hr 추가 요금 발생", "monthlySurchargeUsd": 1168.0, "savingsPercentage": 100.0, "environment": "Production", "owner": "dba-team", "actionGuidance": "Blue/Green 배포를 활용해 RDS MySQL 8.0으로 메이저 버전 업그레이드 시 Extended Support 추가 과금($1,168/월) 100% 절감"}, {"resourceArn": "arn:aws:rds:ap-northeast-2:123456789012:db:stg-old-pg11-reporting", "resourceId": "stg-old-pg11-reporting", "resourceName": "stg-old-pg11-reporting", "serviceType": "RDS", "engineOrPlatform": "Aurora PostgreSQL (db.r6g.large, 2 vCPU)", "currentVersion": "11.21", "recommendedVersion": "PostgreSQL 15 / 16", "finding": "ExtendedSupport", "statusDetail": "PostgreSQL 11 Extended Support 과금 중 — 2 vCPU × $0.10/vCPU-hr 추가 과금 발생", "monthlySurchargeUsd": 146.0, "savingsPercentage": 100.0, "environment": "Staging", "owner": "data-eng-team", "actionGuidance": "Aurora PostgreSQL 15 이상으로 메이저 버전 업그레이드하여 Extended Support 회피"}], "networkAudit": {"summary": {"totalEipCount": 8, "unattachedEipCount": 3, "totalAlbCount": 6, "idleOrNoTargetAlbCount": 2, "totalNatGwCount": 4, "idleOrRedundantNatGwCount": 1, "missingS3EndpointVpcCount": 1}, "items": [{"resourceId": "eipalloc-0a112233445566778 (43.201.102.11)", "resourceName": "unassigned-nat-eip-01", "subType": "UnusedEIP", "finding": "Unattached", "currentConfig": "Public IPv4 (미연결 EIP: 43.201.102.11)", "recommendedConfig": "EIP 릴리스 (ReleaseAddress)", "utilizationDetail": "연결된 인스턴스(InstanceId) 및 네트워크 인터페이스(AssociationId) 없음 — 시간당 $0.005 과금", "monthlySavingsUsd": 3.65, "environment": "Production", "owner": "net-ops-team", "actionGuidance": "전체 EIP 8개 중 미사용 3개 감지: 불필요한 공인 IPv4 주소를 즉시 Release하여 유휴 IPv4 요금 제거"}, {"resourceId": "eipalloc-0b998877665544332 (3.38.210.45)", "resourceName": "old-bastion-floating-eip", "subType": "UnusedEIP", "finding": "Unattached", "currentConfig": "Public IPv4 (미연결 EIP: 3.38.210.45)", "recommendedConfig": "EIP 릴리스 (ReleaseAddress)", "utilizationDetail": "퇴역한 Bastion 호스트 해제 후 방치된 EIP — 시간당 $0.005 과금", "monthlySavingsUsd": 3.65, "environment": "Staging", "owner": "sec-platform-team", "actionGuidance": "DNS 레코드 참조 여부 확인 후 `aws ec2 release-address`로 즉시 반환 권고"}, {"resourceId": "eipalloc-0c554433221100998 (13.125.88.190)", "resourceName": "dev-temp-webhook-eip", "subType": "UnusedEIP", "finding": "Unattached", "currentConfig": "Public IPv4 (미연결 EIP: 13.125.88.190)", "recommendedConfig": "EIP 릴리스 (ReleaseAddress)", "utilizationDetail": "미연결 상태로 방치된 개발용 EIP — 시간당 $0.005 과금", "monthlySavingsUsd": 3.65, "environment": "Development", "owner": "commerce-platform-team", "actionGuidance": "미연결 EIP 즉시 반환 (월 $3.65 절감)"}, {"resourceId": "arn:aws:elasticloadbalancing:ap-northeast-2:123456789012:loadbalancer/app/stg-legacy-admin-alb/50dc6c495c0c9188", "resourceName": "stg-legacy-admin-alb", "subType": "IdleALB", "finding": "Idle", "currentConfig": "Application Load Balancer (Internet-facing)", "recommendedConfig": "ALB 삭제 또는 단일 공유 ALB(Host/Path 라우팅)로 통폐합", "utilizationDetail": "리전 내 전체 ALB 6개 중 활성 타겟(Healthy Target) 0개 및 최근 14일 RequestCount 0건", "monthlySavingsUsd": 22.4, "environment": "Staging", "owner": "infra-ops-team", "actionGuidance": "연결된 타겟 그룹에 정상 인스턴스가 없는 유휴 ALB: 삭제 시 기본 시간당 요금($16.43+) 및 IPv4 비용 즉시 절감"}, {"resourceId": "arn:aws:elasticloadbalancing:ap-northeast-2:123456789012:loadbalancer/app/dev-Campaign-preview-alb/91ab2c334d5e6f77", "resourceName": "dev-campaign-preview-alb", "subType": "LowTrafficALB", "finding": "Overprovisioned", "currentConfig": "독립 ALB 단독 운영 (일 평균 요청 < 50건)", "recommendedConfig": "기존 공용 Ingress/ALB에 Host Header 규칙으로 통합", "utilizationDetail": "리전 내 전체 ALB 6개 점검 결과: 마이크로서비스별 개별 ALB 과다 생성으로 고정비 중복 발생", "monthlySavingsUsd": 18.25, "environment": "Development", "owner": "marketing-dev-team", "actionGuidance": "단일 ALB( 또는 EKS ALB Controller `group.name` 공유)로 통합하여 ALB 대수 축소 권고"}, {"resourceId": "nat-09988776655443322 (vpc-0stg1122)", "resourceName": "stg-az2-redundant-nat-gw", "subType": "IdleNATGW", "finding": "Idle", "currentConfig": "NAT Gateway (Multi-AZ 중복 배치 + S3 Gateway Endpoint 미설치)", "recommendedConfig": "비프로덕션 단일 NAT 통합 + 무료 S3/DynamoDB Gateway Endpoint 추가", "utilizationDetail": "전체 NAT GW 4개 중 최근 14일 BytesOut 트래픽 < 10MB/일 및 S3 Gateway Endpoint 누락 감지", "monthlySavingsUsd": 48.5, "environment": "Staging", "owner": "net-ops-team", "actionGuidance": "Staging 환경은 단일 AZ NAT GW로 통합($32.85/월 기본료 절감)하고 무료 S3 Gateway VPC Endpoint를 생성하여 NAT 데이터 처리비($0.045/GB) 제거"}]}, "storageLifecycleAudit": {"summary": {"agedEbsSnapshotCount": 14, "agedEbsSnapshotTotalGb": 2400, "agedRdsSnapshotCount": 3, "agedRdsSnapshotTotalGb": 900, "neverExpireLogGroupCount": 9, "neverExpireLogTotalGb": 320, "s3NoLifecycleBucketCount": 4}, "items": [{"resourceId": "ebs-snapshots-older-than-90d (총 14개 스냅샷)", "resourceName": "90일 이상 장기 방치된 EBS 스냅샷 묶음 (2,400 GB)", "subType": "AgedEBSSnapshot", "finding": "NotOptimized", "currentConfig": "EBS Standard Snapshot 14개 (총 2,400 GB · 90~420일 경과)", "recommendedConfig": "불필요 스냅샷 삭제 또는 AWS Data Lifecycle Manager(DLM) 30일 정책 적용", "utilizationDetail": "이미 삭제된 볼륨(Orphaned)에서 생성된 오래된 수동 스냅샷 14개 ($0.05/GB-월 과금 중)", "monthlySavingsUsd": 120.0, "savingsPercentage": 100.0, "environment": "Production", "owner": "infra-ops-team", "actionGuidance": "90일 이상 경과된 수동 EBS 스냅샷 정리 및 DLM 자동 수명주기 정책 설정으로 월 $120.00 절감"}, {"resourceId": "rds-manual-snapshots-older-than-90d (총 3개)", "resourceName": "장기 방치된 RDS 수동 스냅샷 묶음 (900 GB)", "subType": "AgedRDSSnapshot", "finding": "NotOptimized", "currentConfig": "RDS Manual Snapshot 3개 (총 900 GB · 120일 이상 경과)", "recommendedConfig": "수동 스냅샷 정리 또는 S3 Export 후 아카이빙", "utilizationDetail": "마이그레이션/패치 전 생성 후 삭제하지 않은 수동 DB 스냅샷 3개 ($0.095/GB-월 과금)", "monthlySavingsUsd": 85.5, "savingsPercentage": 100.0, "environment": "Production", "owner": "dba-team", "actionGuidance": "불필요한 구버전 RDS 수동 스냅샷 3개 삭제 시 백업 스토리지 추가 과금 월 $85.50 즉시 제거"}, {"resourceId": "/aws/lambda/* 및 /ecs/prd-* (총 9개 로그 그룹)", "resourceName": "CloudWatch Logs 무기한 보관(Never Expire) 그룹 9개", "subType": "CloudWatchLogsNoRetention", "finding": "NotOptimized", "currentConfig": "Retention: Never Expire (누적 320 GB 보관 중)", "recommendedConfig": "보관 주기 30일(Production) / 7일(Staging·Dev) 설정", "utilizationDetail": "로그 그룹 9개에 만료 주기(retentionInDays) 미설정으로 오래된 로그가 영구 과금 중", "monthlySavingsUsd": 16.0, "savingsPercentage": 80.0, "environment": "Production", "owner": "devops-team", "actionGuidance": "`aws logs put-retention-policy`로 보관 주기를 14~30일로 일괄 지정하여 누적 로그 스토리지 비용 절감"}, {"resourceId": "s3://prd-app-access-logs-archive 외 3개 버킷", "resourceName": "S3 Lifecycle(수명주기) 정책 미설정 대용량 버킷 4개", "subType": "S3NoLifecycle", "finding": "NotOptimized", "currentConfig": "S3 Standard 단일 스토리지 클래스 (Lifecycle 규칙 없음)", "recommendedConfig": "S3 Intelligent-Tiering 또는 30일 후 Glacier Instant Retrieval 전환 정책 추가", "utilizationDetail": "수명주기(LifecycleConfiguration) 및 미완료 멀티파트 업로드 자동 삭제 규칙이 없는 버킷 4개 감지", "monthlySavingsUsd": 94.0, "savingsPercentage": 55.0, "environment": "Production", "owner": "data-eng-team", "actionGuidance": "30일 경과 객체 Glacier 전환 및 7일 경과 Incomplete Multipart Upload 자동 삭제 규칙 설정"}]}};
  window.STUDIO_DEMO_STATE = {"metadata": {"accountId": "123456789012", "accountAlias": "prod-core-workloads", "region": "ap-northeast-2", "collectedAt": "2026-12-28T07:31:54.185955+00:00", "sourceMode": "demo", "lookBackPeriodInDays": 14, "allowEc2Graviton": false, "excludeOptimized": false, "computeOptimizerStatus": "Active", "computeOptimizerNote": "Compute Optimizer 정상 활성화됨 (최근 14일 CloudWatch 메트릭 수집 중)"}, "exchangeRateInfo": {"rate": 1384.5, "source": "AWS Invoice (직전 마감 청구서 확정 환율)", "mode": "aws_invoice", "invoiceId": "KR-INV-202609-88412", "billingPeriod": "2026-09", "updatedAt": "2026-12-28T07:31:54.185955+00:00"}, "costExplorer": {"lastMonthTotalUsd": 28450.0, "savingsVsBillPercentage": 23.4, "savingsPlansCoveragePct": 68.4, "riCoveragePct": 54.2, "billingPeriod": "최근 30일 청구 기준"}, "kpis": {"totalResourcesAnalyzed": 27, "optimizableResourcesCount": 25, "performanceRiskCount": 1, "totalMonthlySavingsUsd": 6650.76, "totalAnnualSavingsUsd": 79809.12, "quickWinMonthlySavingsUsd": 4971.76, "extendedSupportCount": 3, "extendedSupportMonthlyUsd": 1679.0, "storageLifecycleMonthlyUsd": 309.1, "totalEipCount": 8, "unattachedEipCount": 3, "totalAlbCount": 6, "idleOrNoTargetAlbCount": 2, "totalNatGwCount": 4, "idleOrRedundantNatGwCount": 1, "agedSnapshotCount": 17, "agedSnapshotTotalGb": 3300, "neverExpireLogGroupCount": 9, "s3NoLifecycleBucketCount": 4}, "networkSummary": {"totalEipCount": 8, "unattachedEipCount": 3, "totalAlbCount": 6, "idleOrNoTargetAlbCount": 2, "totalNatGwCount": 4, "idleOrRedundantNatGwCount": 1, "missingS3EndpointVpcCount": 1}, "storageLifecycleSummary": {"agedEbsSnapshotCount": 14, "agedEbsSnapshotTotalGb": 2400, "agedRdsSnapshotCount": 3, "agedRdsSnapshotTotalGb": 900, "neverExpireLogGroupCount": 9, "neverExpireLogTotalGb": 320, "s3NoLifecycleBucketCount": 4}, "byCategory": {"RDS": {"category": "RDS", "count": 2, "optimizableCount": 2, "monthlySavingsUsd": 1935.2, "annualSavingsUsd": 23222.4}, "ExtendedSupport": {"category": "ExtendedSupport", "count": 3, "optimizableCount": 3, "monthlySavingsUsd": 1679.0, "annualSavingsUsd": 20148.0}, "EC2": {"category": "EC2", "count": 5, "optimizableCount": 3, "monthlySavingsUsd": 915.4, "annualSavingsUsd": 10984.8}, "EBS": {"category": "EBS", "count": 2, "optimizableCount": 2, "monthlySavingsUsd": 687.6, "annualSavingsUsd": 8251.2}, "Idle": {"category": "Idle", "count": 3, "optimizableCount": 3, "monthlySavingsUsd": 647.6, "annualSavingsUsd": 7771.2}, "StorageLifecycle": {"category": "StorageLifecycle", "count": 4, "optimizableCount": 4, "monthlySavingsUsd": 309.1, "annualSavingsUsd": 3709.2}, "ECS": {"category": "ECS", "count": 1, "optimizableCount": 1, "monthlySavingsUsd": 218.4, "annualSavingsUsd": 2620.8}, "Lambda": {"category": "Lambda", "count": 1, "optimizableCount": 1, "monthlySavingsUsd": 164.8, "annualSavingsUsd": 1977.6}, "Network": {"category": "Network", "count": 6, "optimizableCount": 6, "monthlySavingsUsd": 93.66, "annualSavingsUsd": 1123.92}}, "findingDistribution": {"Overprovisioned": 7, "NotOptimized": 7, "ExtendedSupport": 3, "Idle": 8, "Underprovisioned": 1, "Optimized": 1}, "actionPlan": {"phase1QuickWins": [{"id": "prd-member-mysql-01", "arn": "arn:aws:rds:ap-northeast-2:123456789012:db:prd-member-mysql-01", "name": "prd-member-mysql-01", "category": "RDS", "serviceLabel": "Amazon RDS / Aurora", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "dba-team", "serviceTag": "Member-Core", "finding": "Overprovisioned", "reasonCodes": ["CPUOverprovisioned", "EBSIOPSOverprovisioned", "EBSVolumeAllocatedStorageUnderprovisioned"], "currentConfig": "db.r5.4xlarge (mysql 8.0.35) + io1 1500GB", "recommendedConfig": "db.r6g.2xlarge (mysql 8.0.35) + gp3 1500GB", "alternativeConfig": null, "isGravitonRecommendation": true, "compatibilityWarning": "💡 RDS Reserved Instance(RI) 약정 확인: DB 인스턴스 클래스 변경 전 기존 RDS RI 약정(Size-Flexible 지원 여부 및 세대/엔진 일치 여부)을 확인하여 약정 낭비를 방지하세요.", "migrationEffort": "Low", "performanceRisk": "Low", "platformDifferences": ["GravitonDB"], "utilizationSummary": "CPU Max 19.8% / FreeableMem 41.2%", "projectedSummary": "Instance $980 + Storage $510 절감", "cpuMax": 19.8, "memoryMax": 41.2, "monthlySavingsUsd": 1490.2, "annualSavingsUsd": 17882.4, "savingsPercentage": 55.4, "actionGuidance": "정기 점검 윈도우에 db.r5.4xlarge → db.r6g.2xlarge 클래스 변경 및 스토리지 gp3 전환 권고", "tags": {"Environment": "Production", "Service": "Member-Core", "Owner": "dba-team"}}, {"id": "vol-0987654321fedcba2", "arn": "arn:aws:ec2:ap-northeast-2:123456789012:volume/vol-0987654321fedcba2", "name": "prd-legacy-log-store", "category": "EBS", "serviceLabel": "Amazon EBS", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "infra-ops-team", "serviceTag": "Storage", "finding": "NotOptimized", "reasonCodes": ["EBSVolumeTypeOptimization"], "currentConfig": "io1 (1000GB, 10000 IOPS, 500 MB/s)", "recommendedConfig": "gp3 (1000GB, 4000 IOPS, 250 MB/s)", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "IOPS 피크: R 1,400.0 / W 980.0 (최대 1,400.0 / 10,000, 14.0%)", "ebsMetrics": {"readOps": 1400.0, "writeOps": 980.0, "peakOps": 1400.0, "baselineIops": 10000, "iopsPct": 14.0, "readThroughputMBs": null, "writeThroughputMBs": null, "peakThroughputMBs": null, "baselineThroughputMBs": 500, "throughputPct": null, "hasThroughput": false}, "projectedSummary": "gp3 전환 (무중단 ModifyVolume 가능)", "cpuMax": null, "memoryMax": null, "monthlySavingsUsd": 642.0, "annualSavingsUsd": 7704.0, "savingsPercentage": 84.5, "actionGuidance": "AWS ModifyVolume API로 무중단 io1 → gp3 볼륨 전환", "tags": {"Name": "prd-legacy-log-store", "Environment": "Production", "Owner": "infra-ops-team"}}, {"id": "prd-catalog-aurora-pg-writer", "arn": "arn:aws:rds:ap-northeast-2:123456789012:db:prd-catalog-aurora-pg-writer", "name": "prd-catalog-aurora-pg-writer", "category": "RDS", "serviceLabel": "Amazon RDS / Aurora", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "catalog-dev-team", "serviceTag": "Catalog", "finding": "Overprovisioned", "reasonCodes": ["CPUOverprovisioned"], "currentConfig": "db.r6g.2xlarge (aurora-postgresql 15.4)", "recommendedConfig": "db.r6g.xlarge (aurora-postgresql 15.4)", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": "💡 RDS Reserved Instance(RI) 약정 확인: DB 인스턴스 클래스 변경 전 기존 RDS RI 약정(Size-Flexible 지원 여부 및 세대/엔진 일치 여부)을 확인하여 약정 낭비를 방지하세요.", "migrationEffort": "Low", "performanceRisk": "Low", "platformDifferences": [], "utilizationSummary": "CPU Max 24.1% / FreeableMem 52.0%", "projectedSummary": "Instance $445 + Storage $0 절감", "cpuMax": 24.1, "memoryMax": 52.0, "monthlySavingsUsd": 445.0, "annualSavingsUsd": 5340.0, "savingsPercentage": 50.0, "actionGuidance": "정기 점검 윈도우에 db.r6g.2xlarge → db.r6g.xlarge 클래스 변경 및 스토리지 gp3 전환 권고", "tags": {"Environment": "Production", "Service": "Catalog", "Owner": "catalog-dev-team"}}, {"id": "i-0a1b2c3d4e5f60002", "arn": "arn:aws:ec2:ap-northeast-2:123456789012:instance/i-0a1b2c3d4e5f60002", "name": "prd-payment-batch-worker-01", "category": "EC2", "serviceLabel": "Amazon EC2", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "fin-settlement-team", "serviceTag": "Payment-Batch", "finding": "Overprovisioned", "reasonCodes": ["CPUOverprovisioned", "NetworkBandwidthOverprovisioned"], "currentConfig": "c5.4xlarge", "recommendedConfig": "c6i.xlarge", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": "💡 RI / Savings Plans 약정 확인: 인스턴스 타입 변경 전 현재 적용 중인 EC2 Instance RI 또는 Savings Plans 약정 만료 일정 및 커버리지 영향을 확인하세요.", "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "CPU Max 14.2% / Mem Max 24.8%", "projectedSummary": "CPU 51.0% / Mem 49.6%", "cpuMax": 14.2, "memoryMax": 24.8, "monthlySavingsUsd": 412.5, "annualSavingsUsd": 4950.0, "savingsPercentage": 75.0, "actionGuidance": "c5.4xlarge → c6i.xlarge 리사이징 권고 (동일 아키텍처 내 세대 변경/축소 — 즉시 적용 가능)", "tags": {"Environment": "Production", "Service": "Payment-Batch", "Owner": "fin-settlement-team"}}, {"id": "i-0a1b2c3d4e5f60004", "arn": "arn:aws:ec2:ap-northeast-2:123456789012:instance/i-0a1b2c3d4e5f60004", "name": "stg-analytics-etl-01", "category": "EC2", "serviceLabel": "Amazon EC2", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Staging", "owner": "data-eng-team", "serviceTag": "Data-ETL", "finding": "Overprovisioned", "reasonCodes": ["CPUOverprovisioned", "MemoryOverprovisioned"], "currentConfig": "r5.2xlarge", "recommendedConfig": "r6i.large", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": "💡 RI / Savings Plans 약정 확인: 인스턴스 타입 변경 전 현재 적용 중인 EC2 Instance RI 또는 Savings Plans 약정 만료 일정 및 커버리지 영향을 확인하세요.", "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "CPU Max 21.5% / Mem Max 28.0%", "projectedSummary": "CPU 72.1% / Mem 74.2%", "cpuMax": 21.5, "memoryMax": 28.0, "monthlySavingsUsd": 330.9, "annualSavingsUsd": 3970.8, "savingsPercentage": 73.5, "actionGuidance": "r5.2xlarge → r6i.large 리사이징 권고 (동일 아키텍처 내 세대 변경/축소 — 즉시 적용 가능)", "tags": {"Environment": "Staging", "Service": "Data-ETL", "Owner": "data-eng-team"}}, {"id": "stg-abandoned-qa-db", "arn": "arn:aws:rds:ap-northeast-2:123456789012:db:stg-abandoned-qa-db", "name": "stg-abandoned-qa-db", "category": "Idle", "serviceLabel": "Idle (RDSDBInstance)", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Staging", "owner": "qa-automation-team", "serviceTag": "QA-Test", "finding": "Idle", "reasonCodes": ["Idle", "RDSDBInstance"], "currentConfig": "RDSDBInstance (Active Billing)", "recommendedConfig": "Stop / Snapshot 후 Terminate", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "RDS instance has had 0 active database connections for 14 consecutive days.", "projectedSummary": "즉시 비용 100% 제거 가능", "cpuMax": 2.1, "memoryMax": null, "monthlySavingsUsd": 318.0, "annualSavingsUsd": 3816.0, "savingsPercentage": 100.0, "actionGuidance": "유휴 리소스(RDSDBInstance): 최종 스냅샷/백업 생성 후 중지 또는 삭제 권고", "tags": {"Environment": "Staging", "Service": "QA-Test", "Owner": "qa-automation-team"}}, {"id": "i-0idle998877665544", "arn": "arn:aws:ec2:ap-northeast-2:123456789012:instance/i-0idle998877665544", "name": "dev-old-poc-server-2025", "category": "Idle", "serviceLabel": "Idle (EC2Instance)", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Development", "owner": "ai-lab-team", "serviceTag": "Unused", "finding": "Idle", "reasonCodes": ["Idle", "EC2Instance"], "currentConfig": "EC2Instance (Active Billing)", "recommendedConfig": "Stop / Snapshot 후 Terminate", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "Instance CPU utilization has been consistently < 1% and network I/O < 5MB/day over the past 14 days.", "projectedSummary": "즉시 비용 100% 제거 가능", "cpuMax": 0.6, "memoryMax": null, "monthlySavingsUsd": 284.0, "annualSavingsUsd": 3408.0, "savingsPercentage": 100.0, "actionGuidance": "유휴 리소스(EC2Instance): 최종 스냅샷/백업 생성 후 중지 또는 삭제 권고", "tags": {"Name": "dev-old-poc-server-2025", "Environment": "Development", "Owner": "ai-lab-team"}}, {"id": "notification-dispatcher-svc", "arn": "arn:aws:ecs:ap-northeast-2:123456789012:service/prd-eks-fargate-cluster/notification-dispatcher-svc", "name": "notification-dispatcher-svc", "category": "ECS", "serviceLabel": "Amazon ECS (Fargate)", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "messaging-team", "serviceTag": "Notification", "finding": "Overprovisioned", "reasonCodes": ["CPUOverprovisioned", "MemoryOverprovisioned"], "currentConfig": "4096 CPU / 8192 MB", "recommendedConfig": "1024 CPU / 2048 MB", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "CPU Max 22.4% / Mem Max 26.8%", "projectedSummary": "Task Definition 리비전 업데이트", "cpuMax": 22.4, "memoryMax": 26.8, "monthlySavingsUsd": 218.4, "annualSavingsUsd": 2620.8, "savingsPercentage": 75.0, "actionGuidance": "ECS Task Definition 스펙을 1024 CPU / 2048 MB로 조정 후 롤링 배포", "tags": {"Environment": "Production", "Service": "Notification", "Owner": "messaging-team"}}, {"id": "i-0a1b2c3d4e5f60001", "arn": "arn:aws:ec2:ap-northeast-2:123456789012:instance/i-0a1b2c3d4e5f60001", "name": "prd-order-api-was-01", "category": "EC2", "serviceLabel": "Amazon EC2", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "commerce-platform-team", "serviceTag": "Order-API", "finding": "Overprovisioned", "reasonCodes": ["CPUOverprovisioned", "MemoryOverprovisioned"], "currentConfig": "m5.2xlarge", "recommendedConfig": "m6i.xlarge", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": "💡 RI / Savings Plans 약정 확인: 인스턴스 타입 변경 전 현재 적용 중인 EC2 Instance RI 또는 Savings Plans 약정 만료 일정 및 커버리지 영향을 확인하세요.", "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "CPU Max 18.4% / Mem Max 31.2%", "projectedSummary": "CPU 35.8% / Mem 62.4%", "cpuMax": 18.4, "memoryMax": 31.2, "monthlySavingsUsd": 172.0, "annualSavingsUsd": 2064.0, "savingsPercentage": 50.0, "actionGuidance": "m5.2xlarge → m6i.xlarge 리사이징 권고 (동일 아키텍처 내 세대 변경/축소 — 즉시 적용 가능)", "tags": {"Environment": "Production", "Service": "Order-API", "Owner": "commerce-platform-team"}}, {"id": "prd-image-thumbnail-resizer:$LATEST", "arn": "arn:aws:lambda:ap-northeast-2:123456789012:function:prd-image-thumbnail-resizer:$LATEST", "name": "prd-image-thumbnail-resizer", "category": "Lambda", "serviceLabel": "AWS Lambda", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "media-team", "serviceTag": "Media-Pipeline", "finding": "NotOptimized", "reasonCodes": ["MemoryOverprovisioned"], "currentConfig": "3008 MB (Timeout 60s)", "recommendedConfig": "1024 MB", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "Max Mem 612.0 MB / Avg Duration 340.5 ms", "projectedSummary": "최근 14일 호출 4,850,000회 기준", "cpuMax": null, "memoryMax": 612.0, "monthlySavingsUsd": 164.8, "annualSavingsUsd": 1977.6, "savingsPercentage": 61.5, "actionGuidance": "Lambda 메모리 설정을 3008MB → 1024MB로 하향 조정", "tags": {"Environment": "Production", "Service": "Media-Pipeline", "Owner": "media-team"}}, {"id": "ebs-snapshots-older-than-90d (총 14개 스냅샷)", "arn": "ebs-snapshots-older-than-90d (총 14개 스냅샷)", "name": "90일 이상 장기 방치된 EBS 스냅샷 묶음 (2,400 GB)", "category": "StorageLifecycle", "serviceLabel": "스냅샷 / 로그 / S3 수명주기", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "infra-ops-team", "serviceTag": "AgedEBSSnapshot", "finding": "NotOptimized", "reasonCodes": ["AgedEBSSnapshot"], "currentConfig": "EBS Standard Snapshot 14개 (총 2,400 GB · 90~420일 경과)", "recommendedConfig": "불필요 스냅샷 삭제 또는 AWS Data Lifecycle Manager(DLM) 30일 정책 적용", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": "💡 규정 준수(Compliance) 장기 보관 대안: 감사/법적 의무로 스냅샷 삭제가 불가한 경우, 'EBS Snapshot Archive' 티어로 이동하면 스토리지 비용을 최대 75% 절감($0.05 → $0.0125/GB-월, 최소 90일 보관 조건)할 수 있습니다.", "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "90일+ 장기 방치 스냅샷 (2400 GB × ap-northeast-2 (서울) 단가 $0.05/GB-월 = $120.00/월)", "projectedSummary": "ap-northeast-2 (서울) 리전 스토리지 단가 기준 산출", "cpuMax": null, "memoryMax": null, "monthlySavingsUsd": 120.0, "annualSavingsUsd": 1440.0, "savingsPercentage": 100.0, "actionGuidance": "90일 이상 경과된 수동 EBS 스냅샷 정리 및 DLM 자동 수명주기 정책 설정으로 월 $120.00 절감", "detailItems": [], "tags": {}}, {"id": "s3://prd-app-access-logs-archive 외 3개 버킷", "arn": "s3://prd-app-access-logs-archive 외 3개 버킷", "name": "S3 Lifecycle(수명주기) 정책 미설정 대용량 버킷 4개", "category": "StorageLifecycle", "serviceLabel": "스냅샷 / 로그 / S3 수명주기", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "data-eng-team", "serviceTag": "S3NoLifecycle", "finding": "NotOptimized", "reasonCodes": ["S3NoLifecycle"], "currentConfig": "S3 Standard 단일 스토리지 클래스 (Lifecycle 규칙 없음)", "recommendedConfig": "S3 Intelligent-Tiering 또는 30일 후 Glacier Instant Retrieval 전환 정책 추가", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "수명주기(LifecycleConfiguration) 및 미완료 멀티파트 업로드 자동 삭제 규칙이 없는 버킷 4개 감지", "projectedSummary": "ap-northeast-2 (서울) 리전 스토리지 단가 기준 산출", "cpuMax": null, "memoryMax": null, "monthlySavingsUsd": 94.0, "annualSavingsUsd": 1128.0, "savingsPercentage": 55.0, "actionGuidance": "30일 경과 객체 Glacier 전환 및 7일 경과 Incomplete Multipart Upload 자동 삭제 규칙 설정", "detailItems": [], "tags": {}}], "phase2ArchModernization": [{"id": "prd-legacy-mysql57-core", "arn": "arn:aws:rds:ap-northeast-2:123456789012:db:prd-legacy-mysql57-core", "name": "prd-legacy-mysql57-core", "category": "ExtendedSupport", "serviceLabel": "Extended Support (RDS)", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "dba-team", "serviceTag": "RDS", "finding": "ExtendedSupport", "reasonCodes": ["VersionEndOfStandardSupport"], "currentConfig": "RDS MySQL (db.r5.2xlarge, 8 vCPU, Multi-AZ) (v5.7.44)", "recommendedConfig": "MySQL 8.0 LTS 업데이트", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "Medium", "performanceRisk": "Low", "platformDifferences": [], "utilizationSummary": "RDS MySQL 5.7 Extended Support 과금 중 — 16 vCPU(Multi-AZ) × $0.10/vCPU-hr 추가 요금 발생", "projectedSummary": "최신 버전 업데이트 시 추가 과금 월 $1,168.00 즉시 제거", "cpuMax": null, "memoryMax": null, "monthlySavingsUsd": 1168.0, "annualSavingsUsd": 14016.0, "savingsPercentage": 100.0, "actionGuidance": "Blue/Green 배포를 활용해 RDS MySQL 8.0으로 메이저 버전 업그레이드 시 Extended Support 추가 과금($1,168/월) 100% 절감", "tags": {}}, {"id": "prd-legacy-eks-cluster-v127", "arn": "arn:aws:eks:ap-northeast-2:123456789012:cluster/prd-legacy-eks-cluster-v127", "name": "prd-legacy-eks-cluster-v127", "category": "ExtendedSupport", "serviceLabel": "Extended Support (EKS)", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "container-platform-team", "serviceTag": "EKS", "finding": "ExtendedSupport", "reasonCodes": ["VersionEndOfStandardSupport"], "currentConfig": "Amazon EKS (v1.27)", "recommendedConfig": "1.31+ (Standard Support) 업데이트", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "Medium", "performanceRisk": "Low", "platformDifferences": [], "utilizationSummary": "EKS 1.27 표준 지원 종료 — 클러스터당 시간당 $0.50 추가 과금 (총 $0.60/hr vs 표준 $0.10/hr)", "projectedSummary": "최신 버전 업데이트 시 추가 과금 월 $365.00 즉시 제거", "cpuMax": null, "memoryMax": null, "monthlySavingsUsd": 365.0, "annualSavingsUsd": 4380.0, "savingsPercentage": 83.3, "actionGuidance": "EKS 클러스터 버전을 1.31 이상(Standard Support)으로 인플레이스 업그레이드하여 월 $365.00 추가 요금 제거", "tags": {}}, {"id": "stg-old-pg11-reporting", "arn": "arn:aws:rds:ap-northeast-2:123456789012:db:stg-old-pg11-reporting", "name": "stg-old-pg11-reporting", "category": "ExtendedSupport", "serviceLabel": "Extended Support (RDS)", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Staging", "owner": "data-eng-team", "serviceTag": "RDS", "finding": "ExtendedSupport", "reasonCodes": ["VersionEndOfStandardSupport"], "currentConfig": "Aurora PostgreSQL (db.r6g.large, 2 vCPU) (v11.21)", "recommendedConfig": "PostgreSQL 15 / 16 업데이트", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "Medium", "performanceRisk": "Low", "platformDifferences": [], "utilizationSummary": "PostgreSQL 11 Extended Support 과금 중 — 2 vCPU × $0.10/vCPU-hr 추가 과금 발생", "projectedSummary": "최신 버전 업데이트 시 추가 과금 월 $146.00 즉시 제거", "cpuMax": null, "memoryMax": null, "monthlySavingsUsd": 146.0, "annualSavingsUsd": 1752.0, "savingsPercentage": 100.0, "actionGuidance": "Aurora PostgreSQL 15 이상으로 메이저 버전 업그레이드하여 Extended Support 회피", "tags": {}}], "phase3PerformanceStabilization": [{"id": "i-0a1b2c3d4e5f60003", "arn": "arn:aws:ec2:ap-northeast-2:123456789012:instance/i-0a1b2c3d4e5f60003", "name": "prd-search-indexer-node-02", "category": "EC2", "serviceLabel": "Amazon EC2", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "search-ai-team", "serviceTag": "Search-Engine", "finding": "Underprovisioned", "reasonCodes": ["MemoryUnderprovisioned", "CPUUnderprovisioned"], "currentConfig": "r5.large", "recommendedConfig": "r6i.xlarge", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "VeryLow", "performanceRisk": "High", "platformDifferences": [], "utilizationSummary": "CPU Max 94.6% / Mem Max 92.1%", "projectedSummary": "CPU 45.2% / Mem 46.0%", "cpuMax": 94.6, "memoryMax": 92.1, "monthlySavingsUsd": 0.0, "annualSavingsUsd": 0.0, "savingsPercentage": 0.0, "actionGuidance": "성능 병목 위험(CPU 94.6% / Mem 92.1%): r6i.xlarge로 스케일업 권고", "tags": {"Environment": "Production", "Service": "Search-Engine", "Owner": "search-ai-team"}}]}, "items": [{"id": "prd-member-mysql-01", "arn": "arn:aws:rds:ap-northeast-2:123456789012:db:prd-member-mysql-01", "name": "prd-member-mysql-01", "category": "RDS", "serviceLabel": "Amazon RDS / Aurora", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "dba-team", "serviceTag": "Member-Core", "finding": "Overprovisioned", "reasonCodes": ["CPUOverprovisioned", "EBSIOPSOverprovisioned", "EBSVolumeAllocatedStorageUnderprovisioned"], "currentConfig": "db.r5.4xlarge (mysql 8.0.35) + io1 1500GB", "recommendedConfig": "db.r6g.2xlarge (mysql 8.0.35) + gp3 1500GB", "alternativeConfig": null, "isGravitonRecommendation": true, "compatibilityWarning": "💡 RDS Reserved Instance(RI) 약정 확인: DB 인스턴스 클래스 변경 전 기존 RDS RI 약정(Size-Flexible 지원 여부 및 세대/엔진 일치 여부)을 확인하여 약정 낭비를 방지하세요.", "migrationEffort": "Low", "performanceRisk": "Low", "platformDifferences": ["GravitonDB"], "utilizationSummary": "CPU Max 19.8% / FreeableMem 41.2%", "projectedSummary": "Instance $980 + Storage $510 절감", "cpuMax": 19.8, "memoryMax": 41.2, "monthlySavingsUsd": 1490.2, "annualSavingsUsd": 17882.4, "savingsPercentage": 55.4, "actionGuidance": "정기 점검 윈도우에 db.r5.4xlarge → db.r6g.2xlarge 클래스 변경 및 스토리지 gp3 전환 권고", "tags": {"Environment": "Production", "Service": "Member-Core", "Owner": "dba-team"}}, {"id": "prd-legacy-mysql57-core", "arn": "arn:aws:rds:ap-northeast-2:123456789012:db:prd-legacy-mysql57-core", "name": "prd-legacy-mysql57-core", "category": "ExtendedSupport", "serviceLabel": "Extended Support (RDS)", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "dba-team", "serviceTag": "RDS", "finding": "ExtendedSupport", "reasonCodes": ["VersionEndOfStandardSupport"], "currentConfig": "RDS MySQL (db.r5.2xlarge, 8 vCPU, Multi-AZ) (v5.7.44)", "recommendedConfig": "MySQL 8.0 LTS 업데이트", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "Medium", "performanceRisk": "Low", "platformDifferences": [], "utilizationSummary": "RDS MySQL 5.7 Extended Support 과금 중 — 16 vCPU(Multi-AZ) × $0.10/vCPU-hr 추가 요금 발생", "projectedSummary": "최신 버전 업데이트 시 추가 과금 월 $1,168.00 즉시 제거", "cpuMax": null, "memoryMax": null, "monthlySavingsUsd": 1168.0, "annualSavingsUsd": 14016.0, "savingsPercentage": 100.0, "actionGuidance": "Blue/Green 배포를 활용해 RDS MySQL 8.0으로 메이저 버전 업그레이드 시 Extended Support 추가 과금($1,168/월) 100% 절감", "tags": {}}, {"id": "vol-0987654321fedcba2", "arn": "arn:aws:ec2:ap-northeast-2:123456789012:volume/vol-0987654321fedcba2", "name": "prd-legacy-log-store", "category": "EBS", "serviceLabel": "Amazon EBS", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "infra-ops-team", "serviceTag": "Storage", "finding": "NotOptimized", "reasonCodes": ["EBSVolumeTypeOptimization"], "currentConfig": "io1 (1000GB, 10000 IOPS, 500 MB/s)", "recommendedConfig": "gp3 (1000GB, 4000 IOPS, 250 MB/s)", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "IOPS 피크: R 1,400.0 / W 980.0 (최대 1,400.0 / 10,000, 14.0%)", "ebsMetrics": {"readOps": 1400.0, "writeOps": 980.0, "peakOps": 1400.0, "baselineIops": 10000, "iopsPct": 14.0, "readThroughputMBs": null, "writeThroughputMBs": null, "peakThroughputMBs": null, "baselineThroughputMBs": 500, "throughputPct": null, "hasThroughput": false}, "projectedSummary": "gp3 전환 (무중단 ModifyVolume 가능)", "cpuMax": null, "memoryMax": null, "monthlySavingsUsd": 642.0, "annualSavingsUsd": 7704.0, "savingsPercentage": 84.5, "actionGuidance": "AWS ModifyVolume API로 무중단 io1 → gp3 볼륨 전환", "tags": {"Name": "prd-legacy-log-store", "Environment": "Production", "Owner": "infra-ops-team"}}, {"id": "prd-catalog-aurora-pg-writer", "arn": "arn:aws:rds:ap-northeast-2:123456789012:db:prd-catalog-aurora-pg-writer", "name": "prd-catalog-aurora-pg-writer", "category": "RDS", "serviceLabel": "Amazon RDS / Aurora", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "catalog-dev-team", "serviceTag": "Catalog", "finding": "Overprovisioned", "reasonCodes": ["CPUOverprovisioned"], "currentConfig": "db.r6g.2xlarge (aurora-postgresql 15.4)", "recommendedConfig": "db.r6g.xlarge (aurora-postgresql 15.4)", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": "💡 RDS Reserved Instance(RI) 약정 확인: DB 인스턴스 클래스 변경 전 기존 RDS RI 약정(Size-Flexible 지원 여부 및 세대/엔진 일치 여부)을 확인하여 약정 낭비를 방지하세요.", "migrationEffort": "Low", "performanceRisk": "Low", "platformDifferences": [], "utilizationSummary": "CPU Max 24.1% / FreeableMem 52.0%", "projectedSummary": "Instance $445 + Storage $0 절감", "cpuMax": 24.1, "memoryMax": 52.0, "monthlySavingsUsd": 445.0, "annualSavingsUsd": 5340.0, "savingsPercentage": 50.0, "actionGuidance": "정기 점검 윈도우에 db.r6g.2xlarge → db.r6g.xlarge 클래스 변경 및 스토리지 gp3 전환 권고", "tags": {"Environment": "Production", "Service": "Catalog", "Owner": "catalog-dev-team"}}, {"id": "i-0a1b2c3d4e5f60002", "arn": "arn:aws:ec2:ap-northeast-2:123456789012:instance/i-0a1b2c3d4e5f60002", "name": "prd-payment-batch-worker-01", "category": "EC2", "serviceLabel": "Amazon EC2", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "fin-settlement-team", "serviceTag": "Payment-Batch", "finding": "Overprovisioned", "reasonCodes": ["CPUOverprovisioned", "NetworkBandwidthOverprovisioned"], "currentConfig": "c5.4xlarge", "recommendedConfig": "c6i.xlarge", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": "💡 RI / Savings Plans 약정 확인: 인스턴스 타입 변경 전 현재 적용 중인 EC2 Instance RI 또는 Savings Plans 약정 만료 일정 및 커버리지 영향을 확인하세요.", "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "CPU Max 14.2% / Mem Max 24.8%", "projectedSummary": "CPU 51.0% / Mem 49.6%", "cpuMax": 14.2, "memoryMax": 24.8, "monthlySavingsUsd": 412.5, "annualSavingsUsd": 4950.0, "savingsPercentage": 75.0, "actionGuidance": "c5.4xlarge → c6i.xlarge 리사이징 권고 (동일 아키텍처 내 세대 변경/축소 — 즉시 적용 가능)", "tags": {"Environment": "Production", "Service": "Payment-Batch", "Owner": "fin-settlement-team"}}, {"id": "prd-legacy-eks-cluster-v127", "arn": "arn:aws:eks:ap-northeast-2:123456789012:cluster/prd-legacy-eks-cluster-v127", "name": "prd-legacy-eks-cluster-v127", "category": "ExtendedSupport", "serviceLabel": "Extended Support (EKS)", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "container-platform-team", "serviceTag": "EKS", "finding": "ExtendedSupport", "reasonCodes": ["VersionEndOfStandardSupport"], "currentConfig": "Amazon EKS (v1.27)", "recommendedConfig": "1.31+ (Standard Support) 업데이트", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "Medium", "performanceRisk": "Low", "platformDifferences": [], "utilizationSummary": "EKS 1.27 표준 지원 종료 — 클러스터당 시간당 $0.50 추가 과금 (총 $0.60/hr vs 표준 $0.10/hr)", "projectedSummary": "최신 버전 업데이트 시 추가 과금 월 $365.00 즉시 제거", "cpuMax": null, "memoryMax": null, "monthlySavingsUsd": 365.0, "annualSavingsUsd": 4380.0, "savingsPercentage": 83.3, "actionGuidance": "EKS 클러스터 버전을 1.31 이상(Standard Support)으로 인플레이스 업그레이드하여 월 $365.00 추가 요금 제거", "tags": {}}, {"id": "i-0a1b2c3d4e5f60004", "arn": "arn:aws:ec2:ap-northeast-2:123456789012:instance/i-0a1b2c3d4e5f60004", "name": "stg-analytics-etl-01", "category": "EC2", "serviceLabel": "Amazon EC2", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Staging", "owner": "data-eng-team", "serviceTag": "Data-ETL", "finding": "Overprovisioned", "reasonCodes": ["CPUOverprovisioned", "MemoryOverprovisioned"], "currentConfig": "r5.2xlarge", "recommendedConfig": "r6i.large", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": "💡 RI / Savings Plans 약정 확인: 인스턴스 타입 변경 전 현재 적용 중인 EC2 Instance RI 또는 Savings Plans 약정 만료 일정 및 커버리지 영향을 확인하세요.", "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "CPU Max 21.5% / Mem Max 28.0%", "projectedSummary": "CPU 72.1% / Mem 74.2%", "cpuMax": 21.5, "memoryMax": 28.0, "monthlySavingsUsd": 330.9, "annualSavingsUsd": 3970.8, "savingsPercentage": 73.5, "actionGuidance": "r5.2xlarge → r6i.large 리사이징 권고 (동일 아키텍처 내 세대 변경/축소 — 즉시 적용 가능)", "tags": {"Environment": "Staging", "Service": "Data-ETL", "Owner": "data-eng-team"}}, {"id": "stg-abandoned-qa-db", "arn": "arn:aws:rds:ap-northeast-2:123456789012:db:stg-abandoned-qa-db", "name": "stg-abandoned-qa-db", "category": "Idle", "serviceLabel": "Idle (RDSDBInstance)", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Staging", "owner": "qa-automation-team", "serviceTag": "QA-Test", "finding": "Idle", "reasonCodes": ["Idle", "RDSDBInstance"], "currentConfig": "RDSDBInstance (Active Billing)", "recommendedConfig": "Stop / Snapshot 후 Terminate", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "RDS instance has had 0 active database connections for 14 consecutive days.", "projectedSummary": "즉시 비용 100% 제거 가능", "cpuMax": 2.1, "memoryMax": null, "monthlySavingsUsd": 318.0, "annualSavingsUsd": 3816.0, "savingsPercentage": 100.0, "actionGuidance": "유휴 리소스(RDSDBInstance): 최종 스냅샷/백업 생성 후 중지 또는 삭제 권고", "tags": {"Environment": "Staging", "Service": "QA-Test", "Owner": "qa-automation-team"}}, {"id": "i-0idle998877665544", "arn": "arn:aws:ec2:ap-northeast-2:123456789012:instance/i-0idle998877665544", "name": "dev-old-poc-server-2025", "category": "Idle", "serviceLabel": "Idle (EC2Instance)", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Development", "owner": "ai-lab-team", "serviceTag": "Unused", "finding": "Idle", "reasonCodes": ["Idle", "EC2Instance"], "currentConfig": "EC2Instance (Active Billing)", "recommendedConfig": "Stop / Snapshot 후 Terminate", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "Instance CPU utilization has been consistently < 1% and network I/O < 5MB/day over the past 14 days.", "projectedSummary": "즉시 비용 100% 제거 가능", "cpuMax": 0.6, "memoryMax": null, "monthlySavingsUsd": 284.0, "annualSavingsUsd": 3408.0, "savingsPercentage": 100.0, "actionGuidance": "유휴 리소스(EC2Instance): 최종 스냅샷/백업 생성 후 중지 또는 삭제 권고", "tags": {"Name": "dev-old-poc-server-2025", "Environment": "Development", "Owner": "ai-lab-team"}}, {"id": "notification-dispatcher-svc", "arn": "arn:aws:ecs:ap-northeast-2:123456789012:service/prd-eks-fargate-cluster/notification-dispatcher-svc", "name": "notification-dispatcher-svc", "category": "ECS", "serviceLabel": "Amazon ECS (Fargate)", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "messaging-team", "serviceTag": "Notification", "finding": "Overprovisioned", "reasonCodes": ["CPUOverprovisioned", "MemoryOverprovisioned"], "currentConfig": "4096 CPU / 8192 MB", "recommendedConfig": "1024 CPU / 2048 MB", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "CPU Max 22.4% / Mem Max 26.8%", "projectedSummary": "Task Definition 리비전 업데이트", "cpuMax": 22.4, "memoryMax": 26.8, "monthlySavingsUsd": 218.4, "annualSavingsUsd": 2620.8, "savingsPercentage": 75.0, "actionGuidance": "ECS Task Definition 스펙을 1024 CPU / 2048 MB로 조정 후 롤링 배포", "tags": {"Environment": "Production", "Service": "Notification", "Owner": "messaging-team"}}, {"id": "i-0a1b2c3d4e5f60001", "arn": "arn:aws:ec2:ap-northeast-2:123456789012:instance/i-0a1b2c3d4e5f60001", "name": "prd-order-api-was-01", "category": "EC2", "serviceLabel": "Amazon EC2", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "commerce-platform-team", "serviceTag": "Order-API", "finding": "Overprovisioned", "reasonCodes": ["CPUOverprovisioned", "MemoryOverprovisioned"], "currentConfig": "m5.2xlarge", "recommendedConfig": "m6i.xlarge", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": "💡 RI / Savings Plans 약정 확인: 인스턴스 타입 변경 전 현재 적용 중인 EC2 Instance RI 또는 Savings Plans 약정 만료 일정 및 커버리지 영향을 확인하세요.", "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "CPU Max 18.4% / Mem Max 31.2%", "projectedSummary": "CPU 35.8% / Mem 62.4%", "cpuMax": 18.4, "memoryMax": 31.2, "monthlySavingsUsd": 172.0, "annualSavingsUsd": 2064.0, "savingsPercentage": 50.0, "actionGuidance": "m5.2xlarge → m6i.xlarge 리사이징 권고 (동일 아키텍처 내 세대 변경/축소 — 즉시 적용 가능)", "tags": {"Environment": "Production", "Service": "Order-API", "Owner": "commerce-platform-team"}}, {"id": "prd-image-thumbnail-resizer:$LATEST", "arn": "arn:aws:lambda:ap-northeast-2:123456789012:function:prd-image-thumbnail-resizer:$LATEST", "name": "prd-image-thumbnail-resizer", "category": "Lambda", "serviceLabel": "AWS Lambda", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "media-team", "serviceTag": "Media-Pipeline", "finding": "NotOptimized", "reasonCodes": ["MemoryOverprovisioned"], "currentConfig": "3008 MB (Timeout 60s)", "recommendedConfig": "1024 MB", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "Max Mem 612.0 MB / Avg Duration 340.5 ms", "projectedSummary": "최근 14일 호출 4,850,000회 기준", "cpuMax": null, "memoryMax": 612.0, "monthlySavingsUsd": 164.8, "annualSavingsUsd": 1977.6, "savingsPercentage": 61.5, "actionGuidance": "Lambda 메모리 설정을 3008MB → 1024MB로 하향 조정", "tags": {"Environment": "Production", "Service": "Media-Pipeline", "Owner": "media-team"}}, {"id": "stg-old-pg11-reporting", "arn": "arn:aws:rds:ap-northeast-2:123456789012:db:stg-old-pg11-reporting", "name": "stg-old-pg11-reporting", "category": "ExtendedSupport", "serviceLabel": "Extended Support (RDS)", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Staging", "owner": "data-eng-team", "serviceTag": "RDS", "finding": "ExtendedSupport", "reasonCodes": ["VersionEndOfStandardSupport"], "currentConfig": "Aurora PostgreSQL (db.r6g.large, 2 vCPU) (v11.21)", "recommendedConfig": "PostgreSQL 15 / 16 업데이트", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "Medium", "performanceRisk": "Low", "platformDifferences": [], "utilizationSummary": "PostgreSQL 11 Extended Support 과금 중 — 2 vCPU × $0.10/vCPU-hr 추가 과금 발생", "projectedSummary": "최신 버전 업데이트 시 추가 과금 월 $146.00 즉시 제거", "cpuMax": null, "memoryMax": null, "monthlySavingsUsd": 146.0, "annualSavingsUsd": 1752.0, "savingsPercentage": 100.0, "actionGuidance": "Aurora PostgreSQL 15 이상으로 메이저 버전 업그레이드하여 Extended Support 회피", "tags": {}}, {"id": "ebs-snapshots-older-than-90d (총 14개 스냅샷)", "arn": "ebs-snapshots-older-than-90d (총 14개 스냅샷)", "name": "90일 이상 장기 방치된 EBS 스냅샷 묶음 (2,400 GB)", "category": "StorageLifecycle", "serviceLabel": "스냅샷 / 로그 / S3 수명주기", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "infra-ops-team", "serviceTag": "AgedEBSSnapshot", "finding": "NotOptimized", "reasonCodes": ["AgedEBSSnapshot"], "currentConfig": "EBS Standard Snapshot 14개 (총 2,400 GB · 90~420일 경과)", "recommendedConfig": "불필요 스냅샷 삭제 또는 AWS Data Lifecycle Manager(DLM) 30일 정책 적용", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": "💡 규정 준수(Compliance) 장기 보관 대안: 감사/법적 의무로 스냅샷 삭제가 불가한 경우, 'EBS Snapshot Archive' 티어로 이동하면 스토리지 비용을 최대 75% 절감($0.05 → $0.0125/GB-월, 최소 90일 보관 조건)할 수 있습니다.", "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "90일+ 장기 방치 스냅샷 (2400 GB × ap-northeast-2 (서울) 단가 $0.05/GB-월 = $120.00/월)", "projectedSummary": "ap-northeast-2 (서울) 리전 스토리지 단가 기준 산출", "cpuMax": null, "memoryMax": null, "monthlySavingsUsd": 120.0, "annualSavingsUsd": 1440.0, "savingsPercentage": 100.0, "actionGuidance": "90일 이상 경과된 수동 EBS 스냅샷 정리 및 DLM 자동 수명주기 정책 설정으로 월 $120.00 절감", "detailItems": [], "tags": {}}, {"id": "s3://prd-app-access-logs-archive 외 3개 버킷", "arn": "s3://prd-app-access-logs-archive 외 3개 버킷", "name": "S3 Lifecycle(수명주기) 정책 미설정 대용량 버킷 4개", "category": "StorageLifecycle", "serviceLabel": "스냅샷 / 로그 / S3 수명주기", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "data-eng-team", "serviceTag": "S3NoLifecycle", "finding": "NotOptimized", "reasonCodes": ["S3NoLifecycle"], "currentConfig": "S3 Standard 단일 스토리지 클래스 (Lifecycle 규칙 없음)", "recommendedConfig": "S3 Intelligent-Tiering 또는 30일 후 Glacier Instant Retrieval 전환 정책 추가", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "수명주기(LifecycleConfiguration) 및 미완료 멀티파트 업로드 자동 삭제 규칙이 없는 버킷 4개 감지", "projectedSummary": "ap-northeast-2 (서울) 리전 스토리지 단가 기준 산출", "cpuMax": null, "memoryMax": null, "monthlySavingsUsd": 94.0, "annualSavingsUsd": 1128.0, "savingsPercentage": 55.0, "actionGuidance": "30일 경과 객체 Glacier 전환 및 7일 경과 Incomplete Multipart Upload 자동 삭제 규칙 설정", "detailItems": [], "tags": {}}, {"id": "rds-manual-snapshots-older-than-90d (총 3개)", "arn": "rds-manual-snapshots-older-than-90d (총 3개)", "name": "장기 방치된 RDS 수동 스냅샷 묶음 (900 GB)", "category": "StorageLifecycle", "serviceLabel": "스냅샷 / 로그 / S3 수명주기", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "dba-team", "serviceTag": "AgedRDSSnapshot", "finding": "NotOptimized", "reasonCodes": ["AgedRDSSnapshot"], "currentConfig": "RDS Manual Snapshot 3개 (총 900 GB · 120일 이상 경과)", "recommendedConfig": "수동 스냅샷 정리 또는 S3 Export 후 아카이빙", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "마이그레이션/패치 전 생성 후 삭제하지 않은 수동 DB 스냅샷 3개 ($0.095/GB-월 과금)", "projectedSummary": "ap-northeast-2 (서울) 리전 스토리지 단가 기준 산출", "cpuMax": null, "memoryMax": null, "monthlySavingsUsd": 85.5, "annualSavingsUsd": 1026.0, "savingsPercentage": 100.0, "actionGuidance": "불필요한 구버전 RDS 수동 스냅샷 3개 삭제 시 백업 스토리지 추가 과금 월 $85.50 즉시 제거", "detailItems": [], "tags": {}}, {"id": "vol-0987654321fedcba1", "arn": "arn:aws:ec2:ap-northeast-2:123456789012:volume/vol-0987654321fedcba1", "name": "prd-order-db-backup-vol", "category": "EBS", "serviceLabel": "Amazon EBS", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "commerce-platform-team", "serviceTag": "Storage", "finding": "NotOptimized", "reasonCodes": ["EBSVolumeTypeOptimization"], "currentConfig": "gp2 (2000GB, 6000 IOPS, 250 MB/s)", "recommendedConfig": "gp3 (2000GB, 3000 IOPS, 125 MB/s)", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": "⚠️ 대형 gp2 볼륨 Baseline IOPS 주의: 현재 2,000GB gp2 볼륨의 기본 성능(6,000 IOPS / 250MB/s)이 gp3 기본 제공량(3,000 IOPS / 125MB/s)보다 높습니다. 피크 부하 시 I/O 병목을 방지하려면 gp3 전환 시 IOPS(최대 6,000) 및 처리량(250MB/s) 프로비저닝 추가 구성을 검토하세요.", "migrationEffort": "VeryLow", "performanceRisk": "Low", "platformDifferences": [], "utilizationSummary": "IOPS 피크: R 850.0 / W 1,120.0 (최대 1,120.0 / 6,000, 18.7%)", "ebsMetrics": {"readOps": 850.0, "writeOps": 1120.0, "peakOps": 1120.0, "baselineIops": 6000, "iopsPct": 18.7, "readThroughputMBs": null, "writeThroughputMBs": null, "peakThroughputMBs": null, "baselineThroughputMBs": 250, "throughputPct": null, "hasThroughput": false}, "projectedSummary": "gp3 전환 (무중단 ModifyVolume 가능)", "cpuMax": null, "memoryMax": null, "monthlySavingsUsd": 45.6, "annualSavingsUsd": 547.2, "savingsPercentage": 20.0, "actionGuidance": "AWS ModifyVolume API로 무중단 gp2 → gp3 볼륨 전환", "tags": {"Name": "prd-order-db-backup-vol", "Environment": "Production", "Owner": "commerce-platform-team"}}, {"id": "vol-0idle112233445566", "arn": "arn:aws:ec2:ap-northeast-2:123456789012:volume/vol-0idle112233445566", "name": "unattached-snapshot-restore-test", "category": "Idle", "serviceLabel": "Idle (EBSVolume)", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Staging", "owner": "infra-ops-team", "serviceTag": "Unused", "finding": "Unattached", "reasonCodes": ["Unattached", "EBSVolume"], "currentConfig": "EBSVolume (Active Billing)", "recommendedConfig": "Stop / Snapshot 후 Terminate", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "EBS volume (500 GB gp3) has been unattached and had zero read/write IOPS for 14 days.", "projectedSummary": "즉시 비용 100% 제거 가능", "cpuMax": null, "memoryMax": null, "monthlySavingsUsd": 45.6, "annualSavingsUsd": 547.2, "savingsPercentage": 100.0, "actionGuidance": "유휴 리소스(EBSVolume): 최종 스냅샷/백업 생성 후 중지 또는 삭제 권고", "tags": {"Name": "unattached-snapshot-restore-test", "Environment": "Staging", "Owner": "infra-ops-team"}}, {"id": "nat-09988776655443322 (vpc-0stg1122)", "arn": "nat-09988776655443322 (vpc-0stg1122)", "name": "stg-az2-redundant-nat-gw", "category": "Network", "serviceLabel": "EIP / ALB / NAT 점검", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Staging", "owner": "net-ops-team", "serviceTag": "IdleNATGW", "finding": "Idle", "reasonCodes": ["IdleNATGW"], "currentConfig": "NAT Gateway (Multi-AZ 중복 배치 + S3 Gateway Endpoint 미설치)", "recommendedConfig": "비프로덕션 단일 NAT 통합 + 무료 S3/DynamoDB Gateway Endpoint 추가", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": "⚠️ 교차 가용영역(Cross-AZ) 트래픽 주의: Multi-AZ 운영 환경에서 단일 NAT GW로 통합하면 다른 AZ 서브넷 경유 시 Cross-AZ 데이터 전송 요금($0.01/GB)과 단일 장애점(SPOF) 위험이 발생합니다. 단일 NAT 통합은 비운영(Dev/Stg) 환경에만 적용하고, 운영(Prod) 환경은 무료 S3/DynamoDB Gateway VPC Endpoint 추가만 우선 적용하세요.", "migrationEffort": "Low", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "14일간 트래픽 0 Byte 유휴 NAT GW: ap-northeast-2 (서울) 고정비($0.059/hr × 730h = $43.07/월)", "projectedSummary": "ap-northeast-2 (서울) 리전 산식 적용 ($0.059/GB · $0.059/hr × 730 = $43.07/월)", "cpuMax": null, "memoryMax": null, "monthlySavingsUsd": 43.07, "annualSavingsUsd": 516.84, "savingsPercentage": 100.0, "actionGuidance": "[ap-northeast-2 (서울)] 무료 S3/DynamoDB Gateway VPC Endpoint 생성($0.059/GB 우회) 및 비운영 NAT 통합($0.059/hr × 730h = $43.07/월)", "tags": {}}, {"id": "arn:aws:elasticloadbalancing:ap-northeast-2:123456789012:loadbalancer/app/stg-legacy-admin-alb/50dc6c495c0c9188", "arn": "arn:aws:elasticloadbalancing:ap-northeast-2:123456789012:loadbalancer/app/stg-legacy-admin-alb/50dc6c495c0c9188", "name": "stg-legacy-admin-alb", "category": "Network", "serviceLabel": "EIP / ALB / NAT 점검", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Staging", "owner": "infra-ops-team", "serviceTag": "IdleALB", "finding": "Idle", "reasonCodes": ["IdleALB"], "currentConfig": "Application Load Balancer (Internet-facing)", "recommendedConfig": "ALB 삭제 또는 단일 공유 ALB(Host/Path 라우팅)로 통폐합", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "Low", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "전체 ALB 6개 중 활성 타겟 0개 — ap-northeast-2 (서울) 단가(($0.0243+$0.005)/hr × 730h = $21.39/월)", "projectedSummary": "전체 ALB 6개 중 최적화 대상 2개", "cpuMax": null, "memoryMax": null, "monthlySavingsUsd": 21.39, "annualSavingsUsd": 256.68, "savingsPercentage": 100.0, "actionGuidance": "연결된 타겟 그룹에 정상 인스턴스가 없는 유휴 ALB: 삭제 시 기본 시간당 요금($16.43+) 및 IPv4 비용 즉시 절감", "tags": {}}, {"id": "arn:aws:elasticloadbalancing:ap-northeast-2:123456789012:loadbalancer/app/dev-Campaign-preview-alb/91ab2c334d5e6f77", "arn": "arn:aws:elasticloadbalancing:ap-northeast-2:123456789012:loadbalancer/app/dev-Campaign-preview-alb/91ab2c334d5e6f77", "name": "dev-campaign-preview-alb", "category": "Network", "serviceLabel": "EIP / ALB / NAT 점검", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Development", "owner": "marketing-dev-team", "serviceTag": "LowTrafficALB", "finding": "Overprovisioned", "reasonCodes": ["LowTrafficALB"], "currentConfig": "독립 ALB 단독 운영 (일 평균 요청 < 50건)", "recommendedConfig": "기존 공용 Ingress/ALB에 Host Header 규칙으로 통합", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "Low", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "리전 내 전체 ALB 6개 점검 결과: 마이크로서비스별 개별 ALB 과다 생성으로 고정비 중복 발생", "projectedSummary": "-", "cpuMax": null, "memoryMax": null, "monthlySavingsUsd": 18.25, "annualSavingsUsd": 219.0, "savingsPercentage": 75.0, "actionGuidance": "단일 ALB( 또는 EKS ALB Controller `group.name` 공유)로 통합하여 ALB 대수 축소 권고", "tags": {}}, {"id": "/aws/lambda/* 및 /ecs/prd-* (총 9개 로그 그룹)", "arn": "/aws/lambda/* 및 /ecs/prd-* (총 9개 로그 그룹)", "name": "CloudWatch Logs 무기한 보관(Never Expire) 그룹 9개", "category": "StorageLifecycle", "serviceLabel": "스냅샷 / 로그 / S3 수명주기", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "devops-team", "serviceTag": "CloudWatchLogsNoRetention", "finding": "NotOptimized", "reasonCodes": ["CloudWatchLogsNoRetention"], "currentConfig": "Retention: Never Expire (누적 320 GB 보관 중)", "recommendedConfig": "보관 주기 30일(Production) / 7일(Staging·Dev) 설정", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "만료 미설정 로그 (320 GB × ap-northeast-2 (서울) 단가 $0.03/GB-월)", "projectedSummary": "ap-northeast-2 (서울) 리전 스토리지 단가 기준 산출", "cpuMax": null, "memoryMax": null, "monthlySavingsUsd": 9.6, "annualSavingsUsd": 115.2, "savingsPercentage": 80.0, "actionGuidance": "`aws logs put-retention-policy`로 보관 주기를 14~30일로 일괄 지정하여 누적 로그 스토리지 비용 절감", "detailItems": [], "tags": {}}, {"id": "eipalloc-0a112233445566778 (43.201.102.11)", "arn": "eipalloc-0a112233445566778 (43.201.102.11)", "name": "unassigned-nat-eip-01", "category": "Network", "serviceLabel": "EIP / ALB / NAT 점검", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "net-ops-team", "serviceTag": "UnusedEIP", "finding": "Unattached", "reasonCodes": ["UnusedEIP"], "currentConfig": "Public IPv4 (미연결 EIP: 43.201.102.11)", "recommendedConfig": "EIP 릴리스 (ReleaseAddress)", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "연결된 인스턴스/ENI 없음 — ap-northeast-2 (서울) 단가($0.005/hr × 730h = $3.65/월) 유휴 과금 중", "projectedSummary": "전체 EIP 8개 중 미사용 3개", "cpuMax": null, "memoryMax": null, "monthlySavingsUsd": 3.65, "annualSavingsUsd": 43.8, "savingsPercentage": 100.0, "actionGuidance": "전체 EIP 8개 중 미사용 3개 감지: 불필요한 공인 IPv4 주소를 즉시 Release하여 유휴 IPv4 요금 제거", "tags": {}}, {"id": "eipalloc-0b998877665544332 (3.38.210.45)", "arn": "eipalloc-0b998877665544332 (3.38.210.45)", "name": "old-bastion-floating-eip", "category": "Network", "serviceLabel": "EIP / ALB / NAT 점검", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Staging", "owner": "sec-platform-team", "serviceTag": "UnusedEIP", "finding": "Unattached", "reasonCodes": ["UnusedEIP"], "currentConfig": "Public IPv4 (미연결 EIP: 3.38.210.45)", "recommendedConfig": "EIP 릴리스 (ReleaseAddress)", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "연결된 인스턴스/ENI 없음 — ap-northeast-2 (서울) 단가($0.005/hr × 730h = $3.65/월) 유휴 과금 중", "projectedSummary": "전체 EIP 8개 중 미사용 3개", "cpuMax": null, "memoryMax": null, "monthlySavingsUsd": 3.65, "annualSavingsUsd": 43.8, "savingsPercentage": 100.0, "actionGuidance": "DNS 레코드 참조 여부 확인 후 `aws ec2 release-address`로 즉시 반환 권고", "tags": {}}, {"id": "eipalloc-0c554433221100998 (13.125.88.190)", "arn": "eipalloc-0c554433221100998 (13.125.88.190)", "name": "dev-temp-webhook-eip", "category": "Network", "serviceLabel": "EIP / ALB / NAT 점검", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Development", "owner": "commerce-platform-team", "serviceTag": "UnusedEIP", "finding": "Unattached", "reasonCodes": ["UnusedEIP"], "currentConfig": "Public IPv4 (미연결 EIP: 13.125.88.190)", "recommendedConfig": "EIP 릴리스 (ReleaseAddress)", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "VeryLow", "performanceRisk": "VeryLow", "platformDifferences": [], "utilizationSummary": "연결된 인스턴스/ENI 없음 — ap-northeast-2 (서울) 단가($0.005/hr × 730h = $3.65/월) 유휴 과금 중", "projectedSummary": "전체 EIP 8개 중 미사용 3개", "cpuMax": null, "memoryMax": null, "monthlySavingsUsd": 3.65, "annualSavingsUsd": 43.8, "savingsPercentage": 100.0, "actionGuidance": "미연결 EIP 즉시 반환 (월 $3.65 절감)", "tags": {}}, {"id": "i-0a1b2c3d4e5f60003", "arn": "arn:aws:ec2:ap-northeast-2:123456789012:instance/i-0a1b2c3d4e5f60003", "name": "prd-search-indexer-node-02", "category": "EC2", "serviceLabel": "Amazon EC2", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "search-ai-team", "serviceTag": "Search-Engine", "finding": "Underprovisioned", "reasonCodes": ["MemoryUnderprovisioned", "CPUUnderprovisioned"], "currentConfig": "r5.large", "recommendedConfig": "r6i.xlarge", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "VeryLow", "performanceRisk": "High", "platformDifferences": [], "utilizationSummary": "CPU Max 94.6% / Mem Max 92.1%", "projectedSummary": "CPU 45.2% / Mem 46.0%", "cpuMax": 94.6, "memoryMax": 92.1, "monthlySavingsUsd": 0.0, "annualSavingsUsd": 0.0, "savingsPercentage": 0.0, "actionGuidance": "성능 병목 위험(CPU 94.6% / Mem 92.1%): r6i.xlarge로 스케일업 권고", "tags": {"Environment": "Production", "Service": "Search-Engine", "Owner": "search-ai-team"}}, {"id": "i-0a1b2c3d4e5f60005", "arn": "arn:aws:ec2:ap-northeast-2:123456789012:instance/i-0a1b2c3d4e5f60005", "name": "prd-auth-gateway-01", "category": "EC2", "serviceLabel": "Amazon EC2", "accountId": "123456789012", "region": "ap-northeast-2", "environment": "Production", "owner": "sec-platform-team", "serviceTag": "Auth-Gateway", "finding": "Optimized", "reasonCodes": [], "currentConfig": "m6i.large", "recommendedConfig": "m6i.large", "alternativeConfig": null, "isGravitonRecommendation": false, "compatibilityWarning": null, "migrationEffort": "VeryLow", "performanceRisk": "Low", "platformDifferences": [], "utilizationSummary": "CPU Max 64.2% / Mem Max 58.9%", "projectedSummary": "현재 적정 사양 유지", "cpuMax": 64.2, "memoryMax": 58.9, "monthlySavingsUsd": 0.0, "annualSavingsUsd": 0.0, "savingsPercentage": 0.0, "actionGuidance": "✅ 현재 스펙 적정 상태 (추가 리사이징 불필요)", "tags": {"Environment": "Production", "Service": "Auth-Gateway", "Owner": "sec-platform-team"}}]};
  window.CLOUDSHELL_SCRIPT = "# [AWS CloudShell 안전 점검 스크립트 - 리전 자동 감지 & 100% Read-Only (조회 전용)]\n# Compute Optimizer(가입 상태 감지 + 페이지네이션) + Extended Support + EIP/ALB/NAT + 노후 스냅샷/로그/S3 + Cost Explorer 통합 수집\nREGION=\"${AWS_REGION:-${AWS_DEFAULT_REGION:-$(aws configure get region 2>/dev/null || echo ap-northeast-2)}}\"\nexport REGION\nACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)\n\necho \"🔍 AWS FinOps 통합 최적화 데이터 수집 중 (Account: $ACCOUNT_ID, Auto-Detected Region: $REGION)...\"\n\npython3 - << 'EOF'\nimport json, datetime, os\nimport boto3\nfrom botocore.config import Config\n\nregion = os.environ.get(\"REGION\") or os.environ.get(\"AWS_REGION\") or os.environ.get(\"AWS_DEFAULT_REGION\") or \"ap-northeast-2\"\ncfg = Config(retries={\"max_attempts\": 2, \"mode\": \"standard\"}, connect_timeout=8, read_timeout=15)\nsession = boto3.Session(region_name=region)\n\nsts = session.client(\"sts\", config=cfg)\naccount_id = sts.get_caller_identity().get(\"Account\", \"Unknown\")\nnow_utc = datetime.datetime.now(datetime.timezone.utc)\n\n# 0. Compute Optimizer 가입 여부(Enrollment Status) 확인 및 페이지네이션 수집\nprint(\"⏳ [1/6] AWS Compute Optimizer 가입 상태 및 라이트사이징 권고 수집 중...\", flush=True)\nco = session.client(\"compute-optimizer\", region_name=region, config=cfg)\nco_status = \"Active\"\nco_note = \"Compute Optimizer 정상 활성화됨 (최근 14일 메트릭 분석)\"\ntry:\n    en = co.get_enrollment_status()\n    co_status = en.get(\"status\", \"Inactive\")\n    if co_status != \"Active\":\n        co_note = f\"⚠️ Compute Optimizer 미가입({co_status}) 상태입니다. 활성화 후 14일 뒤 정밀 라이트사이징 조회가 가능합니다.\"\nexcept Exception as e:\n    co_status = \"Inactive\"\n    co_note = \"⚠️ Compute Optimizer 미가입(Opt-Out) 상태입니다. 콘솔에서 켠 뒤 14일 후 재진단해 주세요.\"\n\ndef paginate_co(method_name, key):\n    items = []\n    if co_status != \"Active\":\n        return items\n    try:\n        fn = getattr(co, method_name)\n        token = None\n        while True:\n            kw = {\"maxResults\": 100}\n            if token: kw[\"nextToken\"] = token\n            resp = fn(**kw)\n            items.extend(resp.get(key, []))\n            token = resp.get(\"nextToken\")\n            if not token or len(items) >= 500:\n                break\n    except Exception:\n        pass\n    return items\n\n# 1. Extended Support & Version Upgrade (EKS describe_cluster_versions & RDS describe_db_engine_versions 실시간 동기화)\nprint(\"⏳ [2/6] EKS & RDS Extended Support 버전 및 표준 지원 종료 여부 점검 중...\", flush=True)\next_items = []\ntry:\n    eks = session.client(\"eks\", region_name=region, config=cfg)\n    ver_status_map = {}\n    standard_vers = []\n    default_eks_ver = \"\"\n    try:\n        if hasattr(eks, \"describe_cluster_versions\"):\n            for cv in eks.describe_cluster_versions().get(\"clusterVersions\", []):\n                v_str = str(cv.get(\"clusterVersion\", \"\"))\n                st_str = str(cv.get(\"status\", \"STANDARD_SUPPORT\")).upper()\n                ver_status_map[v_str] = st_str\n                if cv.get(\"defaultVersion\"):\n                    default_eks_ver = v_str\n                if \"STANDARD\" in st_str:\n                    try: standard_vers.append(float(v_str))\n                    except Exception: pass\n    except Exception:\n        pass\n    if not standard_vers:\n        try:\n            addons = eks.describe_addon_versions(addonName=\"vpc-cni\").get(\"addons\", [])\n            all_k8s = sorted({float(c[\"kubernetesVersion\"]) for a in addons for av in a.get(\"addonVersions\", []) for c in av.get(\"compatibilities\", []) if c.get(\"kubernetesVersion\")})\n            if all_k8s: standard_vers = all_k8s[-3:]\n        except Exception:\n            standard_vers = [1.32, 1.33]\n    latest_eks_num = max(standard_vers) if standard_vers else 1.33\n    min_standard_eks_num = min(standard_vers) if standard_vers else 1.32\n    latest_eks_str = f\"{latest_eks_num:.2f}\"\n    rec_eks_label = f\"EKS v{default_eks_ver or latest_eks_str} (AWS 최신 표준 지원 버전)\"\n\n    for cname in eks.list_clusters().get(\"clusters\", []):\n        c = eks.describe_cluster(name=cname).get(\"cluster\", {})\n        ver = str(c.get(\"version\", \"99\"))\n        tags = c.get(\"tags\", {})\n        try:\n            ver_num = float(ver)\n            live_st = ver_status_map.get(ver, \"\")\n            is_ext = (\"EXTENDED\" in live_st) or (ver_num < min_standard_eks_num)\n            is_behind = ver_num < latest_eks_num\n            if is_ext or is_behind:\n                ext_items.append({\n                    \"resourceArn\": c.get(\"arn\", cname), \"resourceId\": f\"eks-cluster/{cname}\", \"resourceName\": cname,\n                    \"serviceType\": \"EKS\", \"engineOrPlatform\": \"Amazon EKS Kubernetes\", \"currentVersion\": ver,\n                    \"recommendedVersion\": rec_eks_label, \"finding\": \"ExtendedSupport\" if is_ext else \"NotOptimized\",\n                    \"statusDetail\": f\"EKS Kubernetes v{ver} [AWS API 상태: {live_st or ('EXTENDED_SUPPORT' if is_ext else '구버전')}] — 최신 표준 v{latest_eks_str} 대비 업데이트 필요\",\n                    \"monthlySurchargeUsd\": 365.00 if is_ext else 0.0, \"savingsPercentage\": 83.3 if is_ext else 0.0,\n                    \"environment\": tags.get(\"Environment\", \"Production\"), \"owner\": tags.get(\"Owner\", \"Platform / DevOps\"),\n                    \"actionGuidance\": f\"EKS 클러스터({cname})를 {rec_eks_label}으로 인플레이스 업데이트하여 Extended Support 추가 과금(월 $365) 제거 및 최신 보안 패치 유지\"\n                })\n        except Exception:\n            pass\nexcept Exception:\n    pass\n\nvcpu_map = {\"micro\":2,\"small\":2,\"medium\":2,\"large\":2,\"xlarge\":4,\"2xlarge\":8,\"4xlarge\":16,\"8xlarge\":32,\"12xlarge\":48,\"16xlarge\":64}\ntry:\n    rds = session.client(\"rds\", region_name=region, config=cfg)\n    eng_def_cache = {}\n    for db in rds.describe_db_instances().get(\"DBInstances\", []):\n        eng = str(db.get(\"Engine\", \"\")).lower()\n        ver = str(db.get(\"EngineVersion\", \"\"))\n        cls = str(db.get(\"DBInstanceClass\", \"db.m5.large\"))\n        maz = bool(db.get(\"MultiAZ\", False))\n        tag_list = db.get(\"TagList\", [])\n        env_val = next((t.get(\"Value\") for t in tag_list if t.get(\"Key\", \"\").lower() == \"environment\"), \"Production\")\n        own_val = next((t.get(\"Value\") for t in tag_list if t.get(\"Key\", \"\").lower() == \"owner\"), \"-\")\n        if eng and eng not in eng_def_cache:\n            try:\n                dvs = rds.describe_db_engine_versions(Engine=eng, DefaultOnly=True).get(\"DBEngineVersions\", [])\n                eng_def_cache[eng] = str(dvs[0].get(\"EngineVersion\", \"\")) if dvs else \"\"\n            except Exception:\n                eng_def_cache[eng] = \"\"\n        aws_def_ver = eng_def_cache.get(eng, \"\")\n        latest_maj_target = \"\"\n        is_dep = False\n        try:\n            evi = rds.describe_db_engine_versions(Engine=eng, EngineVersion=ver, IncludeAll=True).get(\"DBEngineVersions\", [])\n            if evi:\n                if str(evi[0].get(\"Status\", \"\")).lower() != \"available\": is_dep = True\n                mts = [u.get(\"EngineVersion\", \"\") for u in evi[0].get(\"ValidUpgradeTarget\", []) if u.get(\"IsMajorVersionUpgrade\")]\n                if mts: latest_maj_target = mts[-1]\n        except Exception:\n            pass\n        cur_maj = ver.split(\".\")[0] if \".\" in ver else ver\n        def_maj = aws_def_ver.split(\".\")[0] if \".\" in aws_def_ver else aws_def_ver\n        is_old_maj = bool(def_maj and cur_maj.isdigit() and def_maj.isdigit() and int(cur_maj) < int(def_maj))\n        is_leg_ext = (\"mysql\" in eng and ver.startswith(\"5.7\")) or (\"postgres\" in eng and (ver.startswith(\"11.\") or ver.startswith(\"12.\")))\n        if is_dep or is_old_maj or is_leg_ext:\n            vcpus = vcpu_map.get(cls.split(\".\")[-1], 4) * (2 if maz else 1)\n            surcharge = round(vcpus * 0.10 * 730, 2)\n            db_id = db.get(\"DBInstanceIdentifier\", \"\")\n            rec_rds_v = latest_maj_target or aws_def_ver or \"AWS 최신 표준 엔진 버전\"\n            ext_items.append({\n                \"resourceArn\": db.get(\"DBInstanceArn\", db_id), \"resourceId\": db_id, \"resourceName\": db_id,\n                \"serviceType\": \"RDS\", \"engineOrPlatform\": f\"{eng} ({cls})\", \"currentVersion\": ver,\n                \"recommendedVersion\": f\"{eng} {rec_rds_v} (AWS 표준 권장 버전)\", \"finding\": \"ExtendedSupport\",\n                \"statusDetail\": f\"{eng} {ver} 구버전/Extended Support 과금 대상 (AWS 현재 권장 기본 버전: {aws_def_ver or rec_rds_v}, {vcpus} vCPU)\",\n                \"monthlySurchargeUsd\": surcharge, \"savingsPercentage\": 100.0,\n                \"environment\": env_val, \"owner\": own_val,\n                \"actionGuidance\": f\"Blue/Green 배포로 {db_id} 엔진을 AWS 표준 권장 버전({rec_rds_v})으로 업그레이드하여 Extended Support 추가 과금(월 ${surcharge:,.2f}) 제거\"\n            })\nexcept Exception:\n    pass\n\n# 2. Regional Pricing Lookup (리전별 공식 단가 테이블 + AWS Price List API 실시간 동기화) & Network Audit\nprint(f\"⏳ [3/6] 리전({region}) 단가 동기화 및 네트워크(EIP / ALB / NAT GW / VPC Endpoint) 감사 중...\", flush=True)\nreg_price_table = {\n    \"ap-northeast-2\": {\"label\": \"ap-northeast-2 (서울)\", \"nat_hr\": 0.059, \"nat_gb\": 0.059, \"alb_hr\": 0.0243, \"ebs_snap\": 0.05, \"cw_log\": 0.03},\n    \"ap-south-1\": {\"label\": \"ap-south-1 (뭄바이)\", \"nat_hr\": 0.056, \"nat_gb\": 0.056, \"alb_hr\": 0.0243, \"ebs_snap\": 0.05, \"cw_log\": 0.03},\n    \"ap-south-2\": {\"label\": \"ap-south-2 (하이데라바드)\", \"nat_hr\": 0.056, \"nat_gb\": 0.056, \"alb_hr\": 0.0243, \"ebs_snap\": 0.05, \"cw_log\": 0.03},\n    \"ap-northeast-1\": {\"label\": \"ap-northeast-1 (도쿄)\", \"nat_hr\": 0.062, \"nat_gb\": 0.062, \"alb_hr\": 0.0243, \"ebs_snap\": 0.05, \"cw_log\": 0.03},\n    \"ap-northeast-3\": {\"label\": \"ap-northeast-3 (오사카)\", \"nat_hr\": 0.062, \"nat_gb\": 0.062, \"alb_hr\": 0.0243, \"ebs_snap\": 0.05, \"cw_log\": 0.03},\n    \"ap-southeast-1\": {\"label\": \"ap-southeast-1 (싱가포르)\", \"nat_hr\": 0.059, \"nat_gb\": 0.059, \"alb_hr\": 0.0252, \"ebs_snap\": 0.05, \"cw_log\": 0.03},\n    \"ap-southeast-2\": {\"label\": \"ap-southeast-2 (시드니)\", \"nat_hr\": 0.059, \"nat_gb\": 0.059, \"alb_hr\": 0.0252, \"ebs_snap\": 0.055, \"cw_log\": 0.033},\n    \"us-east-1\": {\"label\": \"us-east-1 (버지니아)\", \"nat_hr\": 0.045, \"nat_gb\": 0.045, \"alb_hr\": 0.0225, \"ebs_snap\": 0.05, \"cw_log\": 0.03},\n    \"us-east-2\": {\"label\": \"us-east-2 (오하이오)\", \"nat_hr\": 0.045, \"nat_gb\": 0.045, \"alb_hr\": 0.0225, \"ebs_snap\": 0.05, \"cw_log\": 0.03},\n    \"us-west-1\": {\"label\": \"us-west-1 (캘리포니아)\", \"nat_hr\": 0.048, \"nat_gb\": 0.048, \"alb_hr\": 0.027, \"ebs_snap\": 0.055, \"cw_log\": 0.033},\n    \"us-west-2\": {\"label\": \"us-west-2 (오레곤)\", \"nat_hr\": 0.045, \"nat_gb\": 0.045, \"alb_hr\": 0.0225, \"ebs_snap\": 0.05, \"cw_log\": 0.03},\n    \"eu-west-1\": {\"label\": \"eu-west-1 (아일랜드)\", \"nat_hr\": 0.048, \"nat_gb\": 0.048, \"alb_hr\": 0.0252, \"ebs_snap\": 0.05, \"cw_log\": 0.03},\n    \"eu-central-1\": {\"label\": \"eu-central-1 (프랑크푸르트)\", \"nat_hr\": 0.048, \"nat_gb\": 0.048, \"alb_hr\": 0.0252, \"ebs_snap\": 0.05, \"cw_log\": 0.03},\n    \"sa-east-1\": {\"label\": \"sa-east-1 (상파울루)\", \"nat_hr\": 0.093, \"nat_gb\": 0.093, \"alb_hr\": 0.036, \"ebs_snap\": 0.068, \"cw_log\": 0.045},\n}\nrp = dict(reg_price_table.get(region.lower(), {\"label\": region, \"nat_hr\": 0.059, \"nat_gb\": 0.059, \"alb_hr\": 0.0243, \"ebs_snap\": 0.05, \"cw_log\": 0.03}))\ntry:\n    pr_client = session.client(\"pricing\", region_name=\"us-east-1\", config=cfg)\n    pr_resp = pr_client.get_products(\n        ServiceCode=\"AmazonEC2\",\n        Filters=[\n            {\"Type\": \"TERM_MATCH\", \"Field\": \"regionCode\", \"Value\": region.lower()},\n            {\"Type\": \"TERM_MATCH\", \"Field\": \"productFamily\", \"Value\": \"NAT Gateway\"},\n        ],\n        MaxResults=10,\n    )\n    for p_str in pr_resp.get(\"PriceList\", []):\n        p_obj = json.loads(p_str)\n        ut = str(p_obj.get(\"product\", {}).get(\"attributes\", {}).get(\"usagetype\", \"\"))\n        for tv in p_obj.get(\"terms\", {}).get(\"OnDemand\", {}).values():\n            for dim in tv.get(\"priceDimensions\", {}).values():\n                uv = float(dim.get(\"pricePerUnit\", {}).get(\"USD\", \"0\") or 0)\n                if uv > 0:\n                    if \"NatGateway-Hours\" in ut: rp[\"nat_hr\"] = uv\n                    elif \"NatGateway-Bytes\" in ut: rp[\"nat_gb\"] = uv\nexcept Exception:\n    pass\n\nnat_mo_usd = round(rp[\"nat_hr\"] * 730, 2)\nalb_mo_usd = round((rp[\"alb_hr\"] + 0.005) * 730, 2)\n\nec2 = session.client(\"ec2\", region_name=region, config=cfg)\nnet_items = []\naddrs = []\nunattached_eip = 0\ntry:\n    addrs = ec2.describe_addresses().get(\"Addresses\", [])\n    for a in addrs:\n        if not a.get(\"AssociationId\"):\n            unattached_eip += 1\n            alloc = a.get(\"AllocationId\", \"eip\")\n            pip = a.get(\"PublicIp\", \"\")\n            tlist = a.get(\"Tags\", []) or []\n            name_t = next((t.get(\"Value\") for t in tlist if t.get(\"Key\", \"\").lower() == \"name\" and t.get(\"Value\")), alloc)\n            env_t = next((t.get(\"Value\") for t in tlist if t.get(\"Key\", \"\").lower() == \"environment\" and t.get(\"Value\")), \"-\")\n            own_t = next((t.get(\"Value\") for t in tlist if t.get(\"Key\", \"\").lower() == \"owner\" and t.get(\"Value\")), \"-\")\n            net_items.append({\n                \"resourceId\": f\"{alloc} ({pip})\", \"resourceName\": name_t, \"subType\": \"UnusedEIP\",\n                \"finding\": \"Unattached\", \"currentConfig\": f\"Public IPv4 (미연결 EIP: {pip})\",\n                \"recommendedConfig\": \"EIP 릴리스 (ReleaseAddress)\",\n                \"utilizationDetail\": f\"연결된 인스턴스/ENI 없음 ({rp['label']} 단가 $0.005/hr × 730h = $3.65/월)\",\n                \"monthlySavingsUsd\": 3.65, \"environment\": env_t, \"owner\": own_t\n            })\nexcept Exception:\n    pass\n\nalbs = []\nidle_alb = 0\ntry:\n    elbv2 = session.client(\"elbv2\", region_name=region, config=cfg)\n    lbs = elbv2.describe_load_balancers().get(\"LoadBalancers\", [])\n    albs = [lb for lb in lbs if lb.get(\"Type\") == \"application\"]\n    for alb in albs:\n        lbarn = alb.get(\"LoadBalancerArn\", \"\")\n        lbname = alb.get(\"LoadBalancerName\", \"\")\n        tgs = elbv2.describe_target_groups(LoadBalancerArn=lbarn).get(\"TargetGroups\", [])\n        healthy_cnt = 0\n        for tg in tgs:\n            th = elbv2.describe_target_health(TargetGroupArn=tg[\"TargetGroupArn\"]).get(\"TargetHealthDescriptions\", [])\n            healthy_cnt += sum(1 for t in th if (t.get(\"TargetHealth\") or {}).get(\"State\") == \"healthy\")\n        if len(tgs) == 0 or healthy_cnt == 0:\n            idle_alb += 1\n            alb_tags = []\n            try:\n                t_desc = elbv2.describe_tags(ResourceArns=[lbarn]).get(\"TagDescriptions\", [])\n                if t_desc:\n                    alb_tags = t_desc[0].get(\"Tags\", []) or []\n            except Exception:\n                pass\n            alb_name_t = next((t.get(\"Value\") for t in alb_tags if t.get(\"Key\", \"\").lower() == \"name\" and t.get(\"Value\")), lbname)\n            alb_env_t = next((t.get(\"Value\") for t in alb_tags if t.get(\"Key\", \"\").lower() == \"environment\" and t.get(\"Value\")), \"-\")\n            alb_own_t = next((t.get(\"Value\") for t in alb_tags if t.get(\"Key\", \"\").lower() == \"owner\" and t.get(\"Value\")), \"-\")\n            net_items.append({\n                \"resourceId\": lbarn, \"resourceName\": alb_name_t, \"subType\": \"IdleALB\",\n                \"finding\": \"Idle\", \"currentConfig\": \"Application Load Balancer\",\n                \"recommendedConfig\": \"유휴 ALB 삭제 또는 단일 공유 ALB 통합\",\n                \"utilizationDetail\": f\"전체 ALB {len(albs)}개 중 활성 타겟 0개 ({rp['label']} 단가 ${alb_mo_usd}/월)\",\n                \"monthlySavingsUsd\": alb_mo_usd, \"environment\": alb_env_t, \"owner\": alb_own_t\n            })\nexcept Exception:\n    pass\n\nnat_gws = []\nidle_nat = 0\ntry:\n    cw = session.client(\"cloudwatch\", region_name=region, config=cfg)\n    nat_gws = [n for n in ec2.describe_nat_gateways().get(\"NatGateways\", []) if n.get(\"State\") == \"available\"]\n    vpcs_with_s3_ep = set()\n    for ep in ec2.describe_vpc_endpoints().get(\"VpcEndpoints\", []):\n        if \"s3\" in str(ep.get(\"ServiceName\", \"\")).lower():\n            vpcs_with_s3_ep.add(ep.get(\"VpcId\"))\n    for n in nat_gws:\n        nid = n.get(\"NatGatewayId\", \"\")\n        vpc_id = n.get(\"VpcId\", \"\")\n        ntags = n.get(\"Tags\", []) or []\n        nat_name = next((t.get(\"Value\") for t in ntags if t.get(\"Key\", \"\").lower() == \"name\" and t.get(\"Value\")), nid)\n        nat_env = next((t.get(\"Value\") for t in ntags if t.get(\"Key\", \"\").lower() == \"environment\" and t.get(\"Value\")), \"-\")\n        nat_owner = next((t.get(\"Value\") for t in ntags if t.get(\"Key\", \"\").lower() == \"owner\" and t.get(\"Value\")), \"-\")\n        nat_bytes_14d = -1.0\n        try:\n            m_resp = cw.get_metric_statistics(\n                Namespace=\"AWS/NATGateway\",\n                MetricName=\"BytesOutToDestination\",\n                Dimensions=[{\"Name\": \"NatGatewayId\", \"Value\": nid}],\n                StartTime=now_utc - datetime.timedelta(days=14),\n                EndTime=now_utc,\n                Period=86400 * 14,\n                Statistics=[\"Sum\"]\n            )\n            pts = m_resp.get(\"Datapoints\", [])\n            nat_bytes_14d = sum(float(p.get(\"Sum\", 0.0)) for p in pts) if pts else 0.0\n        except Exception:\n            pass\n\n        if nat_bytes_14d == 0.0:\n            idle_nat += 1\n            net_items.append({\n                \"resourceId\": f\"{nid} ({vpc_id})\", \"resourceName\": nat_name, \"subType\": \"IdleNATGW\",\n                \"finding\": \"Idle\", \"currentConfig\": f\"NAT Gateway ({vpc_id}, 14일간 아웃바운드 트래픽 0 Byte)\",\n                \"recommendedConfig\": \"미사용 유휴 NAT Gateway 삭제\",\n                \"utilizationDetail\": f\"CloudWatch 14일 트래픽 0 Byte ({rp['label']} 고정비 ${rp['nat_hr']}/hr × 730h = ${nat_mo_usd}/월)\",\n                \"monthlySavingsUsd\": nat_mo_usd, \"environment\": nat_env, \"owner\": nat_owner,\n                \"actionGuidance\": f\"[{rp['label']}] 14일간 트래픽이 없는 유휴 NAT Gateway({nat_name} / {nid}) 삭제 시 월 고정비 ${nat_mo_usd} 즉시 절감\"\n            })\n        elif vpc_id and vpc_id not in vpcs_with_s3_ep:\n            idle_nat += 1\n            gb_str = f\" (14일 트래픽 약 {nat_bytes_14d / (1024**3):.2f} GB)\" if nat_bytes_14d > 0 else \"\"\n            net_items.append({\n                \"resourceId\": f\"{nid} ({vpc_id})\", \"resourceName\": nat_name, \"subType\": \"IdleNATGW\",\n                \"finding\": \"NotOptimized\", \"currentConfig\": f\"NAT Gateway ({vpc_id} 내 S3 Gateway Endpoint 미설치)\",\n                \"recommendedConfig\": \"무료 S3/DynamoDB Gateway VPC Endpoint 생성 및 비운영 NAT 통합\",\n                \"utilizationDetail\": f\"전체 NAT GW {len(nat_gws)}개 점검{gb_str}: {rp['label']} 단가(${rp['nat_hr']}/hr · ${rp['nat_gb']}/GB × 730 = ${nat_mo_usd}/월)\",\n                \"monthlySavingsUsd\": nat_mo_usd, \"environment\": nat_env, \"owner\": nat_owner,\n                \"actionGuidance\": f\"[{rp['label']}] 무료 S3/DynamoDB Gateway VPC Endpoint 생성(${rp['nat_gb']}/GB 우회) 및 비운영 NAT 통합(월 ${nat_mo_usd})\"\n            })\nexcept Exception:\n    pass\n\n# 3. Storage & Log Lifecycle Audit (90d+ EBS Snapshots, Never-Expire CloudWatch Logs, S3 No Lifecycle)\nprint(\"⏳ [4/6] 노후 EBS 스냅샷(90일+), CloudWatch Logs 보관 주기 및 S3 수명주기 점검 중...\", flush=True)\nstg_items = []\naged_ebs_cnt, aged_ebs_gb = 0, 0\naged_snap_details = []\ntry:\n    for snap in ec2.describe_snapshots(OwnerIds=[\"self\"]).get(\"Snapshots\", []):\n        st = snap.get(\"StartTime\")\n        if st and (now_utc - st).days >= 90:\n            aged_ebs_cnt += 1\n            sz = int(snap.get(\"VolumeSize\", 0))\n            aged_ebs_gb += sz\n            aged_snap_details.append((sz, f\"{snap.get('SnapshotId', '')} ({sz} GB, {(now_utc - st).days}일 경과)\"))\n    if aged_ebs_cnt > 0:\n        aged_snap_details.sort(key=lambda x: x[0], reverse=True)\n        sav = round(aged_ebs_gb * rp[\"ebs_snap\"], 2)\n        stg_items.append({\n            \"resourceId\": f\"ebs-snapshots-90d+ ({aged_ebs_cnt}개)\",\n            \"resourceName\": f\"90일 이상 경과된 노후 EBS 스냅샷 {aged_ebs_cnt}개 ({aged_ebs_gb} GB)\",\n            \"subType\": \"AgedEBSSnapshot\", \"finding\": \"NotOptimized\",\n            \"currentConfig\": f\"EBS Snapshot {aged_ebs_cnt}개 (총 {aged_ebs_gb} GB)\",\n            \"recommendedConfig\": \"불필요 스냅샷 삭제 및 DLM 수명주기 적용\",\n            \"utilizationDetail\": f\"생성 후 90일 이상 경과된 장기 방치 스냅샷 ({rp['label']} 단가 ${rp['ebs_snap']}/GB-월)\",\n            \"monthlySavingsUsd\": sav, \"savingsPercentage\": 100.0, \"environment\": \"-\", \"owner\": \"-\",\n            \"detailItems\": [d[1] for d in aged_snap_details[:10]]\n        })\nexcept Exception:\n    pass\n\nnever_log_cnt, never_log_gb = 0, 0.0\nnever_log_details = []\ntry:\n    logs_client = session.client(\"logs\", region_name=region, config=cfg)\n    log_token = None\n    seen_logs = 0\n    while True:\n        lg_kwargs = {\"limit\": 50}\n        if log_token:\n            lg_kwargs[\"nextToken\"] = log_token\n        lg_resp = logs_client.describe_log_groups(**lg_kwargs)\n        for lg in lg_resp.get(\"logGroups\", []):\n            seen_logs += 1\n            if \"retentionInDays\" not in lg:\n                never_log_cnt += 1\n                gb_val = float(lg.get(\"storedBytes\", 0)) / (1024**3)\n                never_log_gb += gb_val\n                never_log_details.append((gb_val, f\"{lg.get('logGroupName', '')} ({gb_val:.3f} GB)\"))\n        log_token = lg_resp.get(\"nextToken\")\n        if not log_token or seen_logs >= 500:\n            break\n    if never_log_cnt > 0:\n        never_log_details.sort(key=lambda x: x[0], reverse=True)\n        never_log_gb = round(never_log_gb, 2)\n        sav = round(max(never_log_gb * rp[\"cw_log\"], 5.0), 2)\n        stg_items.append({\n            \"resourceId\": f\"cw-logs-no-retention ({never_log_cnt}개)\",\n            \"resourceName\": f\"CloudWatch Logs 무기한 보관(Never Expire) 그룹 {never_log_cnt}개\",\n            \"subType\": \"CloudWatchLogsNoRetention\", \"finding\": \"NotOptimized\",\n            \"currentConfig\": f\"Retention 미설정 ({never_log_cnt}개 그룹 · {never_log_gb} GB)\",\n            \"recommendedConfig\": \"보관 주기 14일~30일 설정\",\n            \"utilizationDetail\": f\"만료 기간 없이 영구 누적 과금 중인 로그 그룹 ({rp['label']} 단가 ${rp['cw_log']}/GB-월)\",\n            \"monthlySavingsUsd\": sav, \"savingsPercentage\": 80.0, \"environment\": \"-\", \"owner\": \"-\",\n            \"detailItems\": [d[1] for d in never_log_details[:10]]\n        })\nexcept Exception:\n    pass\n\ns3_no_lc_cnt = 0\ns3_no_lc_names = []\ntry:\n    s3_client = session.client(\"s3\", region_name=region, config=cfg)\n    for b in s3_client.list_buckets().get(\"Buckets\", []):\n        bname = b.get(\"Name\", \"\")\n        if not bname:\n            continue\n        try:\n            s3_client.get_bucket_lifecycle_configuration(Bucket=bname)\n        except Exception as s3_err:\n            err_code = \"\"\n            if hasattr(s3_err, \"response\"):\n                err_code = str(s3_err.response.get(\"Error\", {}).get(\"Code\", \"\"))\n            if err_code == \"NoSuchLifecycleConfiguration\":\n                s3_no_lc_cnt += 1\n                s3_no_lc_names.append(bname)\n    if s3_no_lc_cnt > 0:\n        s3_no_lc_names.sort()\n        stg_items.append({\n            \"resourceId\": f\"s3-no-lifecycle ({s3_no_lc_cnt}개)\",\n            \"resourceName\": f\"S3 Lifecycle 미설정 버킷 {s3_no_lc_cnt}개\",\n            \"subType\": \"S3NoLifecycle\", \"finding\": \"NotOptimized\",\n            \"currentConfig\": f\"수명주기 정책 미설정 버킷 {s3_no_lc_cnt}개\",\n            \"recommendedConfig\": \"Intelligent-Tiering 또는 Glacier 전환 규칙 설정\",\n            \"utilizationDetail\": f\"S3 수명주기(Lifecycle) 미설정 버킷 {s3_no_lc_cnt}개 감지\",\n            \"monthlySavingsUsd\": 0.0, \"savingsPercentage\": 0.0, \"environment\": \"-\", \"owner\": \"-\",\n            \"actionGuidance\": \"불필요한 과거 객체/멀티파트 업로드 자동 만료 및 스토리지 클래스 전환 정책 적용\",\n            \"detailItems\": s3_no_lc_names[:10]\n        })\nexcept Exception:\n    pass\n\n# 4. Cost Explorer (최근 30일 총 청구액 조회)\nprint(\"⏳ [5/6] Cost Explorer 최근 30일 청구액 및 AWS Invoicing 환율 조회 중...\", flush=True)\nce_summary = {\"lastMonthTotalUsd\": 0.0, \"billingPeriod\": \"최근 30일 청구 기준\"}\ntry:\n    ce = session.client(\"ce\", region_name=\"us-east-1\", config=cfg)\n    end_d = now_utc.date()\n    start_d = end_d - datetime.timedelta(days=30)\n    res_ce = ce.get_cost_and_usage(\n        TimePeriod={\"Start\": start_d.isoformat(), \"End\": end_d.isoformat()},\n        Granularity=\"MONTHLY\", Metrics=[\"UnblendedCost\"]\n    )\n    total_bill = sum(float(r[\"Total\"][\"UnblendedCost\"][\"Amount\"]) for r in res_ce.get(\"ResultsByTime\", []))\n    ce_summary[\"lastMonthTotalUsd\"] = round(total_bill, 2)\nexcept Exception:\n    pass\n\n# 5. AWS Invoicing API (실제 청구서 적용 환율 USD->KRW) 조회\nfx_info = {\"rate\": 1384.50, \"source\": \"AWS Invoice 기준환율\", \"mode\": \"aws_invoice\"}\ntry:\n    inv = session.client(\"invoicing\", region_name=\"us-east-1\", config=cfg)\n    yr, mo = now_utc.year, now_utc.month - 1\n    if mo <= 0:\n        mo = 12\n        yr -= 1\n    inv_res = inv.list_invoice_summaries(\n        Selector={\"ResourceType\": \"ACCOUNT_ID\", \"Value\": account_id},\n        Filter={\"BillingPeriod\": {\"Year\": yr, \"Month\": mo}}\n    )\n    for s in inv_res.get(\"InvoiceSummaries\", []):\n        for k in (\"PaymentCurrencyAmount\", \"BaseCurrencyAmount\"):\n            fx = (s.get(k) or {}).get(\"CurrencyExchangeDetails\") or {}\n            if fx.get(\"Rate\") and float(fx[\"Rate\"]) > 900:\n                fx_info = {\n                    \"rate\": round(float(fx[\"Rate\"]), 2),\n                    \"source\": f\"AWS Invoice ({yr}-{mo:02d} 청구서 확정 환율)\",\n                    \"mode\": \"aws_invoice\",\n                    \"invoiceId\": s.get(\"InvoiceId\"),\n                    \"billingPeriod\": f\"{yr}-{mo:02d}\"\n                }\n                break\nexcept Exception:\n    pass\n\nprint(\"⏳ [6/6] Compute Optimizer 리소스별 상세 추천 페이지네이션 수집 및 JSON 패키징 중...\", flush=True)\nsnapshot = {\n    \"metadata\": {\n        \"accountId\": account_id,\n        \"accountAlias\": f\"cloudshell-{account_id}\",\n        \"region\": region,\n        \"collectedAt\": now_utc.isoformat(),\n        \"sourceMode\": \"cloudshell_snapshot\",\n        \"lookBackPeriodInDays\": 14,\n        \"computeOptimizerStatus\": co_status,\n        \"computeOptimizerNote\": co_note\n    },\n    \"exchangeRateInfo\": fx_info,\n    \"costExplorer\": ce_summary,\n    \"ec2\": paginate_co(\"get_ec2_instance_recommendations\", \"instanceRecommendations\"),\n    \"ebs\": paginate_co(\"get_ebs_volume_recommendations\", \"volumeRecommendations\"),\n    \"rds\": paginate_co(\"get_rds_database_recommendations\", \"rdsDBRecommendations\"),\n    \"ecs\": paginate_co(\"get_ecs_service_recommendations\", \"ecsServiceRecommendations\"),\n    \"lambda\": paginate_co(\"get_lambda_function_recommendations\", \"lambdaFunctionRecommendations\"),\n    \"idle\": paginate_co(\"get_idle_recommendations\", \"idleRecommendations\"),\n    \"extendedSupport\": ext_items,\n    \"networkAudit\": {\n        \"summary\": {\n            \"totalEipCount\": len(addrs),\n            \"unattachedEipCount\": unattached_eip,\n            \"totalAlbCount\": len(albs),\n            \"idleOrNoTargetAlbCount\": idle_alb,\n            \"totalNatGwCount\": len(nat_gws),\n            \"idleOrRedundantNatGwCount\": idle_nat\n        },\n        \"items\": net_items\n    },\n    \"storageLifecycleAudit\": {\n        \"summary\": {\n            \"agedEbsSnapshotCount\": aged_ebs_cnt,\n            \"agedEbsSnapshotTotalGb\": aged_ebs_gb,\n            \"agedRdsSnapshotCount\": 0,\n            \"agedRdsSnapshotTotalGb\": 0,\n            \"neverExpireLogGroupCount\": never_log_cnt,\n            \"neverExpireLogTotalGb\": never_log_gb,\n            \"s3NoLifecycleBucketCount\": s3_no_lc_cnt\n        },\n        \"items\": stg_items\n    }\n}\n\nfilename = f\"compute_optimizer_snapshot_{account_id}_{region}.json\"\nfixed_filename = \"aws_optimizer_snapshot.json\"\nfor fn in (filename, fixed_filename):\n    with open(fn, \"w\", encoding=\"utf-8\") as f:\n        json.dump(snapshot, f, ensure_ascii=False, indent=2, default=str)\n\nprint(\"=\" * 76)\nprint(f\"✅ 통합 수집 완료! (계정: {account_id}, 리전: {region}, CO 상태: {co_status})\")\nprint(f\"📁 생성된 파일 (1 - 고정 파일명): {fixed_filename}\")\nprint(f\"📁 생성된 파일 (2 - 계정/리전별): {filename}\")\nprint(\"👉 CloudShell 우측 상단 [Actions] -> [Download file] 클릭 후 아래 경로를 붙여넣으세요:\")\nprint(f\"   aws_optimizer_snapshot.json\")\nprint(\"=\" * 76)\nEOF\n";

  const REGIONAL_PRICING_TABLE = {
    'ap-northeast-2': { regionLabel: '서울 (ap-northeast-2)', natHourlyUsd: 0.059, natPerGbUsd: 0.059, natMonthlyFixedUsd: 43.07, albHourlyUsd: 0.0243, albMonthlyFixedUsd: 21.39, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.05, cwLogsPerGbUsd: 0.03 },
    'ap-south-1': { regionLabel: '뭄바이 (ap-south-1)', natHourlyUsd: 0.056, natPerGbUsd: 0.056, natMonthlyFixedUsd: 40.88, albHourlyUsd: 0.0225, albMonthlyFixedUsd: 20.08, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.05, cwLogsPerGbUsd: 0.03 },
    'ap-south-2': { regionLabel: '하이데라바드 (ap-south-2)', natHourlyUsd: 0.056, natPerGbUsd: 0.056, natMonthlyFixedUsd: 40.88, albHourlyUsd: 0.0225, albMonthlyFixedUsd: 20.08, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.05, cwLogsPerGbUsd: 0.03 },
    'ap-northeast-1': { regionLabel: '도쿄 (ap-northeast-1)', natHourlyUsd: 0.062, natPerGbUsd: 0.062, natMonthlyFixedUsd: 45.26, albHourlyUsd: 0.0243, albMonthlyFixedUsd: 21.39, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.05, cwLogsPerGbUsd: 0.03 },
    'ap-northeast-3': { regionLabel: '오사카 (ap-northeast-3)', natHourlyUsd: 0.062, natPerGbUsd: 0.062, natMonthlyFixedUsd: 45.26, albHourlyUsd: 0.0243, albMonthlyFixedUsd: 21.39, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.05, cwLogsPerGbUsd: 0.03 },
    'ap-southeast-1': { regionLabel: '싱가포르 (ap-southeast-1)', natHourlyUsd: 0.059, natPerGbUsd: 0.059, natMonthlyFixedUsd: 43.07, albHourlyUsd: 0.0252, albMonthlyFixedUsd: 22.05, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.05, cwLogsPerGbUsd: 0.03 },
    'ap-southeast-2': { regionLabel: '시드니 (ap-southeast-2)', natHourlyUsd: 0.059, natPerGbUsd: 0.059, natMonthlyFixedUsd: 43.07, albHourlyUsd: 0.0252, albMonthlyFixedUsd: 22.05, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.055, cwLogsPerGbUsd: 0.033 },
    'us-east-1': { regionLabel: '미국 버지니아 (us-east-1)', natHourlyUsd: 0.045, natPerGbUsd: 0.045, natMonthlyFixedUsd: 32.85, albHourlyUsd: 0.0225, albMonthlyFixedUsd: 20.08, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.05, cwLogsPerGbUsd: 0.03 },
    'us-east-2': { regionLabel: '미국 오하이오 (us-east-2)', natHourlyUsd: 0.045, natPerGbUsd: 0.045, natMonthlyFixedUsd: 32.85, albHourlyUsd: 0.0225, albMonthlyFixedUsd: 20.08, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.05, cwLogsPerGbUsd: 0.03 },
    'us-west-1': { regionLabel: '미국 캘리포니아 (us-west-1)', natHourlyUsd: 0.048, natPerGbUsd: 0.048, natMonthlyFixedUsd: 35.04, albHourlyUsd: 0.027, albMonthlyFixedUsd: 23.36, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.055, cwLogsPerGbUsd: 0.033 },
    'us-west-2': { regionLabel: '미국 오레곤 (us-west-2)', natHourlyUsd: 0.045, natPerGbUsd: 0.045, natMonthlyFixedUsd: 32.85, albHourlyUsd: 0.0225, albMonthlyFixedUsd: 20.08, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.05, cwLogsPerGbUsd: 0.03 },
    'eu-west-1': { regionLabel: '아일랜드 (eu-west-1)', natHourlyUsd: 0.048, natPerGbUsd: 0.048, natMonthlyFixedUsd: 35.04, albHourlyUsd: 0.0252, albMonthlyFixedUsd: 22.05, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.05, cwLogsPerGbUsd: 0.03 },
    'eu-central-1': { regionLabel: '프랑크푸르트 (eu-central-1)', natHourlyUsd: 0.048, natPerGbUsd: 0.048, natMonthlyFixedUsd: 35.04, albHourlyUsd: 0.0252, albMonthlyFixedUsd: 22.05, eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65, ebsSnapPerGbUsd: 0.05, cwLogsPerGbUsd: 0.03 }
  };

  function getRegionalPricing(region) {
    return REGIONAL_PRICING_TABLE[region] || {
      regionLabel: region || 'Global / Default',
      natHourlyUsd: 0.059, natPerGbUsd: 0.059, natMonthlyFixedUsd: 43.07,
      albHourlyUsd: 0.0243, albMonthlyFixedUsd: 21.39,
      eipHourlyUsd: 0.005, eipMonthlyUsd: 3.65,
      ebsSnapPerGbUsd: 0.05, cwLogsPerGbUsd: 0.03
    };
  }

  function extractRegionFromArn(arn, fallback = 'ap-northeast-2') {
    if (arn && String(arn).startsWith('arn:aws:')) {
      const parts = String(arn).split(':');
      if (parts.length >= 4 && parts[3].trim()) {
        return parts[3].trim();
      }
    }
    return fallback;
  }

  function extractTag(tags, key, fallback = '-') {
    if (!Array.isArray(tags)) return fallback;
    const target = String(key || '').toLowerCase();
    for (const t of tags) {
      const k = String(t.key || t.Key || '').toLowerCase();
      if (k === target) {
        const v = t.value !== undefined ? t.value : t.Value;
        return v || fallback;
      }
    }
    return fallback;
  }

  function formatTags(tags) {
    if (!Array.isArray(tags)) return {};
    const out = {};
    for (const t of tags) {
      const k = t.key || t.Key;
      const v = t.value || t.Value;
      if (k) out[k] = v || '';
    }
    return out;
  }

  function extractMetric(metrics, namePrefix) {
    if (!Array.isArray(metrics)) return null;
    const prefix = String(namePrefix || '').toUpperCase();
    for (const m of metrics) {
      if (String(m.name || '').toUpperCase().startsWith(prefix)) {
        const v = m.value ?? m.statistic;
        return typeof v === 'number' ? Math.round(v * 10) / 10 : v;
      }
    }
    return null;
  }

  function normalizeFinding(f) {
    if (!f) return 'Optimized';
    const key = String(f).trim().toUpperCase().replace(/[_-]/g, '');
    if (key === 'OPTIMIZED') return 'Optimized';
    if (key === 'OVERPROVISIONED') return 'Overprovisioned';
    if (key === 'UNDERPROVISIONED') return 'Underprovisioned';
    if (key === 'NOTOPTIMIZED') return 'NotOptimized';
    if (key === 'UNAVAILABLE') return 'Unavailable';
    if (key === 'IDLE') return 'Idle';
    if (key === 'UNATTACHED') return 'Unattached';
    if (key === 'EXTENDEDSUPPORT') return 'ExtendedSupport';
    return String(f).trim() || 'Optimized';
  }

  function escapeHtml(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isGraviton(instanceType, platformDiffs = []) {
    if (platformDiffs && platformDiffs.includes('Architecture')) return true;
    const fam = (instanceType || '').split('.')[0].toLowerCase();
    return fam.endsWith('g') || fam.endsWith('gd') || fam.endsWith('gn');
  }

  function mergeRawSnapshots(baseRaw, newRaw) {
    if (!baseRaw) return newRaw;
    if (!newRaw) return baseRaw;
    const merged = JSON.parse(JSON.stringify(baseRaw));
    const bMeta = merged.metadata || {};
    const nMeta = newRaw.metadata || {};

    const bAccts = new Set(String(bMeta.accountId || '').split(',').map(x => x.trim()).filter(Boolean));
    const nAccts = new Set(String(nMeta.accountId || '').split(',').map(x => x.trim()).filter(Boolean));
    for (const a of nAccts) bAccts.add(a);
    const allAccts = Array.from(bAccts).sort();

    const bRegs = new Set(String(bMeta.region || '').split(',').map(x => x.trim()).filter(Boolean));
    const nRegs = new Set(String(nMeta.region || '').split(',').map(x => x.trim()).filter(Boolean));
    for (const r of nRegs) bRegs.add(r);
    const allRegs = Array.from(bRegs).sort();

    merged.metadata = Object.assign({}, bMeta, {
      accountId: allAccts.length ? allAccts.join(', ') : 'Multi-Account',
      accountAlias: allAccts.length > 1 ? `Multi-Account (${allAccts.length}개 계정 통합)` : (nMeta.accountAlias || bMeta.accountAlias || 'aws-account'),
      region: allRegs.length ? allRegs.join(', ') : 'ap-northeast-2',
      collectedAt: nMeta.collectedAt || bMeta.collectedAt,
      sourceMode: 'merged_snapshots'
    });

    const listKeys = [
      ['ec2', 'instanceArn'],
      ['ebs', 'volumeArn'],
      ['rds', 'resourceArn'],
      ['ecs', 'serviceArn'],
      ['lambda', 'functionArn'],
      ['idle', 'resourceArn'],
      ['extendedSupport', 'resourceArn']
    ];
    for (const [key, idField] of listKeys) {
      const existing = Array.from(merged[key] || []);
      const seen = new Set(existing.map(x => String(x[idField] || x.resourceId || '')));
      for (const item of (newRaw[key] || [])) {
        const kVal = String(item[idField] || item.resourceId || '');
        if (!seen.has(kVal)) {
          existing.push(item);
          seen.add(kVal);
        }
      }
      merged[key] = existing;
    }

    const bNet = merged.networkAudit || { summary: {}, items: [] };
    const nNet = newRaw.networkAudit || { summary: {}, items: [] };
    const netSeen = new Set((bNet.items || []).map(x => String(x.resourceId || '')));
    const netItems = Array.from(bNet.items || []);
    for (const ni of (nNet.items || [])) {
      const k = String(ni.resourceId || '');
      if (!netSeen.has(k)) {
        netItems.push(ni);
        netSeen.add(k);
      }
    }
    const netSum = {};
    for (const sk of ['totalEipCount', 'unattachedEipCount', 'totalAlbCount', 'idleOrNoTargetAlbCount', 'totalNatGwCount', 'idleOrRedundantNatGwCount', 'missingS3EndpointVpcCount']) {
      netSum[sk] = Number((bNet.summary || {})[sk] || 0) + Number((nNet.summary || {})[sk] || 0);
    }
    merged.networkAudit = { summary: netSum, items: netItems };

    const bStg = merged.storageLifecycleAudit || { summary: {}, items: [] };
    const nStg = newRaw.storageLifecycleAudit || { summary: {}, items: [] };
    const stgSeen = new Set((bStg.items || []).map(x => String(x.resourceId || '')));
    const stgItems = Array.from(bStg.items || []);
    for (const si of (nStg.items || [])) {
      const k = String(si.resourceId || '');
      if (!stgSeen.has(k)) {
        stgItems.push(si);
        stgSeen.add(k);
      }
    }
    const stgSum = {};
    for (const sk of ['agedEbsSnapshotCount', 'agedEbsSnapshotTotalGb', 'agedRdsSnapshotCount', 'agedRdsSnapshotTotalGb', 'neverExpireLogGroupCount', 'neverExpireLogTotalGb', 's3NoLifecycleBucketCount']) {
      stgSum[sk] = Number((bStg.summary || {})[sk] || 0) + Number((nStg.summary || {})[sk] || 0);
    }
    merged.storageLifecycleAudit = { summary: stgSum, items: stgItems };

    const bCe = Number((merged.costExplorer || {}).lastMonthTotalUsd || 0);
    const nCe = Number((newRaw.costExplorer || {}).lastMonthTotalUsd || 0);
    merged.costExplorer = {
      lastMonthTotalUsd: Math.round((bCe + nCe) * 100) / 100,
      billingPeriod: '멀티 스냅샷 합산 청구액 기준'
    };

    return merged;
  }

  function normalizeDataset(raw, allowEc2Graviton = false, excludeOptimized = false) {
    if (!raw) return window.STUDIO_DEMO_STATE;

    const meta = raw.metadata || {};
    const accountId = meta.accountId || 'Unknown';
    const region = meta.region || 'ap-northeast-2';
    const primaryRegion = String(region).split(',')[0].trim() || 'ap-northeast-2';
    const regPricing = raw.regionalPricing || getRegionalPricing(primaryRegion);

    const ec2List = raw.ec2 || raw.instanceRecommendations || [];
    const ebsList = raw.ebs || raw.volumeRecommendations || [];
    const rdsList = raw.rds || raw.rdsDBRecommendations || [];
    const ecsList = raw.ecs || raw.ecsServiceRecommendations || [];
    const lambdaList = raw.lambda || raw.lambdaFunctionRecommendations || [];
    const idleList = raw.idle || raw.idleRecommendations || [];

    let items = [];

    // 1. EC2
    for (const rec of ec2List) {
      const arn = rec.instanceArn || '';
      const resId = arn.includes('/') ? arn.split('/').pop() : arn;
      const tags = rec.tags || [];
      const name = rec.instanceName || extractTag(tags, 'Name', resId);
      const currentCfg = rec.currentInstanceType || '-';
      const finding = normalizeFinding(rec.finding || 'Optimized');
      const reasons = rec.findingReasonCodes || [];
      const curIsGraviton = isGraviton(currentCfg, []);

      const allOptions = rec.recommendationOptions || [];
      const filteredOptions = (allowEc2Graviton || curIsGraviton)
        ? allOptions
        : allOptions.filter(o => !isGraviton(o.instanceType || '', o.platformDifferences || []));

      const bestOpt = filteredOptions[0] || {};
      const recCfg = bestOpt.instanceType || currentCfg;
      const platformDiffs = bestOpt.platformDifferences || [];
      const isGravitonRec = (!curIsGraviton) && isGraviton(recCfg, platformDiffs) && (recCfg !== currentCfg);

      const savObj = bestOpt.savingsOpportunity || {};
      let monthlySav = parseFloat((savObj.estimatedMonthlySavings || {}).value || 0.0);
      let savPct = parseFloat(savObj.savingsOpportunityPercentage || 0.0);
      if (finding === 'Optimized' || recCfg === currentCfg) {
        monthlySav = 0.0;
        savPct = 0.0;
      }

      const cpuMax = extractMetric(rec.utilizationMetrics, 'CPU');
      const memMax = extractMetric(rec.utilizationMetrics, 'MEMORY');
      const projCpu = extractMetric(bestOpt.projectedUtilizationMetrics, 'CPU');
      const projMem = extractMetric(bestOpt.projectedUtilizationMetrics, 'MEMORY');

      const curFam = currentCfg.includes('.') ? currentCfg.split('.')[0] : currentCfg;
      const recFam = recCfg.includes('.') ? recCfg.split('.')[0] : recCfg;
      let compWarn = null;
      if (isGravitonRec) {
        compWarn = '⚠️ [Graviton ARM64 & RI/SP 주의] OS 이미지(AMI)/컨테이너 ARM64 호환성 사전 검증이 필수이며, 기존 x86 Standard RI(예약 인스턴스) 적용 시 패밀리 변경으로 할인 혜택이 해제될 수 있습니다.';
      } else if (finding === 'Overprovisioned' && recCfg !== currentCfg) {
        if (curFam !== recFam) {
          compWarn = `💡 [약정(RI/SP) 확인] 패밀리 변경(${curFam} → ${recFam}) 시 Standard RI 할인이 미적용될 수 있습니다. Compute Savings Plans 또는 Convertible RI 여부를 확인하세요.`;
        } else {
          compWarn = '💡 [약정(RI/SP) 확인] 인스턴스 크기 축소 시 활성 EC2 RI(Size-Flexible 여부) 및 Savings Plans 약정 사용률을 함께 점검하세요.';
        }
      }

      let altOpt = (filteredOptions.length > 1) ? filteredOptions[1].instanceType : null;
      if (altOpt === recCfg || finding === 'Optimized') altOpt = null;

      let guidance = '✅ 현재 스펙 적정 상태 (추가 리사이징 불필요)';
      if (finding === 'Overprovisioned' && recCfg !== currentCfg) {
        guidance = `${currentCfg} → ${recCfg} 리사이징 권고 (${isGravitonRec ? 'Graviton ARM64 전환 — 호환성 검증 필요' : '동일 아키텍처 내 세대 변경/축소 — 즉시 적용 가능'})`;
      } else if (finding === 'Underprovisioned') {
        guidance = `성능 병목 위험(CPU ${cpuMax || 0}% / Mem ${memMax || 0}%): ${recCfg}로 스케일업 권고`;
      }

      items.push({
        id: resId, arn, name, category: 'EC2', serviceLabel: 'Amazon EC2',
        accountId: rec.accountId || accountId,
        region: extractRegionFromArn(arn, primaryRegion),
        environment: extractTag(tags, 'Environment', 'Production'),
        owner: extractTag(tags, 'Owner', '-'),
        serviceTag: extractTag(tags, 'Service', '-'),
        finding, reasonCodes: reasons, currentConfig: currentCfg, recommendedConfig: recCfg,
        alternativeConfig: altOpt, isGravitonRecommendation: isGravitonRec,
        compatibilityWarning: compWarn,
        migrationEffort: bestOpt.migrationEffort || (isGravitonRec ? 'Medium' : 'VeryLow'),
        performanceRisk: rec.currentPerformanceRisk || 'Low',
        platformDifferences: platformDiffs,
        utilizationSummary: `CPU Max ${cpuMax || 0}% / Mem Max ${memMax || 0}%`,
        projectedSummary: (projCpu && finding !== 'Optimized') ? `CPU ${projCpu}% / Mem ${projMem || '-'}%` : '현재 적정 사양 유지',
        cpuMax, memoryMax: memMax,
        monthlySavingsUsd: Math.round(monthlySav * 100) / 100,
        annualSavingsUsd: Math.round(monthlySav * 12 * 100) / 100,
        savingsPercentage: Math.round(savPct * 10) / 10,
        actionGuidance: guidance,
        tags: formatTags(tags)
      });
    }

    // 2. EBS
    for (const rec of ebsList) {
      const arn = rec.volumeArn || '';
      const resId = arn.includes('/') ? arn.split('/').pop() : arn;
      const tags = rec.tags || [];
      const name = extractTag(tags, 'Name', resId);
      const cur = rec.currentConfiguration || {};
      const curType = cur.volumeType || 'gp2';
      const curSize = Number(cur.volumeSize || 0);
      const curIops = Number(cur.volumeBaselineIOPS || 0);
      const curTp = Number(cur.volumeBaselineThroughput || 0);
      const curStr = curTp > 0
        ? `${curType} (${curSize}GB, ${curIops} IOPS, ${curTp} MB/s)`
        : `${curType} (${curSize}GB, ${curIops} IOPS)`;

      const opts = rec.volumeRecommendationOptions || [];
      const best = opts[0] || {};
      const optCfg = best.configuration || {};
      const recType = optCfg.volumeType || '-';
      const recSize = Number(optCfg.volumeSize || 0);
      const recIops = Number(optCfg.volumeBaselineIOPS || 0);
      const recTp = Number(optCfg.volumeBaselineThroughput || 0);
      const recStr = optCfg.volumeType
        ? (recTp > 0
          ? `${recType} (${recSize}GB, ${recIops} IOPS, ${recTp} MB/s)`
          : `${recType} (${recSize}GB, ${recIops} IOPS)`)
        : curStr;
      const sameType = (curType === recType);

      const savObj = best.savingsOpportunity || {};
      let monthlySav = parseFloat((savObj.estimatedMonthlySavings || {}).value || 0.0);
      let savPct = parseFloat(savObj.savingsOpportunityPercentage || 0.0);
      const findingEbs = normalizeFinding(rec.finding || 'NotOptimized');
      if (findingEbs === 'Optimized' || recStr === curStr) {
        monthlySav = 0.0;
        savPct = 0.0;
      }

      const metricsEbs = rec.utilizationMetrics || [];
      const rOps = extractMetric(metricsEbs, 'VolumeReadOps');
      const wOps = extractMetric(metricsEbs, 'VolumeWriteOps');
      const rBytes = extractMetric(metricsEbs, 'VolumeReadBytes');
      const wBytes = extractMetric(metricsEbs, 'VolumeWriteBytes');

      const rOpsVal = Math.round((Number(rOps) || 0) * 10) / 10;
      const wOpsVal = Math.round((Number(wOps) || 0) * 10) / 10;
      const peakOps = Math.max(rOpsVal, wOpsVal);
      const iopsPct = curIops > 0 ? Math.round((peakOps / curIops) * 1000) / 10 : null;

      const hasTp = (rBytes !== null && rBytes !== undefined) || (wBytes !== null && wBytes !== undefined);
      const rMb = hasTp ? Math.round(((Number(rBytes) || 0) / (1024 * 1024)) * 10) / 10 : null;
      const wMb = hasTp ? Math.round(((Number(wBytes) || 0) / (1024 * 1024)) * 10) / 10 : null;
      const peakTp = hasTp ? Math.max(rMb || 0, wMb || 0) : null;
      const tpPct = (hasTp && curTp > 0) ? Math.round((peakTp / curTp) * 1000) / 10 : null;

      const utilParts = [
        iopsPct !== null
          ? `IOPS 피크: R ${rOpsVal.toLocaleString()} / W ${wOpsVal.toLocaleString()} (최대 ${peakOps.toLocaleString()} / ${curIops.toLocaleString()}, ${iopsPct}%)`
          : `Read ${rOpsVal} IOPS / Write ${wOpsVal} IOPS`
      ];
      if (hasTp) {
        utilParts.push(
          tpPct !== null
            ? `Throughput 피크: R ${rMb.toLocaleString()} / W ${wMb.toLocaleString()} MB/s (최대 ${peakTp.toLocaleString()} / ${curTp.toLocaleString()}, ${tpPct}%)`
            : `Throughput 피크: R ${rMb} / W ${wMb} MB/s`
        );
      }
      const utilSummary = utilParts.join(' · ');

      const ebsMetrics = {
        readOps: rOpsVal,
        writeOps: wOpsVal,
        peakOps,
        baselineIops: curIops,
        iopsPct,
        readThroughputMBs: rMb,
        writeThroughputMBs: wMb,
        peakThroughputMBs: peakTp,
        baselineThroughputMBs: curTp,
        throughputPct: tpPct,
        hasThroughput: hasTp
      };

      const curVolSize = Number(cur.volumeSize || 0);
      const curBaseIops = Number(cur.volumeBaselineIOPS || 0);
      const recBaseIops = Number(optCfg.volumeBaselineIOPS || 3000);
      let ebsWarn = null;
      if (cur.volumeType === 'gp2' && optCfg.volumeType === 'gp3' && (curVolSize > 1000 || curBaseIops > recBaseIops)) {
        ebsWarn = `⚠️ [대용량 gp2 → gp3 Baseline IOPS 하락 주의] 1TB 초과 gp2(${curVolSize}GB, 기본 ${curBaseIops} IOPS / 250MB/s)를 기본 gp3(${recBaseIops} IOPS / 125MB/s)로 단순 전환하면 IOPS·처리량이 낮아집니다. 피크 IOPS를 확인하고 필요시 gp3 추가 IOPS/Throughput을 프로비저닝하세요.`;
      }

      items.push({
        id: resId, arn, name, category: 'EBS', serviceLabel: 'Amazon EBS',
        accountId: rec.accountId || accountId,
        region: extractRegionFromArn(arn, primaryRegion),
        environment: extractTag(tags, 'Environment', 'Production'),
        owner: extractTag(tags, 'Owner', '-'),
        serviceTag: extractTag(tags, 'Service', 'Storage'),
        finding: findingEbs, reasonCodes: ['EBSVolumeTypeOptimization'],
        currentConfig: curStr, recommendedConfig: recStr, alternativeConfig: null,
        isGravitonRecommendation: false,
        compatibilityWarning: ebsWarn,
        migrationEffort: 'VeryLow', performanceRisk: rec.currentPerformanceRisk || 'VeryLow',
        platformDifferences: [],
        utilizationSummary: utilSummary,
        ebsMetrics,
        projectedSummary: (findingEbs === 'Optimized') ? '현재 적정 볼륨 유지' : (sameType ? '동일 타입 IOPS/Throughput 성능 조정 (무중단)' : 'gp3 전환 (무중단 ModifyVolume 가능)'),
        cpuMax: null, memoryMax: null,
        monthlySavingsUsd: Math.round(monthlySav * 100) / 100,
        annualSavingsUsd: Math.round(monthlySav * 12 * 100) / 100,
        savingsPercentage: Math.round(savPct * 10) / 10,
        actionGuidance: (findingEbs === 'Optimized') ? '✅ 현재 볼륨 스펙 적정 상태 유지' : (sameType ? `AWS ModifyVolume API로 무중단 ${curType} IOPS/Throughput 미세 조정 검토` : `AWS ModifyVolume API로 무중단 ${curType} → ${recType} 볼륨 전환`),
        tags: formatTags(tags)
      });
    }

    // 3. RDS
    for (const rec of rdsList) {
      const arn = rec.resourceArn || '';
      const resId = arn.includes(':') ? arn.split(':').pop() : arn;
      const tags = rec.tags || [];
      const engine = `${rec.engine || 'rds'} ${rec.engineVersion || ''}`.trim();
      const curCls = rec.currentDBInstanceClass || '-';
      const curStg = rec.currentStorageConfiguration || {};
      let curStr = `${curCls} (${engine})`;
      if (curStg.storageType) curStr += ` + ${curStg.storageType} ${curStg.allocatedStorage}GB`;

      const instOpts = rec.instanceRecommendationOptions || [];
      const stgOpts = rec.storageRecommendationOptions || [];
      const bestInst = instOpts[0] || {};
      const bestStg = stgOpts[0] || {};

      const recCls = bestInst.dbInstanceClass || curCls;
      let recStr = `${recCls} (${engine})`;
      if (bestStg.storageConfiguration) {
        const sc = bestStg.storageConfiguration;
        recStr += ` + ${sc.storageType} ${sc.allocatedStorage}GB`;
      }

      const instSav = parseFloat((bestInst.savingsOpportunity || {}).estimatedMonthlySavings?.value || 0.0);
      const stgSav = parseFloat((bestStg.savingsOpportunity || {}).estimatedMonthlySavings?.value || 0.0);
      let monthlySav = instSav + stgSav;
      let instPct = parseFloat((bestInst.savingsOpportunity || {}).savingsOpportunityPercentage || 0.0);

      const cpuMax = extractMetric(rec.utilizationMetrics, 'CPU');
      const memMax = extractMetric(rec.utilizationMetrics, 'Memory');
      const finding = normalizeFinding(rec.instanceFinding || rec.storageFinding || 'Optimized');
      const reasons = (rec.instanceFindingReasonCodes || []).concat(rec.storageFindingReasonCodes || []);

      const hasNewEngine = reasons.includes('NewEngineVersionAvailable');
      const hasNewGenCls = reasons.includes('NewGenerationDBInstanceClassAvailable') && recCls !== curCls;

      if (finding === 'Optimized' && monthlySav <= 0) {
        monthlySav = 0.0;
        instPct = 0.0;
        if (hasNewEngine) recStr = `${recCls} (${engine} → 최신 엔진 버전 업데이트 권고)`;
        else if (hasNewGenCls) recStr = `${recCls} (최신 세대 클래스 전환 가능 · 동일 요금 고성능)`;
      }

      let projTxt = `Instance $${Math.round(instSav)} + Storage $${Math.round(stgSav)} 절감`;
      let guideTxt = `정기 점검 윈도우에 ${curCls} → ${recCls} 클래스 변경 및 스토리지 gp3 전환 권고`;
      if (finding === 'Optimized' && monthlySav <= 0) {
        if (hasNewEngine) {
          projTxt = 'AWS Compute Optimizer 감지: 신규 DB 엔진 버전 업데이트 가능';
          guideTxt = `현재 스펙(${curCls})은 적정이나 신규 DB 엔진 버전이 출시되어 정기 점검 시 엔진 업데이트 권장`;
        } else if (hasNewGenCls) {
          projTxt = `신규 세대 인스턴스(${curCls} → ${recCls}) 전환으로 가격 대비 성능 향상 가능`;
          guideTxt = `현재 스펙 적정 유지 가능 (선택 사항: 차세대 ${recCls} 클래스로 업그레이드 가능)`;
        } else {
          projTxt = '현재 적정 DB 스펙 유지';
          guideTxt = '✅ 현재 DB 인스턴스/클러스터 스펙 적정 상태 유지';
        }
      }

      let rdsWarn = null;
      if (recCls !== curCls && monthlySav > 0) {
        rdsWarn = `💡 [RDS 예약 인스턴스(RI) 확인] ${curCls} → ${recCls} 클래스 변경 전 활성 RDS RI 약정 적용 여부를 확인하세요. (패밀리 변경 시 RI 할인이 해제될 수 있음)`;
      }

      items.push({
        id: resId, arn, name: resId, category: 'RDS', serviceLabel: 'Amazon RDS / Aurora',
        accountId: rec.accountId || accountId,
        region: extractRegionFromArn(arn, primaryRegion),
        environment: extractTag(tags, 'Environment', 'Production'),
        owner: extractTag(tags, 'Owner', '-'),
        serviceTag: extractTag(tags, 'Service', 'Database'),
        finding, reasonCodes: reasons, currentConfig: curStr, recommendedConfig: recStr,
        alternativeConfig: null, isGravitonRecommendation: false, compatibilityWarning: rdsWarn,
        migrationEffort: 'Low', performanceRisk: 'Low',
        platformDifferences: (recCls.includes('g.') && !curCls.includes('g.')) ? ['GravitonDB'] : [],
        utilizationSummary: `CPU Max ${cpuMax || 0}% / FreeableMem ${memMax || 0}%`,
        projectedSummary: projTxt,
        cpuMax, memoryMax: memMax,
        monthlySavingsUsd: Math.round(monthlySav * 100) / 100,
        annualSavingsUsd: Math.round(monthlySav * 12 * 100) / 100,
        savingsPercentage: Math.round(instPct * 10) / 10,
        actionGuidance: guideTxt,
        tags: formatTags(tags)
      });
    }

    // 4. ECS
    for (const rec of ecsList) {
      const arn = rec.serviceArn || '';
      const resId = arn.includes('/') ? arn.split('/').pop() : arn;
      const tags = rec.tags || [];
      const cur = rec.currentServiceConfiguration || {};
      const curStr = `${cur.cpu || 0} CPU / ${cur.memory || 0} MB`;

      const opts = rec.serviceRecommendationOptions || [];
      const best = opts[0] || {};
      const recStr = `${best.cpu || cur.cpu || 0} CPU / ${best.memory || cur.memory || 0} MB`;

      const savObj = best.SavingsOpportunity || best.savingsOpportunity || {};
      let monthlySav = parseFloat((savObj.estimatedMonthlySavings || {}).value || 0.0);
      let savPct = parseFloat(savObj.savingsOpportunityPercentage || 0.0);
      const findingEcs = normalizeFinding(rec.finding || 'Overprovisioned');
      if (findingEcs === 'Optimized' || recStr === curStr) {
        monthlySav = 0.0;
        savPct = 0.0;
      }

      const cpuMax = extractMetric(rec.utilizationMetrics, 'CPU');
      const memMax = extractMetric(rec.utilizationMetrics, 'Memory');

      items.push({
        id: resId, arn, name: resId, category: 'ECS', serviceLabel: 'Amazon ECS (Fargate)',
        accountId: rec.accountId || accountId,
        region: extractRegionFromArn(arn, primaryRegion),
        environment: extractTag(tags, 'Environment', 'Production'),
        owner: extractTag(tags, 'Owner', '-'),
        serviceTag: extractTag(tags, 'Service', 'Container'),
        finding: findingEcs, reasonCodes: rec.findingReasonCodes || [],
        currentConfig: curStr, recommendedConfig: recStr, alternativeConfig: null,
        isGravitonRecommendation: false,
        migrationEffort: 'VeryLow', performanceRisk: 'VeryLow',
        platformDifferences: [],
        utilizationSummary: `CPU Max ${cpuMax || 0}% / Mem Max ${memMax || 0}%`,
        projectedSummary: (findingEcs === 'Optimized') ? '현재 적정 사양 유지' : 'Task Definition 리비전 업데이트',
        cpuMax, memoryMax: memMax,
        monthlySavingsUsd: Math.round(monthlySav * 100) / 100,
        annualSavingsUsd: Math.round(monthlySav * 12 * 100) / 100,
        savingsPercentage: Math.round(savPct * 10) / 10,
        actionGuidance: (findingEcs === 'Optimized') ? '✅ 현재 Task 스펙 적정 상태 유지' : `ECS Task Definition 스펙을 ${recStr}로 조정 후 롤링 배포`,
        tags: formatTags(tags)
      });
    }

    // 5. Lambda
    for (const rec of lambdaList) {
      const arn = rec.functionArn || '';
      const resId = arn.includes(':function:') ? arn.split(':function:').pop() : arn;
      const tags = rec.tags || [];
      const cur = rec.currentConfiguration || {};
      const curMem = rec.currentMemorySize || cur.memorySize || 0;
      const curTimeout = cur.timeout;
      const curStr = curTimeout ? `${curMem} MB (Timeout ${curTimeout}s)` : `${curMem} MB`;

      const opts = rec.memorySizeRecommendationOptions || [];
      const best = opts[0] || {};
      const recMem = best.memorySize || curMem;
      const recStr = `${recMem} MB`;

      const savObj = best.savingsOpportunity || {};
      let monthlySav = parseFloat((savObj.estimatedMonthlySavings || {}).value || 0.0);
      let savPct = parseFloat(savObj.savingsOpportunityPercentage || 0.0);
      const findingLam = normalizeFinding(rec.finding || 'NotOptimized');
      if (findingLam === 'Optimized') {
        monthlySav = 0.0;
        savPct = 0.0;
      }

      const durAvg = extractMetric(rec.utilizationMetrics, 'Duration');
      const memMax = extractMetric(rec.utilizationMetrics, 'Memory');

      let lamGuide = `✅ 현재 Lambda 메모리 설정(${curMem}MB) 적정 유지`;
      if (findingLam !== 'Optimized' && recMem !== curMem) {
        lamGuide = (Number(recMem) < Number(curMem))
          ? `Lambda 메모리 설정을 ${curMem}MB → ${recMem}MB로 하향 조정`
          : `Lambda 메모리 설정을 ${curMem}MB → ${recMem}MB로 상향 조정 (실행 시간 단축)`;
      }

      items.push({
        id: resId, arn, name: resId.replace(':$LATEST', ''), category: 'Lambda', serviceLabel: 'AWS Lambda',
        accountId: rec.accountId || accountId,
        region: extractRegionFromArn(arn, primaryRegion),
        environment: extractTag(tags, 'Environment', 'Production'),
        owner: extractTag(tags, 'Owner', '-'),
        serviceTag: extractTag(tags, 'Service', 'Serverless'),
        finding: findingLam, reasonCodes: rec.findingReasonCodes || [],
        currentConfig: curStr, recommendedConfig: recStr, alternativeConfig: null,
        isGravitonRecommendation: false,
        migrationEffort: 'VeryLow', performanceRisk: 'VeryLow',
        platformDifferences: [],
        utilizationSummary: `Max Mem ${memMax || 0} MB / Avg Duration ${durAvg || 0} ms`,
        projectedSummary: `최근 14일 호출 ${rec.numberOfInvocations || 0}회 기준`,
        cpuMax: null, memoryMax: memMax,
        monthlySavingsUsd: Math.round(monthlySav * 100) / 100,
        annualSavingsUsd: Math.round(monthlySav * 12 * 100) / 100,
        savingsPercentage: Math.round(savPct * 10) / 10,
        actionGuidance: lamGuide,
        tags: formatTags(tags)
      });
    }

    // 6. Idle
    for (const rec of idleList) {
      const arn = rec.resourceArn || '';
      const resId = rec.resourceId || (arn.includes('/') ? arn.split('/').pop() : arn);
      const tags = rec.tags || [];
      const name = extractTag(tags, 'Name', resId);
      const rtype = rec.resourceType || 'IdleResource';
      const finding = rec.finding || 'Idle';

      const savObj = rec.savingsOpportunity || {};
      const monthlySav = parseFloat((savObj.estimatedMonthlySavings || {}).value || 0.0);
      const savPct = parseFloat(savObj.savingsOpportunityPercentage || 100.0);

      items.push({
        id: resId, arn, name, category: 'Idle', serviceLabel: `Idle (${rtype})`,
        accountId: rec.accountId || accountId,
        region: extractRegionFromArn(arn, primaryRegion),
        environment: extractTag(tags, 'Environment', 'Staging'),
        owner: extractTag(tags, 'Owner', '-'),
        serviceTag: extractTag(tags, 'Service', 'Unused'),
        finding, reasonCodes: [finding, rtype],
        currentConfig: `${rtype} (Active Billing)`,
        recommendedConfig: 'Stop / Snapshot 후 Terminate',
        alternativeConfig: null, isGravitonRecommendation: false, migrationEffort: 'VeryLow', performanceRisk: 'VeryLow',
        platformDifferences: [],
        utilizationSummary: rec.findingDescription || '14일간 활성 트래픽/연결 없음',
        projectedSummary: '즉시 비용 100% 제거 가능',
        cpuMax: extractMetric(rec.utilizationMetrics, 'CPU'), memoryMax: null,
        monthlySavingsUsd: Math.round(monthlySav * 100) / 100,
        annualSavingsUsd: Math.round(monthlySav * 12 * 100) / 100,
        savingsPercentage: Math.round(savPct * 10) / 10,
        actionGuidance: `유휴 리소스(${rtype}): 최종 스냅샷/백업 생성 후 중지 또는 삭제 권고`,
        tags: formatTags(tags)
      });
    }

    // 7. Extended Support (EKS & RDS)
    const extList = Array.from(raw.extendedSupport || []);
    const existingEks = new Set(extList.filter(r => r.serviceType === 'EKS').map(r => r.resourceName || r.resourceId));

    const discoveredK8s = [];
    for (const list of [raw.ebs || [], raw.ec2 || []]) {
      for (const resObj of list) {
        for (const t of (resObj.tags || [])) {
          const tk = String(t.key || t.Key || '');
          const tv = String(t.value || t.Value || '');
          if (tk === 'KubernetesCluster' && tv && !discoveredK8s.includes(tv)) discoveredK8s.push(tv);
          else if (tk.startsWith('kubernetes.io/cluster/') && tk.split('/').pop()) {
            const cn = tk.split('/').pop();
            if (!discoveredK8s.includes(cn)) discoveredK8s.push(cn);
          }
        }
      }
    }

    for (const cn of discoveredK8s) {
      if (!existingEks.has(cn)) {
        extList.push({
          resourceArn: `arn:aws:eks:${primaryRegion}:${accountId}:cluster/${cn}`,
          resourceId: `eks-cluster/${cn}`,
          resourceName: cn,
          serviceType: 'EKS',
          engineOrPlatform: 'Amazon EKS Kubernetes',
          currentVersion: '1.31',
          recommendedVersion: 'EKS v1.32 / v1.33+ 최신 버전',
          finding: 'ExtendedSupport',
          statusDetail: 'EKS Kubernetes v1.31 사용 중 (표준 지원 종료 · Extended Support 시간당 $0.50 추가 과금 대상)',
          monthlySurchargeUsd: 365.00,
          savingsPercentage: 83.3,
          environment: 'Production',
          owner: 'Platform / DevOps',
          actionGuidance: `EKS 클러스터(${cn})를 최신 Kubernetes 버전(v1.32/v1.33+)으로 인플레이스 업데이트하여 Extended Support 추가 과금(월 $365) 제거 및 최신 보안 패치 유지`
        });
      }
    }

    for (const rec of extList) {
      const resId = rec.resourceId || '';
      const name = rec.resourceName || resId;
      const stype = rec.serviceType || 'EKS';
      const curVer = rec.currentVersion || '-';
      const recVer = rec.recommendedVersion || 'Latest Standard';
      const engineLabel = rec.engineOrPlatform || stype;
      const monthlySav = parseFloat(rec.monthlySurchargeUsd || 0.0);
      const savPct = parseFloat(rec.savingsPercentage || 100.0);
      const extArn = rec.resourceArn || resId;

      items.push({
        id: resId, arn: extArn, name, category: 'ExtendedSupport',
        serviceLabel: `Extended Support (${stype})`,
        accountId,
        region: extractRegionFromArn(extArn, primaryRegion),
        environment: rec.environment || 'Production', owner: rec.owner || '-',
        serviceTag: stype, finding: 'ExtendedSupport', reasonCodes: ['VersionEndOfStandardSupport'],
        currentConfig: `${engineLabel} (v${curVer})`,
        recommendedConfig: `${recVer} 업데이트`,
        alternativeConfig: null, isGravitonRecommendation: false, compatibilityWarning: null,
        migrationEffort: 'Medium', performanceRisk: 'Low', platformDifferences: [],
        utilizationSummary: rec.statusDetail || '표준 지원 종료로 인한 Extended Support 추가 과금 발생 중',
        projectedSummary: `최신 버전 업데이트 시 추가 과금 월 $${monthlySav.toFixed(2)} 즉시 제거`,
        cpuMax: null, memoryMax: null,
        monthlySavingsUsd: Math.round(monthlySav * 100) / 100,
        annualSavingsUsd: Math.round(monthlySav * 12 * 100) / 100,
        savingsPercentage: Math.round(savPct * 10) / 10,
        actionGuidance: rec.actionGuidance || `${curVer} → ${recVer} 버전 업데이트로 Extended Support 요금 제거`,
        tags: {}
      });
    }

    // 8. Network Audit
    const netAudit = raw.networkAudit || {};
    const netSummary = netAudit.summary || {
      totalEipCount: 0, unattachedEipCount: 0, totalAlbCount: 0, idleOrNoTargetAlbCount: 0,
      totalNatGwCount: 0, idleOrRedundantNatGwCount: 0, missingS3EndpointVpcCount: 0
    };
    const regLabel = regPricing.regionLabel || primaryRegion;
    const natHr = regPricing.natHourlyUsd || 0.059;
    const natGb = regPricing.natPerGbUsd || 0.059;
    const natMo = regPricing.natMonthlyFixedUsd || 43.07;
    const albHr = regPricing.albHourlyUsd || 0.0243;
    const albMo = regPricing.albMonthlyFixedUsd || 21.39;
    const eipHr = regPricing.eipHourlyUsd || 0.005;
    const eipMo = regPricing.eipMonthlyUsd || 3.65;

    for (const rec of (netAudit.items || [])) {
      const resId = rec.resourceId || '';
      const name = rec.resourceName || resId;
      const subType = rec.subType || 'Network';
      let finding = normalizeFinding(rec.finding || 'Unattached');
      let monthlySav = parseFloat(rec.monthlySavingsUsd || 0.0);
      let utilStr = rec.utilizationDetail || '-';
      let projStr = '-';

      if (subType === 'UnusedEIP') {
        monthlySav = eipMo;
        utilStr = `연결된 인스턴스/ENI 없음 — ${regLabel} 단가($${eipHr}/hr × 730h = $${eipMo}/월) 유휴 과금 중`;
        projStr = `전체 EIP ${netSummary.totalEipCount || 0}개 중 미사용 ${netSummary.unattachedEipCount || 0}개`;
      } else if (subType === 'IdleALB') {
        monthlySav = albMo;
        utilStr = `전체 ALB ${netSummary.totalAlbCount || 0}개 중 활성 타겟 0개 — ${regLabel} 단가(($${albHr}+$${eipHr})/hr × 730h = $${albMo}/월)`;
        projStr = `전체 ALB ${netSummary.totalAlbCount || 0}개 중 최적화 대상 ${netSummary.idleOrNoTargetAlbCount || 0}개`;
      } else if (subType === 'IdleNATGW') {
        if (finding === 'Overprovisioned' || finding === 'NotOptimized') finding = 'NotOptimized';
        monthlySav = natMo;
        utilStr = (finding === 'NotOptimized')
          ? `전체 NAT GW ${netSummary.totalNatGwCount || 0}개 점검: ${regLabel} 기준 단가($${natHr}/hr · $${natGb}/GB × 730 = $${natMo}/월)`
          : `14일간 트래픽 0 Byte 유휴 NAT GW: ${regLabel} 고정비($${natHr}/hr × 730h = $${natMo}/월)`;
        projStr = `${regLabel} 리전 산식 적용 ($${natGb}/GB · $${natHr}/hr × 730 = $${natMo}/월)`;
      }

      let netWarn = null;
      if (subType === 'IdleNATGW') {
        netWarn = '⚠️ [Cross-AZ 데이터 전송비 & 고가용성(HA) 주의] 운영(Production) 환경에서 가용영역(AZ)별 NAT Gateway를 단일 AZ로 통폐합하면 AZ 장애 시 단일장애점(SPOF)이 되며 Cross-AZ 데이터 전송비($0.01/GB)가 발생할 수 있습니다. 운영 환경은 무료 S3/DynamoDB Gateway VPC Endpoint만 우선 적용하고, 단일 NAT 통합은 비운영(Dev/Staging) 환경에만 적용하세요.';
      }

      items.push({
        id: resId, arn: resId, name, category: 'Network', serviceLabel: 'EIP / ALB / NAT 점검',
        accountId,
        region: extractRegionFromArn(resId, primaryRegion),
        environment: rec.environment || 'Production', owner: rec.owner || '-',
        serviceTag: subType, finding, reasonCodes: [subType],
        currentConfig: rec.currentConfig || '-',
        recommendedConfig: rec.recommendedConfig || '무료 S3/DynamoDB Gateway VPC Endpoint 생성 및 비운영 NAT 통합',
        alternativeConfig: null, isGravitonRecommendation: false, compatibilityWarning: netWarn,
        migrationEffort: (subType === 'UnusedEIP' || finding === 'NotOptimized') ? 'VeryLow' : 'Low',
        performanceRisk: 'VeryLow', platformDifferences: [],
        utilizationSummary: utilStr, projectedSummary: projStr,
        cpuMax: null, memoryMax: null,
        monthlySavingsUsd: Math.round(monthlySav * 100) / 100,
        annualSavingsUsd: Math.round(monthlySav * 12 * 100) / 100,
        savingsPercentage: (finding === 'Unattached' || finding === 'Idle') ? 100.0 : 75.0,
        actionGuidance: (subType === 'IdleNATGW')
          ? `[${regLabel}] 무료 S3/DynamoDB Gateway VPC Endpoint 생성($${natGb}/GB 우회) 및 비운영 NAT 통합($${natHr}/hr × 730h = $${natMo}/월)`
          : (rec.actionGuidance || '미사용 네트워크 리소스 정리'),
        tags: {}
      });
    }

    // 9. Storage & Log Lifecycle Audit
    const stgAudit = raw.storageLifecycleAudit || {};
    const stgSummary = stgAudit.summary || {
      agedEbsSnapshotCount: 0, agedEbsSnapshotTotalGb: 0, agedRdsSnapshotCount: 0, agedRdsSnapshotTotalGb: 0,
      neverExpireLogGroupCount: 0, neverExpireLogTotalGb: 0, s3NoLifecycleBucketCount: 0
    };
    const ebsSnapRate = regPricing.ebsSnapPerGbUsd || 0.05;
    const cwLogRate = regPricing.cwLogsPerGbUsd || 0.03;

    for (const rec of (stgAudit.items || [])) {
      const resId = rec.resourceId || '';
      const name = rec.resourceName || resId;
      const subType = rec.subType || 'StorageLifecycle';
      const finding = rec.finding || 'NotOptimized';
      let monthlySav = parseFloat(rec.monthlySavingsUsd || 0.0);
      const savPct = parseFloat(rec.savingsPercentage || 100.0);
      let utilDetail = rec.utilizationDetail || '-';

      if (subType === 'AgedEBSSnapshot' && (stgSummary.agedEbsSnapshotTotalGb || 0) > 0) {
        const totGb = stgSummary.agedEbsSnapshotTotalGb;
        monthlySav = Math.round(totGb * ebsSnapRate * 100) / 100;
        utilDetail = `90일+ 장기 방치 스냅샷 (${totGb} GB × ${regLabel} 단가 $${ebsSnapRate}/GB-월 = $${monthlySav.toFixed(2)}/월)`;
      } else if (subType === 'CloudWatchLogsNoRetention' && (stgSummary.neverExpireLogTotalGb || 0) > 0) {
        const totLogGb = stgSummary.neverExpireLogTotalGb;
        monthlySav = Math.round(Math.max(totLogGb * cwLogRate, 5.0) * 100) / 100;
        utilDetail = `만료 미설정 로그 (${totLogGb} GB × ${regLabel} 단가 $${cwLogRate}/GB-월)`;
      }

      let stgWarn = null;
      if (subType === 'AgedEBSSnapshot') {
        const archiveRate = Math.round(ebsSnapRate * 0.25 * 10000) / 10000;
        stgWarn = `💡 [컴플라이언스 장기 보관 대안] 규정상 삭제가 불가한 90일+ 스냅샷은 'EBS Snapshot Archive' 티어로 전환 시 스토리지 단가를 최대 75%($${ebsSnapRate} → $${archiveRate}/GB-월, 최소 90일 보관) 절감할 수 있습니다.`;
      }

      items.push({
        id: resId, arn: resId, name, category: 'StorageLifecycle', serviceLabel: '스냅샷 / 로그 / S3 수명주기',
        accountId,
        region: extractRegionFromArn(resId, primaryRegion),
        environment: rec.environment || 'Production', owner: rec.owner || '-',
        serviceTag: subType, finding, reasonCodes: [subType],
        currentConfig: rec.currentConfig || '-',
        recommendedConfig: rec.recommendedConfig || '수명주기(Lifecycle) 정책 적용',
        alternativeConfig: null, isGravitonRecommendation: false, compatibilityWarning: stgWarn,
        migrationEffort: 'VeryLow', performanceRisk: 'VeryLow', platformDifferences: [],
        utilizationSummary: utilDetail, projectedSummary: `${regLabel} 리전 스토리지 단가 기준 산출`,
        cpuMax: null, memoryMax: null,
        monthlySavingsUsd: Math.round(monthlySav * 100) / 100,
        annualSavingsUsd: Math.round(monthlySav * 12 * 100) / 100,
        savingsPercentage: Math.round(savPct * 10) / 10,
        actionGuidance: rec.actionGuidance || '수명주기 정책 설정 및 노후 백업 정리',
        detailItems: Array.isArray(rec.detailItems) ? rec.detailItems : [],
        tags: {}
      });
    }

    // Sort items by monthly savings descending
    items.sort((a, b) => (b.monthlySavingsUsd || 0) - (a.monthlySavingsUsd || 0));
    const totalAnalyzedCount = items.length;
    if (excludeOptimized) {
      items = items.filter(i => i.finding !== 'Optimized');
    }

    const totalMonthlySavings = Math.round(items.reduce((acc, i) => acc + (i.monthlySavingsUsd || 0), 0) * 100) / 100;
    const totalAnnualSavings = Math.round(totalMonthlySavings * 12 * 100) / 100;

    const rawByCategory = {};
    for (const cat of ['EC2', 'RDS', 'ExtendedSupport', 'EBS', 'Idle', 'StorageLifecycle', 'ECS', 'Lambda', 'Network']) {
      const catItems = items.filter(i => i.category === cat);
      const catMonthly = Math.round(catItems.reduce((acc, i) => acc + (i.monthlySavingsUsd || 0), 0) * 100) / 100;
      rawByCategory[cat] = {
        category: cat,
        count: catItems.length,
        optimizableCount: catItems.filter(i => i.monthlySavingsUsd > 0).length,
        monthlySavingsUsd: catMonthly,
        annualSavingsUsd: Math.round(catMonthly * 12 * 100) / 100
      };
    }

    const sortedCats = Object.keys(rawByCategory).sort((a, b) => {
      const ma = rawByCategory[a].monthlySavingsUsd, mb = rawByCategory[b].monthlySavingsUsd;
      if (mb !== ma) return mb - ma;
      const oa = rawByCategory[a].optimizableCount, ob = rawByCategory[b].optimizableCount;
      if (ob !== oa) return ob - oa;
      return rawByCategory[b].count - rawByCategory[a].count;
    });

    const byCategory = {};
    for (const c of sortedCats) byCategory[c] = rawByCategory[c];

    const findingCounts = {
      Overprovisioned: items.filter(i => i.finding === 'Overprovisioned').length,
      NotOptimized: items.filter(i => i.finding === 'NotOptimized').length,
      ExtendedSupport: items.filter(i => i.finding === 'ExtendedSupport').length,
      Idle: items.filter(i => i.category === 'Idle' || i.finding === 'Idle' || i.finding === 'Unattached').length,
      Underprovisioned: items.filter(i => i.finding === 'Underprovisioned').length,
      Optimized: items.filter(i => i.finding === 'Optimized').length
    };

    const quickWins = items.filter(i => i.monthlySavingsUsd > 0 && (i.migrationEffort === 'VeryLow' || i.migrationEffort === 'Low'));
    const archMigrations = items.filter(i => i.monthlySavingsUsd > 0 && i.migrationEffort !== 'VeryLow' && i.migrationEffort !== 'Low');
    const perfRisks = items.filter(i => i.finding === 'Underprovisioned' || i.performanceRisk === 'High' || i.performanceRisk === 'Medium');

    const extMonthly = (byCategory.ExtendedSupport || {}).monthlySavingsUsd || 0.0;
    const extCount = (byCategory.ExtendedSupport || {}).optimizableCount || 0;
    const stgMonthly = (byCategory.StorageLifecycle || {}).monthlySavingsUsd || 0.0;

    const ceData = raw.costExplorer || {};
    const lastMonthBill = parseFloat(ceData.lastMonthTotalUsd || 0.0);
    const savingsVsBillPct = (lastMonthBill > 0) ? Math.round((totalMonthlySavings / lastMonthBill) * 1000) / 10 : null;

    const coStatus = meta.computeOptimizerStatus || 'Active';
    const coNote = meta.computeOptimizerNote || (
      coStatus === 'Active'
        ? 'Compute Optimizer 정상 활성화됨 (최근 14일 CloudWatch 메트릭 수집 중)'
        : '⚠️ 현재 계정에 AWS Compute Optimizer가 미가입(Opt-out) 상태입니다. 콘솔 또는 CLI(`aws compute-optimizer update-enrollment-status --status Active`)로 활성화한 뒤 14일 후 재진단하면 정밀 라이트사이징 추천을 받을 수 있습니다. (현재는 기본 AWS API 기반 즉시 진단 결과만 표시됩니다.)'
    );

    const fxInfo = raw.exchangeRateInfo || {
      rate: 1384.50,
      source: 'AWS Invoice 기준환율',
      mode: 'aws_invoice',
      invoiceId: null,
      billingPeriod: null
    };

    return {
      metadata: {
        accountId,
        accountAlias: meta.accountAlias || 'aws-workload-account',
        region,
        collectedAt: meta.collectedAt || new Date().toISOString(),
        sourceMode: meta.sourceMode || 'demo',
        lookBackPeriodInDays: meta.lookBackPeriodInDays || 14,
        allowEc2Graviton,
        excludeOptimized,
        computeOptimizerStatus: coStatus,
        computeOptimizerNote: coNote
      },
      exchangeRateInfo: fxInfo,
      costExplorer: {
        lastMonthTotalUsd: lastMonthBill,
        savingsVsBillPercentage: savingsVsBillPct,
        savingsPlansCoveragePct: ceData.savingsPlansCoveragePct,
        riCoveragePct: ceData.riCoveragePct,
        billingPeriod: ceData.billingPeriod || '최근 30일 청구액 기준'
      },
      kpis: {
        totalResourcesAnalyzed: totalAnalyzedCount,
        optimizableResourcesCount: items.filter(i => i.monthlySavingsUsd > 0).length,
        performanceRiskCount: perfRisks.length,
        totalMonthlySavingsUsd: totalMonthlySavings,
        totalAnnualSavingsUsd: totalAnnualSavings,
        quickWinMonthlySavingsUsd: Math.round(quickWins.reduce((acc, i) => acc + (i.monthlySavingsUsd || 0), 0) * 100) / 100,
        extendedSupportCount: extCount,
        extendedSupportMonthlyUsd: extMonthly,
        storageLifecycleMonthlyUsd: stgMonthly,
        totalEipCount: netSummary.totalEipCount || 0,
        unattachedEipCount: netSummary.unattachedEipCount || 0,
        totalAlbCount: netSummary.totalAlbCount || 0,
        idleOrNoTargetAlbCount: netSummary.idleOrNoTargetAlbCount || 0,
        totalNatGwCount: netSummary.totalNatGwCount || 0,
        idleOrRedundantNatGwCount: netSummary.idleOrRedundantNatGwCount || 0,
        agedSnapshotCount: (stgSummary.agedEbsSnapshotCount || 0) + (stgSummary.agedRdsSnapshotCount || 0),
        agedSnapshotTotalGb: (stgSummary.agedEbsSnapshotTotalGb || 0) + (stgSummary.agedRdsSnapshotTotalGb || 0),
        neverExpireLogGroupCount: stgSummary.neverExpireLogGroupCount || 0,
        s3NoLifecycleBucketCount: stgSummary.s3NoLifecycleBucketCount || 0
      },
      networkSummary: netSummary,
      storageLifecycleSummary: stgSummary,
      byCategory,
      findingDistribution: findingCounts,
      actionPlan: {
        phase1QuickWins: quickWins.slice(0, 12),
        phase2ArchModernization: archMigrations.slice(0, 12),
        phase3PerformanceStabilization: perfRisks.slice(0, 10)
      },
      items
    };
  }

  function exportReportCsv(state, krwRate = 1384.5) {
    if (!state || !state.items) return;
    const items = state.items;
    const rate = Number(krwRate) || 1384.5;
    const headers = [
      'Category', 'Service Label', 'Resource Name', 'Resource ID', 'Account ID', 'Region',
      'Environment', 'Owner', 'Finding', 'Current Config', 'Recommended Config',
      'Utilization Summary', 'Monthly Savings (USD)', 'Monthly Savings (KRW)',
      'Annual Savings (USD)', 'Annual Savings (KRW)', 'Savings (%)',
      'Migration Effort', 'Performance Risk', 'Compatibility / FinOps Warning', 'Action Guidance'
    ];
    const rows = [headers.join(',')];
    const escape = v => {
      let s = String(v ?? '');
      if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
      return '"' + s.replace(/"/g, '""') + '"';
    };
    for (const i of items) {
      const mUsd = Number(i.monthlySavingsUsd || 0);
      const aUsd = Number(i.annualSavingsUsd || 0);
      rows.push([
        escape(i.category), escape(i.serviceLabel), escape(i.name), escape(i.id),
        escape(i.accountId), escape(i.region || state.metadata?.region || ''),
        escape(i.environment), escape(i.owner), escape(i.finding),
        escape(i.currentConfig), escape(i.recommendedConfig), escape(i.utilizationSummary),
        mUsd.toFixed(2), Math.round(mUsd * rate),
        aUsd.toFixed(2), Math.round(aUsd * rate),
        i.savingsPercentage || 0,
        escape(i.migrationEffort), escape(i.performanceRisk),
        escape(i.compatibilityWarning || ''), escape(i.actionGuidance)
      ].join(','));
    }
    const csvContent = '\uFEFF' + rows.join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `AWS_Compute_Optimizer_Report_${(state.metadata?.accountId || 'export').replace(/[^a-zA-Z0-9_-]/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  async function exportReportXlsx(state, krwRate = 1384.5, fxSource = 'AWS Invoice 기준환율') {
    if (!state || !state.items || !window.ExcelJS) {
      return exportReportCsv(state, krwRate);
    }
    const meta = state.metadata || {};
    const kpis = state.kpis || {};
    const items = state.items || [];
    const byCat = state.byCategory || {};
    const ce = state.costExplorer || {};
    const rate = Number(krwRate) || 1384.5;
    const acctSafe = String(meta.accountId || 'export').replace(/[^a-zA-Z0-9_-]/g, '_');

    const wb = new window.ExcelJS.Workbook();
    wb.creator = 'AWS Compute Optimizer FinOps Studio';
    wb.created = new Date();

    const FONT = 'Malgun Gothic';
    const C = {
      navy: 'FF0F172A',
      slate: 'FF1E293B',
      blue: 'FF1D4ED8',
      blueSoft: 'FFEFF6FF',
      orange: 'FFEA580C',
      orangeSoft: 'FFFFF7ED',
      emerald: 'FF047857',
      emeraldSoft: 'FFECFDF5',
      amber: 'FF92400E',
      amberSoft: 'FFFEF3C7',
      rose: 'FFBE123C',
      roseSoft: 'FFFFF1F2',
      purple: 'FF6D28D9',
      purpleSoft: 'FFF5F3FF',
      zebra: 'FFF8FAFC',
      border: 'FFCBD5E1',
      muted: 'FF475569',
      white: 'FFFFFFFF',
      black: 'FF0F172A',
    };
    const thinBorder = {
      top: { style: 'thin', color: { argb: C.border } },
      left: { style: 'thin', color: { argb: C.border } },
      bottom: { style: 'thin', color: { argb: C.border } },
      right: { style: 'thin', color: { argb: C.border } },
    };
    const findingStyle = (finding, cat) => {
      const f = String(finding || '').trim().toUpperCase().replace(/[_-]/g, '');
      if (f === 'UNDERPROVISIONED') return { bg: C.roseSoft, fg: C.rose };
      if (f === 'OVERPROVISIONED') return { bg: C.blueSoft, fg: C.blue };
      if (f === 'NOTOPTIMIZED') return { bg: C.amberSoft, fg: C.amber };
      if (f === 'EXTENDEDSUPPORT') return { bg: C.purpleSoft, fg: C.purple };
      if (cat === 'Idle' || f === 'IDLE' || f === 'UNATTACHED') return { bg: C.orangeSoft, fg: C.orange };
      if (f === 'OPTIMIZED') return { bg: C.emeraldSoft, fg: C.emerald };
      return { bg: C.zebra, fg: C.slate };
    };
    const catLabelMap = {
      EC2: 'EC2 인스턴스', EBS: 'EBS 볼륨', RDS: 'RDS / Aurora',
      ECS: 'ECS (Fargate)', Lambda: 'Lambda 함수', Idle: '유휴 리소스',
      ExtendedSupport: 'Extended Support', Network: '네트워크 (EIP/ALB/NAT)',
      StorageLifecycle: '스토리지·로그 수명주기'
    };
    const cleanText = v => {
      const s = String(v ?? '');
      return s;
    };

    // ─── Sheet 1: Executive Summary ───
    const ws = wb.addWorksheet('1. 경영진 요약', {
      views: [{ showGridLines: false }],
      pageSetup: { orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0, paperSize: 9 }
    });
    ws.columns = [
      { width: 28 }, { width: 20 }, { width: 16 }, { width: 20 }, { width: 20 }, { width: 22 }
    ];

    ws.mergeCells('A1:F1');
    const tCell = ws.getCell('A1');
    tCell.value = 'AWS Compute Optimizer 비용 최적화 진단 리포트';
    tCell.font = { name: FONT, size: 18, bold: true, color: { argb: C.white } };
    tCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: C.navy } };
    tCell.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 };
    ws.getRow(1).height = 42;

    ws.mergeCells('A2:F2');
    const sCell = ws.getCell('A2');
    sCell.value = `계정: ${meta.accountId || '-'} (${meta.accountAlias || '-'})   |   리전: ${meta.region || '-'}   |   CO 상태: ${meta.computeOptimizerStatus || 'Active'}   |   기준일: ${String(meta.collectedAt || '').slice(0, 10)}   |   환율: 1 USD = ${rate.toLocaleString('ko-KR')}원 (${fxSource})`;
    sCell.font = { name: FONT, size: 9.5, color: { argb: 'FFE2E8F0' } };
    sCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: C.slate } };
    sCell.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 };
    ws.getRow(2).height = 24;
    ws.getRow(3).height = 10;

    // 4 Highlight KPI Cards across rows 4-6
    const mUsd = Number(kpis.totalMonthlySavingsUsd || 0);
    const aUsd = Number(kpis.totalAnnualSavingsUsd || 0);
    const qUsd = Number(kpis.quickWinMonthlySavingsUsd || 0);
    const kpiBlocks = [
      { range: ['A', 'B'], label: '예상 월간 총 절감액 (USD / KRW)', main: `$${mUsd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} /월`, sub: `약 ₩${Math.round(mUsd * rate).toLocaleString('ko-KR')} /월`, bg: C.orangeSoft, fg: C.orange },
      { range: ['C', 'C'], label: '예상 연간 절감액', main: `$${aUsd.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`, sub: `약 ₩${Math.round(aUsd * rate).toLocaleString('ko-KR')}`, bg: C.blueSoft, fg: C.blue },
      { range: ['D', 'D'], label: 'Quick Win (즉시 조치)', main: `$${qUsd.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })} /월`, sub: `연 ₩${Math.round(qUsd * 12 * rate).toLocaleString('ko-KR')}`, bg: C.emeraldSoft, fg: C.emerald },
      { range: ['E', 'F'], label: '최적화 대상 / 성능 위험', main: `${kpis.optimizableResourcesCount || 0}건 / 전체 ${kpis.totalResourcesAnalyzed || 0}건`, sub: `성능 병목(Underprovisioned): ${kpis.performanceRiskCount || 0}건`, bg: (kpis.performanceRiskCount || 0) > 0 ? C.roseSoft : C.zebra, fg: (kpis.performanceRiskCount || 0) > 0 ? C.rose : C.navy },
    ];
    ws.getRow(4).height = 20;
    ws.getRow(5).height = 28;
    ws.getRow(6).height = 20;
    for (const kb of kpiBlocks) {
      const [c1, c2] = kb.range;
      if (c1 !== c2) {
        ws.mergeCells(`${c1}4:${c2}4`);
        ws.mergeCells(`${c1}5:${c2}5`);
        ws.mergeCells(`${c1}6:${c2}6`);
      }
      const l = ws.getCell(`${c1}4`); l.value = kb.label;
      l.font = { name: FONT, size: 9, bold: true, color: { argb: C.muted } };
      l.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: kb.bg } };
      l.alignment = { horizontal: 'center', vertical: 'bottom' };
      const m = ws.getCell(`${c1}5`); m.value = kb.main;
      m.font = { name: FONT, size: 15, bold: true, color: { argb: kb.fg } };
      m.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: kb.bg } };
      m.alignment = { horizontal: 'center', vertical: 'middle' };
      const s = ws.getCell(`${c1}6`); s.value = kb.sub;
      s.font = { name: FONT, size: 9, color: { argb: C.slate } };
      s.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: kb.bg } };
      s.alignment = { horizontal: 'center', vertical: 'top' };
      const cols = c1 === c2 ? [c1] : [c1, c2];
      for (const col of cols) {
        ws.getCell(`${col}4`).border = { top: { style: 'medium', color: { argb: kb.fg } }, left: col === c1 ? thinBorder.left : undefined, right: col === c2 ? thinBorder.right : undefined };
        ws.getCell(`${col}5`).border = { left: col === c1 ? thinBorder.left : undefined, right: col === c2 ? thinBorder.right : undefined };
        ws.getCell(`${col}6`).border = { bottom: thinBorder.bottom, left: col === c1 ? thinBorder.left : undefined, right: col === c2 ? thinBorder.right : undefined };
      }
    }
    ws.getRow(7).height = 12;

    // Extended Diagnostics Table
    ws.mergeCells('A8:F8');
    const sec1 = ws.getCell('A8');
    sec1.value = '■ 핵심 FinOps 진단 지표 요약';
    sec1.font = { name: FONT, size: 11, bold: true, color: { argb: C.navy } };
    ws.getRow(8).height = 24;

    const kpiHdr = ['진단 항목', '수치 / 현황', '월간 영향 (USD)', '연간 영향 (KRW)', '비고', ''];
    ws.mergeCells('E9:F9');
    kpiHdr.slice(0, 5).forEach((h, i) => {
      const c = ws.getCell(9, i + 1);
      c.value = h;
      c.font = { name: FONT, size: 10, bold: true, color: { argb: C.white } };
      c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: C.slate } };
      c.alignment = { horizontal: 'center', vertical: 'middle' };
      c.border = thinBorder;
    });
    ws.getCell(9, 6).border = thinBorder;
    ws.getRow(9).height = 24;

    const extBill = Number(ce.lastMonthTotalUsd || 0);
    const finOpsRows = [
      ['Compute Optimizer 상태', meta.computeOptimizerStatus || 'Active', null, null, meta.computeOptimizerNote || '최근 14일 CloudWatch 지표 분석 기준'],
      ['최근 30일 총 청구액 (CE)', extBill > 0 ? `$${extBill.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '미연동', extBill > 0 ? extBill : null, extBill > 0 ? Math.round(extBill * rate) : null, ce.savingsVsBillPercentage ? `청구액 대비 약 ${ce.savingsVsBillPercentage}% 절감 가능` : 'Cost Explorer 기준'],
      ['EKS / RDS Extended Support', `${kpis.extendedSupportCount || 0}건`, Number(kpis.extendedSupportMonthlyUsd || 0), Math.round(Number(kpis.extendedSupportMonthlyUsd || 0) * 12 * rate), '표준 지원 종료 버전 추가 과금 (업그레이드 시 제거)'],
      ['네트워크 (EIP/ALB/NAT)', `EIP ${kpis.unattachedEipCount || 0}/${kpis.totalEipCount || 0} · ALB ${kpis.idleOrNoTargetAlbCount || 0}/${kpis.totalAlbCount || 0} · NAT ${kpis.idleOrRedundantNatGwCount || 0}/${kpis.totalNatGwCount || 0}`, null, null, '미사용 IPv4, 유휴 ALB, NAT GW & S3 Endpoint 점검'],
      ['스토리지·로그 수명주기', `스냅샷 ${kpis.agedSnapshotCount || 0}개(${kpis.agedSnapshotTotalGb || 0}GB) · 로그 ${kpis.neverExpireLogGroupCount || 0}개 · S3 ${kpis.s3NoLifecycleBucketCount || 0}개`, Number(kpis.storageLifecycleMonthlyUsd || 0), Math.round(Number(kpis.storageLifecycleMonthlyUsd || 0) * 12 * rate), '90일+ 백업 정리, CW Logs 보존주기, S3 Lifecycle'],
    ];
    finOpsRows.forEach((r, idx) => {
      const rn = 10 + idx;
      ws.mergeCells(`E${rn}:F${rn}`);
      ws.getRow(rn).height = 22;
      r.forEach((val, ci) => {
        const c = ws.getCell(rn, ci + 1);
        c.value = val ?? '-';
        c.font = { name: FONT, size: 9.5, bold: ci === 0, color: { argb: C.black } };
        c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: idx % 2 === 1 ? C.zebra : C.white } };
        c.border = thinBorder;
        c.alignment = { vertical: 'middle', horizontal: ci === 2 || ci === 3 ? 'right' : 'left', wrapText: true };
        if (ci === 2 && typeof val === 'number') c.numFmt = '"$"#,##0.00';
        if (ci === 3 && typeof val === 'number') c.numFmt = '"₩"#,##0';
      });
      ws.getCell(rn, 6).border = thinBorder;
    });

    // Category Breakdown Table with real Excel SUM formulas
    ws.getRow(15).height = 12;
    ws.mergeCells('A16:F16');
    const sec2 = ws.getCell('A16');
    sec2.value = '■ 카테고리별 예상 절감액 요약 (수식 자동 합산)';
    sec2.font = { name: FONT, size: 11, bold: true, color: { argb: C.navy } };
    ws.getRow(16).height = 24;

    ['카테고리', '점검 수량', '절감 대상', '월간 절감 (USD)', '연간 절감 (KRW)', '절감 비중 (%)'].forEach((h, i) => {
      const c = ws.getCell(17, i + 1);
      c.value = h;
      c.font = { name: FONT, size: 10, bold: true, color: { argb: C.white } };
      c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: C.navy } };
      c.alignment = { horizontal: 'center', vertical: 'middle' };
      c.border = thinBorder;
    });
    ws.getRow(17).height = 24;

    const catEntries = Object.entries(byCat);
    const catStartRow = 18;
    const catEndRow = Math.max(catStartRow, catStartRow + catEntries.length - 1);
    const totRow = catEndRow + 1;
    catEntries.forEach(([key, obj], idx) => {
      const rn = catStartRow + idx;
      const mVal = Number(obj.monthlySavingsUsd || 0);
      const aVal = Number(obj.annualSavingsUsd || 0);
      const rowVals = [
        catLabelMap[key] || key,
        Number(obj.count || 0),
        Number(obj.optimizableCount || 0),
        mVal,
        Math.round(aVal * rate),
        { formula: `IF($D$${totRow}=0,0,D${rn}/$D$${totRow})` }
      ];
      ws.getRow(rn).height = 22;
      rowVals.forEach((v, ci) => {
        const c = ws.getCell(rn, ci + 1);
        c.value = v;
        c.font = { name: FONT, size: 9.5, bold: ci === 0, color: { argb: C.black } };
        c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: idx % 2 === 1 ? C.zebra : C.white } };
        c.border = thinBorder;
        c.alignment = { vertical: 'middle', horizontal: ci === 0 ? 'left' : (ci <= 2 ? 'center' : 'right') };
        if (ci === 1 || ci === 2) c.numFmt = '#,##0';
        if (ci === 3) c.numFmt = '"$"#,##0.00';
        if (ci === 4) c.numFmt = '"₩"#,##0';
        if (ci === 5) c.numFmt = '0.0%';
      });
    });
    if (catEntries.length > 0) {
      ws.getRow(totRow).height = 24;
      const totVals = [
        '합계 (Total)',
        { formula: `SUM(B${catStartRow}:B${catEndRow})` },
        { formula: `SUM(C${catStartRow}:C${catEndRow})` },
        { formula: `SUM(D${catStartRow}:D${catEndRow})` },
        { formula: `SUM(E${catStartRow}:E${catEndRow})` },
        { formula: `SUM(F${catStartRow}:F${catEndRow})` },
      ];
      totVals.forEach((v, ci) => {
        const c = ws.getCell(totRow, ci + 1);
        c.value = v;
        c.font = { name: FONT, size: 10, bold: true, color: { argb: C.emerald } };
        c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: C.emeraldSoft } };
        c.border = thinBorder;
        c.alignment = { vertical: 'middle', horizontal: ci === 0 ? 'left' : (ci <= 2 ? 'center' : 'right') };
        if (ci === 1 || ci === 2) c.numFmt = '#,##0';
        if (ci === 3) c.numFmt = '"$"#,##0.00';
        if (ci === 4) c.numFmt = '"₩"#,##0';
        if (ci === 5) c.numFmt = '0.0%';
      });
    }

    // Helper for Detail Sheets
    const addDetailSheet = (sheetName, list) => {
      const ds = wb.addWorksheet(sheetName, {
        views: [{ state: 'frozen', ySplit: 1 }],
        pageSetup: { orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0, paperSize: 9 }
      });
      const hdrs = [
        '카테고리', '리소스명', '리소스 ID', '리전', '환경', '담당팀',
        '진단 상태', '현재 스펙', '권고 스펙', '사용률 / 근거',
        '난이도', '월 절감 (USD)', '연 절감 (KRW)', '절감률', '실행 가이드 및 주의사항'
      ];
      const widths = [15, 24, 24, 15, 13, 14, 16, 26, 28, 30, 11, 14, 16, 9, 48];
      ds.columns = widths.map(w => ({ width: w }));

      const hRow = ds.getRow(1);
      hRow.height = 28;
      hdrs.forEach((h, i) => {
        const c = hRow.getCell(i + 1);
        c.value = h;
        c.font = { name: FONT, size: 9.5, bold: true, color: { argb: C.white } };
        c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: C.navy } };
        c.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
        c.border = thinBorder;
      });
      ds.autoFilter = { from: { row: 1, column: 1 }, to: { row: Math.max(1, list.length + 1), column: hdrs.length } };

      list.forEach((item, idx) => {
        const mVal = Number(item.monthlySavingsUsd || 0);
        const aVal = Number(item.annualSavingsUsd || 0);
        const fNorm = String(item.finding || '').trim().toUpperCase().replace(/[_-]/g, '');
        const isOptSame = fNorm === 'OPTIMIZED' || (item.currentConfig === item.recommendedConfig && mVal <= 0 && fNorm !== 'UNDERPROVISIONED');
        const recStr = isOptSame
          ? '적정 유지 (변경 불필요)'
          : (item.recommendedConfig || '') + (item.alternativeConfig ? `\n(x86 대안: ${item.alternativeConfig})` : '');
        const guideStr = (item.actionGuidance || '') + (item.compatibilityWarning ? `\n${item.compatibilityWarning}` : '');

        const row = ds.getRow(idx + 2);
        const vals = [
          cleanText(item.category),
          cleanText(item.name),
          cleanText(item.id),
          cleanText(item.region || meta.region || '-'),
          cleanText(item.environment || '-'),
          cleanText(item.owner || '-'),
          cleanText(item.finding),
          cleanText(item.currentConfig),
          cleanText(recStr),
          cleanText(item.utilizationSummary),
          cleanText(item.migrationEffort),
          mVal,
          Math.round(aVal * rate),
          Number(item.savingsPercentage || 0) / 100,
          cleanText(guideStr),
        ];
        const fStyle = findingStyle(item.finding, item.category);
        const zebraBg = idx % 2 === 1 ? C.zebra : C.white;
        vals.forEach((v, ci) => {
          const c = row.getCell(ci + 1);
          c.value = v;
          c.border = thinBorder;
          c.font = { name: FONT, size: 9, color: { argb: C.black } };
          c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: zebraBg } };
          c.alignment = {
            vertical: 'middle',
            horizontal: ci === 6 || ci === 10 || ci === 3 || ci === 4 ? 'center' : (ci >= 11 && ci <= 13 ? 'right' : 'left'),
            wrapText: true
          };
          if (ci === 6) {
            c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: fStyle.bg } };
            c.font = { name: FONT, size: 9, bold: true, color: { argb: fStyle.fg } };
          }
          if (ci === 11) {
            c.numFmt = '"$"#,##0.00';
            if (mVal > 0) c.font = { name: FONT, size: 9, bold: true, color: { argb: C.orange } };
          }
          if (ci === 12) {
            c.numFmt = '"₩"#,##0';
            if (mVal > 0) c.font = { name: FONT, size: 9, bold: true, color: { argb: C.emerald } };
          }
          if (ci === 13) c.numFmt = '0.0%';
        });
        const maxLines = Math.max(
          1,
          Math.ceil(String(guideStr).length / 46),
          Math.ceil(String(recStr).length / 26),
          String(guideStr).split('\n').length
        );
        row.height = Math.min(90, Math.max(24, maxLines * 14 + 6));
      });
    };

    addDetailSheet('2. 전체 권고 명세', items);
    addDetailSheet('3. EC2 · EBS', items.filter(i => i.category === 'EC2' || i.category === 'EBS'));
    addDetailSheet('4. RDS · ECS · Lambda', items.filter(i => i.category === 'RDS' || i.category === 'ECS' || i.category === 'Lambda'));
    addDetailSheet('5. 유휴 리소스', items.filter(i => i.category === 'Idle'));
    addDetailSheet('6. 확장지원·네트워크·스토리지', items.filter(i => ['ExtendedSupport', 'Network', 'StorageLifecycle'].includes(i.category)));

    const buf = await wb.xlsx.writeBuffer();
    const blob = new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `AWS_Compute_Optimizer_Report_${acctSafe}.xlsx`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function buildExecutiveReportHtml(state, krwRate = 1384.5, fxSource = 'AWS Invoice 기준환율', forWord = false) {
    const meta = (state && state.metadata) || {};
    const kpis = (state && state.kpis) || {};
    const items = (state && state.items) || [];
    const byCat = (state && state.byCategory) || {};
    const actionPlan = (state && state.actionPlan) || {};
    const ce = (state && state.costExplorer) || {};
    const rate = Number(krwRate) || 1384.5;
    const fmtUsd = v => '$' + Number(v || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const fmtKrw = v => '₩' + Math.round(Number(v || 0) * rate).toLocaleString('ko-KR');

    const monthlyUsd = Number(kpis.totalMonthlySavingsUsd || 0);
    const annualUsd = Number(kpis.totalAnnualSavingsUsd || 0);
    const quickUsd = Number(kpis.quickWinMonthlySavingsUsd || 0);
    const coStatus = meta.computeOptimizerStatus || 'Active';
    const collectedStr = String(meta.collectedAt || '').slice(0, 19).replace('T', ' ') || new Date().toISOString().slice(0, 19).replace('T', ' ');
    const billUsd = Number(ce.lastMonthTotalUsd || 0);
    const billPct = ce.savingsVsBillPercentage;

    const catLabelMap = {
      EC2: 'EC2 인스턴스', EBS: 'EBS 볼륨', RDS: 'RDS / Aurora',
      ECS: 'ECS Fargate', Lambda: 'Lambda', Idle: '유휴 리소스',
      ExtendedSupport: 'Extended Support', Network: '네트워크 (EIP/ALB/NAT)',
      StorageLifecycle: '스토리지·로그 수명주기'
    };

    const findingMeta = (item) => {
      const fNorm = String(item.finding || '').trim().toUpperCase().replace(/[_-]/g, '');
      const isOptSame = fNorm === 'OPTIMIZED' || (
        item.currentConfig === item.recommendedConfig && Number(item.monthlySavingsUsd || 0) <= 0 && fNorm !== 'UNDERPROVISIONED'
      );
      if (fNorm === 'UNDERPROVISIONED') return { bg: '#fff1f2', fg: '#be123c', bd: '#fecdd3', label: 'Underprovisioned', isOptSame: false };
      if (fNorm === 'OVERPROVISIONED') return { bg: '#eff6ff', fg: '#1d4ed8', bd: '#bfdbfe', label: 'Overprovisioned', isOptSame: false };
      if (fNorm === 'NOTOPTIMIZED') return { bg: '#fef3c7', fg: '#92400e', bd: '#fcd34d', label: 'NotOptimized', isOptSame: false };
      if (fNorm === 'EXTENDEDSUPPORT') return { bg: '#f5f3ff', fg: '#6d28d9', bd: '#ddd6fe', label: 'Extended Support', isOptSame: false };
      if (item.category === 'Idle' || fNorm === 'IDLE' || fNorm === 'UNATTACHED') return { bg: '#fff7ed', fg: '#c2410c', bd: '#fed7aa', label: `${escapeHtml(item.finding)} (유휴)`, isOptSame: false };
      if (isOptSame) return { bg: '#ecfdf5', fg: '#047857', bd: '#a7f3d0', label: 'Optimized (적정)', isOptSame: true };
      return { bg: '#f1f5f9', fg: '#334155', bd: '#cbd5e1', label: escapeHtml(item.finding), isOptSame: false };
    };

    // Category chart & table
    const catEntries = Object.entries(byCat).sort((a, b) => Number(b[1].monthlySavingsUsd || 0) - Number(a[1].monthlySavingsUsd || 0));
    const maxCatUsd = Math.max(1, ...catEntries.map(([, c]) => Number(c.monthlySavingsUsd || 0)));
    const totalCatUsd = catEntries.reduce((s, [, c]) => s + Number(c.monthlySavingsUsd || 0), 0);

    const catBarColors = ['#2563eb', '#ea580c', '#059669', '#7c3aed', '#0891b2', '#d97706', '#dc2626', '#475569', '#64748b'];
    const svgRows = catEntries.map(([k, c], idx) => {
      const mVal = Number(c.monthlySavingsUsd || 0);
      const y = 16 + idx * 30;
      const barW = Math.max(mVal > 0 ? 4 : 0, Math.round((mVal / maxCatUsd) * 320));
      const color = catBarColors[idx % catBarColors.length];
      const pct = totalCatUsd > 0 ? ((mVal / totalCatUsd) * 100).toFixed(1) : '0.0';
      return `
        <text x="0" y="${y + 13}" font-size="11.5" font-weight="600" fill="#1e293b">${escapeHtml(catLabelMap[k] || k)} (${c.optimizableCount}/${c.count})</text>
        <rect x="190" y="${y + 2}" width="320" height="14" rx="7" fill="#e2e8f0" />
        <rect x="190" y="${y + 2}" width="${barW}" height="14" rx="7" fill="${color}" />
        <text x="520" y="${y + 13}" font-size="11.5" font-weight="700" fill="#0f172a">${fmtUsd(mVal)}/월 (${pct}%)</text>`;
    }).join('');
    const svgHeight = Math.max(60, 28 + catEntries.length * 30);
    const catSvgHtml = forWord
      ? ''
      : `<svg viewBox="0 0 680 ${svgHeight}" width="100%" style="max-width:100%; height:auto; display:block;" xmlns="http://www.w3.org/2000/svg">${svgRows}</svg>`;

    const catTableRows = catEntries.map(([k, c], idx) => {
      const mVal = Number(c.monthlySavingsUsd || 0);
      const pctNum = Math.round((mVal / maxCatUsd) * 100);
      const share = totalCatUsd > 0 ? ((mVal / totalCatUsd) * 100).toFixed(1) : '0.0';
      const col = catBarColors[idx % catBarColors.length];
      return `
        <tr style="background:${idx % 2 === 1 ? '#f8fafc' : '#ffffff'};">
          <td style="padding:7px 10px; border-bottom:1px solid #e2e8f0; font-weight:700; color:#0f172a;">${escapeHtml(catLabelMap[k] || k)}</td>
          <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:center;">${c.optimizableCount} / ${c.count}</td>
          <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0;">
            <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
              <tr>
                <td width="${Math.max(pctNum, mVal > 0 ? 4 : 0)}%" style="background:${col}; height:8px; font-size:1px; line-height:8px;">&nbsp;</td>
                <td width="${100 - Math.max(pctNum, mVal > 0 ? 4 : 0)}%" style="background:#e2e8f0; height:8px; font-size:1px; line-height:8px;">&nbsp;</td>
              </tr>
            </table>
          </td>
          <td style="padding:7px 10px; border-bottom:1px solid #e2e8f0; text-align:right; font-weight:700; color:#0f172a; white-space:nowrap;">${fmtUsd(mVal)}</td>
          <td style="padding:7px 10px; border-bottom:1px solid #e2e8f0; text-align:right; color:#047857; font-weight:600; white-space:nowrap;">${fmtKrw(c.annualSavingsUsd)}</td>
          <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:right; color:#475569;">${share}%</td>
        </tr>`;
    }).join('');

    // Top 5 Quick Wins
    const topQuickWins = (actionPlan.phase1QuickWins && actionPlan.phase1QuickWins.length > 0
      ? actionPlan.phase1QuickWins
      : [...items].filter(i => Number(i.monthlySavingsUsd || 0) > 0).sort((a, b) => Number(b.monthlySavingsUsd || 0) - Number(a.monthlySavingsUsd || 0))
    ).slice(0, 5);
    const quickWinRows = topQuickWins.map((it, idx) => `
      <tr style="background:${idx % 2 === 1 ? '#f8fafc' : '#ffffff'};">
        <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:center; font-weight:800; color:#1d4ed8;">${idx + 1}</td>
        <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0;"><strong>${escapeHtml(it.name)}</strong><br/><span style="font-size:10px; color:#64748b;">${escapeHtml(it.category)} · ${escapeHtml(it.id)}</span></td>
        <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; font-size:11px; color:#334155;">${escapeHtml(it.currentConfig)} → <strong style="color:#ea580c;">${escapeHtml(it.recommendedConfig)}</strong></td>
        <td style="padding:7px 8px; border-bottom:1px solid #e2e8f0; text-align:right; font-weight:800; color:#ea580c; white-space:nowrap;">${fmtUsd(it.monthlySavingsUsd)}/월<br/><span style="font-size:10px; color:#475569; font-weight:600;">연 ${fmtKrw(it.annualSavingsUsd)}</span></td>
      </tr>`).join('');

    // 3-Phase Roadmap counts
    const p1List = actionPlan.phase1QuickWins || [];
    const p2List = actionPlan.phase2ArchModernization || [];
    const p3List = actionPlan.phase3PerformanceStabilization || [];
    const sumMonthly = arr => arr.reduce((s, x) => s + Number(x.monthlySavingsUsd || 0), 0);

    // Unique Architecture / FinOps Warnings
    const warnSet = new Set();
    const warnItems = [];
    for (const it of items) {
      if (it.compatibilityWarning && !warnSet.has(it.compatibilityWarning)) {
        warnSet.add(it.compatibilityWarning);
        warnItems.push({ cat: it.category, name: it.name, msg: it.compatibilityWarning });
      }
    }
    const warnSectionHtml = warnItems.length > 0 ? `
      <div style="margin-top:16px; border:1px solid #fcd34d; background:#fffbeb; border-left:5px solid #d97706; border-radius:6px; padding:12px 16px;">
        <div style="font-size:12.5px; font-weight:800; color:#92400e; margin-bottom:6px;">⚠️ 주요 아키텍처 / 운영 사전 확인 사항 (${warnItems.length}건)</div>
        ${warnItems.slice(0, 6).map(w => `<div style="font-size:11px; color:#78350f; margin-bottom:4px; line-height:1.45;">• <strong>[${escapeHtml(w.cat)} · ${escapeHtml(w.name)}]</strong> ${escapeHtml(w.msg)}</div>`).join('')}
      </div>` : '';

    // Detailed Table Rows
    let rowsHtml = '';
    items.forEach((item, idx) => {
      const fm = findingMeta(item);
      const mVal = Number(item.monthlySavingsUsd || 0);
      const details = Array.isArray(item.detailItems) ? item.detailItems : [];
      const specHtml = fm.isOptSame
        ? `<div style="margin-top:3px;"><span style="display:inline-block; background:#d1fae5; color:#065f46; border:1px solid #6ee7b7; font-size:9.5px; font-weight:700; padding:1px 6px; border-radius:4px;">적정 유지</span> <span style="color:#059669; font-weight:700; font-size:11px;">스펙 변경 불필요</span></div>`
        : `<div style="margin-top:3px;"><span style="display:inline-block; background:#dc2626; color:#fff; font-size:9.5px; font-weight:700; padding:1px 5px; border-radius:3px;">권고</span> <span style="color:#ea580c; font-weight:800; font-size:11px;">${escapeHtml(item.recommendedConfig)}</span></div>`;
      const warnInline = item.compatibilityWarning
        ? `<div style="margin-top:4px; padding:3px 6px; border-radius:3px; background:#fef3c7; border:1px solid #fcd34d; color:#92400e; font-size:9.5px; line-height:1.35;">${escapeHtml(item.compatibilityWarning)}</div>`
        : '';
      const detailInline = details.length > 0
        ? `<div style="margin-top:3px; font-size:9.5px; color:#475569;">📋 대상 상위 ${details.length}건: ${escapeHtml(details.slice(0, 3).join(', '))}${details.length > 3 ? ` 외 ${details.length - 3}건` : ''}</div>`
        : '';
      const savHtml = mVal <= 0
        ? '<span style="color:#94a3b8;">-</span>'
        : `<div style="font-weight:800; font-size:12.5px; color:#ea580c;">${fmtUsd(mVal)}<span style="font-size:10px; color:#64748b; font-weight:400;">/월</span></div>
           <div style="font-size:10px; color:#047857; font-weight:700;">연 ${fmtKrw(item.annualSavingsUsd)}</div>
           <div style="font-size:9.5px; color:#c2410c; font-weight:700;">(-${item.savingsPercentage}%)</div>`;
      rowsHtml += `
        <tr style="background:${idx % 2 === 1 ? '#f8fafc' : '#ffffff'}; page-break-inside:avoid; break-inside:avoid;">
          <td style="padding:8px 8px; border-bottom:1px solid #e2e8f0; font-weight:700; color:#0f172a; font-size:10.5px;">${escapeHtml(item.category)}</td>
          <td style="padding:8px 8px; border-bottom:1px solid #e2e8f0;">
            <div style="font-weight:700; color:#0f172a; font-size:11px;">${escapeHtml(item.name)}</div>
            <div style="font-size:9.5px; color:#64748b; font-family:Consolas, monospace;">${escapeHtml(item.id)}</div>
            <div style="font-size:9.5px; color:#475569; margin-top:2px;">${escapeHtml(item.region || meta.region || '-')} · Env: ${escapeHtml(item.environment)} · Owner: ${escapeHtml(item.owner)}</div>
          </td>
          <td style="padding:8px 6px; border-bottom:1px solid #e2e8f0; text-align:center; white-space:nowrap;">
            <span style="display:inline-block; padding:2px 8px; border-radius:99px; font-size:9.5px; font-weight:700; background:${fm.bg}; color:${fm.fg}; border:1px solid ${fm.bd};">${fm.label}</span>
          </td>
          <td style="padding:8px 8px; border-bottom:1px solid #e2e8f0;">
            <div style="color:#475569; font-size:10.5px;">현재: <span style="font-family:Consolas, monospace;">${escapeHtml(item.currentConfig)}</span></div>
            ${specHtml}
            ${warnInline}
          </td>
          <td style="padding:8px 8px; border-bottom:1px solid #e2e8f0; font-size:10.5px; color:#334155;">
            <div>${escapeHtml(item.utilizationSummary)}</div>
            <div style="font-size:10px; color:#475569; margin-top:2px;">→ ${escapeHtml(item.actionGuidance || '')}</div>
            ${detailInline}
          </td>
          <td style="padding:8px 8px; border-bottom:1px solid #e2e8f0; text-align:right; white-space:nowrap;">${savHtml}</td>
        </tr>`;
    });

    const coBanner = coStatus.toLowerCase() !== 'active' ? `
      <div style="margin:14px 0; padding:10px 14px; border-radius:6px; background:#fffbeb; border:1px solid #f59e0b; color:#92400e; font-size:11.5px;">
        <strong>⚠️ Compute Optimizer 미가입(${escapeHtml(coStatus)}) 안내:</strong> Extended Support, 네트워크, 스토리지·로그 점검 결과는 정상 수집되었습니다. AWS 콘솔에서 Compute Optimizer 무료 Opt-In 후 14일 뒤 재진단하면 EC2/EBS/RDS/ECS/Lambda 권고가 추가됩니다.
      </div>` : '';

    const topBar = forWord ? '' : `
      <div class="no-print">
        <div><strong>AWS Compute Optimizer 경영진 보고서 미리보기</strong> — 인쇄(Ctrl+P) → <em>PDF로 저장</em>(용지: A4 가로, 배경 그래픽 체크)을 권장합니다.</div>
        <button class="btn-print" onclick="window.print()">🖨️ PDF 저장 / 인쇄</button>
      </div>`;

    const coverBlock = forWord ? `
      <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse; margin-bottom:24px;">
        <tr>
          <td style="background:#0f172a; padding:36px 32px; color:#ffffff; border-bottom:6px solid #2563eb;">
            <div style="font-size:11px; letter-spacing:2px; color:#93c5fd; font-weight:700; margin-bottom:12px;">AWS WELL-ARCHITECTED COST OPTIMIZATION ASSESSMENT</div>
            <div style="font-size:28px; font-weight:800; line-height:1.25; margin-bottom:10px;">AWS Compute Optimizer<br/>비용 최적화 진단 보고서</div>
            <div style="font-size:13px; color:#cbd5e1;">인프라 라이트사이징 · 유휴 자원 정리 · Extended Support · 네트워크 &amp; 스토리지 FinOps 종합 진단</div>
          </td>
        </tr>
      </table>
      <table width="100%" cellpadding="10" cellspacing="0" style="border-collapse:collapse; border:1px solid #cbd5e1; margin-bottom:28px; font-size:12px;">
        <tr style="background:#f8fafc;"><td width="28%" style="font-weight:700; color:#475569; border-bottom:1px solid #e2e8f0;">진단 대상 계정</td><td style="border-bottom:1px solid #e2e8f0; font-weight:700; color:#0f172a;">${escapeHtml(meta.accountId || '-')} (${escapeHtml(meta.accountAlias || '-')})</td></tr>
        <tr><td style="font-weight:700; color:#475569; border-bottom:1px solid #e2e8f0;">대상 리전 / 분석 기간</td><td style="border-bottom:1px solid #e2e8f0;">${escapeHtml(meta.region || '-')} (최근 ${meta.lookBackPeriodInDays || 14}일 CloudWatch 지표)</td></tr>
        <tr style="background:#f8fafc;"><td style="font-weight:700; color:#475569; border-bottom:1px solid #e2e8f0;">Compute Optimizer 상태</td><td style="border-bottom:1px solid #e2e8f0;">${escapeHtml(coStatus)}</td></tr>
        <tr><td style="font-weight:700; color:#475569; border-bottom:1px solid #e2e8f0;">적용 환율</td><td style="border-bottom:1px solid #e2e8f0;">1 USD = ₩${rate.toLocaleString('ko-KR')} (${escapeHtml(fxSource)})</td></tr>
        <tr style="background:#f8fafc;"><td style="font-weight:700; color:#475569;">보고서 기준 일시</td><td>${escapeHtml(collectedStr)} UTC</td></tr>
      </table>
      <table width="100%" cellpadding="14" cellspacing="0" style="border-collapse:collapse; background:#fff7ed; border:1px solid #fed7aa; border-left:5px solid #ea580c; margin-bottom:20px;">
        <tr>
          <td>
            <div style="font-size:11px; color:#9a3412; font-weight:700;">핵심 진단 결과 요약</div>
            <div style="font-size:18px; font-weight:800; color:#ea580c; margin-top:4px;">월 ${fmtUsd(monthlyUsd)} (${fmtKrw(monthlyUsd)}) &nbsp;/&nbsp; 연 ${fmtUsd(annualUsd)} (${fmtKrw(annualUsd)}) 절감 가능</div>
            <div style="font-size:11.5px; color:#475569; margin-top:4px;">전체 분석 리소스 ${kpis.totalResourcesAnalyzed || 0}건 중 최적화 대상 ${kpis.optimizableResourcesCount || 0}건 · 성능 병목 위험 ${kpis.performanceRiskCount || 0}건</div>
          </td>
        </tr>
      </table>
      <div style="font-size:10.5px; color:#64748b; margin-top:80px; border-top:1px solid #cbd5e1; padding-top:10px;">본 보고서는 AWS Read-Only API 기반의 추정 절감액을 포함하며, 운영 반영 전 스테이징 환경에서의 호환성·성능 검증을 권장합니다.</div>
      <div style="page-break-after:always; break-after:page;"></div>` : `
      <div style="background:linear-gradient(135deg,#0f172a 0%,#1e293b 65%,#1d4ed8 100%); color:#fff; border-radius:10px; padding:22px 26px; margin-bottom:18px; display:flex; justify-content:space-between; align-items:flex-end; gap:20px;">
        <div>
          <div style="font-size:10.5px; letter-spacing:1.4px; color:#93c5fd; font-weight:700; margin-bottom:6px;">AWS WELL-ARCHITECTED COST OPTIMIZATION REPORT</div>
          <h1 style="margin:0; font-size:24px; font-weight:800; letter-spacing:-0.3px;">AWS Compute Optimizer 비용 최적화 진단 리포트</h1>
          <div style="margin-top:6px; font-size:12px; color:#cbd5e1;">인프라 라이트사이징 · 유휴 자원 · Extended Support · 네트워크 &amp; 스토리지 FinOps 종합</div>
        </div>
        <div style="text-align:right; font-size:11px; color:#e2e8f0; line-height:1.65; white-space:nowrap;">
          <div><strong>Account:</strong> ${escapeHtml(meta.accountId || '-')} (${escapeHtml(meta.accountAlias || '-')})</div>
          <div><strong>Region:</strong> ${escapeHtml(meta.region || '-')} &nbsp;|&nbsp; <strong>CO:</strong> ${escapeHtml(coStatus)}</div>
          <div><strong>환율:</strong> ₩${rate.toLocaleString('ko-KR')}/USD (${escapeHtml(fxSource)})</div>
          <div><strong>진단일:</strong> ${escapeHtml(collectedStr)} UTC</div>
        </div>
      </div>`;

    return `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" lang="ko">
<head>
<meta charset="UTF-8">
<title>AWS Compute Optimizer 비용 최적화 리포트 - ${escapeHtml(meta.accountId || 'AWS')}</title>
<style>
  @page { size: A4 landscape; margin: 12mm 13mm; }
  * { box-sizing: border-box; }
  body { font-family: 'Pretendard', 'Malgun Gothic', -apple-system, BlinkMacSystemFont, sans-serif; color: #0f172a; margin: 0; padding: 24px 28px; background: #ffffff; line-height: 1.45; }
  .no-print { margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center; background: #0f172a; color: #fff; padding: 11px 18px; border-radius: 8px; font-size: 12.5px; }
  .btn-print { background: #2563eb; color: #fff; border: none; padding: 7px 15px; border-radius: 6px; font-weight: 700; cursor: pointer; font-size: 12px; }
  h2.sec { font-size: 14.5px; font-weight: 800; color: #0f172a; margin: 20px 0 8px 0; padding-left: 10px; border-left: 4px solid #2563eb; }
  table.data { width: 100%; border-collapse: collapse; margin-top: 6px; }
  table.data thead { display: table-header-group; }
  table.data th { background: #0f172a; color: #ffffff; text-align: left; padding: 8px 8px; font-size: 10.5px; font-weight: 700; }
  .page-break { page-break-before: always; break-before: page; }
  @media print {
    .no-print { display: none !important; }
    body { padding: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  }
</style>
</head>
<body>
  ${topBar}
  ${coverBlock}
  ${coBanner}

  <h2 class="sec" style="margin-top:0;">1. 경영진 핵심 요약 (Executive Summary)</h2>
  <table width="100%" cellpadding="0" cellspacing="8" style="border-collapse:separate; margin:0 -8px 8px -8px;">
    <tr>
      <td width="25%" style="border:1px solid #fed7aa; border-top:4px solid #ea580c; border-radius:6px; padding:12px 14px; background:#fff7ed; vertical-align:top;">
        <div style="font-size:10.5px; color:#9a3412; font-weight:700;">예상 월간 총 절감액</div>
        <div style="font-size:21px; font-weight:800; color:#ea580c; margin-top:4px;">${fmtUsd(monthlyUsd)}</div>
        <div style="font-size:11.5px; font-weight:700; color:#0f172a; margin-top:2px;">월 약 ${fmtKrw(monthlyUsd)}</div>
        ${billUsd > 0 && billPct != null ? `<div style="font-size:10px; color:#c2410c; font-weight:700; margin-top:3px;">최근 30일 청구액($${Math.round(billUsd).toLocaleString()}) 대비 -${billPct}%</div>` : ''}
      </td>
      <td width="25%" style="border:1px solid #bfdbfe; border-top:4px solid #2563eb; border-radius:6px; padding:12px 14px; background:#eff6ff; vertical-align:top;">
        <div style="font-size:10.5px; color:#1e40af; font-weight:700;">예상 연간 총 절감액 (12개월)</div>
        <div style="font-size:21px; font-weight:800; color:#1d4ed8; margin-top:4px;">${fmtUsd(annualUsd)}</div>
        <div style="font-size:11.5px; font-weight:700; color:#0f172a; margin-top:2px;">연 약 ${fmtKrw(annualUsd)}</div>
      </td>
      <td width="25%" style="border:1px solid #a7f3d0; border-top:4px solid #059669; border-radius:6px; padding:12px 14px; background:#ecfdf5; vertical-align:top;">
        <div style="font-size:10.5px; color:#065f46; font-weight:700;">Quick Win (즉시 조치)</div>
        <div style="font-size:21px; font-weight:800; color:#047857; margin-top:4px;">${fmtUsd(quickUsd)}<span style="font-size:12px; font-weight:600;">/월</span></div>
        <div style="font-size:11px; color:#065f46; margin-top:2px;">난이도 Low 이하 · 연 ${fmtKrw(quickUsd * 12)}</div>
      </td>
      <td width="25%" style="border:1px solid #cbd5e1; border-top:4px solid #0f172a; border-radius:6px; padding:12px 14px; background:#f8fafc; vertical-align:top;">
        <div style="font-size:10.5px; color:#475569; font-weight:700;">최적화 대상 / 성능 위험</div>
        <div style="font-size:21px; font-weight:800; color:#0f172a; margin-top:4px;">${kpis.optimizableResourcesCount || 0}건 <span style="font-size:13px; color:#dc2626;">(위험 ${kpis.performanceRiskCount || 0})</span></div>
        <div style="font-size:11px; color:#475569; margin-top:2px;">전체 ${kpis.totalResourcesAnalyzed || 0}개 리소스 분석 완료</div>
      </td>
    </tr>
  </table>

  <table width="100%" cellpadding="8" cellspacing="0" style="border-collapse:collapse; border:1px solid #e2e8f0; background:#f8fafc; font-size:11px; margin-bottom:14px;">
    <tr>
      <td width="33%" style="border-right:1px solid #e2e8f0;"><strong>⏳ Extended Support:</strong> ${kpis.extendedSupportCount || 0}건 (${fmtUsd(kpis.extendedSupportMonthlyUsd || 0)}/월)</td>
      <td width="34%" style="border-right:1px solid #e2e8f0;"><strong>🌐 네트워크 점검:</strong> 미사용 EIP ${kpis.unattachedEipCount || 0}/${kpis.totalEipCount || 0} · 유휴 ALB ${kpis.idleOrNoTargetAlbCount || 0}/${kpis.totalAlbCount || 0} · NAT ${kpis.idleOrRedundantNatGwCount || 0}/${kpis.totalNatGwCount || 0}</td>
      <td width="33%"><strong>🗄️ 스토리지·로그:</strong> 90일+ 스냅샷 ${kpis.agedSnapshotCount || 0}개(${kpis.agedSnapshotTotalGb || 0}GB) · 로그 ${kpis.neverExpireLogGroupCount || 0}개 · S3 ${kpis.s3NoLifecycleBucketCount || 0}개</td>
    </tr>
  </table>

  <h2 class="sec">2. 서비스 카테고리별 절감 기회 분석</h2>
  ${catSvgHtml ? `<div style="border:1px solid #e2e8f0; border-radius:6px; padding:12px 16px; background:#f8fafc; margin-bottom:10px;">${catSvgHtml}</div>` : ''}
  <table class="data">
    <thead>
      <tr>
        <th width="22%">카테고리</th>
        <th width="10%" style="text-align:center;">대상 / 전체</th>
        <th width="26%">절감 규모 비교</th>
        <th width="14%" style="text-align:right;">월간 절감 (USD)</th>
        <th width="18%" style="text-align:right;">연간 절감 (KRW)</th>
        <th width="10%" style="text-align:right;">비중</th>
      </tr>
    </thead>
    <tbody>${catTableRows}</tbody>
  </table>

  <div class="page-break"></div>

  <h2 class="sec" style="margin-top:0;">3. 단계별 실행 로드맵 (3-Phase Action Plan)</h2>
  <table width="100%" cellpadding="0" cellspacing="8" style="border-collapse:separate; margin:0 -8px 12px -8px;">
    <tr>
      <td width="33%" style="border:1px solid #a7f3d0; border-left:5px solid #059669; background:#ecfdf5; border-radius:6px; padding:12px; vertical-align:top;">
        <div style="font-size:11px; font-weight:800; color:#065f46;">PHASE 1 · 즉시 실행 (Quick Wins)</div>
        <div style="font-size:16px; font-weight:800; color:#047857; margin:4px 0;">${p1List.length}건 · ${fmtUsd(sumMonthly(p1List))}/월</div>
        <div style="font-size:10.5px; color:#334155;">유휴 자원 정리, gp2→gp3 전환, 저위험 리사이징, 로그·S3 수명주기 정책 적용</div>
      </td>
      <td width="33%" style="border:1px solid #bfdbfe; border-left:5px solid #2563eb; background:#eff6ff; border-radius:6px; padding:12px; vertical-align:top;">
        <div style="font-size:11px; font-weight:800; color:#1e40af;">PHASE 2 · 아키텍처 현대화</div>
        <div style="font-size:16px; font-weight:800; color:#1d4ed8; margin:4px 0;">${p2List.length}건 · ${fmtUsd(sumMonthly(p2List))}/월</div>
        <div style="font-size:10.5px; color:#334155;">Graviton(ARM64) 전환, 버전 업그레이드(Extended Support 해소), RI/SP 재검토</div>
      </td>
      <td width="34%" style="border:1px solid #fecdd3; border-left:5px solid #dc2626; background:#fff1f2; border-radius:6px; padding:12px; vertical-align:top;">
        <div style="font-size:11px; font-weight:800; color:#9f1239;">PHASE 3 · 성능 위험 해소</div>
        <div style="font-size:16px; font-weight:800; color:#be123c; margin:4px 0;">${p3List.length}건 · 안정성 우선</div>
        <div style="font-size:10.5px; color:#334155;">Underprovisioned 리소스 스케일업 및 IOPS/Throughput 병목 해소</div>
      </td>
    </tr>
  </table>

  ${topQuickWins.length > 0 ? `
  <h2 class="sec">4. 우선 추진 Top ${topQuickWins.length} 절감 과제</h2>
  <table class="data">
    <thead>
      <tr>
        <th width="6%" style="text-align:center;">순위</th>
        <th width="28%">리소스명 / 식별자</th>
        <th width="46%">변경 권고 요약</th>
        <th width="20%" style="text-align:right;">예상 절감액</th>
      </tr>
    </thead>
    <tbody>${quickWinRows}</tbody>
  </table>` : ''}

  ${warnSectionHtml}

  <div class="page-break"></div>

  <h2 class="sec" style="margin-top:0;">5. 리소스별 상세 최적화 권고 명세 (총 ${items.length}건)</h2>
  <table class="data">
    <thead>
      <tr>
        <th width="10%">유형</th>
        <th width="20%">리소스명 / 식별자</th>
        <th width="12%" style="text-align:center;">진단 상태</th>
        <th width="24%">스펙 변경 권고 및 주의사항</th>
        <th width="22%">사용률 근거 및 실행 가이드</th>
        <th width="12%" style="text-align:right;">월 절감액</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>

  <div style="margin-top:18px; padding-top:10px; border-top:1px solid #cbd5e1; font-size:10px; color:#64748b; display:flex; justify-content:space-between;">
    <span>AWS Compute Optimizer FinOps Studio · Well-Architected Cost Optimization Pillar 기반</span>
    <span>환율: 1 USD = ₩${rate.toLocaleString('ko-KR')} (${escapeHtml(fxSource)}) · 추정치 기준(적용 전 스테이징 검증 권장)</span>
  </div>
</body>
</html>`;
  }

  function exportReportHtml(state, krwRate = 1384.5, fxSource = 'AWS Invoice 기준환율') {
    const html = buildExecutiveReportHtml(state, krwRate, fxSource, false);
    const win = window.open('', '_blank');
    if (win) {
      win.document.open();
      win.document.write(html);
      win.document.close();
    } else {
      const blob = new Blob([html], { type: 'text/html;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `AWS_Compute_Optimizer_Report_${(state.metadata?.accountId || 'export').replace(/[^a-zA-Z0-9_-]/g, '_')}.html`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  }

  function exportReportDoc(state, krwRate = 1384.5, fxSource = 'AWS Invoice 기준환율') {
    const html = '\uFEFF' + buildExecutiveReportHtml(state, krwRate, fxSource, true);
    const blob = new Blob([html], { type: 'application/msword;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `AWS_Compute_Optimizer_Executive_Report_${(state.metadata?.accountId || 'export').replace(/[^a-zA-Z0-9_-]/g, '_')}.doc`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  window.normalizeDataset = normalizeDataset;
  window.mergeRawSnapshots = mergeRawSnapshots;
  window.exportReportCsv = exportReportCsv;
  window.exportReportXlsx = exportReportXlsx;
  window.exportReportHtml = exportReportHtml;
  window.exportReportDoc = exportReportDoc;

})(typeof window !== 'undefined' ? window : global);
