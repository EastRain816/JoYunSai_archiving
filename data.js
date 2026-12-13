/*
 * 사이트 내용은 이 파일만 고치면 됩니다.
 *
 * 사진 넣는 법
 *  1) photos 폴더에 사진 파일을 넣습니다.
 *  2) 아래 src에 "photos/파일이름.jpg" 처럼 적습니다.
 *     src를 비워두면 회색 임시 이미지가 보입니다.
 *  3) entries는 날짜 순서와 상관없이 적어도 자동으로 정렬됩니다.
 *
 * 한 항목에 사진을 여러 장 넣으려면 src 대신 photos에 목록으로 적습니다.
 *    photos: ["photos/a.jpg", "photos/b.jpg", "photos/c.jpg"]
 *  스크롤이 그 항목에 닿으면 화면이 멈추고, 내릴 때마다 사진만 바뀝니다.
 *  기본은 가로 3:2 액자입니다. 세로 사진끼리 묶었다면 ratio: "3/4" 를 적으면 세로 액자로 보여요.
 */
window.ARCHIVE = {
  // 페이지 왼쪽 위 문구 (탭 제목은 index.html, guestbook.html의 <title>에서 바꿔요)
  team: "조윤석 교수님 팀",
  year: "2026",

  // 맨 아래 제작자 표시
  credit: "Designed & built by 곽동우",

  // 첫 화면
  hero: {
    image: "",                    // 단체 사진. 예: "photos/group.jpg"
    title: "조윤사이와 함께한 시간들",
    sub: "2026.02 — 2026.12",
    scrollHint: "Scroll",
  },

  // 타임라인
  entries: [
    { date: "2026-02-26", title: "2026 HANST",
      photos: ["photos/img_1569.jpg", "photos/img_1590.jpg"],
      memo: "귀여운 새내기들과 처음 만났어요~!!" },
    { date: "2026-03-06", title: "첫 팀 MT",
      photos: ["photos/img_5758.jpg", "photos/kakao_0307.jpg"],
      memo: "처음 만나 어색한거 치고는 해가 뜰 때까지 신나게 놀았답니다" },
    { date: "2026-03-11", title: "2주차 팀모임",
      photos: ["photos/est09026.jpg", "photos/est09029.jpg"],
      memo: "MT에서 신나게 논 거 치고는 아직 어색해요..." },
    { date: "2026-03-18", title: "화이트데이", src: "photos/img_2225.jpg",
      memo: "팀 남자들이 함께 화이트데이 간식을 선물했어요!! 감동~" },
    { date: "2026-03-26", title: "1학기 지진대피훈련", src: "photos/img_2355.jpg",
      memo: "레전드 꼬질이들" },
    { date: "2026-04-01", title: "벚꽃 아래 팀모임",
      photos: ["photos/img_2414.jpg", "photos/img_2415.jpg", "photos/img_2467.jpg", "photos/est09492.jpg"],
      memo: "누가 꽃인지 모르겠어요~" },
    { date: "2026-04-08", title: "조윤사이 포스터", ratio: "3/4",
      photos: ["photos/img_3813.jpg", "photos/circle_0408.jpg"],
      memo: "우리 팀 은근히 단합이 잘되요" },
    { date: "2026-04-14", title: "중간고사 파이팅!", src: "photos/img_2805.jpg",
      memo: "공부는 열심히 했는지 모르겠지만 아무튼 잘 먹었습니당" },
    { date: "2026-04-29", title: "9주차 팀모임",
      photos: ["photos/img_5705.jpg", "photos/img_5706.jpg"],
      memo: "다들 미켈란젤로 빰치는 실력이네요" },
    { date: "2026-05-13", title: "바닷가 모닥불",
      photos: ["photos/img_3117.jpg", "photos/img_3118.jpg", "photos/img_3135.jpg"],
      memo: "불장난 하면 밤에 이불에 오줌싸는데..!!" },
    { date: "2026-05-20", title: "가족? 밥?고?", src: "photos/img_3396.jpg",
      memo: "우리 팀은 그냥 다 같이 먹어버려요" },
    { date: "2026-06-10", title: "기말고사 파이팅",
      photos: ["photos/img_5762.jpg", "photos/img_3679.jpg"],
      memo: "공부는 열심히 안했지만 아무튼 한 학기 버텨냈어요" },
    { date: "2026-09-02", title: "볼링과 노래방",
      photos: ["photos/img_4499.jpg", "photos/img_4539.jpg"],
      memo: "레전드 뽀로로들, 2학기 시작부터 신나게 놀아버려요" },
    { date: "2026-09-11", title: "2학기 팀 MT",
      photos: ["photos/img_4831.jpg", "photos/img_4596.jpg", "photos/img_4595.jpg"],
      memo: "놀기 위해서라면 수면쯤은 가볍게 포기해버려요" },
    { date: "2026-09-21", title: "2학기 지진대피훈련",
      photos: ["photos/img_4665.jpg", "photos/img_4670.jpg"],
      memo: "끝나고 야무지게 치킨까지 먹었어용~" },
    { date: "2026-09-23", title: "3주차 팀모임",
      photos: ["photos/img_4684.jpg", "photos/img_4689.jpg"],
      memo: "멋진 팀장님이 아이스크림 사줬어요!! 민설아 고마워~" },
    { date: "2026-10-07", title: "일품대패 단골손님들",
      photos: ["photos/img_4844.jpg"],
      memo: "다들 샤인머스켓 한번만 구워먹어 보세요! 진짜 맛있음 ㄹㅇ" },
    { date: "2026-10-14", title: "7주차 팀모임",
      photos: ["photos/img_4946.jpg", "photos/img_4948.jpg"],
      memo: "맑은 하늘 아래에서 은혜롭게 찬양했어요" },
    { date: "2026-11-04", title: "축제",
      photos: ["photos/img_5193.jpg", "photos/img_5166.jpg", "photos/img_5170.jpg", "photos/img_5175.jpg"],
      memo: "하루종일 먹기밖에 안한거 같아요" },
    { date: "2026-11-11", title: "11주차 팀모임", src: "photos/img_5245.jpg",
      memo: "거기 뭐 에어팟 빠뜨리셨나요;;" },
    { date: "2026-12-02", title: "팀 BBQ",
      photos: ["photos/img_5586.jpg", "photos/img_5595.jpg"],
      memo: "우리 팀 다들 확실히 먹는거에는 재능이 있는거 같아요!" },
    { date: "2026-12-09", title: "마지막 팀모임", src: "photos/img_5722.jpg",
      memo: "한 해 동안 여러분과 함께 너무 즐거웠습니다!\n교수님도 우리 모두도 수고 많았어요!!" },
  ],

  // 마지막 문구
  closing: {
    title: "그렇게 우리는 조윤사이로 남았답니다",
    body: [
      "한 해 동안 여러분과 함께여서 즐거웠습니다",
      "각자의 자리로 흩어지더라도 이 기억은 오래 남을 거예요",
    ],
  },
};
