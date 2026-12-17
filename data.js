// =============================================================
//  이 파일만 고치면 사이트 내용이 바뀝니다.
//
//  새 작업 추가: works 배열 맨 위에 { ... } 한 덩어리를 복사해서 붙이고 내용 수정
//    type   : "paper" (논문/글) 또는 "project" (만든 것)
//    year / month : 연도와 달(1~12, 선택). 목록에 "2026 11" 처럼 나오고 최신이 위로 갑니다.
//    file   : PDF 등 파일 → papers/ 폴더에 넣고 경로 적기
//    image  : 미리보기 이미지 → images/ 폴더에 넣고 경로 적기
//    link / code : 외부 주소(데모 등), 코드 저장소
//    venue  : (선택) 어디에 낸 글인지, 어떤 성격의 작업인지 한 마디. 없어도 됩니다.
//    subtitle : (선택) 제목 아래 작게 나오는 한 줄 (영문 제목 등)
//    files  : (선택) 언어별 PDF가 여러 개일 때 file 대신 사용
//             files: [{ label: "한국어", path: "papers/a-ko.pdf" }, { label: "English", path: "papers/a-en.pdf" }]
//  PDF는 사이트 안에서 바로 읽기(팝업)와 다운로드가 모두 됩니다.
//
//  상세 페이지 (제목을 누르면 열리는 전체 화면 페이지, work.html?id=...)
//    id         : 영문 소문자·숫자·하이픈으로 된 고유 이름. 있으면 제목이 상세 페이지로 연결됩니다.
//    subheading / subheading_en : 국문/영문 부제
//    abstract / abstract_en     : 국문/영문 초록 (문단은 \n\n 으로 구분)
//    keywords / keywords_en     : 국문/영문 주제어
//    screenshots : (선택) 상세 페이지에 나오는 화면 캡처. images/ 폴더에 넣고 경로와 설명 적기
//             screenshots: [{ src: "images/a-1.png", caption: "첫 화면" }, ...]
//             image 를 비워 두면 첫 캡처가 목록 카드의 미리보기로도 쓰입니다.
//  목차와 쪽수는 PDF에서 자동으로 읽어 옵니다.
//  쓰지 않는 항목은 "" 로 두거나 아예 지우면 화면에 안 나옵니다.
//  최신 연도가 위로 자동 정렬되고, 같은 해 안에서는 위에 적은 것이 먼저 나옵니다.
// =============================================================

window.SITE = {
  title: "uxixs",
  subtitle: "Works archive",

  // 첫 화면 제목 아래 짧은 소개 (한두 문장). 끄려면 ""
  intro: "",

  // 소개 아래 링크. 끄려면 []
  links: [
    { label: "GitHub", url: "https://github.com/uxixs" },
  ],

  // 상세 페이지 아래 댓글·공감 (giscus, GitHub Discussions 에 저장). 끄려면 comments: null
  comments: {
    repo: "uxixs/uxixs.github.io",
    repoId: "R_kgDOVuWQlA",
    category: "Announcements",
    categoryId: "DIC_kwDOVuWQlM4DLO95",
  },

  works: [
    {
      id: "exact-abp-width-perm4",
      type: "paper",
      title: "The Exact Homogeneous Algebraic Branching Program Width of the 4×4 Permanent Is Six",
      subheading: "",
      subtitle: "",
      subheading_en: "",
      year: 2026,
      month: 12,
      venue: "",
      description: "4×4 퍼머넌트를 계산하는 동차 ABP의 정확한 폭을 외곽 층 정규화와 핵 벡터 분석으로 결정하고 Lean 4로 형식화했습니다.",
      abstract: "We determine the exact homogeneous (layered, length-4) algebraic branching program width of the $4\\times4$ permanent over $\\mathbb{C}$: $w(\\mathrm{Perm}_4)=6$. The upper bound is Nisan's construction, whose middle layer is indexed by the $\\binom{4}{2}=6$ two-element subsets of the columns. For the lower bound we start from an arbitrary width-5 program and normalize its outer layers so that they match the Laplace expansion $\\mathrm{Perm}_4=r_1^{\\mathsf{T}}T\\,r_4$ along the first and fourth rows, where $T$ is a symmetric $4\\times4$ matrix of bilinear forms with $\\det T=-4F_8$. If the two remaining outer linear forms $\\ell_0,\\mu_0$ are linearly dependent, then $T$ or its restriction to a hyperplane factors through width 5, and we show that no such factorization exists. If they are independent, we find orthogonal kernel vectors of the two middle factors on the 6-space $\\{\\ell_0=\\mu_0=0\\}$; this forces $F_8$ to vanish there, which happens only on sixteen coordinate subspaces, and on each of them a direct analysis rules out this configuration. Every step is formalized in Lean 4 with Mathlib, with no $\\texttt{sorry}$ and only the standard axioms.",
      abstract_en: "",
      keywords: [],
      keywords_en: [],
      tags: ["대수적 복잡도", "ABP", "퍼머넌트", "Lean 4"],
      files: [{"label": "English", "path": "papers/exact-abp-width-perm4-en.pdf"}],
      link: "https://uxixs.github.io/research/exact-abp-width-perm4/",
      code: "https://github.com/uxixs/Perm4",
      image: ""
    },
    {
      id: "border-width-permanent",
      type: "paper",
      title: "A Border Lower Bound for the Homogeneous ABP Width of the Permanent",
      subheading: "",
      subtitle: "",
      subheading_en: "",
      year: 2026,
      month: 12,
      venue: "Preprint",
      description: "퍼머넌트를 계산하는 동차 ABP의 border 폭에 대해, 행렬식의 기약성과 곱 집합의 닫힘을 이용한 하한을 증명했습니다.",
      abstract: "Let $\\underline w(f)$ denote the border width of homogeneous algebraic branching programs computing a form $f$: the least $w$ such that $f$ is a coefficientwise limit of polynomials $u^TM_1\\cdots M_{d-2}v$, where all entries are linear forms and all inner dimensions are at most $w$. We prove that $\\underline w(\\mathrm{Perm}_n)\\ge n+1$ for every $n\\ge4$. In particular $\\underline w(\\mathrm{Perm}_4)\\ge5$.\n\nThe proof first shows that the two outer layers of any approximating family converge to a single coordinate row. A mixed second derivative then turns the problem into a factorization $T^{(n)}=\\lim\\prod_{m=1}^{n-2}\\bar\\alpha_m$ of an explicit $n\\times n$ matrix of subpermanents. The contradiction comes from two facts: $\\det T^{(n)}$ is absolutely irreducible, and products of forms of fixed degrees constitute a closed set. We prove the irreducibility for all $n$ through a closed formula on a linear slice. The argument does not apply to the determinant, and it stops at width $n+1$; we explain both.\n\nThe bound exceeds the trivial bound $n$ by one. For large $n$ it is weaker than what follows from the recent $\\Omega(n^3)$ lower bound for border determinantal complexity. Its interest lies in small $n$ and in the shortness of the argument.",
      abstract_en: "",
      keywords: ["algebraic branching programs", "border complexity", "permanent", "geometric complexity theory"],
      keywords_en: [],
      tags: ["대수적 복잡도", "ABP", "퍼머넌트", "border 복잡도"],
      files: [{"label": "English", "path": "papers/border-width-permanent-en.pdf"}],
      link: "https://uxixs.github.io/research/border-width-permanent/",
      code: "",
      image: ""
    },
    {
      id: "nextday",
      type: "project",
      title: "Nextday",
      subheading: "한국 주식 다음 날 장중 상대 강도 예측·백테스트·모의 투자 데스크톱 앱",
      year: 2026,
      month: 11,
      venue: "Windows 데스크톱 앱 · v0.1.0",
      description: "한국 전 종목 시세로 다음 날 장중 상대 강도를 예측하고 백테스트·모의 투자까지 하는 Rust 데스크톱 앱을 만들었습니다.",
      abstract: "한국 주식 전 종목의 시세를 받아, 학습한 AI 모델로 다음 날 장중 상대 강도를 예측하는 Windows 데스크톱 앱입니다. Rust와 egui로 만들었고, 학습한 모델이 exe 안에 들어 있어 따로 설치할 것이 없습니다.\n\n화면은 오늘 예측, 모의 투자, 포트폴리오 백테스트(AI 모델 / 팩터+추세 전략), 모델 평가, 실행 기록 탭으로 나뉩니다. 위쪽의 [⟳ 시세 갱신 + 예측]을 누르면 전 종목 시세를 받아(몇 분) 예측을 만듭니다. 받은 시세와 모의 투자 기록은 exe 옆의 data\\ 폴더에 저장되므로, 폴더째 옮기면 기록도 함께 옮겨집니다.\n\n상장폐지 종목 시세와 DART 재무 데이터는 포함되어 있지 않아, 이 PC에서 받은 시세만으로 백테스트하면 상장폐지 종목이 빠져 결과가 실제와 다를 수 있습니다. 실제 주문은 나가지 않으며(모의 투자만), 투자 권유가 아닙니다.\n\n실행: Windows 10/11 64비트에서 exe를 원하는 폴더에 두고 더블클릭합니다. 서명하지 않은 개인 프로그램이라 \"Windows의 PC 보호\" 창이 뜨면 [추가 정보] → [실행]을 누르면 됩니다.",
      tags: ["Rust", "주식 예측", "백테스트", "모의 투자", "Windows"],
      files: [{ label: "v0.1.0 (.exe)", path: "projects/nextday-0.1.0.exe" }],
      image: "",
      screenshots: [
        // { src: "images/nextday-predict.png", caption: "오늘 예측 탭" },
        // { src: "images/nextday-backtest.png", caption: "포트폴리오 백테스트" },
      ],
    },
    {
      id: "wikirace",
      type: "project",
      title: "WikiRace",
      subheading: "위키백과 링크만 타고 목표 문서까지 가는 시간 기록 게임",
      year: 2026,
      month: 11,
      venue: "Chrome 확장 프로그램 · v0.1.0",
      description: "무작위 위키백과 문서에서 목표 문서까지 본문 링크만 따라가며 시간과 클릭 수를 겨루는 크롬 확장을 만들었습니다.",
      abstract: "위키백과의 무작위 출발 문서에서 무작위 목표 문서까지, 본문의 문서 링크만 눌러 도착하는 시간 기록 게임입니다. 영어판과 한국어판을 지원하고, 역사·과학·스포츠·음악 등 주제를 골라 그 분야 안에서만 문서를 뽑을 수 있습니다. 시작 지점은 무작위 문서 또는 지금 열린 문서 중에서 고르며, 목표와 정확히 일치해야 하는 방식과 제목이 낱말 단위로 겹치면 인정하는 방식 중 채점 기준을 정할 수 있습니다.\n\n검색창, 문서 외 네임스페이스, 외부 링크는 잠기고, 뒤로 가기와 Ctrl+F는 허용합니다. 출발·목표 문서는 토막·동음이의·목록 문서를 걸러낸 뒤 링크 수와 최근 조회수로 고르며, 위키의 속도 제한에 걸리면 내장 문서 목록으로 대신합니다. 판이 끝나면 경로·시간·클릭 수가 기록으로 남습니다.\n\n설치: 압축을 푼 뒤 크롬에서 chrome://extensions 를 열고 개발자 모드를 켠 다음, \"압축해제된 확장 프로그램을 로드합니다\"로 manifest.json 이 들어 있는 폴더를 고르면 됩니다.",
      tags: ["Chrome 확장", "게임", "위키백과", "JavaScript"],
      files: [{ label: "v0.1.0 (.zip)", path: "projects/wikirace-0.1.0.zip" }],
      image: "",
      screenshots: [
        // { src: "images/wikirace-start.png", caption: "주제와 채점 방식 고르기" },
        // { src: "images/wikirace-result.png", caption: "도착 후 경로·시간 기록" },
      ],
    },
    {
      id: "ai-distribution",
      type: "paper",
      title: "인공지능 시대 분배 제도의 순환 구조 분석",
      subheading: "기본소득의 수요 유지 효과, 국제적 잉여 이전과 추출의 역설, 기술 추격을 중심으로",
      subtitle: "A Circular-Flow Analysis of Distribution Institutions in the Age of AI",
      subheading_en: "Basic Income and Aggregate Demand, the Extraction Paradox in International Surplus Transfer, and Technological Catch-up",
      year: 2026,
      month: 11,
      venue: "",
      description: "AI 기업 수익을 기본소득으로 돌려주는 분배 구조가 총수요를 유지할 수 있는지와 국가 간 잉여 이전의 영향을 순환 모형으로 분석했습니다.",
      abstract: "본 논문은 인공지능(AI) 기업 수익의 일부를 기본소득으로 환원하는 분배 구조가 총수요를 유지할 수 있는지를 단순 순환 모형으로 탐색한다. 첫째, 국내 순환 모형에서 정상상태 수요는 $Y^* = X/(1-m)$이며, 분배 제도는 계층 간 지출 성향의 차이를 통해서만 수요에 영향을 미친다. 자본 소유자의 저축이 국내 투자로 충분히 환류하지 않는 조건에서는 이윤에 대한 국민 지분의 확대가 기본소득 환원율의 상향보다 수요 유지에 유리하다. 이 순위는 한국 통계를 참조한 대리 설정에서도 유지되나, 효과의 크기는 소비성향 격차에 민감하다. 둘째, 선진국이 순이전율을 선택하고 후진국의 대응이 제한된다는 가정 아래 두 나라 모형을 수치적으로 풀면, 선진국의 현재가치를 극대화하는 경로는 성장을 허용한 뒤 동결하는 형태이며, 연속시간·무한 시평에서 동결 수준은 닫힌 해 $\\hat{Y} = Y_{\\max}(1-\\rho v/e)$로 주어진다. 이로부터 종속이론의 두 갈래(저발전의 발전, 종속적 발전)가 두 개의 임계 할인율로 갈린다. 후진국에 충분히 저렴한 외부 선택지가 있으면 동결은 불가능하다. 셋째, 두 모형을 결합하여 순이전이 세계 수요에 미치는 효과가 두 나라 이전 승수의 차로 결정됨을 보이고, 이를 AI 전환에 따른 국내 분배 구조와 후진국의 노동 대체 정도에 연결한다. 순이전이 후진국의 지출을 그대로 줄이는 기준 모형에서는 선진국의 누출률이 후진국 이상일 때 순이전율의 상승이 세계 수요를 감소시키고, 순이전 수입은 후진국의 외부 주입을 넘지 못한다. 생산성 이득이 체감하고 끝점 조건이 성립하면 유일한 임계 순이전율이 존재한다. 넷째, 기술 확산 모형에서 확산이 있으면 선진국의 자율 성장률이 후진국 이상일 때 상대 기술 수준이 일정한 비율로 수렴하고 후진국의 자율 성장률이 더 높으면 유한 시간 안에 추월이 일어나며, 초선형 자기개선이 지속되는 시나리오에서는 초기 격차가 추격을 어렵게 한다. 자립 임계점을 상대 기술 수준에 연결하면, 확산의 억제가 선진국에 주는 이득은 곧 포화되는 반면 후진국의 자립은 한없이 지연된다. 다섯째, 통합 모형을 저·중소득국의 국제수지 자료에 대응시킨 결과, 사전 등록한 세 개의 도구변수 검정은 모두 판별 불가였고, 실제 유출을 기준으로 한 보정에서 관측 가능한 매개변수는 역설 구간과 양립하였으나, 모형이 함의하는 이질성에 관한 사전 등록 검정은 예측과 반대 부호로 나타났다. 본 논문의 결과는 모두 명시된 가정 아래의 조건부 결과이고, 예시 매개변수에 기초한 수치는 추정치가 아니다.",
      abstract_en: "This exploratory paper uses simple circular-flow models to ask whether a distribution scheme that returns part of artificial intelligence (AI) firms' revenue as a basic income can sustain aggregate demand. First, in a domestic circular-flow model, steady-state demand is $Y^* = X/(1-m)$, and distribution institutions affect demand only through differences in spending propensities across groups. When capital owners' savings are not sufficiently recycled into domestic investment, expanding a national equity stake in profits sustains demand better than raising the basic-income recycling rate. This ranking survives a proxy calibration based on Korean statistics, although its magnitude is sensitive to the gap in propensities to consume. Second, solving a two-country model numerically under the assumptions that the advanced economy chooses the net transfer rate and that the developing economy's response is limited, the path that maximizes the advanced economy's present value is to allow growth and then freeze it; in continuous time with an infinite horizon the freeze level has the closed form $\\hat{Y} = Y_{\\max}(1-\\rho v/e)$. The two strands of dependency theory (the development of underdevelopment and dependent development) are thereby separated by two critical discount rates. If the developing economy has a sufficiently cheap outside option, freezing is infeasible. Third, combining the two models, we show that the effect of a net transfer on world demand is determined by the difference between the two countries' transfer multipliers, and we link this to the domestic distribution structure under the AI transition and to the degree of labor displacement in the developing economy. In the baseline in which the transfer reduces the developing economy's spending one-for-one, a higher net transfer rate lowers world demand when the advanced economy's leakage rate is at least that of the developing economy, and net transfer revenue cannot exceed the developing economy's external injections. With diminishing productivity gains and an endpoint condition, a unique threshold net transfer rate exists. Fourth, in a technology diffusion model, relative technology converges to a constant ratio when the advanced economy's autonomous growth rate is at least that of the developing economy, overtaking occurs in finite time when the latter is higher, and under sustained superlinear self-improvement the initial gap hinders catch-up. When the self-reliance threshold is tied to the relative technology level, the advanced economy's gain from suppressing diffusion saturates quickly while the developing economy's self-reliance is delayed without bound. Fifth, taking the combined model to balance-of-payments data for low- and middle-income countries, three instrumental-variable tests specified in advance were all inconclusive; a recalibration based on actual outflows found the observable parameters compatible with the paradox region; but a heterogeneity test specified in advance produced the opposite sign to the model's prediction. All results are conditional on stated assumptions, and figures based on illustrative parameters are not estimates.",
      keywords: ["인공지능", "기본소득", "유효수요", "국부펀드", "보편적 기본자본", "종속이론", "기술 추격"],
      keywords_en: ["artificial intelligence", "basic income", "effective demand", "sovereign wealth fund", "universal basic capital", "dependency theory", "technological catch-up"],
      tags: ["AI 분배", "기본소득", "순환 모형", "국제 이전", "기술 추격"],
      files: [
        { label: "한국어", path: "papers/ai-distribution-ko.pdf" },
        { label: "English", path: "papers/ai-distribution-en.pdf" }
      ],
      link: "",
      code: "",
      image: ""
    }
  ]
};
