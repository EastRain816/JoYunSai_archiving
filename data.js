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
    { date: "2026-02-26", title: "첫 단체 사진",
      photos: ["photos/img_1569.jpg", "photos/img_1590.jpg"],
      memo: "잔디밭에 다 같이 앉아 처음으로 찍은 단체 사진." },
    { date: "2026-03-06", title: "첫 모임",
      photos: ["photos/img_5758.jpg", "photos/kakao_0307.jpg"],
      memo: "강당에 처음 다 같이 모였다. 그날 밤은 새벽까지 이어졌다." },
    { date: "2026-03-11", title: "강의실 오후",
      photos: ["photos/est09026.jpg", "photos/est09029.jpg"],
      memo: "강의실에서 함께 보낸 오후." },
    { date: "2026-03-18", title: "작은 선물", src: "photos/img_2225.jpg",
      memo: "손에 하나씩 들고 웃던 날." },
    { date: "2026-03-26", title: "늦은 밤", src: "photos/img_2355.jpg",
      memo: "밤늦게 모여 찍은 사진. 다들 표정이 밝다." },
    { date: "2026-04-01", title: "벚꽃 아래 팀모임",
      photos: ["photos/img_2414.jpg", "photos/img_2415.jpg", "photos/img_2467.jpg", "photos/est09492.jpg"],
      memo: "5주차 팀모임. 빙고를 하고 벚꽃길에서 단체 사진을 찍었다." },
    { date: "2026-04-08", title: "조윤사이 포스터", ratio: "3/4",
      photos: ["photos/img_3813.jpg", "photos/circle_0408.jpg"],
      memo: "우리 이름을 건 포스터 두 장." },
    { date: "2026-04-14", title: "조윤사이 간식", src: "photos/img_2805.jpg",
      memo: "조윤사이 이름표를 붙인 간식을 나눴다." },
    { date: "2026-04-29", title: "교수님과 함께",
      photos: ["photos/img_5705.jpg", "photos/img_5706.jpg"],
      memo: "교수님과 한 테이블에 둘러앉아 만든 것들." },
    { date: "2026-05-13", title: "바닷가 모닥불",
      photos: ["photos/img_3117.jpg", "photos/img_3118.jpg", "photos/img_3135.jpg"],
      memo: "모래사장에 불을 피우고 늦게까지 앉아 있었다." },
    { date: "2026-05-20", title: "같이 먹은 저녁", src: "photos/img_3396.jpg",
      memo: "긴 테이블에 다 같이 앉아 먹은 저녁." },
    { date: "2026-06-10", title: "한 학기의 끝",
      photos: ["photos/img_5762.jpg", "photos/img_3679.jpg"],
      memo: "하나씩 챙긴 종이가방과 함께 1학기를 마무리했다." },
    { date: "2026-09-02", title: "볼링과 노래방",
      photos: ["photos/img_4499.jpg", "photos/img_4539.jpg"],
      memo: "2학기 첫 모임. 볼링을 치고 노래방까지 갔다." },
    { date: "2026-09-11", title: "밤을 새운 날",
      photos: ["photos/img_4831.jpg", "photos/img_4596.jpg", "photos/img_4595.jpg"],
      memo: "저녁에 모여 새벽 바다를 보고 아침까지 함께했다." },
    { date: "2026-09-21", title: "운동장의 밤",
      photos: ["photos/img_4665.jpg", "photos/img_4670.jpg"],
      memo: "밤 운동장에 다 같이 앉아 있다가 방으로 자리를 옮겼다." },
    { date: "2026-09-23", title: "거울 속 우리",
      photos: ["photos/img_4684.jpg", "photos/img_4689.jpg"],
      memo: "길가 볼록거울에 다 같이 비춰 본 날." },
    { date: "2026-10-07", title: "밥 한 끼",
      photos: ["photos/img_4844.jpg", "photos/img_4850.jpg"],
      memo: "둘러앉아 함께 먹은 밥." },
    { date: "2026-10-14", title: "가을 운동장",
      photos: ["photos/img_4946.jpg", "photos/img_4948.jpg"],
      memo: "맑은 가을날 운동장에서 찍은 단체 사진." },
    { date: "2026-11-04", title: "정장 입은 날",
      photos: ["photos/img_5193.jpg", "photos/img_5166.jpg", "photos/img_5170.jpg", "photos/img_5175.jpg"],
      memo: "다 같이 정장을 차려입고 모였다. 저녁에는 축제 부스로." },
    { date: "2026-11-11", title: "낙엽", src: "photos/img_5245.jpg",
      memo: "쌓인 낙엽 앞에 모여 앉은 오후." },
    { date: "2026-12-02", title: "겨울 바비큐",
      photos: ["photos/img_5586.jpg", "photos/img_5595.jpg"],
      memo: "추운 날 밖에서 고기를 구웠다." },
    { date: "2026-12-09", title: "마지막 수업", src: "photos/img_5722.jpg",
      memo: "한 해의 마지막 수업." },
  ],

  // 마지막 문구
  closing: {
    title: "그렇게 우리는 조윤사이로 남았답니다",
    body: [
      "한 해 동안 여러분과 함께여서 즐거웠습니다",
      "각자의 자리로 흩어지더라도 이 한 해는 오래 남을 거예요",
    ],
  },
};
