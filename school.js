/* school.js: 이 저장소의 학교 설정. 엔진 파일(world, player, rpg, ui, roles, main, i18n)은 모든 지거국 *-rpg 저장소가 같고,
   학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   start: 정문 안쪽 시작 자리(site.json origin 기준 미터, x 동쪽 z 남쪽), yaw: 바라보는 쪽.
   quests: {id, t:[한국어, English], rx(건물 이름 정규식) 또는 kind, goal, xp} */
window.SCHOOL = {
 "id": "jejunu",
 "short": [
  "제주대",
  "JNU"
 ],
 "full": [
  "제주대학교",
  "Jeju National University"
 ],
 "campus": [
  "아라캠퍼스",
  "Ara campus"
 ],
 "start": [
  -67.7,
  -481.1
 ],
 "yaw": -0.06,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "아라동 산책러",
   "Ara-dong Stroller"
  ],
  [
   5,
   "캠퍼스 지도 장인",
   "Campus Cartographer"
  ],
  [
   8,
   "아라연 벤치 단골",
   "Arayeon Bench Regular"
  ],
  [
   12,
   "중도 단골",
   "Library Regular"
  ],
  [
   16,
   "감귤 연구원",
   "Tangerine Researcher"
  ],
  [
   20,
   "졸업 프로젝트 생존자",
   "Capstone Survivor"
  ],
  [
   25,
   "권제오름 탐험가",
   "Gwonje Oreum Explorer"
  ],
  [
   30,
   "제대 전설",
   "JNU Legend"
  ]
 ],
 "quests": [
  {
   "id": "lib",
   "t": [
    "중앙도서관과 디지털도서관 찾기",
    "Find the Central Library and the Digital Library"
   ],
   "rx": "^중앙도서관$|^디지털도서관$",
   "goal": 2,
   "xp": 80
  },
  {
   "id": "eng",
   "t": [
    "공과대학 호관 세 곳",
    "Three engineering halls"
   ],
   "rx": "^공과대학 [0-9]호관$",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "sea",
   "t": [
    "해양과학대학 호관 세 곳",
    "Three ocean science halls"
   ],
   "rx": "^해양과학대학 [0-9]호관$",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "hum",
   "t": [
    "인문대학, 사회과학대학, 경상대학 들러 보기",
    "Humanities, Social Science and Business colleges"
   ],
   "rx": "^인문대학 1호관$|^사회과학대학$|^경상대학 1호관$",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "dorm",
   "t": [
    "학생생활관 네 곳 둘러보기",
    "Tour four dorm buildings"
   ],
   "kind": "dorm",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "labs",
   "t": [
    "연구동 4곳 들여다보기",
    "Peek into 4 research buildings"
   ],
   "kind": "lab",
   "goal": 4,
   "xp": 120
  },
  {
   "id": "clubs",
   "t": [
    "동아리방과 체육 시설 2곳",
    "2 club rooms and sports spots"
   ],
   "kind": "club",
   "goal": 2,
   "xp": 50
  },
  {
   "id": "libs",
   "t": [
    "도서관 2곳 모두 들르기",
    "Stop by all 2 libraries"
   ],
   "kind": "library",
   "goal": 2,
   "xp": 80
  },
  {
   "id": "qsci",
   "t": [
    "자연과학 건물 3곳",
    "3 natural science buildings"
   ],
   "rx": "자연과학|과학관|생명|화학|물리",
   "goal": 3,
   "xp": 75
  },
  {
   "id": "qarts",
   "t": [
    "예술, 체육 건물 4곳",
    "4 arts and sports buildings"
   ],
   "rx": "예술|음악|미술|디자인|체육관",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "qedu",
   "t": [
    "사범, 교육 건물 4곳",
    "4 education buildings"
   ],
   "rx": "사범|교육",
   "goal": 4,
   "xp": 100
  }
 ],
 "testBuilding": "본관"
};
document.documentElement.style.setProperty("--c1", "#0066b3");
document.documentElement.style.setProperty("--c2", "#29a3d6");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#0066b3",
  "accent": "#ffa53b"
 },
 "mascot": {
  "kind": "deer",
  "name": [
   "제록이",
   "Jerogi"
  ],
  "about": [
   "제주대 마스코트 제록이는 학교 상징동물인 사슴을 귀엽게 그린 캐릭터로, 2024년 이름 공모로 이름을 얻었어요.",
   "Jerogi, JNU's mascot, is a cute deer based on the school's symbol animal, named in a 2024 contest."
  ],
  "source": "https://www.jejunews.com/news/articleView.html?idxno=2213041",
  "emoji": "🦌"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "parts", "at": [-70, -473.2], "name": ["제주대학교 정문", "JNU Main Gate"], "plate": ["제주대학교", "JEJU NATIONAL UNIVERSITY"], "about": ["아라캠퍼스 입구는 따로 문을 세우지 않은 넓은 로터리예요. 길가에 구멍 숭숭한 현무암 이름돌과 석주, 낮은 돌담이 이어져 있어요.", "Ara campus opens onto a wide roundabout with no gate frame. A porous basalt name stone, basalt bollards, and low stone walls line the roadside."], "w": 8, "parts": [
   {"t": "box", "s": [5.4, 0.45, 2.8], "p": [-11, 0.22, 1], "c": "#2e2d2b"},
   {"t": "ball", "s": [1, 1], "p": [-11, 1.35, 1], "c": "#3c3b39", "k": [2.4, 1.3, 1.1]},
   {"t": "plate", "s": [3.6, 0.8], "p": [-11, 1.55, 2.15], "bg": "#3c3b39", "fg": "#efeae0"},
   {"t": "box", "s": [4.0, 0.4, 2.2], "p": [11, 0.2, 1], "c": "#2e2d2b"},
   {"t": "ball", "s": [1, 1], "p": [11, 1.05, 1], "c": "#3c3b39", "k": [1.8, 1.0, 1.0]},
   {"t": "box", "s": [1.2, 2.6, 1.2], "p": [8.2, 1.3, 0], "c": "#353431", "m": 1},
   {"t": "box", "s": [1.35, 0.25, 1.35], "p": [8.2, 2.7, 0], "c": "#4c4a46", "m": 1},
   {"t": "box", "s": [1.26, 0.22, 1.26], "p": [8.2, 2.15, 0], "c": "main", "m": 1},
   {"t": "box", "s": [1.26, 0.12, 1.26], "p": [8.2, 1.92, 0], "c": "accent", "m": 1},
   {"t": "box", "s": [10, 1.0, 0.7], "p": [-18, 0.5, 0], "c": "#45433f"},
   {"t": "ball", "s": [0.35, 1], "p": [-14, 1.1, 0], "c": "#4b4945", "rep": [8, -1.1, 0, 0]},
   {"t": "box", "s": [10, 1.0, 0.7], "p": [18, 0.5, 0], "c": "#45433f"},
   {"t": "ball", "s": [0.35, 1], "p": [14, 1.1, 0], "c": "#4b4945", "rep": [8, 1.1, 0, 0]}
 ]},
 {"id": "hareubang", "kind": "hareubang", "at": [-69.3, -448], "w": 12, "rot": 180, "name": ["돌하르방 한 쌍", "Pair of Dol Hareubang"], "about": ["제주 어디서나 만나는 돌하르방. 정문 진입로 양쪽에 한 쌍이 나란히 서서 캠퍼스로 들어오는 이들을 맞아요.", "Stone grandfathers found all over Jeju. A pair flanks the main avenue just inside the gate to welcome visitors."], "model": "models/landmarks/hareubang.json", "mh": 2.6},
 {"id": "motto", "kind": "obelisk", "at": [-12, -160], "h": 11, "r": 1.1, "color": "#45433f", "accent": "#0066b3", "name": ["교훈탑", "Motto Tower"], "plate": ["진리·정의·창조", "TRUTH·JUSTICE·CREATION"], "about": ["본관 앞 잔디광장에 세워진 제주대학교 교훈탑이에요. '진리·정의·창조'의 건학 이념을 담고 있어요.", "The JNU Motto Tower on the front lawn of the Main Building, inscribed with Truth, Justice, and Creation."]},
 {"id": "arayeon", "kind": "stele", "at": [-127, -64], "w": 2.6, "h": 2.4, "color": "#3c3b39", "rot": -90, "name": ["아라연", "Arayeon Pond"], "plate": ["아라연", "ARAYEON"], "about": ["학생회관과 체육관 사이 숲속에 자리한 작은 연못 아라연이에요. 현무암 돌담과 벤치가 둘러싸고 있어요.", "Arayeon is a quiet pond nestled between the Student Center and Gymnasium, framed by Jeju basalt stones and benches."]},
 {"id": "mascot", "kind": "animal", "at": [30, -40]}
];

/* 교내 셔틀(공용 school-routes.js): 공개 자료로 확인되는 교내 순환 노선이 없어 게임용으로 정한 정류장. [id, 한국어, English, 건물 이름, 건물이 없을 때 [x, z], 길에서 물러설 거리] */
window.SCHOOL.shuttle = Object.assign({ name: ["교내 순환 셔틀", "Campus loop shuttle"], stops: [
    ["gate", "정문", "Main Gate", null, [-70, -460], 3.5],
    ["hq", "본관", "Main Administration Bldg", "본관", null, 3.5],
    ["union", "학생회관", "Student Center", "학생회관", null, 3.5],
    ["lib", "중앙도서관", "Central Library", "중앙도서관", null, 3.5],
    ["dorm", "학생생활관", "Dormitories", "학생생활관 3호관 B동", null, 3.5],
    ["biz", "경상대학", "College of Economics and Commerce", "경상대학 1호관", null, 3.5],
    ["eng", "공과대학", "College of Engineering", "공과대학 1호관", null, 3.5]
  ] }, window.SCHOOL.shuttle || {});
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["고기국수", "Pork noodle soup", "🍜", 1.15, 150], ["몸국", "Seaweed pork soup", "🍲", 1.12, 190]];
// school-facades: 건물 외벽 종류(campus-facades.js가 읽는다). 근거: 제주대 본관 리모델링 기사(뉴시스 2025), 중앙디지털도서관 개관 기사(2017), 위키미디어 공용 사진 목록. 80년대 아라동으로 옮긴 뒤 지은 흰색, 회색 콘크리트 강의동이 대부분이라 띠창 위주, 새 도서관과 아라뮤즈홀은 유리(재질 서술 자료는 적음) 로드뷰(2026-12-04): 공과대학 1호관은 연회색 석재판 4층, 처마처럼 나온 띠창, 짙은 회색 계단탑.
window.SCHOOL.facades = { mix: {ribbon:.45, stone:.35, brick:.1, glass:.1}, names: [["^본관$", "stone"], ["디지털도서관|아라뮤즈홀", "glass"], ["중앙도서관", "stone"], ["약학대학|법학전문대학원|의과대학|통번역대학원", "stone"], ["인재양성관|학생생활관|게스트하우스", "dorm"], ["학생회관", "ribbon"]], tint: {stone:"#e4e4e2", ribbon:"#ececea"} };
