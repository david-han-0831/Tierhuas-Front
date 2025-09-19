# 티어하우스 관리자 대시보드

티어하우스 수제 반려동물 간식 브랜드를 위한 종합 관리자 대시보드입니다.

## 🚀 주요 기능

### 📊 대시보드
- **재무 지표**: 이번 달 매출, 지출, 순이익, 거래 건수 실시간 모니터링
- **시각화 차트**: 월별 카테고리 지출 추이, 채널별 매출 비중 분석
- **최근 거래**: 최신 재무 활동 내역 한눈에 확인

### 💰 거래 관리
- **거래 등록**: 수입/지출/이체 거래 빠른 입력
- **증빙 관리**: 이미지/PDF 파일 업로드 및 관리
- **필터링**: 기간, 계정, 카테고리별 거래 검색
- **정산 관리**: 부모님 카드 결제 시 정산 대상 계정 선택

### 📦 주문 관리
- **주문 추적**: 박람회/자사몰/도매/직판 채널별 주문 관리
- **상태 관리**: 대기/처리중/배송중/배송완료/취소 상태 추적
- **간편 판매**: 빠른 주문 생성 및 처리
- **주문 통계**: 전체 주문, 대기 주문, 평균 주문 금액, 월 매출

### 🛍️ 상품 관리
- **상품 카탈로그**: 닭/오리/소/말/캥거루/야채/브로스 대분류 관리
- **소분류**: 레토르트/파우치/캡슐 형태별 분류
- **재고 관리**: 실시간 재고 현황 및 재입고 알림
- **가격 관리**: 원가, 판매가, 마진율 자동 계산

### 🎪 이벤트 관리
- **박람회 관리**: 반려동물 박람회, 농산물 직판장, 무역 박람회, 팝업 이벤트
- **성과 추적**: 이벤트별 매출, 지출, 순이익 분석
- **일정 관리**: 이벤트 일정 및 장소 관리

### 🤝 거래처 관리
- **공급업체**: 원료/포장재/장비/서비스 공급업체 관리
- **주문 추적**: 진행 중인 주문 및 배송 현황
- **지출 분석**: 거래처별 월간 지출 통계

### 📈 리포트
- **재무 분석**: 카테고리별 지출, 채널별 매출, 수익 트렌드
- **데이터 내보내기**: PDF, CSV 형식으로 리포트 다운로드
- **기간별 분석**: 7일/30일/90일/월별/연간 성과 분석

### ⚙️ 설정
- **계정 관리**: 카드/은행/현금/카카오페이 결제 수단 관리
- **카테고리 관리**: 수입/지출/이체/세금/수수료 카테고리 설정
- **사용자 관리**: 관리자/운영자 권한 관리

## 🛠️ 기술 스택

### Frontend
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui** 컴포넌트
- **Lucide React** 아이콘
- **Framer Motion** 애니메이션
- **Recharts** 차트 라이브러리

### Backend (예정)
- **FastAPI** (Python)
- **SQLAlchemy** ORM
- **PostgreSQL** 데이터베이스

### 개발 도구
- **React Hook Form** + **Zod** 폼 검증
- **Date-fns** 날짜 처리
- **Next Themes** 다크모드 지원

## 🚀 시작하기

### 필수 요구사항
- Node.js 18+ 
- pnpm (권장) 또는 npm

### 설치 및 실행

1. **저장소 클론**
```bash
git clone https://github.com/your-username/tierhaus-dashboard.git
cd tierhaus-dashboard
```

2. **의존성 설치**
```bash
pnpm install
# 또는
npm install
```

3. **개발 서버 실행**
```bash
pnpm dev
# 또는
npm run dev
```

4. **브라우저에서 확인**
```
http://localhost:3000
```

### 빌드 및 배포

```bash
# 프로덕션 빌드
pnpm build

# 프로덕션 서버 실행
pnpm start
```

## 📁 프로젝트 구조

```
tierhaus-dashboard/
├── app/                          # Next.js App Router
│   ├── (dashboard)/             # 대시보드 레이아웃
│   │   ├── dashboard/           # 대시보드 페이지
│   │   ├── transactions/        # 거래 관리
│   │   ├── orders/             # 주문 관리
│   │   ├── products/           # 상품 관리
│   │   ├── events/             # 이벤트 관리
│   │   ├── vendors/            # 거래처 관리
│   │   ├── reports/            # 리포트
│   │   ├── settings/           # 설정
│   │   └── layout.tsx          # 대시보드 레이아웃
│   ├── globals.css             # 글로벌 스타일
│   ├── layout.tsx              # 루트 레이아웃
│   └── page.tsx                # 홈페이지
├── components/                  # 재사용 가능한 컴포넌트
│   ├── ui/                     # shadcn/ui 컴포넌트
│   ├── dashboard/              # 대시보드 전용 컴포넌트
│   ├── transactions/           # 거래 관련 컴포넌트
│   ├── orders/                 # 주문 관련 컴포넌트
│   ├── products/               # 상품 관련 컴포넌트
│   ├── events/                 # 이벤트 관련 컴포넌트
│   ├── vendors/                # 거래처 관련 컴포넌트
│   ├── reports/                # 리포트 관련 컴포넌트
│   ├── settings/               # 설정 관련 컴포넌트
│   ├── app-header.tsx          # 상단 헤더
│   ├── app-sidebar.tsx         # 사이드바
│   └── theme-provider.tsx      # 테마 제공자
├── lib/                        # 유틸리티 함수
│   └── utils.ts                # 공통 유틸리티 및 한국어 형식 함수
├── hooks/                      # 커스텀 훅
├── styles/                     # 스타일 파일
├── public/                     # 정적 파일
├── components.json             # shadcn/ui 설정
├── tailwind.config.js          # Tailwind CSS 설정
├── tsconfig.json               # TypeScript 설정
└── package.json                # 프로젝트 의존성
```

## 🌏 한국어 현지화

프로젝트는 완전히 한국어로 현지화되어 있습니다:

- **통화 형식**: KRW(₩) 형식 사용
- **날짜 형식**: ko-KR 로케일 적용
- **UI 텍스트**: 모든 버튼, 라벨, 메시지 한국어화
- **데이터 형식**: 숫자, 날짜, 통화 한국어 표준 형식

### 한국어 형식 함수

```typescript
import { formatCurrency, formatDate, formatDateTime, formatNumber } from '@/lib/utils'

// 통화 형식
formatCurrency(1000000) // "₩1,000,000"

// 날짜 형식
formatDate(new Date()) // "2024년 1월 15일"

// 날짜시간 형식
formatDateTime(new Date()) // "2024. 1. 15. 오후 2:30"

// 숫자 형식
formatNumber(1234567) // "1,234,567"
```

## 🎨 디자인 시스템

### 브랜드 컬러
- **Primary**: #8f001e (버튼/강조/포커스)
- **Secondary**: 시스템 기본 컬러
- **Accent**: 브랜드 보조 컬러

### 반응형 디자인
- **Mobile**: 320px+
- **Tablet**: 768px+
- **Desktop**: 1024px+
- **Large Desktop**: 1280px+

### 다크모드 지원
- 자동 시스템 테마 감지
- 수동 라이트/다크 모드 전환
- 모든 컴포넌트 다크모드 호환

## 📊 데이터 구조

### 주요 엔티티
- **거래**: 날짜, 계정, 구분(수입/지출/이체), 카테고리, 금액, 거래처, 메모, 증빙
- **주문**: 주문일, 채널, 합계, 상태, 고객 정보, 품목 리스트
- **상품**: 상품명, 대분류, 소분류, SKU, 원가, 판매가, 재고, 중량
- **이벤트**: 이벤트명, 기간, 장소, 매출/지출/순이익 요약
- **거래처**: 이름, 유형, 연락처, 메모

## 🔧 개발 가이드

### 코드 스타일
- **TypeScript**: 엄격한 타입 체크
- **ESLint**: 코드 품질 관리
- **Prettier**: 코드 포맷팅
- **Conventional Commits**: 커밋 메시지 규칙

### 컴포넌트 개발
- **shadcn/ui**: 기본 컴포넌트 활용
- **재사용성**: Props 인터페이스 명확히 정의
- **접근성**: aria-label, role 등 접근성 속성 필수
- **반응형**: 모든 컴포넌트 반응형 디자인

### 상태 관리
- **React Hooks**: useState, useEffect 등 기본 훅 활용
- **SWR/React Query**: 서버 상태 관리 (예정)
- **Zustand**: 클라이언트 상태 관리 (필요시)

## 🚀 배포

### Vercel (권장)
```bash
# Vercel CLI 설치
npm i -g vercel

# 배포
vercel --prod
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'feat: add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

## 📞 지원

- **이메일**: support@tierhaus.com
- **이슈 트래커**: [GitHub Issues](https://github.com/your-username/tierhaus-dashboard/issues)
- **문서**: [Wiki](https://github.com/your-username/tierhaus-dashboard/wiki)

---

**티어하우스 관리자 대시보드** - 수제 반려동물 간식 브랜드의 디지털 관리 솔루션 🐕🐱
