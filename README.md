# ☁️ AWS Compute Optimizer FinOps Studio

> **AWS 6대 리소스 머신러닝 라이트사이징 & 심층 FinOps 감사(Extended Support · 네트워크 · 스토리지) 통합 분석 스튜디오**  
> 100% Read-Only(`get-*`, `describe-*`, `list-*`) 기반으로 안전하게 진단하며, **GitHub Pages 서버리스 웹 모드**와 **FastAPI 로컬 백엔드 모드**를 모두 지원합니다.

🌐 **라이브 웹 대시보드 (서버 설치 없이 바로 실행)**:  
👉 **[https://unihit.github.io/aws-compute-optimizer-studio/](https://unihit.github.io/aws-compute-optimizer-studio/)**  
*(파이썬이나 로컬 서버 구동 없이 브라우저에서 바로 열고 CloudShell JSON 스냅샷을 드래그 앤 드롭하면 즉시 진단됩니다. 100% 브라우저 메모리 안에서만 동작하므로 AWS 자산 데이터가 외부 서버로 전송되지 않습니다.)*

---

## 🌟 주요 핵심 기능

### 1. AWS Compute Optimizer 6대 핵심 리소스 라이트사이징
- **Amazon EC2**: CPU/메모리/네트워크 피크 메트릭 기반 다운사이징/업사이징, Graviton(ARM64) 전환 제안 토글, ARM64 호환성 경고 및 **RI/Savings Plans 약정 충돌 주의 안내**
- **Amazon EBS**: `gp2` → `gp3` 온라인 무중단 볼륨 마이그레이션 권고 및 **1TB+ 대용량 `gp2` 전환 시 Baseline IOPS/처리량 하락 경고**
- **Amazon RDS / Aurora**: 인스턴스 클래스 최적화, 스토리지 옵션, 신규 엔진 버전(`NewEngineVersionAvailable`) 안내 및 **RDS RI 약정 확인 경고**
- **Amazon ECS (Fargate)**: Task Definition vCPU/Memory 적정 사이징
- **AWS Lambda**: 실제 메모리 사용률 기반 최적 메모리 MB 권고
- **Idle (유휴 리소스)**: 14일간 활성 트래픽이 없는 유휴 인스턴스 및 미연결 EBS 볼륨 식별

### 2. 심층 FinOps 아키텍처 감사 (Extended FinOps)
- **⏳ EKS & RDS Extended Support 실시간 동기화**:
  - `eks:DescribeClusterVersions` 및 `rds:DescribeDBEngineVersions` API로 리전별 공식 표준 지원 버전과 Extended Support 상태를 실시간 감지
  - EKS 구버전 클러스터의 시간당 `$0.50` (월 `$365`) 추가 과금 제거 및 최신 표준 버전 인플레이스 업데이트 권고
- **🌐 네트워크 고정비 & 아키텍처 점검**:
  - **미사용 Public IPv4 (EIP)**: 연결되지 않은 EIP 감지 (개당 월 `$3.65` 유휴 과금)
  - **유휴 ALB**: 활성 타겟(Healthy Target)이 0개인 미사용 로드밸런서 감지
  - **NAT Gateway & S3 Endpoint**: VPC 내 무료 S3/DynamoDB Gateway Endpoint 미설치 위험 및 14일 트래픽 0 Byte 유휴 NAT GW 식별, **운영(Production) 환경 Cross-AZ 데이터 전송비(`$0.01/GB`) 및 SPOF 경고**
- **🗄️ 스토리지 & 로그 수명주기 감사**:
  - **노후 스냅샷**: 90일 이상 경과된 장기 방치 EBS/RDS 스냅샷 정리 권고 및 **컴플라이언스 보관용 `EBS Snapshot Archive` 티어(최대 75% 절감) 대안 제시**
  - **CloudWatch Logs**: 보존 기간(Retention) 미설정으로 영구 누적 과금 중인 로그 그룹 감지
  - **S3 수명주기**: 수명주기(Lifecycle) 규칙이 없는 버킷 식별

### 3. 엔터프라이즈 멀티 계정 · 멀티 리전 지원 & 탐색 UX
- **멀티 스냅샷 병합 분석 (`mergeRawSnapshots`)**: 여러 계정/리전의 CloudShell `.json` 스냅샷 파일을 **한 번에 드래그 앤 드롭**하거나 **`➕ 기존 분석 데이터에 병합`** 옵션으로 통합 분석
- **전체 화면 Drag & Drop 오버레이**: 브라우저 화면 어디에든 `.json` 파일을 놓으면 즉시 파싱 및 대시보드 갱신
- **브라우저 세션 유지 (`sessionStorage`)**: 스냅샷 업로드 후 새로고침(F5)해도 데이터가 유지되며, 헤더의 **`🔄 데모 초기화`** 버튼으로 언제든 초기화 가능
- **다차원 동적 필터 & 실시간 합계**: `Account / Region`, `Environment`, `Owner`, `Finding`, 키워드 검색 필터링 및 필터 결과 절감액 합계 실시간 표시
- **대규모 리소스 페이지네이션**: `20개씩` / `50개씩` / `100개씩` / `전체 보기` 지원으로 수백~수천 개 리소스도 지연 없이 탐색

### 4. 글로벌 리전별 단가 동적 산출 & 환율 동기화
- **리전별 공식 단가 적용**: 서울(`ap-northeast-2`), 뭄바이(`ap-south-1`), 도쿄(`ap-northeast-1`), 싱가포르(`ap-southeast-1`), 오레곤(`us-west-2`), 버지니아(`us-east-1`) 등 대상 리전의 공식 단가 및 AWS Price List API(`pricing:GetProducts`)를 동적으로 반영
- **청구서 확정 환율 연동**: AWS Invoicing API(`invoicing:ListInvoiceSummaries`)의 USD → KRW 환율 자동 적용 및 수동 환율 변경 지원

### 5. 원클릭 보고서 생성 (서버리스 / 로컬 백엔드 이중 지원)
| 보고서 형식 | GitHub Pages (서버리스) | FastAPI 로컬 백엔드 |
| --- | --- | --- |
| **📊 Excel / 스프레드시트** | UTF-8 BOM **`.csv`** 즉시 다운로드 | 서식·피벗 포함 **`.xlsx`** 다운로드 |
| **📝 Word 보고서** | Word 호환 **`.doc`** 즉시 다운로드 | Well-Architected 로드맵 포함 **`.docx`** 다운로드 |
| **🖨️ 경영진 요약 (HTML/PDF)** | 브라우저 새 탭 인쇄용 **HTML/PDF** 즉시 생성 | 동일 인쇄용 **HTML/PDF** 뷰 제공 |

---

## 🔒 보안 및 안전 원칙

- **100% Read-Only**: 리소스 수정, 삭제, 중지(`terminate`, `delete`, `stop` 등) 명령을 절대 실행하지 않으며 조회(`get-*`, `describe-*`, `list-*`) API만 수행합니다.
- **자격 증명 미저장**:
  - **방식 A (권장 · CloudShell 스냅샷)**: AWS CloudShell에서 읽기 전용 스크립트를 실행해 `[1/6] ~ [6/6]` 진행률을 확인하고 생성된 JSON(`aws_optimizer_snapshot.json`)을 브라우저에 업로드
  - **방식 B (로컬 백엔드 실시간 조회)**: 임시 세션 토큰(STS) 또는 로컬 SSO 프로파일 연동 시 메모리에서 1회성으로만 호출되며 디스크나 외부로 유출되지 않음

---

## 🚀 사용 방법

### 방법 1. 서버리스 웹 대시보드 바로 사용 (권장)
1. [GitHub Pages 대시보드](https://unihit.github.io/aws-compute-optimizer-studio/)에 접속합니다.
2. 상단 **`☁️ CloudShell (리전 자동감지) / 임시권한 점검`** 버튼을 클릭해 수집 스크립트를 복사합니다.
3. AWS 콘솔의 **CloudShell**에서 실행 후, 우측 상단 **[Actions] → [Download file]**에서 `aws_optimizer_snapshot.json`을 다운로드합니다 *(모달 내 **`📋 파일명 복사`** 버튼 지원)*.
4. 다운로드한 `.json` 파일을 브라우저에 드래그 앤 드롭하면 즉시 대시보드와 보고서가 생성됩니다.

### 방법 2. 로컬 FastAPI 서버 실행 (`.xlsx` / `.docx` 및 실시간 STS 조회 필요 시)

**요구사항**: Python 3.10+, 최신 웹 브라우저 (Chrome, Edge 등)

```bash
# 1. 저장소 클론
git clone https://github.com/unihit/aws-compute-optimizer-studio.git
cd aws-compute-optimizer-studio

# 2. 가상환경 생성 및 패키지 설치
python -m venv .venv
source .venv/bin/activate  # Windows: .\.venv\Scripts\activate
pip install -r requirements.txt

# 3. 스튜디오 서버 실행
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8090
```

> **Windows 원클릭 실행**: 폴더 내 `run_studio.bat` 파일을 더블 클릭하면 자동으로 브라우저가 열리며 실행됩니다.

---

## ⚙️ 단일 소스(Single Source of Truth) 빌드 & 자동 배포

`build_engine.py`를 실행하면 Python 정규화 로직/데모 데이터/CloudShell 스크립트가 클라이언트 엔진(`engine.js`)으로 패키징되며 `frontend/`와 루트 디렉토리의 정적 파일이 자동 동기화됩니다.

```bash
python build_engine.py
```

`main` 브랜치에 푸시하면 `.github/workflows/deploy-pages.yml`이 자동으로 다음 단계를 수행합니다.
1. `python3 build_engine.py` 실행 및 파일 동기화
2. `node`를 통한 `engine.js` 정상화 무결성 검증
3. GitHub Pages 자동 배포

---

## 📁 프로젝트 구조

```text
aws-compute-optimizer-studio/
├── .github/workflows/
│   └── deploy-pages.yml      # build_engine.py 검증 및 GitHub Pages 자동 배포
├── backend/
│   ├── main.py               # FastAPI 라우터 및 API 엔드포인트 (멀티 스냅샷 병합 지원)
│   ├── collector.py          # AWS 데이터 정규화, FinOps 경고 규칙, 리전별 단가, CloudShell 스크립트 생성기
│   ├── report_generator.py   # Excel (.xlsx), Word (.docx), HTML 보고서 생성 엔진
│   └── mock_data.py          # 오프라인 데모 및 테스트용 샘플 데이터셋
├── frontend/
│   ├── index.html            # Tailwind CSS + Chart.js 대시보드 (필터·페이지네이션·드래그&드롭)
│   └── engine.js             # 빌드된 브라우저용 독립 실행 엔진 (자동 동기화)
├── build_engine.py           # engine.js 생성 및 frontend/ ↔ 루트 동기화 스크립트
├── engine.js                 # GitHub Pages 루트용 독립 실행 엔진
├── index.html                # GitHub Pages 루트용 진입 페이지
├── Dockerfile                # 컨테이너 실행용 Dockerfile
├── firebase.json             # Firebase Hosting 설정
├── requirements.txt          # 파이썬 의존성 목록
├── run_studio.bat            # Windows 간편 실행 배치 스크립트
└── README.md
```

---

## 📄 라이선스
MIT License
