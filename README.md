# 월평동 교육장 맛집 노트 (Wolpyeong Eats)

**배포 주소:** [https://codyssey-1-2-wolpyeong-eats.vercel.app](https://codyssey-1-2-wolpyeong-eats.vercel.app)

Codyssey Mission 1-2 **「버튼 누르면 화면이 스르륵 바뀌는 요즘 웹사이트 만들기」** 과제용 React SPA입니다.  
대전 월평동 교육장을 기준으로 북쪽·남쪽 맛집을 기록하고, 검색·필터·상세·등록·수정·삭제까지 한 흐름으로 이어집니다.

배포 후에도 `/restaurants/어떤-id`처럼 주소를 직접 열면 호스팅 설정이 `index.html`로 되돌려 주므로 404가 나지 않습니다.

---

## 1. 프로젝트 개요

| 항목 | 내용 |
| --- | --- |
| 서비스 이름 | 월평동 교육장 맛집 노트 (Wolpyeong Eats) |
| 목적 | 교육장 주변 맛집의 구역, 대표 메뉴, 가격, 영업시간, 브레이크 타임, 평점, 메모를 관리 |
| 핵심 UX | React Router로 페이지를 갈아끼우는 SPA. 새로고침 없이 화면이 전환됩니다. |
| 데이터 | Supabase Postgres `restaurants` 테이블 + Auth |
| 공개 범위 | 목록·상세는 누구나 조회. 등록·수정·삭제·프로필은 로그인 후 이용 |
| 배포 URL | [https://codyssey-1-2-wolpyeong-eats.vercel.app](https://codyssey-1-2-wolpyeong-eats.vercel.app) |

### 네이버 지도에서 식당 찾기

맛집 목록에서 카드를 누른 뒤 상세 화면의 주소 아래 **네이버 지도에서 보기 ↗**를 선택하세요.
로그인 없이 새 탭에서 검색 결과가 열리고 기존 탭에는 상세 화면이 남습니다.

현재 데이터에는 네이버 장소 URL이 없어 식당명과 주소를 함께 검색합니다.
한밭대로·월평로·월평중로·월평서로와 해당 번길로 시작하는 짧은 주소에는 검색할 때만 `대전 서구`를 붙입니다.
예를 들어 `조풍연실비집 대전 서구 한밭대로570번길 32`로 검색합니다. 주소가 비어 있으면
식당명 뒤에 `대전 월평동`을 붙입니다. 검색어는 `encodeURIComponent`로 인코딩하며
같은 이름의 식당이 여러 곳이면 결과에서 주소를 확인하세요. 지도 API 키, SDK, 결제 설정은 필요 없습니다.

### 기술 스택

- React 18 + Vite (JavaScript, `.jsx` / `.js`)
- `react-router-dom` v6
- `@supabase/supabase-js`
- 순수 CSS (`:root` 디자인 토큰, 라이트/다크 테마)
- Vercel `rewrites`, Netlify `public/_redirects`

### 폴더 구조

```text
.
├── public/
│   ├── _redirects          # Netlify SPA fallback
│   └── favicon.svg
├── src/
│   ├── components/         # 재사용 UI (페이지와 분리)
│   ├── context/            # Theme / Toast / Auth 전역 상태
│   ├── hooks/              # Supabase 목록·상세 요청
│   ├── lib/                # supabase 클라이언트, 상수, 검증, 포맷
│   ├── pages/              # 라우트 단위 페이지
│   ├── App.jsx             # 라우트 테이블
│   ├── main.jsx            # Provider + BrowserRouter 진입점
│   └── index.css           # 디자인 토큰과 레이아웃
├── supabase/
│   └── schema.sql          # 테이블, RLS, 시드 10곳
├── .env.example            # VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY
├── vercel.json
└── README.md
```

페이지 컴포넌트는 `src/pages/`에만 두고, 버튼·입력·카드처럼 여러 화면에서 쓰는 UI는 `src/components/`에 둡니다.

---

## 2. 로컬 설치·실행 방법

Node.js 18 이상이 필요합니다.

```bash
npm install
cp .env.example .env
```

`.env`에 Supabase 프로젝트 URL과 anon key를 넣습니다. **실제 키는 Git에 올리지 않습니다.** `.gitignore`가 `.env`, `.env.local`, `.env.*.local`을 제외합니다.

```bash
npm run dev
```

브라우저에서 `http://localhost:5173`을 엽니다.

프로덕션 빌드와 미리보기:

```bash
npm run build
npm run preview
```

환경 변수가 비어 있어도 앱은 죽지 않습니다. `src/lib/supabase.js`의 `isSupabaseConfigured`가 false이면 데이터 화면에 `ErrorState`로 안내 문구를 보여 줍니다.

---

## 3. Supabase 설정과 Vercel 배포

### 3-1. 스키마 실행

1. [Supabase](https://supabase.com)에서 프로젝트를 만듭니다.
2. **SQL Editor**를 열고 `supabase/schema.sql` 전체를 붙여 넣은 뒤 실행합니다.
3. `restaurants` 테이블, RLS 정책, 월평동 맛집 10곳이 생성됩니다. 같은 스크립트를 다시 실행해도 시드가 중복되지 않습니다.

시드 가게:

- 북쪽: 조풍연실비집, 동해수산, 탄방골참순대, 묵은정칼국수&수제비
- 남쪽: 대왕성, 조마루감자탕, 소반, 일품양평해장국, 충남칼국수, 헬로케밥

### 3-2. Auth 이메일 확인 끄기

로컬·과제 시연에서는 가입 직후 바로 로그인되게 하는 편이 편합니다.

1. Supabase Dashboard → **Authentication** → **Providers** → **Email**
2. **Confirm email**을 끕니다.
3. 저장합니다.

이메일 확인이 켜져 있으면 회원가입 후 메일 인증을 해야 세션이 생깁니다. 로그인 화면은 그 경우에도 안내 토스트를 띄웁니다.

### 3-3. 프론트 환경 변수

`.env` 예시:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_ANON_KEY
```

anon key는 브라우저에 노출되는 공개 키입니다. 실제 보호는 RLS 정책이 담당합니다. service role key는 절대 프론트에 넣지 마세요.

### 3-4. Vercel 배포

라이브 배포: [https://codyssey-1-2-wolpyeong-eats.vercel.app](https://codyssey-1-2-wolpyeong-eats.vercel.app)

1. 이 저장소를 Vercel에 연결합니다.
2. Framework Preset은 Vite, Build Command는 `npm run build`, Output Directory는 `dist`입니다.
3. Environment Variables에 아래 두 값을 넣습니다.
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. 배포합니다.

`vercel.json`의 `rewrites`가 모든 경로를 `/index.html`로 보내므로 `/restaurants`, `/restaurants/:id`, `/login`, `/does-not-exist`를 새로고침해도 앱이 열립니다. Netlify는 `public/_redirects`의 `/* /index.html 200`이 같은 역할을 합니다.

### 3-5. 배포 환경 실동작 CRUD 검증 기록 (2026-12-22 KST)

라이브 배포: [https://codyssey-1-2-wolpyeong-eats.vercel.app](https://codyssey-1-2-wolpyeong-eats.vercel.app)  
배포된 앱이 사용하는 백엔드: Supabase `https://mikiopfboiqnqstxwryu.supabase.co` (배포 JS 번들 `/assets/index-D1kOWKHO.js` 안에 이 프로젝트 URL이 들어 있는 것을 확인)

검증 방법: 배포된 사이트의 HTML/JS 번들을 받아 SPA 라우팅과 연결된 Supabase 프로젝트를 확인하고, 배포 번들에 포함된 **공개 publishable key**(브라우저에 노출되는 공개 키, RLS로 보호됨)로 앱이 실제로 호출하는 것과 같은 Supabase REST/Auth 요청을 보내 CRUD를 순서대로 실행했습니다. 앱 코드의 요청과 대응 관계는 아래 표에 적었습니다. 검증용으로 만든 임시 행은 모두 삭제했고, DB는 원래의 월평동 맛집 10곳으로 돌아왔습니다.

#### (1) SPA 라우팅 확인 — 2026-12-22 10:53:41 KST

| 요청 경로 | HTTP 상태 | 응답 | 앱에서 렌더링되는 화면 |
| --- | --- | --- | --- |
| `/` | 200 | `index.html` (939B, `<div id="root">`) | `HomePage` |
| `/restaurants` | 200 | 동일한 `index.html` | `RestaurantListPage` (목록) |
| `/restaurants/ffe005ad-a520-4336-a6fb-81831bff7c6f` | 200 | 동일한 `index.html` | `RestaurantDetailPage` (상세) |
| `/restaurants/new` | 200 | 동일한 `index.html` | `ProtectedRoute` → `RestaurantCreatePage` (등록) |
| `/restaurants/ffe005ad-a520-4336-a6fb-81831bff7c6f/edit` | 200 | 동일한 `index.html` | `ProtectedRoute` → `RestaurantEditPage` (수정) |
| `/login` | 200 | 동일한 `index.html` | `LoginPage` |
| `/profile` | 200 | 동일한 `index.html` | `ProtectedRoute` → `ProfilePage` |
| `/does-not-exist` | 200 | 동일한 `index.html` | `NotFoundPage` (앱 내부 404) |

`/`, `/restaurants/x`, `/does-not-exist` 응답의 MD5가 모두 `9d5495250f692a3cc30be551765c8573`으로 같았습니다. `vercel.json`의 rewrite가 하위 경로를 모두 `index.html`로 돌려주고, 그다음 React Router가 화면을 고른다는 뜻입니다.

#### (2) 배포 백엔드 CRUD 단계별 기록

| 단계 | 시각 (KST) | 요청 | HTTP | 실제 응답 요약 | 앱에서의 대응 |
| --- | --- | --- | --- | --- | --- |
| 1. 목록 조회 (Read) | 10:53:15 | `GET /rest/v1/restaurants?select=...&order=name.asc` (비로그인) | 200 | **10건** 반환 (북쪽 4: 동해수산, 묵은정칼국수&수제비, 조풍연실비집, 탄방골참순대 / 남쪽 6: 대왕성, 소반, 일품양평해장국, 조마루감자탕, 충남칼국수, 헬로케밥) | `/restaurants` → `RestaurantListPage` → `useRestaurants`의 `.from('restaurants').select('*')` |
| 2. 상세 조회 (Read) | 10:53:17 | `GET /rest/v1/restaurants?id=eq.ffe005ad-a520-4336-a6fb-81831bff7c6f` (비로그인) | 200 | `대왕성` / 남쪽 / 중식 / 월평로 65 / 우동 / 11000 / 24시간 / 평점 4.8 / 메모 "기본기 탄탄 강추, 혼밥하기 좋음" | `/restaurants/:id` → `RestaurantDetailPage` → `useRestaurantDetail`의 `.eq('id', id).maybeSingle()` |
| 3. 비로그인 등록 시도 (RLS) | 10:53:17 | `POST /rest/v1/restaurants` (Authorization 없음) | **401** | `42501 new row violates row-level security policy for table "restaurants"` → **차단됨** | 비로그인 사용자는 `ProtectedRoute`가 `/login`으로 보내고, 우회해 요청해도 DB의 RLS가 막음 |
| 4. 회원가입 | 10:53:18 | `POST /auth/v1/signup` (임시 계정 `nato-verify-20261222105318@example.com`) | 200 | `access_token` 발급, user id `cdf326ca-95c7-4778-a389-2635488ffffb`, `email_confirmed_at` 즉시 기록 → Confirm email 꺼짐 확인 | `/login` 회원가입 탭 → `AuthContext.signUp` |
| 5. 로그인 | 10:53:19 | `POST /auth/v1/token?grant_type=password` | 200 | `access_token` 발급, `token_type: bearer`, `expires_in: 3600`, role `authenticated` | `/login` → `AuthContext.signIn` (`signInWithPassword`) |
| 6. 등록 (Create) | 10:53:19 | `POST /rest/v1/restaurants` (로그인 토큰, `Prefer: return=representation`) | **201** | 새 행 id `a2499fcd-9d5e-46ba-a35c-2250c832cc6c`, name `[검증용 임시] 네이토 CRUD 테스트`, rating 3.0, memo "배포 환경 CRUD 검증용 임시 데이터 (검증 후 삭제)", `user_id` = 로그인 사용자, `created_at` 2026-12-22T01:53:20Z (= 10:53:20 KST) | `/restaurants/new` → `RestaurantCreatePage` → `RestaurantForm` 검증 → `createRestaurant`의 `.insert(payload).select().single()` |
| 7. 수정 (Update) | 10:53:20 | `PATCH /rest/v1/restaurants?id=eq.a2499fcd-...` (로그인 토큰) | **200** | memo "배포 환경 CRUD 검증용 임시 데이터 (검증 후 삭제)" → **"수정 검증 완료: memo 변경"**, rating 3.0 → **4.2**, `updated_at` 01:53:20.19Z → 01:53:20.68Z (트리거가 갱신) | `/restaurants/:id/edit` → `RestaurantEditPage` → `RestaurantForm` → `updateRestaurant`의 `.update(payload).eq('id', id)` |
| 8. 수정 결과 재조회 | 10:53:20 | `GET /rest/v1/restaurants?id=eq.a2499fcd-...` | 200 | memo "수정 검증 완료: memo 변경", rating 4.2 → 수정 내용이 저장됨 | 수정 후 이동하는 상세 페이지의 재조회 |
| 9. 삭제 (Delete) | 10:53:21 | `DELETE /rest/v1/restaurants?id=eq.a2499fcd-...` (로그인 토큰, `Prefer: return=representation`) | **200** | 삭제된 행 1건 반환 (id `a2499fcd-9d5e-46ba-a35c-2250c832cc6c`) | `/restaurants/:id` → `RestaurantDetailPage` 삭제 확인 상자 → `removeRestaurant`의 `.delete().eq('id', id)` |
| 10. 삭제 확인 | 10:53:21 | `GET /rest/v1/restaurants?id=eq.a2499fcd-...` | 200 | `[]` → 해당 행 없음 | 삭제된 상세 주소는 `EmptyState` 표시 |
| 11. 목록 재조회 | 10:53:22 | `GET /rest/v1/restaurants?select=id,name` | 200 | **10건**, 1단계와 id 집합이 완전히 같음 → 원래 데이터로 복구 | 삭제 후 이동하는 `/restaurants` 목록 |

#### (3) 앱과 같은 방식의 삭제 요청과 비로그인 수정·삭제 차단 — 10:53:45 ~ 10:53:48 KST

앱의 삭제 코드는 `.delete().eq('id', id)`처럼 결과를 돌려받지 않으므로, 같은 조건으로 한 번 더 확인했습니다.

| 단계 | 시각 (KST) | 요청 | HTTP | 결과 |
| --- | --- | --- | --- | --- |
| 임시 행 추가 | 10:53:46 | `POST /rest/v1/restaurants` (로그인) | 201 | id `ca9e1de5-35a2-488a-9c8f-51ea288f0674` |
| 비로그인 삭제 시도 | 10:53:46 | `DELETE ...?id=eq.ca9e1de5-...` (Authorization 없음) | 204 | 응답은 204지만 RLS 때문에 삭제된 행이 0건 |
| 비로그인 수정 시도 | 10:53:46 | `PATCH ...?id=eq.ca9e1de5-...` `{"memo":"x"}` (Authorization 없음) | 204 | 수정된 행이 0건 |
| 위 두 시도 뒤 확인 | 10:53:46 | `GET ...?id=eq.ca9e1de5-...` | 200 | 행이 그대로 있고 `memo`는 `null` → **비로그인 수정·삭제 모두 반영되지 않음** |
| 로그인 삭제 (앱과 같은 요청) | 10:53:47 | `DELETE ...?id=eq.ca9e1de5-...` (로그인 토큰, 결과 반환 없음) | **204** | 삭제 성공 |
| 삭제 확인 | 10:53:47 | `GET ...?id=eq.ca9e1de5-...` | 200 | `[]` |
| 최종 목록 | 10:53:48 | `GET /rest/v1/restaurants?select=id` | 200 | **10건** |

#### (4) 검증 결과 요약

- **목록·상세 조회**: 비로그인 상태에서도 동작 (HTTP 200, 10건)
- **등록**: 로그인 후 HTTP 201, 새 `id` 발급
- **수정**: 로그인 후 HTTP 200, `memo`·`rating`·`updated_at` 변경 확인
- **삭제**: 로그인 후 HTTP 200(삭제된 행 반환) / 204(앱과 같은 요청), 이후 재조회 결과 `[]`
- **RLS**: 비로그인 등록은 401로 거부되고, 비로그인 수정·삭제는 반영되지 않음. 로그인 사용자의 CRUD는 모두 허용
- **정리**: 검증용 임시 행 2건은 모두 삭제했고, DB에는 월평동 맛집 10곳만 남아 있음

---

## 4. React 핵심 구조 설명 (동료평가·사전평가 대비 5대 항목)

### 4-1. 컴포넌트 분리 기준

**페이지 컴포넌트**는 URL 하나에 대응하고, 데이터 요청·필터 상태·제출 흐름을 조립합니다.  
**재사용 UI 컴포넌트**는 특정 라우트에 묶이지 않고, props로 모양과 동작이 바뀝니다.

페이지 (`src/pages/`):

| 파일 | 경로 | 역할 |
| --- | --- | --- |
| `HomePage.jsx` | `/` | 소개, 구역 통계, 바로가기, 평점 높은 맛집 미리보기 |
| `RestaurantListPage.jsx` | `/restaurants` | 검색, 구역/분류 필터, 정렬, 실시간 개수 |
| `RestaurantDetailPage.jsx` | `/restaurants/:id` | 상세, 네이버 지도 검색, 수정 링크, 삭제 확인 상자 |
| `RestaurantCreatePage.jsx` | `/restaurants/new` | 등록 폼 (`ProtectedRoute`) |
| `RestaurantEditPage.jsx` | `/restaurants/:id/edit` | 수정 폼 (`ProtectedRoute`) |
| `LoginPage.jsx` | `/login` | 로그인·회원가입 탭 |
| `ProfilePage.jsx` | `/profile` | 계정, 테마, 내가 등록한 맛집 (`ProtectedRoute`) |
| `NotFoundPage.jsx` | `*` | 404 안내 |

재사용 UI 컴포넌트 14개 (`src/components/`):

1. `Layout.jsx` — 헤더/내비, 테마 토글, 로그인 상태, `Outlet`, 푸터
2. `Button.jsx` — `variant`, `size`, `loading`, `disabled`, `type`, `onClick`, `children`
3. `Input.jsx` — 제어 입력, 라벨, 도움말/에러
4. `Select.jsx` — 제어 셀렉트, 옵션, 에러
5. `Textarea.jsx` — 제어 텍스트영역, 에러
6. `Card.jsx` — `hoverable`, `className`, `children`
7. `Badge.jsx` — `variant`, `children`
8. `LoadingState.jsx` — 공통 로딩 스피너
9. `ErrorState.jsx` — 공통 실패 UI + 다시 시도
10. `EmptyState.jsx` — 공통 빈 상태 + 행동 버튼
11. `RestaurantCard.jsx` — `React.memo`, 구역/분류/메뉴/가격/브레이크/평점, 상세 링크
12. `RestaurantForm.jsx` — 등록·수정 공용 폼, 검증, 제출 중 비활성, 입력 미리보기
13. `ToastContainer.jsx` — 전역 토스트 목록
14. `ProtectedRoute.jsx` — 비로그인 시 `/login`으로 보내고 `state.from`에 원래 경로 저장

페이지가 `RestaurantCard`를 직접 그리지 않고, 카드는 `restaurant` 객체만 받아 표시합니다. 폼도 Create/Edit 페이지가 제출 함수만 넘기고, 입력 상태는 폼 컴포넌트 안에서 관리합니다.

### 4-2. `props` vs `state` 차이와 상태 배치

- **props**: 부모가 자식에게 내려 주는 읽기 전용 값입니다. `RestaurantCard`의 `restaurant`, `Button`의 `variant`/`loading`이 여기에 해당합니다.
- **state**: 컴포넌트(또는 Context)가 스스로 기억하는 값입니다. 검색어, 로그인 세션, 테마, 토스트 목록이 state입니다.
- **하향 데이터 흐름**: `useRestaurants`가 목록을 가져오면 `RestaurantListPage`가 `filteredRestaurants`를 계산하고, 각 `RestaurantCard`에 `restaurant`를 props로 넘깁니다.
- **콜백 상향 전달**: 자식은 데이터를 직접 고치지 않고 `onChange`, `onRetry`, `onSubmit`, `onAction`을 호출합니다. 예를 들어 `ErrorState`의 다시 시도 버튼은 페이지가 넘긴 `handleRetry`를 실행하고, 페이지가 `refetch()`로 state를 갱신합니다.
- **Context 전역 상태**: 여러 페이지가 같이 써야 하는 값은 끌어올리지 않고 Context에 둡니다.
  - `ThemeContext`: 라이트/다크, `localStorage`, `prefers-color-scheme`
  - `ToastContext`: `showToast` 큐
  - `AuthContext`: `session`, `user`, `authLoading`, `signIn` / `signUp` / `signOut`

검색어처럼 목록 페이지에서만 쓰는 값은 페이지 `useState`에 두고, 로그인 여부처럼 헤더·보호 라우트·프로필이 함께 보는 값은 Context에 둡니다.

### 4-3. `useEffect` 실행 시점, 의존성 배열, cleanup

데이터 요청은 렌더링 중이 아니라 `useEffect`에서 합니다.

- `useRestaurants`: 마운트될 때, 그리고 `reloadKey`가 바뀔 때 목록을 다시 가져옵니다. 의존성 배열은 `[reloadKey]`입니다. `refetch()`는 `reloadKey`만 올립니다.
- `useRestaurantDetail`: `id` 또는 `reloadKey`가 바뀔 때 한 건을 가져옵니다. 의존성 배열은 `[id, reloadKey]`입니다. 다른 상세 주소로 이동하면 이전 요청 결과를 쓰지 않습니다.
- `AuthContext`: 마운트 시 `getSession()`을 호출하고 `onAuthStateChange`를 구독합니다.
- `ThemeContext`: `theme`이 바뀔 때 `document.documentElement`와 `localStorage`에 반영합니다.

언마운트 안전 처리:

```js
useEffect(() => {
  let cancelled = false

  async function load() {
    const { data, error } = await supabase.from('restaurants').select('*')
    if (cancelled) return
    // 여기서만 setState
  }

  load()
  return () => {
    cancelled = true
  }
}, [reloadKey])
```

화면을 빨리 벗어나거나 StrictMode에서 effect가 다시 실행돼도, 늦게 도착한 응답이 이미 사라진 컴포넌트의 state를 덮어쓰지 않습니다. Auth 구독은 cleanup에서 `subscription.unsubscribe()`를 호출합니다.

### 4-4. 비동기 4가지 상태의 공통 컴포넌트 통일

맛집 목록, 홈 통계, 상세, 프로필의 내 목록은 모두 같은 네 갈래로 그립니다.

| 상태 | 조건 | 공통 UI |
| --- | --- | --- |
| 로딩 | `loading === true` | `LoadingState` (`message`만 화면마다 다름) |
| 실패 | `error`가 있음 | `ErrorState` (`message`, `onRetry`) |
| 빈 상태 | 성공했지만 배열이 비었거나 상세가 없음 | `EmptyState` (`title`, `description`, `actionLabel`, `onAction`) |
| 성공 | 데이터가 있음 | 카드 그리드 또는 상세 카드 |

환경 변수가 없을 때도 실패로 보고 `ErrorState`를 보여 주므로, 설정 누락이 흰 화면이나 콘솔 예외로 이어지지 않습니다.

### 4-5. 라우팅 → 컴포넌트 → 상태 → 이벤트 → 렌더링 연결 흐름

큰 줄기는 항상 같습니다.

1. URL이 바뀌면 `App.jsx`의 `<Routes>`가 페이지를 고릅니다.
2. 페이지가 훅/Context에서 상태를 읽습니다.
3. 사용자가 입력·클릭하면 이벤트 핸들러가 상태를 바꿉니다.
4. 상태가 바뀌면 React가 해당 컴포넌트를 다시 렌더링합니다.

#### 필터링

| 단계 | 동작 |
| --- | --- |
| 라우팅 | `/restaurants` → `RestaurantListPage` |
| 상태 | `search`, `zone`, `category`, `sort` + 훅의 `restaurants` |
| 이벤트 | 검색창 `onChange` → `setSearch` |
| 계산 | `useMemo`가 필터·정렬된 목록과 북쪽/남쪽 개수를 다시 계산 |
| 렌더링 | `filter-count` 문구와 `RestaurantCard` 목록이 즉시 갱신 |

#### 등록 폼 미리보기

| 단계 | 동작 |
| --- | --- |
| 라우팅 | `/restaurants/new` → `ProtectedRoute` → `RestaurantCreatePage` |
| 상태 | `RestaurantForm`의 제어 입력 `values` |
| 이벤트 | 이름/가격 등을 입력하면 `handleChange`가 `values`를 갱신 |
| 렌더링 | `previewRestaurant`가 바뀌고 오른쪽 `RestaurantCard`가 입력과 같이 다시 그려짐 |
| 제출 | 검증 통과 후 `createRestaurant` → 상세 페이지로 이동 + 토스트 |

#### 삭제

| 단계 | 동작 |
| --- | --- |
| 라우팅 | `/restaurants/:id` → `RestaurantDetailPage` |
| 이벤트 | 삭제하기 → 인라인 확인 상자 표시 |
| 확인 | `removeRestaurant()` 호출, 버튼은 `loading` |
| 성공 | `/restaurants`로 이동하고 `showToast('맛집을 삭제했습니다.')` |
| 실패 | 확인 상자 안에 에러 문구를 남기고 상세 화면에 머무름 |

---

## 5. 보너스 3개 구현 정리

### 보너스 1. Context 전역 상태

- `ThemeProvider`: 헤더 토글과 프로필 토글이 같은 테마를 공유합니다. 값은 `localStorage`에 저장되고, 저장된 값이 없으면 OS의 `prefers-color-scheme`을 따릅니다.
- `ToastProvider`: 등록·수정·삭제·로그인 성공 메시지를 어느 페이지에서든 `showToast`로 띄웁니다. `ToastContainer`가 화면 오른쪽 아래에 큐를 그립니다.
- `AuthProvider`: 세션을 앱 시작 시 복원하고, 헤더의 로그인/로그아웃 표시와 `ProtectedRoute`가 같은 `user`를 봅니다.

### 보너스 2. `useMemo` / `useCallback` / `React.memo`

- `RestaurantListPage`는 필터·정렬 결과와 요약 개수를 `useMemo`로 계산합니다. 검색어가 바뀔 때만 다시 계산하고, 관련 없는 리렌더에서는 이전 결과를 재사용합니다.
- `handleRetry`, `handleResetFilters`, 상세 페이지의 `handleDelete` 등은 `useCallback`으로 감싸 자식에게 넘깁니다.
- `RestaurantCard`는 `React.memo`로 감싸, 부모가 다시 그려져도 `restaurant`와 `preview`가 같으면 카드 렌더를 건너뜁니다.

### 보너스 3. Supabase Auth + `ProtectedRoute`

- `LoginPage`에서 이메일/비밀번호로 로그인·회원가입을 합니다. 형식 검증, 제출 중 버튼 비활성, 실패 배너가 있습니다.
- `/restaurants/new`, `/restaurants/:id/edit`, `/profile`은 `ProtectedRoute`가 감쌉니다.
- 로그인하지 않은 사용자는 `/login`으로 이동하고, `location.state.from`에 원래 가려던 경로가 남습니다. 로그인에 성공하면 그 경로로 돌아갑니다.
- RLS는 조회를 공개하고, INSERT/UPDATE/DELETE는 `authenticated`에게만 허용합니다. 화면의 보호 라우트와 DB 정책이 같은 기준을 씁니다.

---

## 6. Supabase 선택 이유 및 연동 과정의 난점과 해결

### 6-1. 데이터 저장 방식 비교

| 기준 | **Supabase** | `localStorage` | JSON Server | Firebase (Firestore) | 직접 구축 (Express + PostgreSQL) |
| --- | --- | --- | --- | --- | --- |
| 데이터 영속성 | 클라우드 Postgres에 저장, 어느 기기에서 접속해도 같은 데이터 | 브라우저 안에만 저장, 다른 기기·브라우저와 공유 안 됨, 캐시 삭제 시 사라짐 | 서버 파일(`db.json`)에 저장 | 클라우드 문서 DB에 저장 | 서버 DB에 저장 |
| Vercel 정적 SPA 배포 | 별도 백엔드 서버 없이 `supabase-js`로 바로 연결 | 배포는 쉽지만 공유 데이터가 아님 | 별도 서버 호스팅 필요, Vercel 정적 배포만으로는 동작하지 않음 | 별도 서버 없이 SDK로 연결 | 백엔드 서버를 따로 배포·운영해야 함 |
| 인증(Auth) | 이메일/비밀번호 Auth 내장 | 없음 (직접 흉내 내야 함) | 없음 | Firebase Auth 내장 | 직접 구현 (세션/JWT, 비밀번호 해시) |
| 권한 제어 | RLS 정책으로 DB에서 조회/쓰기 권한 분리 | 없음 | 없음 | Security Rules | 서버 미들웨어로 직접 구현 |
| SQL 조회·스키마 재현 | SQL로 테이블·제약·트리거 정의, `schema.sql` 한 번 실행으로 재현 | 불가 | JSON 구조 | NoSQL, SQL 불가 | SQL 가능하지만 서버 코드 필요 |
| 비용 | 무료 티어로 과제 규모 충분 | 무료 | 무료(호스팅 비용 별도) | 무료 티어 있음 | 서버·DB 호스팅 비용/관리 필요 |

### 6-2. Supabase를 고른 이유

1. **백엔드 서버 없이 실제 클라우드 DB 사용**: 미션은 "Supabase 또는 Firebase"를 요구하고 백엔드 서버 직접 구현은 요구하지 않습니다. Vercel에 올린 정적 React SPA에서 `@supabase/supabase-js`만으로 Postgres에 접속할 수 있어, 서버를 따로 배포하지 않고도 모든 사용자가 같은 원격 데이터를 CRUD할 수 있습니다.
2. **`localStorage`와 달리 진짜 공유·영속 데이터**: 브라우저 저장소는 새로고침해도 남지만 다른 사람이나 다른 기기에서는 보이지 않습니다. 평가자가 배포 URL에서 등록한 맛집이 DB에 실제로 저장되는 구조가 필요해서 원격 DB를 택했습니다.
3. **보너스 과제(인증)와 맞는 Auth + RLS**: Supabase Auth로 로그인 흐름을 붙이고, RLS로 "조회는 누구나, 등록·수정·삭제는 로그인한 사용자만"이라는 규칙을 화면(`ProtectedRoute`)과 DB 양쪽에서 같은 기준으로 적용할 수 있었습니다.
4. **SQL 스키마로 재현 가능**: `supabase/schema.sql` 하나에 테이블, CHECK 제약, `updated_at` 트리거, RLS 정책, 시드 10곳을 담아 두어, 같은 환경을 SQL Editor에서 한 번에 다시 만들 수 있습니다. 문서형 DB보다 표 형태의 맛집 데이터(구역, 가격, 평점)를 다루기에도 맞았습니다.
5. **Postgres 기반이라 이후 확장에 유리**: 나중에 검색·정렬·관계 테이블이 필요해져도 SQL로 확장할 수 있습니다.

### 6-3. 연동 과정에서 겪은 난점과 해결

| # | 난점 | 원인 | 해결 |
| --- | --- | --- | --- |
| 1 | **RLS 정책 설계** | 테이블을 만들면 RLS가 켜진 상태에서 정책이 없으면 조회조차 막히고, 반대로 쓰기를 모두 열어 두면 누구나 데이터를 지울 수 있음 | `supabase/schema.sql`에서 `SELECT`는 모두에게(`using (true)`), `INSERT`/`UPDATE`/`DELETE`는 `to authenticated`에게만 허용하도록 정책을 나눔. 3-5절 검증에서 비로그인 등록은 401(`42501`)로 거부되고, 비로그인 수정·삭제는 반영되지 않는 것을 확인 |
| 2 | **회원가입 이메일 인증(Confirm email)** | Supabase 기본값은 이메일 확인이 켜져 있어서, 가입 직후 세션이 생기지 않아 평가자나 테스트 사용자가 바로 로그인 → CRUD를 확인하기 어려움 | 프로젝트 설정의 Authentication → Email에서 **Confirm email**을 끔. 3-5절 4단계에서 가입 직후 `access_token`이 발급되고 `email_confirmed_at`이 바로 기록된 것으로 확인. 켜져 있는 경우를 대비해 `LoginPage`는 메일 확인 안내 토스트도 보여 줌 |
| 3 | **Vercel 환경 변수와 누락 대비** | `VITE_` 환경 변수는 **빌드 시점**에 번들에 들어감. Vercel 대시보드에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`를 넣지 않거나 넣은 뒤 재배포하지 않으면 연결이 안 됨 | Vercel Environment Variables에 두 값을 등록하고 다시 배포. 코드에서는 `src/lib/supabase.js`의 `isSupabaseConfigured`가 값이 비었는지 검사하고, 비어 있으면 앱이 멈추는 대신 데이터 화면에 `ErrorState`로 안내 문구를 보여 주도록 처리 |
| 4 | **SPA 새로고침 404** | `/restaurants/:id` 같은 하위 경로에서 새로고침하거나 주소를 직접 열면, Vercel이 그 경로의 파일을 찾지 못해 404를 돌려줌 | `vercel.json`에 `"rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]`를 추가(Netlify용 `public/_redirects`도 함께 둠). 3-5절 (1)에서 모든 하위 경로가 200과 같은 `index.html`을 돌려주는 것을 확인 |

---

## 화면 경로 요약

| 경로 | 로그인 필요 | 설명 |
| --- | --- | --- |
| `/` | 아니오 | 홈 |
| `/restaurants` | 아니오 | 목록·검색·필터 |
| `/restaurants/:id` | 아니오 | 상세 (수정·삭제는 로그인 후) |
| `/restaurants/new` | 예 | 등록 |
| `/restaurants/:id/edit` | 예 | 수정 |
| `/login` | 아니오 | 로그인·회원가입 |
| `/profile` | 예 | 내 정보와 내가 등록한 맛집 |
| 그 외 | 아니오 | 404 |

---

## 보안 메모

- `.env`는 커밋하지 않습니다.
- 저장소에는 `.env.example`만 있습니다.
- 브라우저에는 anon key만 두고, 쓰기는 Supabase Auth 세션과 RLS로 제한합니다.
