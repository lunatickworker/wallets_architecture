import { useState } from "react";

type Section = "overview" | "features" | "techstack" | "security" | "api" | "dataflow" | "bizflow";

const NAV: { id: Section; label: string; num: string }[] = [
  { id: "overview", label: "System Architecture", num: "01" },
  { id: "features", label: "Feature Breakdown", num: "02" },
  { id: "techstack", label: "Tech Stack", num: "03" },
  { id: "security", label: "Security Model", num: "04" },
  { id: "api", label: "API Design", num: "05" },
  { id: "dataflow", label: "Data Flows", num: "06" },
  { id: "bizflow", label: "Business Logic Flow", num: "07" },
];

function Tag({ children, color = "purple" }: { children: React.ReactNode; color?: "purple" | "green" | "yellow" | "blue" | "red" | "gray" }) {
  const colors = {
    purple: "border-[#8247e5]/40 text-[#8247e5] bg-[#8247e5]/10",
    green: "border-[#00d395]/40 text-[#00d395] bg-[#00d395]/10",
    yellow: "border-[#f59e0b]/40 text-[#f59e0b] bg-[#f59e0b]/10",
    blue: "border-[#3b82f6]/40 text-[#3b82f6] bg-[#3b82f6]/10",
    red: "border-[#ef4444]/40 text-[#ef4444] bg-[#ef4444]/10",
    gray: "border-border text-muted-foreground bg-secondary",
  };
  return (
    <span className={`inline-block border px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-widest rounded-sm ${colors[color]}`}>
      {children}
    </span>
  );
}

function SectionHeader({ num, title, subtitle }: { num: string; title: string; subtitle: string }) {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-3 mb-3">
        <span className="font-mono text-xs text-muted-foreground tracking-widest">{num}</span>
        <div className="h-px flex-1 bg-border" />
      </div>
      <h1 className="font-['Barlow_Condensed'] text-4xl font-800 uppercase tracking-tight text-foreground leading-none mb-2">
        {title}
      </h1>
      <p className="font-['Barlow'] text-sm text-muted-foreground max-w-xl">{subtitle}</p>
    </div>
  );
}

// ─── 01 Overview ────────────────────────────────────────────────────────────

function ArchNode({
  label,
  sublabel,
  color = "default",
  icon,
}: {
  label: string;
  sublabel?: string;
  color?: "purple" | "green" | "yellow" | "blue" | "default";
  icon?: string;
}) {
  const borders = {
    purple: "border-[#8247e5]/60 shadow-[0_0_20px_rgba(130,71,229,0.15)]",
    green: "border-[#00d395]/60 shadow-[0_0_20px_rgba(0,211,149,0.15)]",
    yellow: "border-[#f59e0b]/60 shadow-[0_0_20px_rgba(245,158,11,0.15)]",
    blue: "border-[#3b82f6]/60 shadow-[0_0_20px_rgba(59,130,246,0.15)]",
    default: "border-border",
  };
  const dots = {
    purple: "bg-[#8247e5]",
    green: "bg-[#00d395]",
    yellow: "bg-[#f59e0b]",
    blue: "bg-[#3b82f6]",
    default: "bg-muted-foreground",
  };
  return (
    <div className={`bg-card border ${borders[color]} rounded-sm p-3 min-w-[140px] text-center`}>
      {icon && <div className="text-xl mb-1">{icon}</div>}
      <div className="flex items-center justify-center gap-1.5 mb-0.5">
        <div className={`w-1.5 h-1.5 rounded-full ${dots[color]}`} />
        <span className="font-['Barlow_Condensed'] text-sm font-bold uppercase tracking-wide text-foreground">{label}</span>
      </div>
      {sublabel && <div className="font-mono text-[10px] text-muted-foreground">{sublabel}</div>}
    </div>
  );
}

function Arrow({ label, direction = "down" }: { label?: string; direction?: "down" | "right" | "both" }) {
  return (
    <div className="flex flex-col items-center gap-0.5 py-1">
      {label && <span className="font-mono text-[9px] text-muted-foreground uppercase tracking-widest px-2">{label}</span>}
      <div className="flex flex-col items-center">
        <div className="w-px h-5 bg-border" />
        <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-muted-foreground" />
      </div>
    </div>
  );
}

function HArrow({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-1 px-1">
      <div className="h-px w-8 bg-border" />
      {label && <span className="font-mono text-[9px] text-muted-foreground uppercase">{label}</span>}
      <div className="h-px w-8 bg-border" />
      <div className="w-0 h-0 border-t-4 border-b-4 border-l-4 border-t-transparent border-b-transparent border-l-muted-foreground" />
    </div>
  );
}

function OverviewSection() {
  return (
    <div>
      <SectionHeader num="01" title="System Architecture" subtitle="React Native 앱부터 블록체인까지의 전체 시스템 구조 및 서비스 간 통신 흐름" />

      {/* Main arch diagram */}
      <div className="bg-card border border-border rounded-sm p-8 mb-6">
        <div className="flex flex-col items-center gap-0">

          {/* Layer 1: Client */}
          <div className="flex items-center gap-2 mb-1">
            <Tag color="blue">Client Layer</Tag>
          </div>
          <ArchNode label="React Native App" sublabel="iOS / Android" color="blue" icon="📱" />
          <Arrow label="HTTPS / REST + JWT" />

          {/* Layer 2: API */}
          <div className="flex items-center gap-2 mb-1">
            <Tag color="purple">API Layer</Tag>
          </div>
          <ArchNode label="NestJS API Server" sublabel="REST API · Webhook · Guard" color="purple" icon="⚙️" />

          {/* Fork */}
          <div className="flex items-center w-full max-w-2xl mt-2">
            <div className="flex-1 flex flex-col items-center">
              <div className="flex items-center gap-0">
                <div className="w-24 h-px bg-border" />
                <div className="flex flex-col items-center">
                  <div className="w-px h-5 bg-border" />
                  <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-muted-foreground" />
                </div>
              </div>
            </div>
            <div className="flex flex-col items-center px-4">
              <div className="flex gap-16">
                <div className="flex flex-col items-center gap-2">
                  <Tag color="green">Wallet Service</Tag>
                  <ArchNode label="Wallet Module" sublabel="ethers.js · Polygon RPC" color="green" icon="🔐" />
                  <Arrow label="JSON-RPC" />
                  <ArchNode label="Polygon Network" sublabel="Mainnet / Mumbai" color="green" icon="🔷" />
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Tag color="yellow">Payment</Tag>
                  <ArchNode label="Transak API" sublabel="카드 / 계좌 결제" color="yellow" icon="💳" />
                  <Arrow label="Webhook POST" />
                  <ArchNode label="Webhook Handler" sublabel="NestJS Controller" color="purple" icon="🔔" />
                </div>
              </div>
            </div>
            <div className="flex-1 flex flex-col items-end">
              <div className="flex items-center gap-0">
                <div className="flex flex-col items-center">
                  <div className="w-px h-5 bg-border" />
                  <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-muted-foreground" />
                </div>
                <div className="w-24 h-px bg-border" />
              </div>
            </div>
          </div>

          <div className="mt-4 flex gap-6">
            <ArchNode label="Uniswap V3" sublabel="DEX · Swap · Liquidity" color="green" icon="🦄" />
            <ArchNode label="사용자 지갑" sublabel="Non-custodial · Device Only" color="blue" icon="👤" />
          </div>
        </div>
      </div>

      {/* Principles */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { title: "Non-Custodial", desc: "프라이빗 키와 시드 구문은 오직 사용자 기기에만 존재. 서버는 키에 접근 불가.", color: "green" as const },
          { title: "Polygon Network", desc: "낮은 가스비와 빠른 처리 속도. EVM 호환으로 Uniswap V3 DEX 연동 지원.", color: "purple" as const },
          { title: "Transak Integration", desc: "법정화폐 → 크립토 온램프. 웹훅으로 구매 완료 시 사용자 지갑에 자동 입금.", color: "yellow" as const },
        ].map((p) => (
          <div key={p.title} className="bg-card border border-border rounded-sm p-4">
            <div className="mb-2"><Tag color={p.color}>{p.title}</Tag></div>
            <p className="font-['Barlow'] text-xs text-muted-foreground leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── 02 Features ─────────────────────────────────────────────────────────────

function FeaturesSection() {
  const features = [
    {
      num: "F-01",
      name: "회원가입 / 로그인",
      layer: "App + API",
      color: "blue" as const,
      items: [
        "이메일 + 비밀번호 회원가입",
        "JWT Access Token (15min) + Refresh Token (7d)",
        "Refresh Token은 HttpOnly Cookie 또는 SecureStorage",
        "PIN 코드 / 생체인증(FaceID·TouchID) 로컬 잠금",
        "비밀번호 재설정 (이메일 OTP)",
      ],
    },
    {
      num: "F-02",
      name: "비수탁 지갑 생성",
      layer: "App (기기 내)",
      color: "green" as const,
      items: [
        "ethers.js Wallet.createRandom() → 12-word mnemonic 생성",
        "BIP-44 HD Wallet (m/44'/60'/0'/0/0) Polygon 경로",
        "Mnemonic → React Native Keychain (iOS Keychain / Android Keystore) AES-256 암호화 저장",
        "서버에는 공개 주소(address)만 전송·저장",
        "지갑 복구 화면: 12단어 입력 → 주소 파생 → 검증",
      ],
    },
    {
      num: "F-03",
      name: "잔액 조회",
      layer: "App + Polygon RPC",
      color: "purple" as const,
      items: [
        "MATIC 네이티브 잔액: eth_getBalance via Alchemy/Infura",
        "ERC-20 토큰 잔액: balanceOf() 컨트랙트 콜",
        "30초 폴링 또는 WebSocket subscription (eth_subscribe)",
        "USD 환산: CoinGecko API (서버에서 캐싱, 1min TTL)",
        "포트폴리오 히스토리 차트 (24h/7d/30d)",
      ],
    },
    {
      num: "F-04",
      name: "코인 구매 (Transak)",
      layer: "App + Transak SDK",
      color: "yellow" as const,
      items: [
        "Transak SDK WebView 또는 DeepLink 방식",
        "destinationWalletAddress = 사용자 Polygon 주소",
        "결제 완료 → Transak → 사용자 지갑 직접 전송 (서버 무관)",
        "Transak Webhook → NestJS → DB 구매 내역 기록",
        "지원 결제: 신용카드, 체크카드, 계좌이체",
      ],
    },
    {
      num: "F-05",
      name: "구매 내역",
      layer: "App + API",
      color: "blue" as const,
      items: [
        "NestJS: POST /webhooks/transak → Transaction 테이블 저장",
        "GET /transactions?type=purchase&page=1",
        "상태: PENDING → COMPLETED / FAILED",
        "Push Notification (FCM): 구매 완료 시 실시간 알림",
        "CSV 내보내기 옵션",
      ],
    },
    {
      num: "F-06",
      name: "QR 코드 송금",
      layer: "App (기기 내 서명)",
      color: "green" as const,
      items: [
        "EIP-681 QR 포맷: ethereum:0xADDR?value=AMT",
        "카메라 스캔 → 주소·금액 파싱",
        "수신 QR: 내 주소 QR 생성 (react-native-qrcode-svg)",
        "송금: 기기 내 프라이빗 키로 서명 → RPC 노드로 직접 브로드캐스트",
        "가스비 견적 표시 (eth_estimateGas)",
      ],
    },
    {
      num: "F-07",
      name: "DEX 연동 (Uniswap V3)",
      layer: "App + Polygon RPC",
      color: "purple" as const,
      items: [
        "@uniswap/v3-sdk + @uniswap/sdk-core",
        "Polygon 배포 Uniswap V3 컨트랙트 사용",
        "Token In/Out 선택 → Quote 조회 (Quoter 컨트랙트)",
        "Slippage 설정 (기본 0.5%)",
        "Swap: 기기 내 서명 → SwapRouter.exactInputSingle()",
        "Permit2 지원으로 approve 가스 절약",
      ],
    },
    {
      num: "F-08",
      name: "웹훅 구매 완료 알림",
      layer: "NestJS API",
      color: "yellow" as const,
      items: [
        "POST /webhooks/transak — HMAC-SHA256 서명 검증",
        "이벤트: ORDER_COMPLETED, ORDER_FAILED",
        "DB 업데이트 → FCM Push 발송",
        "멱등성 보장: transactionId 중복 처리 방지",
        "재시도 큐 (BullMQ): 처리 실패 시 3회 재시도",
      ],
    },
  ];

  return (
    <div>
      <SectionHeader num="02" title="Feature Breakdown" subtitle="8개 핵심 기능의 구현 계층, 기술 선택, 상세 스펙" />
      <div className="grid grid-cols-2 gap-3">
        {features.map((f) => (
          <div key={f.num} className="bg-card border border-border rounded-sm p-4 hover:border-[#8247e5]/40 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="font-mono text-[10px] text-muted-foreground mb-1">{f.num}</div>
                <h3 className="font-['Barlow_Condensed'] text-base font-bold uppercase tracking-wide text-foreground">{f.name}</h3>
              </div>
              <Tag color={f.color}>{f.layer}</Tag>
            </div>
            <ul className="space-y-1">
              {f.items.map((item, i) => (
                <li key={i} className="flex gap-2 items-start">
                  <span className="text-muted-foreground font-mono text-xs mt-0.5 shrink-0">—</span>
                  <span className="font-['Barlow'] text-xs text-muted-foreground leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── 03 Tech Stack ───────────────────────────────────────────────────────────

function TechStackSection() {
  const stacks = [
    {
      layer: "Frontend (Mobile)",
      color: "blue" as const,
      items: [
        { name: "React Native 0.73", role: "크로스플랫폼 앱 프레임워크" },
        { name: "TypeScript", role: "타입 안전성" },
        { name: "ethers.js v6", role: "지갑 생성, 서명, RPC 통신" },
        { name: "React Native Keychain", role: "시드 구문 암호화 저장" },
        { name: "@uniswap/v3-sdk", role: "DEX 스왑 로직" },
        { name: "React Navigation v6", role: "화면 라우팅" },
        { name: "Zustand", role: "전역 상태 관리" },
        { name: "React Query (TanStack)", role: "서버 데이터 캐싱·폴링" },
        { name: "react-native-camera", role: "QR 코드 스캔" },
        { name: "react-native-qrcode-svg", role: "QR 코드 생성" },
      ],
    },
    {
      layer: "Backend (API Server)",
      color: "purple" as const,
      items: [
        { name: "NestJS 10", role: "Node.js 백엔드 프레임워크 (Vercel Serverless 어댑터)" },
        { name: "TypeScript", role: "타입 안전성" },
        { name: "Supabase PostgreSQL + Prisma", role: "사용자·트랜잭션 데이터 저장 (RLS 적용)" },
        { name: "Upstash Redis (REST)", role: "JWT 블랙리스트, 캐싱 — Serverless 호환 HTTP 기반" },
        { name: "Upstash QStash", role: "웹훅 재시도 큐 — Serverless 호환 메시지 큐" },
        { name: "Passport JWT", role: "인증 가드" },
        { name: "Firebase Admin SDK", role: "FCM Push 알림" },
        { name: "class-validator", role: "DTO 유효성 검증" },
        { name: "Helmet + Rate Limit", role: "보안 미들웨어" },
      ],
    },
    {
      layer: "Blockchain / Web3",
      color: "green" as const,
      items: [
        { name: "Polygon PoS", role: "메인 블록체인 네트워크" },
        { name: "Alchemy / Infura", role: "RPC 노드 프로바이더" },
        { name: "Uniswap V3", role: "DEX 스왑 프로토콜" },
        { name: "EIP-1559", role: "동적 가스비 트랜잭션" },
        { name: "BIP-39/44", role: "HD 지갑 표준" },
        { name: "Permit2", role: "가스 효율적 토큰 승인" },
      ],
    },
    {
      layer: "External Services",
      color: "yellow" as const,
      items: [
        { name: "Transak", role: "법정화폐 온램프 결제" },
        { name: "CoinGecko API", role: "실시간 가격 조회" },
        { name: "Firebase Cloud Messaging", role: "Push 알림" },
        { name: "AWS S3 / CloudFront", role: "정적 자산 (선택)" },
        { name: "Sentry", role: "에러 모니터링" },
      ],
    },
    {
      layer: "DevOps / Infra",
      color: "gray" as const,
      items: [
        { name: "Vercel", role: "NestJS 서버리스 배포 (Edge Network, 자동 스케일링)" },
        { name: "Supabase", role: "PostgreSQL DB + Auth + Realtime + Storage 통합 플랫폼" },
        { name: "Upstash Redis", role: "서버리스 호환 Redis (HTTP REST API 방식)" },
        { name: "Upstash QStash", role: "서버리스 호환 메시지 큐 (웹훅 재시도)" },
        { name: "GitHub Actions", role: "CI/CD — Vercel Preview/Production 자동 배포" },
        { name: "Vercel Environment Variables", role: "비밀 키 관리 (Supabase URL, Transak Secret 등)" },
      ],
    },
  ];

  return (
    <div>
      <SectionHeader num="03" title="Tech Stack" subtitle="각 레이어별 기술 선택과 역할 — 라이브러리 버전 및 선택 근거 포함" />
      <div className="space-y-4">
        {stacks.map((stack) => (
          <div key={stack.layer} className="bg-card border border-border rounded-sm overflow-hidden">
            <div className="px-4 py-2 border-b border-border flex items-center gap-3">
              <Tag color={stack.color}>{stack.layer}</Tag>
            </div>
            <div className="p-4 grid grid-cols-2 gap-x-8 gap-y-1.5">
              {stack.items.map((item) => (
                <div key={item.name} className="flex items-start gap-3">
                  <span className="font-mono text-xs text-foreground font-bold whitespace-nowrap min-w-[160px]">{item.name}</span>
                  <span className="font-['Barlow'] text-xs text-muted-foreground">{item.role}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── 04 Security ─────────────────────────────────────────────────────────────

function SecuritySection() {
  const rules = [
    {
      id: "SEC-01",
      title: "프라이빗 키 격리",
      risk: "CRITICAL",
      color: "red" as const,
      details: [
        "시드 구문(Mnemonic)은 기기의 보안 저장소에만 존재 (iOS Keychain / Android Keystore)",
        "서버는 공개 주소(0x...)만 저장 — 프라이빗 키 절대 전송 금지",
        "트랜잭션 서명은 기기 내에서만 발생, 서명된 raw tx만 RPC 노드로 전송",
        "앱 삭제 시 키체인 데이터도 완전 삭제 (복구 불가 → 시드 구문 백업 필수 안내)",
      ],
    },
    {
      id: "SEC-02",
      title: "인증 보안",
      risk: "HIGH",
      color: "yellow" as const,
      details: [
        "JWT Access Token TTL: 15분, Refresh Token TTL: 7일",
        "Refresh Token은 DB 저장 + HttpOnly Secure Cookie 또는 React Native SecureStorage",
        "로그아웃 시 Refresh Token DB에서 삭제 + Redis 블랙리스트 추가",
        "PIN/생체인증: 로컬 기기 잠금 — 서버와 무관한 추가 보안 레이어",
        "Brute-force 방지: 5회 실패 시 15분 잠금 (Redis TTL)",
      ],
    },
    {
      id: "SEC-03",
      title: "웹훅 검증",
      risk: "HIGH",
      color: "yellow" as const,
      details: [
        "Transak 웹훅: HMAC-SHA256 서명 헤더 검증 (X-Transak-Signature)",
        "검증 실패 시 즉시 401 반환 — DB 쓰기 없음",
        "멱등성: transactionId 기준 중복 처리 방지 (DB unique constraint)",
        "타임스탬프 검증: 5분 이상 지난 웹훅 거부 (재전송 공격 방지)",
      ],
    },
    {
      id: "SEC-04",
      title: "API 보안",
      risk: "MEDIUM",
      color: "blue" as const,
      details: [
        "모든 엔드포인트 JWT Guard 적용, 공개 엔드포인트만 @Public() 데코레이터 명시",
        "Rate Limiting: 인증 엔드포인트 10req/min, 일반 API 100req/min",
        "Helmet: XSS, CSRF, Clickjacking 방어 헤더",
        "CORS: React Native 앱 번들 ID만 허용",
        "SQL Injection: TypeORM Parameterized Query 기본 적용",
      ],
    },
    {
      id: "SEC-05",
      title: "DEX 스왑 보안",
      risk: "MEDIUM",
      color: "blue" as const,
      details: [
        "Slippage 상한선 UI 강제: 최대 5% 초과 시 경고 표시",
        "스왑 전 컨트랙트 주소 화이트리스트 검증 (공식 Uniswap V3 Router만 허용)",
        "Permit2 서명: 무제한 approve 대신 스왑마다 정확한 금액만 승인",
        "시뮬레이션 콜 (eth_call) 먼저 실행 후 실제 트랜잭션 브로드캐스트",
      ],
    },
    {
      id: "SEC-06",
      title: "Supabase RLS (Row Level Security)",
      risk: "HIGH",
      color: "yellow" as const,
      details: [
        "모든 테이블에 RLS 활성화 — 기본 정책: 전체 차단 (deny-by-default)",
        "wallets: auth.uid() = user_id 조건으로 본인 지갑만 SELECT/INSERT 허용",
        "transactions: auth.uid() = user_id 조건으로 본인 내역만 조회 허용",
        "웹훅 INSERT는 서비스 롤 키(service_role)로만 허용 — 클라이언트 직접 접근 차단",
        "Supabase anon key는 클라이언트에 노출해도 RLS가 데이터 격리 보장",
        "Prisma는 service_role 키 사용 — NestJS 서버에서만 전체 접근 가능",
      ],
    },
  ];

  return (
    <div>
      <SectionHeader num="04" title="Security Model" subtitle="Non-custodial 지갑의 핵심 보안 원칙과 각 레이어별 위협 대응 방안" />

      {/* Key principle banner */}
      <div className="border border-[#00d395]/30 bg-[#00d395]/5 rounded-sm p-4 mb-6 flex gap-3">
        <div className="text-[#00d395] text-lg shrink-0">🔑</div>
        <div>
          <div className="font-['Barlow_Condensed'] text-sm font-bold uppercase tracking-wide text-[#00d395] mb-1">핵심 원칙: Zero Server-Side Key Knowledge</div>
          <p className="font-['Barlow'] text-xs text-muted-foreground">
            서버(NestJS)는 사용자의 프라이빗 키나 시드 구문에 절대 접근하지 않습니다.
            모든 암호화 서명 연산은 사용자 기기에서 발생하며, 서버는 공개 데이터(주소, 트랜잭션 해시)만 처리합니다.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {rules.map((rule) => (
          <div key={rule.id} className="bg-card border border-border rounded-sm overflow-hidden">
            <div className="px-4 py-3 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] text-muted-foreground">{rule.id}</span>
                <h3 className="font-['Barlow_Condensed'] text-sm font-bold uppercase tracking-wide text-foreground">{rule.title}</h3>
              </div>
              <Tag color={rule.color}>RISK: {rule.risk}</Tag>
            </div>
            <div className="p-4 grid grid-cols-2 gap-x-6 gap-y-1.5">
              {rule.details.map((d, i) => (
                <div key={i} className="flex gap-2 items-start">
                  <span className="text-[#00d395] font-mono text-xs shrink-0 mt-0.5">✓</span>
                  <span className="font-['Barlow'] text-xs text-muted-foreground leading-relaxed">{d}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── 05 API ───────────────────────────────────────────────────────────────────

function APISection() {
  const [openGroup, setOpenGroup] = useState<string | null>("auth");

  const groups = [
    {
      id: "auth",
      prefix: "/auth",
      color: "blue" as const,
      endpoints: [
        { method: "POST", path: "/auth/register", auth: false, desc: "회원가입 — email, password, fcmToken" },
        { method: "POST", path: "/auth/login", auth: false, desc: "로그인 → { accessToken, refreshToken }" },
        { method: "POST", path: "/auth/refresh", auth: false, desc: "Access Token 갱신" },
        { method: "POST", path: "/auth/logout", auth: true, desc: "Refresh Token 폐기" },
        { method: "POST", path: "/auth/forgot-password", auth: false, desc: "비밀번호 재설정 이메일 발송" },
      ],
    },
    {
      id: "wallet",
      prefix: "/wallet",
      color: "green" as const,
      endpoints: [
        { method: "POST", path: "/wallet", auth: true, desc: "지갑 주소 등록 (앱에서 생성 후 주소만 전송)" },
        { method: "GET", path: "/wallet/balance", auth: true, desc: "MATIC + ERC-20 잔액 조회 (서버 캐시 30s)" },
        { method: "GET", path: "/wallet/price", auth: true, desc: "MATIC/USD 환율 조회 (CoinGecko 캐시 1min)" },
        { method: "GET", path: "/wallet/tokens", auth: true, desc: "지원 토큰 목록 (symbol, address, decimals)" },
        { method: "GET", path: "/wallet/history", auth: true, desc: "온체인 트랜잭션 히스토리 (Alchemy API)" },
      ],
    },
    {
      id: "tx",
      prefix: "/transactions",
      color: "purple" as const,
      endpoints: [
        { method: "GET", path: "/transactions", auth: true, desc: "구매 내역 목록 (pagination, type filter)" },
        { method: "GET", path: "/transactions/:id", auth: true, desc: "트랜잭션 상세" },
        { method: "GET", path: "/transactions/export", auth: true, desc: "CSV 내보내기" },
      ],
    },
    {
      id: "webhook",
      prefix: "/webhooks",
      color: "yellow" as const,
      endpoints: [
        { method: "POST", path: "/webhooks/transak", auth: false, desc: "Transak 이벤트 수신 (HMAC 서명 검증)" },
      ],
    },
    {
      id: "user",
      prefix: "/users",
      color: "gray" as const,
      endpoints: [
        { method: "GET", path: "/users/me", auth: true, desc: "내 프로필 조회" },
        { method: "PATCH", path: "/users/me", auth: true, desc: "프로필 수정 (닉네임, 알림 설정)" },
        { method: "DELETE", path: "/users/me", auth: true, desc: "계정 삭제 (지갑 주소 DB에서 제거)" },
        { method: "PUT", path: "/users/me/fcm-token", auth: true, desc: "FCM 토큰 갱신" },
      ],
    },
  ];

  const methodColors: Record<string, string> = {
    GET: "text-[#00d395]",
    POST: "text-[#8247e5]",
    PATCH: "text-[#f59e0b]",
    PUT: "text-[#3b82f6]",
    DELETE: "text-[#ef4444]",
  };

  return (
    <div>
      <SectionHeader num="05" title="API Design" subtitle="NestJS REST API 엔드포인트 명세 — Base URL: https://api.yourapp.com/v1" />
      <div className="space-y-2">
        {groups.map((group) => (
          <div key={group.id} className="bg-card border border-border rounded-sm overflow-hidden">
            <button
              className="w-full px-4 py-3 flex items-center justify-between hover:bg-secondary/50 transition-colors"
              onClick={() => setOpenGroup(openGroup === group.id ? null : group.id)}
            >
              <div className="flex items-center gap-3">
                <Tag color={group.color}>{group.prefix}</Tag>
                <span className="font-mono text-xs text-muted-foreground">{group.endpoints.length} endpoints</span>
              </div>
              <span className="font-mono text-xs text-muted-foreground">{openGroup === group.id ? "▲" : "▼"}</span>
            </button>
            {openGroup === group.id && (
              <div className="border-t border-border">
                {group.endpoints.map((ep, i) => (
                  <div key={i} className={`px-4 py-2.5 flex items-center gap-4 ${i < group.endpoints.length - 1 ? "border-b border-border/50" : ""}`}>
                    <span className={`font-mono text-xs font-bold w-12 shrink-0 ${methodColors[ep.method] || "text-foreground"}`}>{ep.method}</span>
                    <span className="font-mono text-xs text-foreground min-w-[280px]">{ep.path}</span>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {ep.auth ? <span className="text-[#8247e5]">🔒 JWT</span> : <span className="text-muted-foreground">PUBLIC</span>}
                    </span>
                    <span className="font-['Barlow'] text-xs text-muted-foreground">{ep.desc}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* DB Schema hint */}
      <div className="mt-6 bg-card border border-border rounded-sm p-4">
        <div className="font-mono text-[10px] text-muted-foreground mb-3 uppercase tracking-widest">DB Schema — Supabase PostgreSQL (Prisma 관리)</div>
        <div className="grid grid-cols-3 gap-4 mb-4">
          {[
            {
              name: "users",
              fields: ["id: uuid PK DEFAULT gen_random_uuid()", "email: text UNIQUE NOT NULL", "password_hash: text NOT NULL", "fcm_token: text", "created_at: timestamptz DEFAULT now()"],
            },
            {
              name: "wallets",
              fields: ["id: uuid PK DEFAULT gen_random_uuid()", "user_id: uuid FK → users.id", "address: varchar(42) UNIQUE NOT NULL", "network: text DEFAULT 'polygon'", "created_at: timestamptz DEFAULT now()"],
            },
            {
              name: "transactions",
              fields: ["id: uuid PK DEFAULT gen_random_uuid()", "user_id: uuid FK → users.id", "transak_id: text UNIQUE", "type: text (purchase|swap|send)", "amount: numeric(20,8)", "currency: text", "status: text (pending|completed|failed)", "tx_hash: text", "created_at: timestamptz DEFAULT now()"],
            },
          ].map((table) => (
            <div key={table.name} className="border border-border rounded-sm overflow-hidden">
              <div className="px-3 py-1.5 bg-secondary border-b border-border">
                <span className="font-mono text-xs font-bold text-[#8247e5]">{table.name}</span>
              </div>
              <div className="p-3 space-y-0.5">
                {table.fields.map((f) => (
                  <div key={f} className="font-mono text-[10px] text-muted-foreground">{f}</div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Vercel serverless constraints */}
        <div className="border border-[#f59e0b]/30 bg-[#f59e0b]/5 rounded-sm p-3">
          <div className="font-mono text-[10px] text-[#f59e0b] uppercase tracking-widest mb-2">⚠ Vercel Serverless 제약 사항</div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-1">
            {[
              ["Function 실행 시간", "최대 60초 (Pro) — 장시간 작업은 QStash로 위임"],
              ["상시 연결 불가", "Prisma + Supabase는 연결 풀링(pgBouncer) 필수 — DATABASE_URL에 ?pgbouncer=true"],
              ["BullMQ 사용 불가", "서버리스 환경에서 Worker 프로세스 유지 불가 → Upstash QStash로 대체"],
              ["WebSocket 제한", "Vercel은 WebSocket 미지원 → Supabase Realtime 또는 폴링으로 대체"],
              ["Cold Start", "첫 요청 시 ~300-500ms 지연 — 인증 엔드포인트는 Edge Runtime 고려"],
              ["환경 변수", "SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, DATABASE_URL은 Vercel 대시보드에서 관리"],
            ].map(([k, v]) => (
              <div key={k} className="flex gap-2 items-start">
                <span className="font-mono text-[10px] text-[#f59e0b] shrink-0 mt-0.5">!</span>
                <span className="font-mono text-[10px] text-muted-foreground"><span className="text-foreground">{k}:</span> {v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── 06 Data Flows ────────────────────────────────────────────────────────────

function DataFlowSection() {
  const [activeFlow, setActiveFlow] = useState(0);

  const flows = [
    {
      title: "코인 구매 플로우 (Transak)",
      color: "yellow" as const,
      steps: [
        { actor: "User (App)", action: "구매 버튼 탭 → Transak SDK WebView 실행", note: "destinationWalletAddress = 사용자 Polygon 주소 파라미터 전달" },
        { actor: "Transak", action: "KYC 확인 + 카드/계좌 결제 처리", note: "Transak 자체 서버에서 처리 — NestJS 무관" },
        { actor: "Transak", action: "결제 성공 → 사용자 Polygon 지갑으로 코인 직접 전송", note: "서버를 거치지 않고 블록체인에 직접 입금" },
        { actor: "Transak", action: "POST /webhooks/transak 호출 (HMAC 서명 포함)", note: "이벤트: ORDER_COMPLETED or ORDER_FAILED" },
        { actor: "NestJS", action: "서명 검증 → transactions 테이블 INSERT/UPDATE", note: "멱등성: transak_id UNIQUE constraint" },
        { actor: "NestJS", action: "Firebase FCM → 사용자 기기에 Push 알림 발송", note: "\"MATIC 구매가 완료되었습니다\"" },
        { actor: "User (App)", action: "잔액 조회 갱신 (폴링 또는 WebSocket)", note: "Polygon 블록 확인 후 잔액 반영" },
      ],
    },
    {
      title: "QR 코드 송금 플로우",
      color: "green" as const,
      steps: [
        { actor: "User (App)", action: "카메라로 QR 스캔 → EIP-681 주소·금액 파싱", note: "ethereum:0xRECIPIENT?value=1000000000000000000" },
        { actor: "App (ethers.js)", action: "eth_estimateGas 호출 → 가스비 견적 표시", note: "사용자에게 최종 금액 확인 요청" },
        { actor: "User (App)", action: "PIN 또는 생체인증으로 송금 승인", note: "기기 로컬 인증 — 서버 무관" },
        { actor: "App (ethers.js)", action: "기기의 프라이빗 키로 트랜잭션 서명", note: "서명된 raw transaction 생성" },
        { actor: "App (ethers.js)", action: "eth_sendRawTransaction → Alchemy RPC 노드로 브로드캐스트", note: "NestJS 서버를 경유하지 않음" },
        { actor: "Polygon Network", action: "트랜잭션 처리 → 블록 포함 (약 2-3초)", note: "tx_hash 반환" },
        { actor: "App", action: "트랜잭션 해시로 영수증 조회 (eth_getTransactionReceipt)", note: "UI에 완료 상태 표시" },
      ],
    },
    {
      title: "DEX 스왑 플로우 (Uniswap V3)",
      color: "purple" as const,
      steps: [
        { actor: "User (App)", action: "토큰 In/Out 선택, 금액 입력", note: "예: MATIC → USDC" },
        { actor: "App (@uniswap/v3-sdk)", action: "Quoter 컨트랙트 콜 → 예상 수령액 계산", note: "quoteExactInputSingle() via eth_call" },
        { actor: "App", action: "Slippage 0.5% 적용 → 최소 수령액(amountOutMinimum) 계산", note: "사용자에게 스왑 상세 표시" },
        { actor: "User (App)", action: "스왑 승인 → Permit2 서명 (토큰 승인)", note: "기기 내 서명 — approve 트랜잭션 가스 절약" },
        { actor: "App (ethers.js)", action: "SwapRouter.exactInputSingle() 트랜잭션 서명 + 브로드캐스트", note: "NestJS 경유 없이 직접 RPC 브로드캐스트" },
        { actor: "Polygon Network", action: "Uniswap V3 컨트랙트 실행 → 토큰 교환 완료", note: "실제 교환 비율 = 슬리피지 범위 내" },
        { actor: "App", action: "잔액 업데이트 표시 (USDC 잔액 증가 반영)", note: "" },
      ],
    },
    {
      title: "지갑 생성 플로우",
      color: "blue" as const,
      steps: [
        { actor: "User (App)", action: "회원가입 완료 후 지갑 생성 화면 진입", note: "" },
        { actor: "App (ethers.js)", action: "Wallet.createRandom() → 128-bit entropy 기반 12단어 Mnemonic 생성", note: "BIP-39 표준" },
        { actor: "App", action: "Mnemonic → BIP-44 경로 m/44'/60'/0'/0/0 → Polygon 주소 파생", note: "" },
        { actor: "App", action: "사용자에게 12단어 시드 구문 표시 (반드시 기록하도록 안내)", note: "스크린샷 방지 (FLAG_SECURE)" },
        { actor: "App (Keychain)", action: "Mnemonic → AES-256 암호화 → iOS Keychain / Android Keystore 저장", note: "생체인증 접근 제한 설정" },
        { actor: "App → NestJS", action: "POST /wallet — { address: '0x...' } 만 전송", note: "프라이빗 키/시드 구문 절대 미전송" },
        { actor: "NestJS", action: "wallets 테이블에 공개 주소만 저장", note: "" },
      ],
    },
  ];

  const activeColors = { yellow: "#f59e0b", green: "#00d395", purple: "#8247e5", blue: "#3b82f6" };
  const currentColor = activeColors[flows[activeFlow].color];

  return (
    <div>
      <SectionHeader num="06" title="Data Flows" subtitle="주요 기능별 단계별 데이터 흐름 — 액터, 액션, 기술 노트" />
      <div className="flex gap-2 mb-4 flex-wrap">
        {flows.map((f, i) => (
          <button
            key={i}
            onClick={() => setActiveFlow(i)}
            className={`font-mono text-[10px] uppercase tracking-widest px-3 py-1.5 border rounded-sm transition-colors ${
              activeFlow === i
                ? "border-current text-current bg-current/10"
                : "border-border text-muted-foreground hover:border-border/60"
            }`}
            style={activeFlow === i ? { color: currentColor, borderColor: currentColor + "60", backgroundColor: currentColor + "15" } : {}}
          >
            {f.title}
          </button>
        ))}
      </div>

      <div className="bg-card border border-border rounded-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-border flex items-center gap-3">
          <Tag color={flows[activeFlow].color}>{flows[activeFlow].title}</Tag>
        </div>
        <div className="p-4">
          {flows[activeFlow].steps.map((step, i) => (
            <div key={i} className="flex gap-3">
              <div className="flex flex-col items-center shrink-0">
                <div
                  className="w-6 h-6 rounded-sm flex items-center justify-center font-mono text-[10px] font-bold text-background shrink-0"
                  style={{ backgroundColor: currentColor }}
                >
                  {i + 1}
                </div>
                {i < flows[activeFlow].steps.length - 1 && (
                  <div className="w-px flex-1 my-1" style={{ backgroundColor: currentColor + "30" }} />
                )}
              </div>
              <div className="pb-4">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-mono text-[10px] font-bold" style={{ color: currentColor }}>{step.actor}</span>
                </div>
                <p className="font-['Barlow'] text-sm text-foreground mb-1">{step.action}</p>
                {step.note && (
                  <p className="font-mono text-[10px] text-muted-foreground">{step.note}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── 07 Business Logic Flow ──────────────────────────────────────────────────

function FlowBox({
  label,
  sublabel,
  color = "default",
  icon,
  wide = false,
}: {
  label: string;
  sublabel?: string;
  color?: "purple" | "green" | "yellow" | "blue" | "red" | "default";
  icon?: string;
  wide?: boolean;
}) {
  const borders = {
    purple: "border-[#8247e5]/60 bg-[#8247e5]/8",
    green: "border-[#00d395]/60 bg-[#00d395]/8",
    yellow: "border-[#f59e0b]/60 bg-[#f59e0b]/8",
    blue: "border-[#3b82f6]/60 bg-[#3b82f6]/8",
    red: "border-[#ef4444]/60 bg-[#ef4444]/8",
    default: "border-border bg-card",
  };
  const dots = {
    purple: "bg-[#8247e5]",
    green: "bg-[#00d395]",
    yellow: "bg-[#f59e0b]",
    blue: "bg-[#3b82f6]",
    red: "bg-[#ef4444]",
    default: "bg-muted-foreground",
  };
  return (
    <div className={`border ${borders[color]} rounded-sm px-3 py-2 text-center ${wide ? "min-w-[180px]" : "min-w-[140px]"}`}>
      {icon && <div className="text-lg mb-0.5">{icon}</div>}
      <div className="flex items-center justify-center gap-1.5 mb-0.5">
        <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${dots[color]}`} />
        <span className="font-['Barlow_Condensed'] text-xs font-bold uppercase tracking-wide text-foreground leading-tight">{label}</span>
      </div>
      {sublabel && <div className="font-mono text-[11px] text-muted-foreground leading-tight">{sublabel}</div>}
    </div>
  );
}

function FlowArrow({ label, color }: { label?: string; color?: string }) {
  const c = color || "#6b7280";
  return (
    <div className="flex flex-col items-center gap-0.5 py-0.5">
      {label && <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-widest">{label}</span>}
      <div className="w-px h-4" style={{ backgroundColor: c + "60" }} />
      <div
        className="w-0 h-0"
        style={{
          borderLeft: "4px solid transparent",
          borderRight: "4px solid transparent",
          borderTop: `4px solid ${c}`,
        }}
      />
    </div>
  );
}

function UsageBranch({ items, color }: { items: { icon: string; label: string; detail: string }[]; color: string }) {
  return (
    <div className="flex flex-col items-center w-full">
      {/* horizontal line */}
      <div className="relative w-full flex items-start justify-center" style={{ height: 32 }}>
        <div className="absolute top-0 left-1/2 w-px h-4" style={{ backgroundColor: color + "60" }} />
        <div
          className="absolute top-4 h-px"
          style={{ backgroundColor: color + "40", left: "10%", right: "10%" }}
        />
        {items.map((_, i) => (
          <div
            key={i}
            className="absolute top-4 w-px h-4"
            style={{
              backgroundColor: color + "60",
              left: `calc(${(i / (items.length - 1)) * 80 + 10}%)`,
            }}
          />
        ))}
      </div>
      <div className="flex gap-3 w-full justify-center">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col items-center gap-1 flex-1 max-w-[140px]">
            <div
              className="border rounded-sm px-3 py-2 text-center w-full"
              style={{ borderColor: color + "50", backgroundColor: color + "10" }}
            >
              <div className="text-base mb-0.5">{item.icon}</div>
              <div className="font-['Barlow_Condensed'] text-xs font-bold uppercase tracking-wide text-foreground">{item.label}</div>
              <div className="font-mono text-[11px] text-muted-foreground mt-0.5 leading-tight">{item.detail}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BizFlowSection() {
  const [mode, setMode] = useState<"asis" | "tobe" | "partners">("asis");

  return (
    <div>
      <SectionHeader num="07" title="Business Logic Flow" subtitle="사용자 가입부터 코인 사용까지의 비즈니스 로직 흐름 — AS-IS / TO-BE / 파트너사 역할도" />

      {/* Toggle */}
      <div className="flex gap-2 mb-6 flex-wrap">
        <button
          onClick={() => setMode("asis")}
          className={`font-mono text-xs uppercase tracking-widest px-4 py-2 border rounded-sm transition-colors ${
            mode === "asis"
              ? "border-[#3b82f6]/60 text-[#3b82f6] bg-[#3b82f6]/10"
              : "border-border text-muted-foreground hover:border-border/80"
          }`}
        >
          AS-IS — 현재 구조
        </button>
        <button
          onClick={() => setMode("tobe")}
          className={`font-mono text-xs uppercase tracking-widest px-4 py-2 border rounded-sm transition-colors ${
            mode === "tobe"
              ? "border-[#00d395]/60 text-[#00d395] bg-[#00d395]/10"
              : "border-border text-muted-foreground hover:border-border/80"
          }`}
        >
          TO-BE — 목표 구조
        </button>
        <button
          onClick={() => setMode("partners")}
          className={`font-mono text-xs uppercase tracking-widest px-4 py-2 border rounded-sm transition-colors ${
            mode === "partners"
              ? "border-[#8247e5]/60 text-[#8247e5] bg-[#8247e5]/10"
              : "border-border text-muted-foreground hover:border-border/80"
          }`}
        >
          파트너사 역할 흐름도
        </button>
      </div>

      {mode === "asis" && (
        <div className="space-y-4">
          {/* AS-IS description banner */}
          <div className="border border-[#3b82f6]/30 bg-[#3b82f6]/5 rounded-sm px-4 py-3 flex gap-3">
            <div className="text-[#3b82f6] text-base shrink-0 mt-0.5">ℹ</div>
            <div>
              <div className="font-['Barlow_Condensed'] text-xs font-bold uppercase tracking-wide text-[#3b82f6] mb-1">AS-IS 개요</div>
              <p className="font-['Barlow'] text-xs text-muted-foreground leading-relaxed">
                사용자가 회원가입 후 지갑이 자동 생성되며, 카드 결제를 통해 코인(테너)을 구매하면 해당 코인이 사용자 지갑으로 입금됩니다.
                입금된 코인은 게임, 쇼핑몰 상품구입, 프로모션/추천 등 다양한 서비스에 직접 사용됩니다.
              </p>
            </div>
          </div>

          {/* AS-IS Flow Diagram */}
          <div className="bg-card border border-border rounded-sm p-8">
            <div className="flex flex-col items-center">

              {/* Step 1: 회원가입 */}
              <div className="flex items-start gap-3">
                <FlowBox label="사용자" sublabel="신규 가입" color="blue" icon="👤" />
                <div className="flex items-center pt-8">
                  <div className="w-8 h-px bg-border" />
                  <div className="w-0 h-0 border-t-4 border-b-4 border-l-4 border-t-transparent border-b-transparent border-l-muted-foreground" />
                </div>
                <div className="flex flex-col items-center">
                  <FlowBox label="회원가입" sublabel="이메일 + 비밀번호" color="blue" icon="📝" />
                  <FlowArrow color="#3b82f6" label="자동 생성" />
                  <FlowBox label="지갑 생성" sublabel="Non-custodial · Polygon" color="green" icon="🔐" />
                </div>
              </div>

              <FlowArrow color="#f59e0b" label="카드 결제" />

              {/* Step 2: 결제 & 구매 */}
              <div className="flex items-center gap-4">
                <FlowBox label="카드 결제" sublabel="신용카드 / 체크카드" color="yellow" icon="💳" />
                <div className="flex items-center">
                  <div className="w-6 h-px bg-border" />
                  <div className="w-0 h-0 border-t-4 border-b-4 border-l-4 border-t-transparent border-b-transparent border-l-muted-foreground" />
                </div>
                <FlowBox label="코인 구매" sublabel="Transak (테너 코인)" color="yellow" icon="🪙" />
              </div>

              <FlowArrow color="#00d395" label="지갑 입금" />

              {/* Step 3: 사용자 지갑 */}
              <FlowBox label="사용자 지갑" sublabel="코인 보유 · Polygon 주소" color="green" icon="👛" wide />

              {/* Step 4: 사용처 분기 */}
              <div className="mt-2 w-full max-w-2xl">
                <UsageBranch
                  color="#8247e5"
                  items={[
                    { icon: "🎮", label: "게임", detail: "인게임 재화 구매" },
                    { icon: "🛒", label: "쇼핑몰", detail: "상품 구입 결제" },
                    { icon: "🎁", label: "프로모션", detail: "이벤트 참여" },
                    { icon: "👥", label: "추천", detail: "리워드 지급" },
                  ]}
                />
              </div>
            </div>
          </div>

          {/* AS-IS Flow Table */}
          <div className="bg-card border border-border rounded-sm overflow-hidden">
            <div className="px-4 py-2 border-b border-border">
              <Tag color="blue">AS-IS 단계별 흐름</Tag>
            </div>
            <div className="divide-y divide-border/50">
              {[
                { step: "01", actor: "사용자", action: "회원가입 (이메일 + 비밀번호)", note: "이메일 인증 OTP 포함" },
                { step: "02", actor: "App (자동)", action: "지갑 생성 — ethers.js Wallet.createRandom()", note: "12단어 시드 구문 → 기기 Keychain에 암호화 저장" },
                { step: "03", actor: "사용자", action: "카드 결제로 코인(테너) 구매 요청", note: "Transak SDK WebView 진입" },
                { step: "04", actor: "Transak", action: "카드 결제 처리 완료 → 사용자 Polygon 지갑에 코인 직접 입금", note: "서버를 거치지 않고 블록체인 직접 전송" },
                { step: "05", actor: "NestJS", action: "Transak Webhook 수신 → 구매 내역 DB 저장 + FCM Push 알림", note: "ORDER_COMPLETED 이벤트 처리" },
                { step: "06", actor: "사용자", action: "보유 코인으로 게임 / 쇼핑 / 프로모션 / 추천 서비스 이용", note: "각 서비스에서 코인 차감 처리" },
              ].map((row) => (
                <div key={row.step} className="grid grid-cols-[2.5rem_9rem_1fr_1fr] gap-4 items-start px-4 py-3">
                  <span className="font-mono text-xs text-muted-foreground pt-0.5">{row.step}</span>
                  <span className="font-mono text-xs text-[#3b82f6] font-bold">{row.actor}</span>
                  <span className="font-['Barlow'] text-sm text-foreground">{row.action}</span>
                  <span className="font-mono text-xs text-muted-foreground">{row.note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {mode === "tobe" && (
        <div className="space-y-4">
          {/* TO-BE description banner */}
          <div className="border border-[#00d395]/30 bg-[#00d395]/5 rounded-sm px-4 py-3 flex gap-3">
            <div className="text-[#00d395] text-base shrink-0 mt-0.5">✦</div>
            <div>
              <div className="font-['Barlow_Condensed'] text-xs font-bold uppercase tracking-wide text-[#00d395] mb-1">TO-BE 개요</div>
              <p className="font-['Barlow'] text-xs text-muted-foreground leading-relaxed">
                파트너 PG사를 통해 카드 및 계좌 결제를 지원하고, 코인 판매사가 사용자 지갑에 직접 입금합니다.
                게임은 충전시스템과 연동하여 게임 포인트로 자동 충전되며, 원하는 플랫폼은 코인을 포인트로 변환하여 계정 보유금에 충전 처리됩니다.
              </p>
            </div>
          </div>

          {/* TO-BE Flow Diagram */}
          <div className="bg-card border border-border rounded-sm p-8">
            <div className="flex flex-col items-center">

              {/* Step 1: 가입 + 지갑 */}
              <div className="flex items-start gap-3">
                <FlowBox label="사용자" sublabel="신규 가입" color="blue" icon="👤" />
                <div className="flex items-center pt-8">
                  <div className="w-8 h-px bg-border" />
                  <div className="w-0 h-0 border-t-4 border-b-4 border-l-4 border-t-transparent border-b-transparent border-l-muted-foreground" />
                </div>
                <div className="flex flex-col items-center">
                  <FlowBox label="회원가입" sublabel="이메일 / SNS 로그인" color="blue" icon="📝" />
                  <FlowArrow color="#3b82f6" label="자동 생성" />
                  <FlowBox label="지갑 생성" sublabel="Non-custodial · Polygon" color="green" icon="🔐" />
                </div>
              </div>

              <FlowArrow color="#f59e0b" label="결제 요청" />

              {/* Step 2: 파트너 PG */}
              <div className="flex items-center gap-4">
                <FlowBox label="카드 결제" sublabel="신용 / 체크카드" color="yellow" icon="💳" />
                <div className="flex items-center">
                  <div className="w-6 h-px bg-border" />
                  <div className="w-0 h-0 border-t-4 border-b-4 border-l-4 border-t-transparent border-b-transparent border-l-muted-foreground" />
                </div>
                <FlowBox label="파트너 PG사" sublabel="결제 승인 · 정산" color="yellow" icon="🏦" wide />
                <div className="flex items-center">
                  <div className="w-6 h-px bg-border" />
                  <div className="w-0 h-0 border-t-4 border-b-4 border-l-4 border-t-transparent border-b-transparent border-l-muted-foreground" />
                </div>
                <FlowBox label="계좌이체" sublabel="은행 계좌 직접 결제" color="yellow" icon="🏧" />
              </div>

              <FlowArrow color="#8247e5" label="구매 완료 통보" />

              {/* Step 3: 코인 판매사 */}
              <FlowBox label="코인 판매사" sublabel="테너 코인 발행 · 관리" color="purple" icon="🏢" wide />

              <FlowArrow color="#00d395" label="코인 입금 (온체인)" />

              {/* Step 4: 사용자 지갑 */}
              <FlowBox label="사용자 지갑" sublabel="Polygon 주소 · 코인 보유" color="green" icon="👛" wide />

              {/* Step 5: 플랫폼 분기 */}
              <div className="mt-2 w-full max-w-3xl">
                <div className="flex flex-col items-center w-full">
                  {/* branch lines */}
                  <div className="relative w-full flex items-start justify-center" style={{ height: 36 }}>
                    <div className="absolute top-0 left-1/2 w-px h-5" style={{ backgroundColor: "#00d39560" }} />
                    <div className="absolute top-5 h-px" style={{ backgroundColor: "#00d39540", left: "5%", right: "5%" }} />
                    {[0, 1].map((i) => (
                      <div
                        key={i}
                        className="absolute top-5 w-px"
                        style={{ backgroundColor: "#00d39560", height: 16, left: i === 0 ? "25%" : "75%" }}
                      />
                    ))}
                  </div>

                  <div className="flex gap-6 w-full justify-center">
                    {/* Game branch */}
                    <div className="flex flex-col items-center gap-2 flex-1 max-w-[280px]">
                      <div className="border border-[#8247e5]/50 bg-[#8247e5]/8 rounded-sm px-4 py-3 text-center w-full">
                        <div className="text-lg mb-0.5">🎮</div>
                        <div className="font-['Barlow_Condensed'] text-xs font-bold uppercase tracking-wide text-foreground">게임 플랫폼</div>
                        <div className="font-mono text-[11px] text-muted-foreground mt-0.5">충전시스템 연동</div>
                      </div>
                      <div className="flex flex-col items-center gap-0.5">
                        <div className="w-px h-3 bg-border" />
                        <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-muted-foreground" />
                      </div>
                      <div className="border border-[#8247e5]/50 bg-[#8247e5]/5 rounded-sm px-4 py-2 text-center w-full">
                        <div className="font-['Barlow_Condensed'] text-xs font-bold uppercase tracking-wide text-[#8247e5]">코인 → 게임 포인트</div>
                        <div className="font-mono text-[11px] text-muted-foreground mt-0.5">충전시스템 자동 연동</div>
                      </div>
                      <div className="flex flex-col items-center gap-0.5">
                        <div className="w-px h-3 bg-border" />
                        <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-muted-foreground" />
                      </div>
                      <div className="border border-[#00d395]/50 bg-[#00d395]/5 rounded-sm px-4 py-2 text-center w-full">
                        <div className="font-['Barlow_Condensed'] text-xs font-bold uppercase tracking-wide text-[#00d395]">게임 포인트 자동 충전</div>
                        <div className="font-mono text-[11px] text-muted-foreground mt-0.5">사용자 게임 계정 적용</div>
                      </div>
                    </div>

                    {/* Other platform branch */}
                    <div className="flex flex-col items-center gap-2 flex-1 max-w-[280px]">
                      <div className="border border-[#f59e0b]/50 bg-[#f59e0b]/8 rounded-sm px-4 py-3 text-center w-full">
                        <div className="text-lg mb-0.5">🛒</div>
                        <div className="font-['Barlow_Condensed'] text-xs font-bold uppercase tracking-wide text-foreground">파트너 플랫폼</div>
                        <div className="font-mono text-[11px] text-muted-foreground mt-0.5">쇼핑몰 / 서비스</div>
                      </div>
                      <div className="flex flex-col items-center gap-0.5">
                        <div className="w-px h-3 bg-border" />
                        <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-muted-foreground" />
                      </div>
                      <div className="border border-[#f59e0b]/50 bg-[#f59e0b]/5 rounded-sm px-4 py-2 text-center w-full">
                        <div className="font-['Barlow_Condensed'] text-xs font-bold uppercase tracking-wide text-[#f59e0b]">코인 → 포인트 변환</div>
                        <div className="font-mono text-[11px] text-muted-foreground mt-0.5">플랫폼별 환율 적용</div>
                      </div>
                      <div className="flex flex-col items-center gap-0.5">
                        <div className="w-px h-3 bg-border" />
                        <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-muted-foreground" />
                      </div>
                      <div className="border border-[#00d395]/50 bg-[#00d395]/5 rounded-sm px-4 py-2 text-center w-full">
                        <div className="font-['Barlow_Condensed'] text-xs font-bold uppercase tracking-wide text-[#00d395]">계정 보유금 충전</div>
                        <div className="font-mono text-[11px] text-muted-foreground mt-0.5">플랫폼 내 사용 가능</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* TO-BE Flow Table */}
          <div className="bg-card border border-border rounded-sm overflow-hidden">
            <div className="px-4 py-2 border-b border-border">
              <Tag color="green">TO-BE 단계별 흐름</Tag>
            </div>
            <div className="divide-y divide-border/50">
              {[
                { step: "01", actor: "사용자", action: "회원가입 → 지갑 자동 생성", note: "Non-custodial · 시드 구문 기기 저장" },
                { step: "02", actor: "사용자", action: "카드 또는 계좌이체로 코인 구매 요청", note: "파트너 PG사 결제 페이지 진입" },
                { step: "03", actor: "파트너 PG사", action: "카드 / 계좌 결제 승인 처리 및 정산", note: "결제 완료 시 코인 판매사에 통보" },
                { step: "04", actor: "코인 판매사", action: "사용자 Polygon 지갑으로 코인(테너) 직접 입금", note: "온체인 전송 · tx_hash 발급" },
                { step: "05a", actor: "게임 플랫폼", action: "충전시스템 연동 → 코인을 게임 포인트로 자동 변환 후 충전", note: "게임사 API 연동 · 1코인 = N포인트 환율 적용" },
                { step: "05b", actor: "파트너 플랫폼", action: "코인을 플랫폼 포인트로 변환 → 계정 보유금에 충전 처리", note: "쇼핑몰 / 서비스별 환율 정책 적용" },
              ].map((row) => (
                <div key={row.step} className="grid grid-cols-[2.5rem_9rem_1fr_1fr] gap-4 items-start px-4 py-3">
                  <span className="font-mono text-xs text-muted-foreground pt-0.5">{row.step}</span>
                  <span className="font-mono text-xs text-[#00d395] font-bold">{row.actor}</span>
                  <span className="font-['Barlow'] text-sm text-foreground">{row.action}</span>
                  <span className="font-mono text-xs text-muted-foreground">{row.note}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Key differences */}
          <div className="grid grid-cols-2 gap-3">
            {[
              {
                title: "파트너 PG사 연동",
                color: "yellow" as const,
                points: [
                  "기존 Transak 단일 온램프에서 다양한 파트너 PG사로 확장",
                  "카드 결제 외 계좌이체(가상계좌) 방식 추가 지원",
                  "국내 PG사(토스페이먼츠, KG이니시스 등) 연동 가능",
                  "결제 수수료 절감 및 결제 성공률 향상",
                ],
              },
              {
                title: "플랫폼 포인트 연동",
                color: "green" as const,
                points: [
                  "게임: 충전시스템 API 연동 → 코인 차감 + 게임 포인트 자동 적립",
                  "쇼핑몰: 코인 → 플랫폼 포인트 변환 API → 계정 보유금 충전",
                  "환율 정책은 플랫폼별 파트너 계약에 따라 달리 적용",
                  "실시간 충전 완료 Push 알림 (FCM) 발송",
                ],
              },
            ].map((card) => (
              <div key={card.title} className="bg-card border border-border rounded-sm p-4">
                <div className="mb-2"><Tag color={card.color}>{card.title}</Tag></div>
                <ul className="space-y-1.5">
                  {card.points.map((p, i) => (
                    <li key={i} className="flex gap-2 items-start">
                      <span className="text-[#00d395] font-mono text-xs shrink-0 mt-0.5">✓</span>
                      <span className="font-['Barlow'] text-xs text-muted-foreground leading-relaxed">{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
      {mode === "partners" && (
        <div className="space-y-6">

          {/* Overview banner */}
          <div className="border border-[#8247e5]/30 bg-[#8247e5]/5 rounded-sm px-4 py-3 flex gap-3">
            <div className="text-[#8247e5] text-base shrink-0 mt-0.5">◈</div>
            <div>
              <div className="font-['Barlow_Condensed'] text-sm font-bold uppercase tracking-wide text-[#8247e5] mb-1">파트너사 역할 분리 원칙</div>
              <p className="font-['Barlow'] text-sm text-muted-foreground leading-relaxed">
                통합 플랫폼(C)이 KYC·결제·정산의 허브 역할을 담당합니다. PG사(A)는 결제 승인에만 집중하고,
                코인판매사(B)는 코인 발행·입금에만 집중하여 각 주체의 책임이 명확하게 분리됩니다.
              </p>
            </div>
          </div>

          {/* Full end-to-end flow with swimlanes */}
          <div className="bg-card border border-border rounded-sm overflow-hidden">
            <div className="px-4 py-2 border-b border-border flex items-center gap-3">
              <Tag color="purple">전체 통합 흐름도 — Swimlane</Tag>
            </div>
            <div className="p-6 overflow-x-auto">
              <div className="min-w-[700px]">
                {/* Lane headers */}
                <div className="grid grid-cols-4 gap-0 mb-0">
                  {[
                    { label: "사용자", color: "#3b82f6" },
                    { label: "통합 플랫폼 (C)", color: "#8247e5" },
                    { label: "PG사 (A)", color: "#f59e0b" },
                    { label: "코인판매사 (B)", color: "#00d395" },
                  ].map((lane) => (
                    <div
                      key={lane.label}
                      className="px-3 py-2 text-center border-b border-r last:border-r-0"
                      style={{ borderColor: lane.color + "30", backgroundColor: lane.color + "10" }}
                    >
                      <span className="font-['Barlow_Condensed'] text-sm font-bold uppercase tracking-wide" style={{ color: lane.color }}>
                        {lane.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Swimlane rows */}
                {[
                  {
                    step: "01",
                    user: { text: "앱 설치 · 회원가입 요청", active: true },
                    platform: { text: "회원 계정 생성 · KYC 온보딩 시작", active: true },
                    pg: { text: "—", active: false },
                    coin: { text: "—", active: false },
                  },
                  {
                    step: "02",
                    user: { text: "신분증 사진 · 주민번호 전송", active: true },
                    platform: { text: "KYC 검증 처리\n(신분증 OCR · 주민번호 확인 · 얼굴인식)", active: true },
                    pg: { text: "—", active: false },
                    coin: { text: "—", active: false },
                  },
                  {
                    step: "03",
                    user: { text: "KYC 완료 · Non-custodial 지갑 생성 (기기 내)", active: true },
                    platform: { text: "KYC 상태 DB 저장\n지갑 주소 등록 수신", active: true },
                    pg: { text: "—", active: false },
                    coin: { text: "—", active: false },
                  },
                  {
                    step: "04",
                    user: { text: "코인 구매 요청\n(금액 입력)", active: true },
                    platform: { text: "KYC 완료 여부 확인\n→ 결제 페이지 진입 허용", active: true },
                    pg: { text: "—", active: false },
                    coin: { text: "—", active: false },
                  },
                  {
                    step: "05",
                    user: { text: "카드 / 계좌이체 결제", active: true },
                    platform: { text: "PG사(A)로 결제 요청 중계", active: true },
                    pg: { text: "결제 승인 · 처리\n(카드사 / 은행 연동)", active: true },
                    coin: { text: "—", active: false },
                  },
                  {
                    step: "06",
                    user: { text: "—", active: false },
                    platform: { text: "결제 완료 웹훅 수신\n코인 발행 요청 생성", active: true },
                    pg: { text: "결제 완료 웹훅\n→ 플랫폼(C)에 전송", active: true },
                    coin: { text: "—", active: false },
                  },
                  {
                    step: "07",
                    user: { text: "—", active: false },
                    platform: { text: "코인판매사(B)에\n입금 지시 API 호출", active: true },
                    pg: { text: "—", active: false },
                    coin: { text: "입금 지시 수신\n사용자 Polygon 지갑에 코인 전송", active: true },
                  },
                  {
                    step: "08",
                    user: { text: "코인 입금 완료\nPush 알림 수신", active: true },
                    platform: { text: "TX 해시 기록\n정산 데이터 처리", active: true },
                    pg: { text: "—", active: false },
                    coin: { text: "TX 해시 플랫폼(C)에 회신\n입금 완료 처리", active: true },
                  },
                  {
                    step: "09",
                    user: { text: "—", active: false },
                    platform: { text: "PG사(A) ↔ 코인판매사(B)\n정산 처리 완료", active: true },
                    pg: { text: "정산 완료\n(플랫폼C에 정산금 지급)", active: true },
                    coin: { text: "정산 수령\n(플랫폼C로부터)", active: true },
                  },
                ].map((row, rowIdx) => (
                  <div key={row.step} className={`grid grid-cols-4 gap-0 ${rowIdx % 2 === 0 ? "bg-secondary/20" : ""}`}>
                    {[
                      { cell: row.user, color: "#3b82f6" },
                      { cell: row.platform, color: "#8247e5" },
                      { cell: row.pg, color: "#f59e0b" },
                      { cell: row.coin, color: "#00d395" },
                    ].map((col, colIdx) => (
                      <div
                        key={colIdx}
                        className="px-3 py-2.5 border-r last:border-r-0 border-border/30 min-h-[52px] flex items-start gap-2"
                      >
                        {colIdx === 0 && (
                          <span className="font-mono text-[11px] text-muted-foreground shrink-0 pt-0.5 w-5">{row.step}</span>
                        )}
                        {col.cell.active ? (
                          <div
                            className="flex-1 rounded-sm px-2 py-1.5 text-center"
                            style={{ backgroundColor: col.color + "12", border: `1px solid ${col.color}30` }}
                          >
                            {col.cell.text.split("\n").map((line, i) => (
                              <div key={i} className="font-['Barlow'] text-sm text-foreground leading-relaxed">{line}</div>
                            ))}
                          </div>
                        ) : (
                          <div className="flex-1 flex items-center justify-center">
                            <span className="font-mono text-[10px] text-border">·</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Three partner role cards */}
          <div className="grid grid-cols-3 gap-4">

            {/* PG사 (A) */}
            <div className="bg-card border border-[#f59e0b]/40 rounded-sm overflow-hidden">
              <div className="px-4 py-3 border-b border-[#f59e0b]/30 bg-[#f59e0b]/8">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-xs text-[#f59e0b]">PARTNER-A</span>
                </div>
                <div className="font-['Barlow_Condensed'] text-base font-bold uppercase tracking-wide text-foreground">PG사</div>
                <div className="font-mono text-sm text-[#f59e0b]">Payment Gateway</div>
              </div>
              <div className="p-4 space-y-3">
                <div>
                  <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-1.5">핵심 역할</div>
                  <ul className="space-y-1.5">
                    {[
                      "카드사 / 은행과 직접 결제 승인 처리",
                      "결제 성공·실패 웹훅을 플랫폼(C)에 전송",
                      "환불·취소 요청 처리",
                      "정산금을 플랫폼(C)에 지급",
                    ].map((t, i) => (
                      <li key={i} className="flex gap-1.5 items-start">
                        <span className="text-[#f59e0b] font-mono text-xs shrink-0 mt-0.5">›</span>
                        <span className="font-['Barlow'] text-sm text-muted-foreground leading-relaxed">{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-border/50 pt-3">
                  <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-1.5">책임 범위</div>
                  <div className="flex flex-wrap gap-1">
                    {["결제 승인", "카드사 연동", "은행 계좌이체", "정산"].map((t) => (
                      <span key={t} className="font-mono text-[11px] px-1.5 py-0.5 rounded-sm border border-[#f59e0b]/30 text-[#f59e0b] bg-[#f59e0b]/8">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="border-t border-border/50 pt-3">
                  <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-1.5">비책임 범위</div>
                  <div className="flex flex-wrap gap-1">
                    {["KYC", "코인 발행", "지갑 관리"].map((t) => (
                      <span key={t} className="font-mono text-[11px] px-1.5 py-0.5 rounded-sm border border-border text-muted-foreground">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 통합 플랫폼 (C) */}
            <div className="bg-card border border-[#8247e5]/40 rounded-sm overflow-hidden">
              <div className="px-4 py-3 border-b border-[#8247e5]/30 bg-[#8247e5]/8">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-xs text-[#8247e5]">PARTNER-C · HUB</span>
                </div>
                <div className="font-['Barlow_Condensed'] text-base font-bold uppercase tracking-wide text-foreground">통합 플랫폼</div>
                <div className="font-mono text-sm text-[#8247e5]">Orchestrator · KYC Owner</div>
              </div>
              <div className="p-4 space-y-3">
                <div>
                  <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-1.5">KYC 처리 흐름</div>
                  <div className="space-y-1">
                    {[
                      { step: "1", text: "신분증 사진 수신 → OCR 텍스트 추출" },
                      { step: "2", text: "주민번호 수신 → 암호화 저장 (AES-256)" },
                      { step: "3", text: "얼굴 사진 대조 (Liveness Check)" },
                      { step: "4", text: "KYC 등급 부여 → DB 상태 업데이트" },
                    ].map((s) => (
                      <div key={s.step} className="flex gap-2 items-start">
                        <span
                          className="w-5 h-5 rounded-sm flex items-center justify-center font-mono text-[11px] font-bold text-white shrink-0 mt-0.5"
                          style={{ backgroundColor: "#8247e5" }}
                        >{s.step}</span>
                        <span className="font-['Barlow'] text-sm text-muted-foreground leading-relaxed">{s.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="border-t border-border/50 pt-3">
                  <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-1.5">오케스트레이터 역할</div>
                  <ul className="space-y-1.5">
                    {[
                      "PG사(A)에 결제 요청 중계",
                      "PG사 웹훅 수신 → 코인판매사(B)에 입금 지시",
                      "게임·쇼핑 플랫폼 포인트 전환 API 관리",
                      "PG사 ↔ 코인판매사 간 정산 처리",
                    ].map((t, i) => (
                      <li key={i} className="flex gap-1.5 items-start">
                        <span className="text-[#8247e5] font-mono text-xs shrink-0 mt-0.5">›</span>
                        <span className="font-['Barlow'] text-sm text-muted-foreground leading-relaxed">{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-border/50 pt-3">
                  <div className="flex flex-wrap gap-1">
                    {["KYC 오너", "결제 중계", "입금 지시", "정산", "포인트 연동"].map((t) => (
                      <span key={t} className="font-mono text-[11px] px-1.5 py-0.5 rounded-sm border border-[#8247e5]/30 text-[#8247e5] bg-[#8247e5]/8">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 코인판매사 (B) */}
            <div className="bg-card border border-[#00d395]/40 rounded-sm overflow-hidden">
              <div className="px-4 py-3 border-b border-[#00d395]/30 bg-[#00d395]/8">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-xs text-[#00d395]">PARTNER-B</span>
                </div>
                <div className="font-['Barlow_Condensed'] text-base font-bold uppercase tracking-wide text-foreground">코인판매사</div>
                <div className="font-mono text-sm text-[#00d395]">Coin Issuer · VASP</div>
              </div>
              <div className="p-4 space-y-3">
                <div>
                  <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-1.5">핵심 역할</div>
                  <ul className="space-y-1.5">
                    {[
                      "플랫폼(C)의 입금 지시 API 수신",
                      "사용자 Polygon 지갑으로 코인 온체인 전송",
                      "TX 해시를 플랫폼(C)에 회신",
                      "VASP 신고 기관으로서 코인 발행 법적 책임",
                    ].map((t, i) => (
                      <li key={i} className="flex gap-1.5 items-start">
                        <span className="text-[#00d395] font-mono text-xs shrink-0 mt-0.5">›</span>
                        <span className="font-['Barlow'] text-sm text-muted-foreground leading-relaxed">{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-border/50 pt-3">
                  <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-1.5">코인 입금 흐름</div>
                  <div className="space-y-1">
                    {[
                      { step: "1", text: "플랫폼(C) → POST /issue-coin { address, amount }" },
                      { step: "2", text: "내부 검증 (잔고 확인, 한도 체크)" },
                      { step: "3", text: "Polygon 네트워크 온체인 전송" },
                      { step: "4", text: "TX 해시 플랫폼(C)에 콜백" },
                    ].map((s) => (
                      <div key={s.step} className="flex gap-2 items-start">
                        <span
                          className="w-5 h-5 rounded-sm flex items-center justify-center font-mono text-[11px] font-bold text-white shrink-0 mt-0.5"
                          style={{ backgroundColor: "#00d395" }}
                        >{s.step}</span>
                        <span className="font-['Barlow'] text-sm text-muted-foreground leading-relaxed">{s.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="border-t border-border/50 pt-3">
                  <div className="flex flex-wrap gap-1">
                    {["코인 발행", "온체인 전송", "VASP 신고", "TX 회신"].map((t) => (
                      <span key={t} className="font-mono text-[11px] px-1.5 py-0.5 rounded-sm border border-[#00d395]/30 text-[#00d395] bg-[#00d395]/8">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Settlement flow */}
          <div className="bg-card border border-border rounded-sm overflow-hidden">
            <div className="px-4 py-2 border-b border-border">
              <Tag color="yellow">정산 흐름 (Settlement Flow)</Tag>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-center gap-0 flex-wrap">
                {[
                  { label: "사용자", sublabel: "결제 완료", color: "#3b82f6", icon: "👤" },
                  null,
                  { label: "PG사 (A)", sublabel: "결제 수수료 차감 후\n정산금 플랫폼(C) 지급", color: "#f59e0b", icon: "🏦" },
                  null,
                  { label: "통합 플랫폼 (C)", sublabel: "수수료 차감 후\n코인판매사(B) 지급", color: "#8247e5", icon: "⚙️" },
                  null,
                  { label: "코인판매사 (B)", sublabel: "코인 발행 비용\n정산 수령", color: "#00d395", icon: "🪙" },
                ].map((item, i) =>
                  item === null ? (
                    <div key={i} className="flex items-center px-1">
                      <div className="h-px w-6 bg-border" />
                      <div className="w-0 h-0 border-t-[3px] border-b-[3px] border-l-[5px] border-t-transparent border-b-transparent border-l-muted-foreground" />
                    </div>
                  ) : (
                    <div
                      key={item.label}
                      className="rounded-sm px-3 py-2 text-center min-w-[130px] border"
                      style={{ borderColor: item.color + "50", backgroundColor: item.color + "10" }}
                    >
                      <div className="text-lg mb-0.5">{item.icon}</div>
                      <div className="font-['Barlow_Condensed'] text-xs font-bold uppercase tracking-wide text-foreground">{item.label}</div>
                      {item.sublabel.split("\n").map((line, li) => (
                        <div key={li} className="font-mono text-[11px] leading-tight mt-0.5" style={{ color: item.color }}>{line}</div>
                      ))}
                    </div>
                  )
                )}
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [active, setActive] = useState<Section>("overview");

  const renderSection = () => {
    switch (active) {
      case "overview": return <OverviewSection />;
      case "features": return <FeaturesSection />;
      case "techstack": return <TechStackSection />;
      case "security": return <SecuritySection />;
      case "api": return <APISection />;
      case "dataflow": return <DataFlowSection />;
      case "bizflow": return <BizFlowSection />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'Barlow', sans-serif" }}>
      {/* Top bar */}
      <header className="border-b border-border px-6 py-3 flex items-center justify-between sticky top-0 bg-background/95 backdrop-blur z-10">
        <div className="flex items-center gap-4">
          <div className="w-6 h-6 rounded-sm bg-[#8247e5] flex items-center justify-center">
            <span className="text-white text-xs font-mono font-bold">W</span>
          </div>
          <span className="font-['Barlow_Condensed'] text-sm font-bold uppercase tracking-widest text-foreground">Polygon Wallet Platform</span>
          <Tag color="purple">Non-Custodial</Tag>
          <Tag color="green">Polygon PoS</Tag>
        </div>
        <div className="font-mono text-[10px] text-muted-foreground">TECH SPEC v1.0</div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <nav className="w-56 shrink-0 border-r border-border min-h-[calc(100vh-49px)] p-4 sticky top-[49px] h-[calc(100vh-49px)] overflow-y-auto">
          <div className="space-y-0.5">
            {NAV.map((item) => (
              <button
                key={item.id}
                onClick={() => setActive(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-sm flex items-center gap-3 transition-colors group ${
                  active === item.id
                    ? "bg-[#8247e5]/15 text-[#8247e5]"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                <span className="font-mono text-[9px] opacity-60">{item.num}</span>
                <span className="font-['Barlow'] text-xs font-medium">{item.label}</span>
              </button>
            ))}
          </div>

          <div className="mt-8 pt-4 border-t border-border">
            <div className="font-mono text-[9px] text-muted-foreground uppercase tracking-widest mb-3">Stack Summary</div>
            <div className="space-y-1">
              {[
                { label: "React Native", color: "#3b82f6" },
                { label: "NestJS", color: "#8247e5" },
                { label: "Polygon", color: "#8247e5" },
                { label: "Transak", color: "#f59e0b" },
                { label: "Uniswap V3", color: "#00d395" },
                { label: "PostgreSQL", color: "#6b7280" },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                  <span className="font-mono text-[10px] text-muted-foreground">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </nav>

        {/* Content */}
        <main className="flex-1 p-8 min-w-0">
          {renderSection()}
        </main>
      </div>
    </div>
  );
}
