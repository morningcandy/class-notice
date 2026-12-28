/* =========================================================================
   이 파일만 수정하면 사이트 내용이 바뀝니다. (index.html은 건드릴 필요 없음)

   ★ 공개 배포 버전 (달력 데이터만) ★
   - 이 파일은 인터넷에 공개됩니다. 실명·학번·전화번호·개인 공지 내용은 넣지 않습니다.
   - 공지/할일/개인코드는 비공개 구글시트 + Apps Script 문지기에서 받아옵니다
     (index.html의 SHEET_API 참고). 개인정보는 서버에서만 처리되고 이 파일엔 없습니다.
   - 이 파일에는 학사일정 달력 데이터만 둡니다:
       calendarEvents: 학사일정 / holidays: 공휴일 / specialRanges: 고사기간 / vacationRanges: 방학
       examSchedules: 고사 시간표 (달력에는 넣지 않고 시간표 표로만 표시)
   - 학생의 확인/완료 응답은 Apps Script를 통해 앱_학생응답 시트에 기록됩니다.
   ========================================================================= */

/* 2학기 학사일정 */
const calendarEvents = [
  {date:'2026-08-17', title:'대체휴일'},
  {date:'2026-08-18', title:'개학식(2학기)', short:'개학식', alwaysShow:true},
  {date:'2026-08-19', title:'학교폭력예방교육(6교시) / 2학기 정부회장 임명장 수여식(7교시)'},
  {date:'2026-08-26', title:'금요일 시간표로 수업'},
  {date:'2026-08-27', title:'동아리활동(6,7교시) / 수요일 시간표로 수업'},
  {date:'2026-08-28', title:'축제'},
  {date:'2026-08-31', title:'환경미화'},
  {date:'2026-09-02', title:'전국연합학력평가(1,2학년)'},
  {date:'2026-09-04', title:'국가수준 학업성취도평가(2학년)'},
  {date:'2026-09-05', title:'2학기 리더십캠프'},
  {date:'2026-09-09', title:'성폭력·성매매 예방교육(6,7교시)'},
  {date:'2026-09-16', title:'흡연예방교육(6교시) / 약물오남용 및 마약류 예방교육(7교시)'},
  {date:'2026-09-22', title:'금요일 시간표로 수업'},
  {date:'2026-09-23', title:'학급회의(6교시) / 사회정서교육(7교시)'},
  {date:'2026-09-30', title:'도박예방교육(6교시) / 사회정서교육(7교시)'},
  {date:'2026-10-07', title:'사회정서교육(6,7교시) / 인터넷 중독 예방교육'},
  {date:'2026-10-20', title:'전국연합학력평가(1,2,3학년)'},
  {date:'2026-10-23', title:'학급별 체험학습'},
  {date:'2026-10-28', title:'학교폭력예방교육(6교시) / 아동학대예방교육(7교시)'},
  {date:'2026-11-02', title:'학부모 상담주간 시작(~11.6) / 학술제'},
  {date:'2026-11-03', title:'학부모 상담주간'},
  {date:'2026-11-04', title:'사회정서교육(6,7교시) / 학부모 상담주간'},
  {date:'2026-11-05', title:'학부모 상담주간'},
  {date:'2026-11-06', title:'학교 공개의 날 / 학부모 상담주간'},
  {date:'2026-11-11', title:'사회정서교육(6,7교시)'},
  {date:'2026-11-16', title:'목요일 시간표로 수업'},
  {date:'2026-11-17', title:'금요일 시간표로 수업'},
  {date:'2026-11-25', title:'봉사활동평가(6교시) / 동아리활동(7교시)'},
  {date:'2026-11-27', title:'배드민턴 한마당'},
  {date:'2026-12-02', title:'학생인권교육(6,7교시)'},
  {date:'2026-12-09', title:'실종유괴예방/방지교육(6,7교시)'},
  {date:'2026-12-23', title:'사회정서교육(6,7교시) / 글맞대첩'},
  {date:'2026-12-29', title:'2027 학생회장단 선거'},
  {date:'2026-12-30', title:'방학식', short:'방학식', alwaysShow:true},
  {date:'2027-02-01', title:'개학식', short:'개학식', alwaysShow:true},
  {date:'2027-02-03', title:'사회정서교육(6,7교시)'},
  {date:'2027-02-05', title:'종업식(1,2학년)'},
];

const holidays = [
  {date:'2026-08-15', title:'광복절', short:'광복절'},
  {date:'2026-08-17', title:'광복절 대체공휴일', short:'대체공휴일'},
  {date:'2026-09-24', title:'추석연휴', short:'추석연휴'},
  {date:'2026-09-25', title:'추석', short:'추석'},
  {date:'2026-09-26', title:'추석연휴', short:'추석연휴'},
  {date:'2026-10-03', title:'개천절', short:'개천절'},
  {date:'2026-10-05', title:'개천절 대체공휴일', short:'대체공휴일'},
  {date:'2026-10-09', title:'한글날', short:'한글날'},
  {date:'2026-11-19', title:'대학수학능력시험일(수능) - 재량휴업', short:'수능'},
  {date:'2026-11-20', title:'재량휴업일', short:'재량휴업'},
  {date:'2026-12-25', title:'성탄절', short:'성탄절'},
  {date:'2027-02-04', title:'졸업식 (2학년은 등교하지 않음)', short:'졸업식'},
  {date:'2027-02-08', title:'설날', short:'설날'},
  {date:'2027-02-09', title:'설날 대체공휴일', short:'대체공휴일'},
];

const specialRanges = [
  {start:'2026-10-13', end:'2026-10-16', title:'중간고사', type:'exam'},
  {start:'2026-12-10', end:'2026-12-16', title:'기말고사', type:'exam'},
  {start:'2027-02-22', end:'2027-02-25', title:'신학년 집중준비기간', type:'prep'},
];

const vacationRanges = [
  {start:'2026-12-31', end:'2027-01-31', title:'겨울방학'},
  {start:'2027-02-06', end:'2027-02-21', title:'학기말 정리기간', weekdayOnly:true},
];

/* 고사 시간표 — 달력과 별개로 표로만 보여준다.
   학생 알림장은 2학년 열만 '학급 시간표' 위에, 개인 알림장은 전 학년을 '학사일정 달력' 위에 표시한다.
   grades는 [1학년, 2학년, 3학년] 순서, 시험이 없으면 ''. 마지막 날(end)이 지나면 자동으로 숨긴다. */
const examSchedules = [
  {
    title:'2학기 중간고사', start:'2026-10-13', end:'2026-10-16',
    days:[
      {date:'2026-10-13', slots:[
        {start:'08:30', end:'09:20', grades:['공통수학2', '미적분Ⅰ', '생태와 환경']},
        {start:'09:50', end:'10:40', grades:['한국사2', '현대사회와 윤리', '한국지리']},
        {start:'11:10', end:'12:00', grades:['', '역학과 에너지', '미적분']},
      ]},
      {date:'2026-10-14', slots:[
        {start:'08:30', end:'09:20', grades:['공통영어2', '화법과 언어', '독서']},
        {start:'09:50', end:'10:40', grades:['통합과학2', '기하', '사회·문화']},
        {start:'11:10', end:'12:00', grades:['', '세계사', '물리학Ⅱ']},
      ]},
      {date:'2026-10-15', slots:[
        {start:'08:30', end:'09:20', grades:['통합사회2', '영어Ⅱ', '심화국어']},
        {start:'09:50', end:'10:40', grades:['', '물질과 에너지, 정치', '생활과 윤리']},
        {start:'11:10', end:'12:00', grades:['', '', '기하']},
      ]},
      {date:'2026-10-16', slots:[
        {start:'08:30', end:'09:20', grades:['공통국어2', '사회와 문화', '영어독해와 작문']},
        {start:'09:50', end:'10:40', grades:['', '세포와 물질대사', '동아시아사, 화학Ⅱ']},
      ]},
    ],
  },
  /* 3학년은 기말고사 없음(빈 칸). 개인 알림장은 과목이 하나도 없는 학년 열을 숨긴다. */
  {
    title:'2학기 기말고사', start:'2026-12-10', end:'2026-12-16',
    days:[
      {date:'2026-12-10', slots:[
        {start:'08:40', end:'09:30', grades:['공통수학2', '미적분Ⅰ', '']},
        {start:'10:10', end:'11:00', grades:['한문', '사회와 문화', '']},
        {start:'11:40', end:'12:30', grades:['일본어', '세포와 물질대사', '']},
      ]},
      {date:'2026-12-11', slots:[
        {start:'08:40', end:'09:30', grades:['공통국어2', '영어Ⅱ', '']},
        {start:'10:00', end:'10:50', grades:['한국사2', '물질과 에너지, 정치', '']},
      ]},
      {date:'2026-12-14', slots:[
        {start:'08:40', end:'09:30', grades:['통합사회2', '화법과 언어', '']},
        {start:'10:00', end:'10:50', grades:['', '기하', '']},
        {start:'11:20', end:'12:10', grades:['', '세계사', '']},
      ]},
      {date:'2026-12-15', slots:[
        {start:'08:40', end:'09:30', grades:['공통영어2', '현대사회와 윤리', '']},
        {start:'10:00', end:'10:50', grades:['', '역학과 에너지, 영미 문학 읽기', '']},
      ]},
      {date:'2026-12-16', slots:[
        {start:'08:40', end:'09:30', grades:['통합과학2', '인공지능 기초', '']},
        {start:'10:00', end:'10:50', grades:['', '독서 토론과 글쓰기', '']},
      ]},
    ],
  },
];

/* 기간 시정표 — 학교가 일정 기간 동안 따로 내려준 시정표.
   학생 알림장: opensAt(그날 00:00)부터 end까지 오른쪽 패널에 표로 보입니다.
   개인 알림장: start~end 기간의 평일에는 이 표를 그날 시정표·NOW 카드에 씁니다.
   kind: homeroom(조회) / period(교시, period=교시 번호) / lunch(점심) / event(그 밖의 시간) */
const bellSchedules = [
  {
    title:'생기부 집중 작성 기간 시정표', start:'2026-12-17', end:'2026-12-28', opensAt:'2026-12-16',
    note:'나이스 지각 기준 8시 10분',
    slots:[
      {label:'조회', start:'08:00', end:'08:10', kind:'homeroom'},
      {label:'1교시', start:'08:20', end:'09:00', kind:'period', period:1},
      {label:'2교시', start:'09:10', end:'09:50', kind:'period', period:2},
      {label:'3교시', start:'10:00', end:'10:40', kind:'period', period:3},
      {label:'4교시', start:'10:50', end:'11:30', kind:'period', period:4},
      {label:'5교시', start:'11:40', end:'12:20', kind:'period', period:5},
      {label:'점심시간', start:'12:20', end:'13:20', kind:'lunch'},
      {label:'6교시', start:'13:20', end:'14:00', kind:'period', period:6},
      {label:'7교시', start:'14:10', end:'14:50', kind:'period', period:7},
      {label:'생기부 작성 및 점검', start:'14:50', end:'16:00', kind:'event'},
    ],
  },
  {
    // 12/29 학생회 선거일 — 35분 수업, 6·7교시 순서 바뀜(7교시가 점심 전)
    title:'학생회 선거일 시정표', start:'2026-12-29', end:'2026-12-29',
    note:'나이스 지각 기준 8시 10분 · 6교시와 7교시 바뀜',
    slots:[
      {label:'조회', start:'08:00', end:'08:10', kind:'homeroom'},
      {label:'1교시', start:'08:20', end:'08:55', kind:'period', period:1},
      {label:'2교시', start:'09:00', end:'09:35', kind:'period', period:2},
      {label:'3교시', start:'09:40', end:'10:15', kind:'period', period:3},
      {label:'4교시', start:'10:20', end:'10:55', kind:'period', period:4},
      {label:'5교시', start:'11:00', end:'11:35', kind:'period', period:5},
      {label:'7교시', start:'11:40', end:'12:15', kind:'period', period:7},
      {label:'점심시간', start:'12:15', end:'13:20', kind:'lunch'},
      {label:'6교시', start:'13:20', end:'14:00', kind:'period', period:6},
      {label:'학생회 선거', start:'14:10', end:'14:50', kind:'event'},
    ],
  },
];

/* 학급 활동 링크 — 생기부 기재 링크보다 위, 링크 묶음 맨 위에 표시됩니다(패들렛 등 학급 활동방).
   개인 알림장(교사) '관련 앱' 맨 위에도 같은 목록이 나옵니다. 한 곳만 고치면 두 화면에 같이 반영됩니다.
   형식은 recordLinks와 같고, opensAt('yyyy-MM-ddTHH:mm') 전에는 숨기고 closesAt(그날까지 포함)이 지나면 사라집니다. */
const activityLinks = [
  {
    name: '교지 반별 한마디 작성',
    desc: '올해를 돌아보는 짧은 메시지나 내년 포부 쓰기 (12/28 종례 전까지)',
    url: 'https://docs.google.com/spreadsheets/d/1u9DXivpQnarH0jdqk60UliYQW1J72YXF8vv6kgWsTtk/edit?usp=sharing',
    emoji: '✍️',
    // 마감은 12/28 종례 전. 못 쓴 학생을 위해 교지편집반 작성 기간(12/29)까지는 열어 둔다
    closesAt: '2026-12-29',
  },
  {
    name: '2학년 3반 활동모임',
    desc: '진로소모임 조 신청·계획서·결과물 올리기 (12/29까지)',
    url: 'https://padlet.com/haesunghigh/2026-2-3-s026gnpj2ew8nwy7zitv',
    emoji: '🧩',
    closesAt: '2026-12-29',
  },
];

/* 생기부 기재 링크 — 예약링크 바로 위에 따로 표시됩니다.
   opensAt('yyyy-MM-ddTHH:mm', 한국시간) 전에는 안 보이고, closesAt(그날까지 포함)이 지나면 사라집니다. */
const recordLinks = [
  {
    name: '자율·진로 활동 기입',
    desc: '본인이 진행한 자율·진로 활동 적기·확인하기',
    url: 'https://docs.google.com/spreadsheets/d/1OAmFJy5sYGgDtju3KeJBlw3gKTdTk9L5/edit?usp=sharing',
    emoji: '📝',
    opensAt: '2026-11-27T08:00',
    // closesAt 없음 — 마감 뒤에도 계속 열어 볼 수 있게 둔다(2026-12-07 요청)
  },
  {
    name: '역지사지 학급 설문조사',
    desc: '학급 설문조사 참여하기',
    url: 'https://isurvey.panel.co.kr/?Alias=4827867765&gubunlink=S010005536_7_3',
    emoji: '📋',
  },
  {
    name: '학급 엔젤 조사',
    desc: '학급 엔젤 설문 참여하기 (12/14까지)',
    url: 'https://forms.gle/4TZH1LcTwK67Xsdf6',
    emoji: '😇',
  },
];

/* 예약링크 — 학습링크 바로 위에 카드로 표시됩니다(상담 예약 등).
   형식은 아래 studyLinks와 같습니다. */
const bookingLinks = [
  {
    name: '학부모 상담 예약실',
    desc: '보호자 상담 시간 예약하기',
    url: 'https://sandam-app.vercel.app/',
    emoji: '👪',
  },
  {
    name: '학생 상담 예약실',
    desc: '담임 선생님과 상담 시간 예약하기',
    url: 'https://student-counsel.vercel.app/',
    emoji: '💬',
  },
];

/* 학습링크 — 학사일정 달력 아래에 카드로 표시됩니다.
   링크를 추가할 때는 아래 배열에 한 줄 더 넣기만 하면 됩니다.
   name: 카드 제목 / desc: 한 줄 설명 / url: 주소 / emoji: 앞 아이콘(생략 가능) */
const studyLinks = [
  {
    name: '글맛대첩 연습 (2학기)',
    desc: '2학기 어휘 1,200개 연습하기',
    url: 'https://morningcandy.github.io/class-notice/geulmat2/',
    emoji: '📝',
  },
  {
    name: '글맛대첩 연습',
    desc: '어휘력 연습하기',
    url: 'https://practiceword-2.vercel.app/',
    emoji: '✍️',
  },
  {
    name: '우리역사바로알기프로젝트(배타ver.)',
    desc: '한국사 기출 문제 풀기',
    url: 'https://history-app-tau.vercel.app/',
    emoji: '📜',
  },
];
