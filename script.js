/*
  H.I.D. 뉴스 콘텐츠 관리

  [기사 추가]
  아래 NEWS 배열에 새 기사 객체를 추가하세요.
  이미지는 news-images 폴더에 저장하고 경로를 지정하면 됩니다.

  [메인 대표 뉴스 지정]
  메인 홈에 크게 표시할 기사에만 featured: true를 넣으세요.
  대표 뉴스를 바꾸려면 기존 기사의 featured: true를 삭제하고,
  새 대표 기사에 featured: true를 추가하면 됩니다.
  featured: true가 여러 개라면 최신 기사 중 첫 번째가 대표 뉴스로 표시됩니다.

  [기사 정렬]
  날짜와 시간을 기준으로 최신 기사가 먼저 표시됩니다.
*/

const NEWS = [
  {
    id: "article-001",
    category: "문화",
    title: "기다리던 올해의 전국강자전 드디어 개최",
    subtitle: "전국에서 모인 무인들, 전국강자전… 온새미로로 모였다",
    date: "2026.12.22",
    time: "10:00",
    author: "H.I.D. 뉴스 편집부",
    image: "news-images/article-001.jpg",
    imageAlt: "올해 전국강자전 16강 대진표. @김 디",
    summary: "전국에서 모인 무인들, 전국강자전… 온새미로로 모였다.",
    briefing: true,
    featured: true,
    body: [
      "제3기둥의 주최하에 무무도장구에서 전국강자전이 개막했다.",
      "전국 각지의 강자들이 참가하는 전국강자전은 여러 날에 걸쳐 예선전을 진행한다. 예선전에서 우승한 무인들만이 본선에 진출할 수 있으며, 올해 개막한 전국강자전 역시 많은 참가자들의 치열한 경쟁이 이어지고 있다.",
      "전국강자전은 온새미로를 비롯한 데스타인 각지에서 모인 실력자들이 한자리에 모여 기량을 겨루는 대규모 행사로, 대회가 진행되는 동안 다양한 경기가 펼쳐질 것으로 예상된다.",
      "주최 측인 제3기둥에서는 대회가 원활하게 진행될 수 있도록 운영에 만전을 기하고 있으며, 참가자들은 각자의 실력을 증명하기 위해 경기에 임하고 있다.",
      "한편, 전국강자전은 개막을 시작으로 수일간 이어질 것으로 예상되며, 남은 경기 일정과 최종 결과에도 관심이 집중되고 있다."
    ]
  },
  {
    id: "article-002",
    category: "사회",
    title: "골드피스트 카르텔 테라모토 천태호, 이대로 제1기둥 망하나?",
    subtitle: "실종된 천태호 테라모토 구출 성공 후 치료 중에 있어...",
    date: "2026.11.27",
    time: "04:00",
    author: "H.I.D. 뉴스 편집부",
    image: "news-images/article-002.jpg",
    imageAlt: "",
    summary: "실종된 천태호 테라모토 구출 성공 후 치료 중에 있어...",
    briefing: true,
    body: [
      "골드피스트 카르텔이 주도적으로 나선 테라모토 천태호 구출 임무 과정 중에서 구출 대상인 천태호가 큰 부상을 입는 사고가 발생했다.",
      "구출 후 병원으로 빠르게 이송되어 생명에 지장은 없을 것으로 밝혀졌다.",
      "다만 장기간 골드피스트 카르텔의 테라모토 자리가 비어있는 만큼, 제1기둥 더 콘트라레 스위트에 타격이 크지 않을까하는 걱정스러운 여론도 존재한다.",
      "현재까지는 블랙피스트들이 테라모토의 업무를 일부 인계받으면서 무리가 없을 것으로 밝혀졌다.",
    ]
  },
  {
    id: "article-003",
    category: "지역",
    title: "그린플러드 터널, 괴생명체 목격 신고 잇따라... 개척자 소속을 중심으로 정찰 현장 조수 착수",
    subtitle: "인근 운전자들 '사람과 비슷하지만 분명, 사람은 아니었다' 증언.",
    date: "2026.12.02",
    time: "18:40",
    author: "H.I.D. 지역부",
    image: "news-images/article-003.png",
    imageAlt: "비리디움브라 구 내 그린플러드 터널 구조도.",
    summary: "인근 운전자들 '사람과 비슷하지만 분명, 사람은 아니었다' 증언.",
    body: [
      "최근 심야 시간대 그린플러드 터널 내부에서 정체를 알 수 없는 괴생명체를 목격했다는 신고가 잇따라 접수돼, 제4기둥 개척자 소속이 조사에 나섰다.",
      "최초 제보는 지난 2일 접수된 것으로 알려져있다. 터널을 지나던 운전자 A씨는 도로 한 가운데에서 벽 면까지 네 다리로 빠르게 기어다니는 큰 형체를 발견했다고 진술했다. A씨는 해당 형체가 차량의 전조등을 향해 고개를 돌렸으며,이후 비정상적인 움직임으로 터널 안쪽으로 사라졌다고 주장했다.",
      "이후 비슷한 시간대 해당 구역을통과한 운전자들 사이에서도 유사한 목격담이 이어졌다. 일부 목격자는 형체의 팔다리가 일반적인 사람의 신체 비율과 달랐으며, 긴 검은 털과 붉은 몸을 가지고 있다고 증언했다.",
      "현재꺼자 해당 목격담의 진위 여부는 확인되지 않았다. 현장 인근의 CCTV 영상 확보를 위해 희망종합병원 소속의 협조를 구하는 과정 중에 있는 것으로 전해졌다.",
      "개척자 소속 관계자는 '현재 관련 제보 내용을 확인하고 있으며, 확인되지 않는 소문이나 추측성 정보의 확산은 자제해달라'고 당부했다.",
      "한편, 해당 터널을 이용하는 일부 운전자들은 야간 통행에 불안함을 호소하고 있다. 개척자는 조사 결과가 나올 때까지 해당 구간 이용 시 각별한 주의를 기울일 것을 권고했다.",
    ]
  },
  {
    id: "article-004",
    category: "과학·기술",
    title: "공공도서관에서 만나는 새로운 디지털 안내",
    subtitle: "도서관 이용 정보를 더 쉽게 찾을 수 있도록 안내 체계가 바뀝니다.",
    date: "2026.12.19",
    time: "08:10",
    author: "H.I.D. 과학·기술부",
    image: "news-images/article-004.jpg",
    imageAlt: "공공도서관 내부",
    summary: "디지털 안내 서비스 도입으로 달라지는 도서관 이용 환경을 살펴봅니다.",
    body: [
      "일부 공공도서관에서 시설 안내와 자료 검색을 돕는 디지털 안내 서비스를 시범 운영합니다.",
      "이용자는 안내 화면을 통해 자료 위치와 프로그램 정보를 확인할 수 있습니다. 운영 기관은 이용자 의견을 수렴해 서비스 개선에 반영할 계획입니다."
    ]
  },
  {
    id: "article-005",
    category: "사회",
    title: "골목길 안전 점검, 겨울철 보행 환경 살핀다",
    subtitle: "주민과 관계 기관이 함께 생활권 주변의 안전 시설을 점검했습니다.",
    date: "2026.12.18",
    time: "07:50",
    author: "H.I.D. 뉴스 편집부",
    image: "news-images/article-005.jpg",
    imageAlt: "겨울철 주택가 골목길",
    summary: "보행 취약 구간과 조명 시설을 중심으로 안전 점검이 진행됐습니다.",
    body: [
      "겨울철을 앞두고 주택가 골목길과 보행 취약 구간을 대상으로 안전 점검이 진행됐습니다.",
      "점검에서는 보안등 작동 여부와 보도 상태, 시야를 가리는 장애물 등을 살폈습니다. 확인된 사항은 담당 부서에 전달해 후속 조치를 진행할 예정입니다."
    ]
  }
];

const app = document.getElementById("app");
const searchPanel = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[char]));
}

function sortedNews() {
  return [...NEWS].sort((a, b) => {
    const dateA = `${a.date || ""} ${a.time || "00:00"}`;
    const dateB = `${b.date || ""} ${b.time || "00:00"}`;
    return dateB.localeCompare(dateA);
  });
}

function articleURL(id) {
  return `#/article/${encodeURIComponent(id)}`;
}

function imageHTML(item, className = "thumb") {
  const src = escapeHTML(item.image || "");
  const alt = escapeHTML(item.imageAlt || item.title);

  return `<img
    class="${className}"
    src="${src}"
    alt="${alt}"
    loading="lazy"
    onerror="this.outerHTML='<div class=&quot;${className} image-placeholder&quot;>H.I.D. NEWS</div>'"
  >`;
}

function cardHTML(item) {
  return `
    <article class="news-card">
      <a href="${articleURL(item.id)}">
        ${imageHTML(item)}
        <div class="category-label">${escapeHTML(item.category)}</div>
        <h3>${escapeHTML(item.title)}</h3>
      </a>
      <p>${escapeHTML(item.summary)}</p>
      <div class="news-meta">${escapeHTML(item.date)}</div>
    </article>
  `;
}

function resultHTML(item) {
  return `
    <article class="result-item">
      <a href="${articleURL(item.id)}">
        ${imageHTML(item)}
      </a>
      <div>
        <div class="category-label">${escapeHTML(item.category)}</div>
        <a href="${articleURL(item.id)}">
          <h2>${escapeHTML(item.title)}</h2>
        </a>
        <p>${escapeHTML(item.summary)}</p>
        <div class="news-meta">
          ${escapeHTML(item.date)} · ${escapeHTML(item.author || "H.I.D. 뉴스")}
        </div>
        <a class="text-link" href="${articleURL(item.id)}">기사 보기 →</a>
      </div>
    </article>
  `;
}

function updateNav(category = "전체") {
  document.querySelectorAll(".main-nav a[data-category]").forEach(link => {
    link.classList.toggle(
      "active",
      link.dataset.category === category
    );
  });
}

function getSeoulYearMonth() {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit"
  }).formatToParts(new Date());

  const year = parts.find(part => part.type === "year").value;
  const month = parts.find(part => part.type === "month").value;

  return `${year}.${month}`;
}

function getMonthLabel(monthKey) {
  const [year, month] = monthKey.split(".");
  return `${year}년 ${Number(month)}월`;
}

function shiftMonth(monthKey, offset) {
  const [year, month] = monthKey.split(".").map(Number);
  const shifted = new Date(year, month - 1 + offset, 1);
  return `${shifted.getFullYear()}.${String(shifted.getMonth() + 1).padStart(2, "0")}`;
}

function getNewsViews() {
  try {
    return JSON.parse(localStorage.getItem("hidNewsViews") || "{}");
  } catch (error) {
    return {};
  }
}

function recordArticleView(id) {
  try {
    const views = getNewsViews();
    views[id] = (Number(views[id]) || 0) + 1;
    localStorage.setItem("hidNewsViews", JSON.stringify(views));
  } catch (error) {
    // 브라우저에서 저장 기능을 사용할 수 없는 경우 조회수 저장을 생략합니다.
  }
}

function getPopularNews() {
  const views = getNewsViews();

  return sortedNews()
    .map((item, index) => ({
      ...item,
      viewCount: Number(views[item.id]) || 0,
      originalIndex: index
    }))
    .sort((a, b) => {
      if (b.viewCount !== a.viewCount) {
        return b.viewCount - a.viewCount;
      }

      return a.originalIndex - b.originalIndex;
    })
    .slice(0, 5);
}

function renderMonthlySidebar(monthKey) {
  const monthlyItems = sortedNews()
    .filter(item => item.date && item.date.startsWith(monthKey))
    .slice(0, 5);

  return `
    <section class="sidebar-box monthly-box">
      <div class="sidebar-heading">
        <h2>이달의 뉴스</h2>
        <span class="sidebar-month">${escapeHTML(monthKey)}</span>
      </div>

      <p class="sidebar-description">
        ${escapeHTML(getMonthLabel(monthKey))}에 등록된 뉴스
      </p>

      <div class="sidebar-news-list">
        ${monthlyItems.length
          ? monthlyItems.map(item => `
              <a class="sidebar-news-item" href="${articleURL(item.id)}">
                <span class="sidebar-news-title">${escapeHTML(item.title)}</span>
                <time>${escapeHTML(item.date.slice(5).replace(".", "."))}</time>
              </a>
            `).join("")
          : `<p class="sidebar-empty">${escapeHTML(getMonthLabel(monthKey))}에 등록된 뉴스가 없습니다.</p>`
        }
      </div>

      <a class="sidebar-more" href="#/month/${encodeURIComponent(monthKey)}">
        ${escapeHTML(getMonthLabel(monthKey))} 뉴스 전체 보기 →
      </a>
    </section>
  `;
}

function renderDateSidebar(monthKey) {
  const [year, month] = monthKey.split(".").map(Number);
  const firstDay = new Date(year, month - 1, 1).getDay();
  const lastDate = new Date(year, month, 0).getDate();

  const datesWithNews = new Set(
    NEWS
      .filter(item => item.date && item.date.startsWith(monthKey))
      .map(item => Number(item.date.slice(8, 10)))
  );

  const todayParts = new Intl.DateTimeFormat("en", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());
  const getTodayPart = type => todayParts.find(part => part.type === type).value;
  const todayKey = `${getTodayPart("year")}.${getTodayPart("month")}.${getTodayPart("day")}`;

  const cells = [];

  for (let i = 0; i < firstDay; i++) {
    cells.push('<span class="calendar-empty"></span>');
  }

  for (let day = 1; day <= lastDate; day++) {
    const dateKey = `${year}.${String(month).padStart(2, "0")}.${String(day).padStart(2, "0")}`;
    const hasNews = datesWithNews.has(day);
    const isToday = dateKey === todayKey;

    cells.push(`
      <a
        class="calendar-day ${hasNews ? "has-news" : ""} ${isToday ? "is-today" : ""}"
        href="#/date/${encodeURIComponent(dateKey)}"
        aria-label="${dateKey}${hasNews ? " 기사 있음" : ""}"
      >${day}</a>
    `);
  }

  return `
    <section class="sidebar-box calendar-box">
      <div class="sidebar-heading">
        <h2>날짜별 뉴스</h2>
      </div>

      <div class="calendar-title">
        <div class="calendar-month-nav">
          <a href="#/archive/${encodeURIComponent(shiftMonth(monthKey, -1))}" aria-label="이전 달">‹</a>
          <strong>${year}년 ${month}월</strong>
          ${monthKey < getSeoulYearMonth()
            ? `<a href="#/archive/${encodeURIComponent(shiftMonth(monthKey, 1))}" aria-label="다음 달">›</a>`
            : '<span class="calendar-nav-disabled">›</span>'
          }
        </div>
        <a href="#/month/${encodeURIComponent(monthKey)}">월간 보기</a>
      </div>

      <div class="calendar-grid calendar-weekdays">
        <span>일</span><span>월</span><span>화</span>
        <span>수</span><span>목</span><span>금</span><span>토</span>
      </div>

      <div class="calendar-grid">
        ${cells.join("")}
      </div>

      <p class="calendar-legend">
        <span></span> 기사가 등록된 날짜
      </p>
    </section>
  `;
}

function renderPopularSidebar() {
  const popular = getPopularNews();

  return `
    <section class="sidebar-box popular-box">
      <div class="sidebar-heading">
        <h2>많이 본 뉴스</h2>
      </div>

      <ul class="popular-list">
        ${popular.length
          ? popular.map(item => `
              <li>
                <a href="${articleURL(item.id)}">
                  <span class="popular-title">${escapeHTML(item.title)}</span>
                </a>
              </li>
            `).join("")
          : '<li class="sidebar-empty">등록된 뉴스가 없습니다.</li>'
        }
      </ul>
      <p class="sidebar-note">이 브라우저에서의 기사 열람 횟수를 기준으로 표시됩니다.</p>
    </section>
  `;
}

function renderStationSidebar() {
  return `
    <section class="station-intro">
      <h2>H.I.D. NEWS</h2>
      <p class="station-name">데스타인 지상파 공영방송국</p>
      <p class="station-description">
        데스타인 곳곳의 소식과 사회·문화·과학 분야의 다양한 뉴스를 전합니다.
      </p>
      <a href="#/about" class="station-more">방송사 소개 →</a>
    </section>
  `;
}

function renderHome(monthKey = getSeoulYearMonth()) {
  updateNav("홈");

  const all = sortedNews();

  // featured: true로 지정한 기사를 메인 대표 뉴스로 표시합니다.
  // 지정된 기사가 없으면 최신 기사를 대표 뉴스로 사용합니다.
  const featured = all.find(item => item.featured === true) || all[0];

  const briefs = all
    .filter(item => item.briefing && (!featured || item.id !== featured.id))
    .slice(0, 5);

  const latest = all
    .filter(item => !featured || item.id !== featured.id)
    .slice(0, 3);

  if (!featured) {
    app.innerHTML = emptyHTML("등록된 뉴스가 없습니다.", "새로운 기사를 등록해 주세요.");
    return;
  }

  app.innerHTML = `
    <div class="home-layout">
      <aside class="home-left-sidebar">
        ${renderMonthlySidebar(monthKey)}
      </aside>

      <div class="home-main-column">
        <section class="home-feature">
          <a class="feature-card" href="${articleURL(featured.id)}">
            ${imageHTML(featured, "feature-image")}

            <div class="feature-copy">
              <div class="category-label">
                ${escapeHTML(featured.category)}
              </div>

              <h1>${escapeHTML(featured.title)}</h1>
              <p>${escapeHTML(featured.summary)}</p>

              <span class="read-more">기사 보기 →</span>
            </div>
          </a>

          <aside class="briefing">
            <h2>뉴스 브리핑</h2>

            ${briefs.length
              ? briefs.map(item => `
                <a class="briefing-item" href="${articleURL(item.id)}">
                  <time>
                    ${escapeHTML(item.time || "")}
                    ${escapeHTML(item.category)}
                  </time>
                  <strong>${escapeHTML(item.title)}</strong>
                </a>
              `).join("")
              : '<p class="page-description">등록된 브리핑이 없습니다.</p>'
            }
          </aside>
        </section>

        <section class="news-section">
          <div class="section-heading">
            <h2>최신 뉴스</h2>
            <a class="text-link" href="#/category/전체">
              전체 기사 보기 →
            </a>
          </div>

          <div class="news-grid">
            ${latest.map(cardHTML).join("")}
          </div>
        </section>
      </div>

      <aside class="home-right-sidebar">
        ${renderPopularSidebar()}
        ${renderStationSidebar()}
      </aside>
    </div>
  `;
}

function renderMonth(monthKey) {
  updateNav("전체");

  const items = sortedNews().filter(item =>
    item.date && item.date.startsWith(monthKey)
  );

  const previousMonthKey = shiftMonth(monthKey, -1);
  const nextMonthKey = shiftMonth(monthKey, 1);
  const currentMonthKey = getSeoulYearMonth();

  app.innerHTML = `
    <div class="eyebrow">MONTHLY NEWS ARCHIVE</div>
    <h1 class="page-title">${escapeHTML(getMonthLabel(monthKey))} 뉴스</h1>
    <p class="page-description">해당 월에 H.I.D.에 등록된 전체 기사입니다.</p>
    <nav class="month-pagination" aria-label="월간 뉴스 이동">
      <a href="#/month/${encodeURIComponent(previousMonthKey)}">← 이전 달</a>
      <span>${escapeHTML(getMonthLabel(monthKey))}</span>
      ${monthKey < currentMonthKey
        ? `<a href="#/month/${encodeURIComponent(nextMonthKey)}">다음 달 →</a>`
        : '<span class="month-pagination-disabled">다음 달 →</span>'
      }
    </nav>
    <div class="result-count">총 ${items.length}건의 기사</div>
    <div class="result-list">
      ${items.length
        ? items.map(resultHTML).join("")
        : emptyHTML("등록된 기사가 없습니다.", "해당 월에 등록된 뉴스가 없습니다.")
      }
    </div>
  `;
}

function renderDate(dateKey) {
  updateNav("전체");

  const items = sortedNews().filter(item => item.date === dateKey);

  app.innerHTML = `
    <div class="eyebrow">DAILY NEWS ARCHIVE</div>
    <h1 class="page-title">${escapeHTML(dateKey)} 뉴스</h1>
    <p class="page-description">선택한 날짜에 H.I.D.에 등록된 기사입니다.</p>
    <div class="result-count">총 ${items.length}건의 기사</div>
    <div class="result-list">
      ${items.length
        ? items.map(resultHTML).join("")
        : emptyHTML("등록된 기사가 없습니다.", "선택한 날짜에는 등록된 뉴스가 없습니다.")
      }
    </div>
  `;
}

function renderAbout() {
  updateNav("");

  app.innerHTML = `
    <article class="about-page">
      <div class="eyebrow">ABOUT H.I.D. NEWS</div>
      <h1 class="page-title">H.I.D. NEWS</h1>
      <p class="about-subtitle">데스타인 지상파 공영방송국</p>
      <div class="about-divider"></div>
      <p>
        헤임달은 다양한 정보와 소식을 전달하고 사람들의 일상과 문화를 기록하는 역할을 맡고 있다. 공공의 이익을 최우선으로 삼으며, 누구나 자유롭게 정보를 접할 수 있는 환경을 조성하는 것을 목표로 합니다.
      </p>
      <p>
        <a href="https://app.notion.com/p/42fcf3c1d5ad80119619f39ee45e6050" target="_blank" style="color:#0066cc; text-decoration:none;">
          제4기둥 유나이티드 개척대 헤임달 소속 자세히 보기
        </a>
      </p>
      <a class="text-link" href="#/">메인 페이지로 돌아가기 ← </a>
    </article>
  `;
}

function renderCategory(category) {
  const normalized = category === "전체" ? "전체" : category;

  const items = sortedNews().filter(item =>
    normalized === "전체" || item.category === normalized
  );

  updateNav(normalized);

  app.innerHTML = `
    <h1 class="page-title">
      ${escapeHTML(normalized)} 뉴스
    </h1>

    <p class="page-description">
      H.I.D. 뉴스의 ${escapeHTML(normalized)} 분야 기사를 확인하세요.
    </p>

    <div class="result-count">
      총 ${items.length}건의 기사
    </div>

    <div class="result-list">
      ${items.length
        ? items.map(resultHTML).join("")
        : emptyHTML(
            "등록된 기사가 없습니다.",
            "다른 카테고리를 선택하거나 나중에 다시 확인해 주세요."
          )
      }
    </div>
  `;
}

function emptyHTML(title, description) {
  return `
    <div class="empty-state">
      <strong>${escapeHTML(title)}</strong>
      <p>${escapeHTML(description)}</p>
    </div>
  `;
}

function renderSearch(query) {
  updateNav("");

  const q = query.trim().toLocaleLowerCase();

  const items = sortedNews().filter(item =>
    [
      item.title,
      item.subtitle,
      item.summary,
      item.category,
      ...(item.body || [])
    ]
      .join(" ")
      .toLocaleLowerCase()
      .includes(q)
  );

  app.innerHTML = `
    <div class="eyebrow">NEWS SEARCH</div>

    <h1 class="page-title">뉴스 검색</h1>

    <p class="page-description">
      관심 있는 키워드로 H.I.D. 뉴스를 찾아보세요.
    </p>

    <form class="search-panel open inline-search" id="inlineSearchForm">
      <label class="sr-only" for="inlineSearchInput">
        뉴스 검색어
      </label>

      <input
        id="inlineSearchInput"
        type="search"
        value="${escapeHTML(query)}"
        placeholder="검색어를 입력하세요."
      >

      <button type="submit">검색</button>
    </form>

    <div class="result-count">
      '${escapeHTML(query)}' 검색 결과 ${items.length}건
    </div>

    <div class="result-list">
      ${items.length
        ? items.map(resultHTML).join("")
        : emptyHTML(
            `'${query}'에 대한 검색 결과가 없습니다.`,
            "검색어를 확인하거나 다른 키워드로 검색해 주세요."
          )
      }
    </div>
  `;

  const inlineForm = document.getElementById("inlineSearchForm");

  inlineForm.addEventListener("submit", event => {
    event.preventDefault();

    const value = document
      .getElementById("inlineSearchInput")
      .value.trim();

    if (value) {
      location.hash = `#/search/${encodeURIComponent(value)}`;
    }
  });
}

function renderArticle(id) {
  updateNav("");

  const all = sortedNews();
  const index = all.findIndex(item => item.id === id);
  const item = all[index];

  if (!item) {
    app.innerHTML = `
      ${emptyHTML(
        "기사를 찾을 수 없습니다.",
        "삭제되었거나 주소가 잘못된 기사일 수 있습니다."
      )}
      <p>
        <a class="text-link" href="#/">메인으로 돌아가기 →</a>
      </p>
    `;
    return;
  }

  recordArticleView(id);

  const previous = all[index + 1];
  const next = all[index - 1];

  app.innerHTML = `
    <article class="article">

      <div class="breadcrumb">
        <a href="#/">홈</a> /
        <a href="#/category/${encodeURIComponent(item.category)}">
          ${escapeHTML(item.category)}
        </a>
      </div>

      <div class="category-label">
        ${escapeHTML(item.category)}
      </div>

      <h1>${escapeHTML(item.title)}</h1>

      <p class="article-subtitle">
        ${escapeHTML(item.subtitle || item.summary || "")}
      </p>

      <div class="article-byline">
        ${escapeHTML(item.date)}
        ${escapeHTML(item.time || "")}
        |
        ${escapeHTML(item.author || "H.I.D. 뉴스 편집부")}
      </div>

      ${imageHTML(item, "article-image")}

      <p class="image-caption">
        ${escapeHTML(item.imageAlt || "")}
      </p>

      <div class="article-body">
        ${(item.body || [])
          .map(paragraph => `<p>${escapeHTML(paragraph)}</p>`)
          .join("")
        }
      </div>

      <nav class="article-navigation" aria-label="이전 다음 기사">

        <a
          class="article-nav-link"
          href="${previous ? articleURL(previous.id) : "#"}"
          ${previous ? "" : 'aria-disabled="true"'}
        >
          <span>← 이전 기사</span>
          <strong>
            ${previous
              ? escapeHTML(previous.title)
              : "이전 기사가 없습니다."
            }
          </strong>
        </a>

        <a
          class="article-nav-link next"
          href="${next ? articleURL(next.id) : "#"}"
          ${next ? "" : 'aria-disabled="true"'}
        >
          <span>다음 기사 →</span>
          <strong>
            ${next
              ? escapeHTML(next.title)
              : "다음 기사가 없습니다."
            }
          </strong>
        </a>

      </nav>
    </article>
  `;
}

function route() {
  const parts = decodeURIComponent(
    location.hash.replace(/^#\/?/, "")
  ).split("/");

  if (!parts[0]) {
    searchPanel.classList.remove("open");
    renderHome();

  } else if (parts[0] === "archive" && parts[1]) {
    searchPanel.classList.remove("open");
    renderHome(parts[1]);

  } else if (parts[0] === "article" && parts[1]) {
    searchPanel.classList.remove("open");
    renderArticle(parts[1]);

  } else if (parts[0] === "category") {
    searchPanel.classList.remove("open");
    renderCategory(parts[1] || "전체");

  } else if (parts[0] === "search") {
    searchPanel.classList.add("open");
    searchInput.value = parts.slice(1).join("/");
    renderSearch(parts.slice(1).join("/"));

  } else if (parts[0] === "month" && parts[1]) {
    searchPanel.classList.remove("open");
    renderMonth(parts[1]);

  } else if (parts[0] === "date" && parts[1]) {
    searchPanel.classList.remove("open");
    renderDate(parts[1]);

  } else if (parts[0] === "about") {
    searchPanel.classList.remove("open");
    renderAbout();

  } else {
    renderHome();
  }

  window.scrollTo(0, 0);
}

// 검색 버튼
document.getElementById("searchToggle").addEventListener("click", () => {
  searchPanel.classList.toggle("open");

  if (searchPanel.classList.contains("open")) {
    searchInput.focus();
  }
});

// 상단 검색창
searchPanel.addEventListener("submit", event => {
  event.preventDefault();

  const query = searchInput.value.trim();

  if (query) {
    location.hash = `#/search/${encodeURIComponent(query)}`;
  }
});

// 대한민국 서울 기준 날짜 자동 갱신
function updateSeoulDate() {
  const now = new Date();

  const dateText = new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "short"
  }).format(now);

  const shortDate = new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(now);

  document.getElementById("today").textContent = dateText;

  const footerDate = document.getElementById("footerDate");
  const footerPublishDate = document.getElementById("footerPublishDate");

  if (footerDate) {
    footerDate.textContent = shortDate;
  }

  if (footerPublishDate) {
    footerPublishDate.textContent = shortDate;
  }
}

updateSeoulDate();

// 사이트를 켜 둔 상태에서도 날짜 갱신
setInterval(updateSeoulDate, 60 * 1000);

// 페이지 이동
window.addEventListener("hashchange", route);

// 최초 페이지 실행
route();
