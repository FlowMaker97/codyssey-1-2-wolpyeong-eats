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
| `RestaurantDetailPage.jsx` | `/restaurants/:id` | 상세, 수정 링크, 삭제 확인 상자 |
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
