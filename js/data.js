// Monkey Revolutions 공식 사이트의 내용.
// 글과 수치는 게임의 것 그대로이다 (README 와 scripts/rules.gd). 게임이 바뀌면 여기를 고친다.
// 그림은 모두 게임 화면에서 뽑은 것이고 img/ 에 있다.

window.SITE = {
  // 받는 곳이 생기면 여기에 주소를 적는다. 비어 있는 동안에는 버튼이 "출시 준비 중" 으로 나온다.
  downloadUrl: "",
  downloadLabel: "지금 플레이",
  comingLabel: "출시 준비 중",

  maps: [
    {
      id: "jewelry",
      name: "보석상",
      en: "Jewelry Store",
      mode: "경찰과 도둑",
      players: "10명 · 경찰 3 · 도둑 7",
      size: "100m × 100m",
      text: "벽과 문으로 나뉜 방 64칸의 미로. 같은 방이나 문 너머가 아니면 서로 보이지 않습니다. 루비관에서 다이아몬드관까지 구역마다 벽지와 조명, 진열대가 다르고, 도둑은 귀중품을 훔쳐 탈출구로 빠져나가야 합니다.",
      spots: ["로비", "루비관", "에메랄드관", "진주관", "다이아몬드관", "금고 구역"],
      shots: [
        { file: "jewelry", label: "입구 로비" },
        { file: "jewelry-emerald", label: "에메랄드관" },
        { file: "jewelry-pearl", label: "진주관" },
        { file: "jewelry-amethyst", label: "자수정관" },
      ],
    },
    {
      id: "bank",
      name: "은행",
      en: "Bank",
      mode: "경찰과 도둑",
      players: "15명 · 경찰 5 · 도둑 10",
      size: "100m × 100m · 2층",
      text: "층마다 방 64칸, 모두 128칸의 2층 건물. 계단실 네 곳이 두 층을 잇습니다. 도둑 둘이 함께 붙어야 열리는 대형 금고가 있고, 판마다 자리가 바뀌는 무기고에는 자동 소총과 방탄복이 숨어 있습니다.",
      spots: ["로비", "영업장", "대형 금고실", "무기고", "경비 본부", "임원실"],
      shots: [
        { file: "bank", label: "대형 금고실" },
        { file: "bank-lobby", label: "로비" },
        { file: "bank-hq", label: "경비 본부" },
        { file: "bank-office", label: "사무실" },
      ],
    },
    {
      id: "jungle",
      name: "정글",
      en: "Jungle",
      mode: "팀 데스매치",
      players: "4 대 4",
      size: "104m × 104m",
      text: "유인원과 원숭이가 다스리는 밀림 속 신전 도시. 두꺼운 돌담으로 나뉜 뜰과 회랑, 굴 23곳에 저마다 이름이 있습니다. 서쪽의 A 왕좌와 동쪽의 B 황금 바나나, 한가운데 신전 안뜰의 비밀 창고를 두고 싸웁니다.",
      spots: ["A 왕좌", "B 황금 바나나", "신전 안뜰", "폭포 뜰", "덩굴 회랑", "나무집 마당"],
      shots: [
        { file: "jungle", label: "A 왕좌" },
        { file: "jungle-shrine", label: "B 황금 바나나" },
        { file: "jungle-falls", label: "폭포 뜰" },
        { file: "jungle-base", label: "유인원 진영" },
      ],
    },
    {
      id: "battlefield",
      name: "전쟁터",
      en: "Battlefield",
      mode: "팀 데스매치",
      players: "6 대 6",
      size: "128m × 128m",
      text: "건물 덩어리 사이로 곧은 거리가 직각으로 얽히는 폐허의 시가지. 가운데 줄에 A 거점, B 거점, C 보급소가 나란히 놓였습니다. 모래주머니와 컨테이너, 부서진 전차 뒤에서 거리 하나하나를 빼앗습니다.",
      spots: ["A 거점", "B 거점", "C 보급소", "중앙로", "정비소", "뒷골목"],
      shots: [
        { file: "battlefield", label: "A 거점" },
        { file: "battlefield-depot", label: "C 보급소" },
        { file: "battlefield-court", label: "서쪽 뜰" },
        { file: "battlefield-base", label: "진영" },
      ],
    },
  ],

  // 실제로 게임에 들어간 것만, 들어간 날짜로 적는다.
  news: [
    { date: "2026.12.20", tag: "공지", title: "이름은 Monkey Revolutions", text: "게임의 이름을 Monkey Revolutions 로 정하고, 공식 사이트 monkeyrevolutions.com 을 열었습니다." },
    { date: "2026.12.16", tag: "업데이트", title: "마지막 처치는 모두의 화면에", text: "팀 데스매치에서 한 팀의 마지막 생존자가 쓰러지면, 쓰러뜨린 사람의 처형 씬이 방 안 모두에게 나옵니다. 처형 씬은 양 진영이 함께 쓰고, 온라인에서 한 판을 마치면 누구나 1,000골드를 받습니다." },
    { date: "2026.12.15", tag: "공지", title: "새 메인 화면과 새 전쟁터", text: "메인 화면은 정글의 전투 장면으로, 전쟁터는 거점이 셋인 시가지로 다시 지었습니다." },
    { date: "2026.12.14", tag: "업데이트", title: "신전 도시가 된 정글", text: "정글 맵이 방과 통로마다 이름이 있는 유인원과 원숭이의 신전 도시로 바뀌었습니다. 회원가입과 프로필도 생겼습니다." },
    { date: "2026.12.13", tag: "업데이트", title: "팀 데스매치와 처형 씬 네 가지", text: "정글 4대4, 전쟁터 6대6 팀 데스매치가 열렸습니다. 성격이 다른 자동 소총 일곱 자루와 나이스 샷, 까꿍, 끝내기 홈런, 서부의 총잡이가 함께 들어왔습니다." },
    { date: "2026.12.12", tag: "업데이트", title: "영웅의 복장, 경매장과 샵", text: "리미티드 영웅 복장과 등급별 세트가 추가됐습니다. 경매장에서는 검색과 시세를 보며 골드로 사고팔고, 샵에서는 골드로 아이템을 뽑습니다." },
    { date: "2026.12.08", tag: "업데이트", title: "두 번째 맵, 은행", text: "2층 건물에 방 128칸. 둘이 함께 여는 대형 금고와 판마다 자리가 바뀌는 무기고가 있습니다." },
  ],
};
