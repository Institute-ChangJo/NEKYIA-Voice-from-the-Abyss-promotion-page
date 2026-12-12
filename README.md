# NEKYIA-Voice-from-the-Abyss-promotion-page
음성 명령형 굴착선 운영 RTS, NEKYIA: Voice from the Abyss의 프로모션 사이트입니다.
간략한 소개와 홍보에 더해 현재 진행상황, 구인 정보까지 제공합니다.

## 콘셉트
임페일러 지휘통제실(CIC) 모니터 HUD — 주황·빨강 발광 라인, 둥근 경고 라벨, 눈금자, 계단식 그라데이션 —
위에 스크린톤 만화 효과(망점·사선·디더링·집중선)를 겹친 구성.

## 구조
```
index.html              히어로 / 01 작전 브리핑 / 02 지휘 콘솔(6레이어) / 03 기사 다이얼 / 04 개발 현황 / 푸터
assets/css/hud.css      전체 스타일 (색상 변수는 :root)
assets/js/main.js       인터랙션 + CONFIG
assets/fonts/           RRR CYBERNETIC (SIL OFL 1.1, OFL.txt 동봉)
assets/img/             일러스트(개발 중 시안), fx/ 텍스처
```

## 인터랙션
- 부트 시퀀스(세션당 1회), 좌측 심도 눈금·상단 심도/시계, 일러스트 조준선
- 01: 드래그로 돌리는 나라카 와이어프레임 스캔
- 02 콘솔: 음성 명령(칩 선택 또는 마이크 — Chrome 등 지원 브라우저), 격납고, 신호망(신호기 토글), 정보 공격 레이더(전체 화면 경보), 함내 하루 사이클, 깊이-난이도 막대
- 03: 12궁 다이얼에서 기사 선택 → 파일 패널
- `prefers-reduced-motion`이면 움직임을 끔

## 자주 고치는 곳
- **개발 채널·연락처 링크**: `assets/js/main.js` 맨 위 `CONFIG.links`
- **기사 공개**: `CONFIG.knights`에서 `open: true`, `color`, `img`, `alt`, `say`(음성 인식 키워드) 추가
- **테이프 문구**: `CONFIG.tapes`

## 배포
Settings → Pages → Branch를 `main` / `(root)`로 지정하면 GitHub Pages로 공개됩니다.

## 폰트 (모두 SIL OFL 1.1)
- [RRR CYBERNETIC](https://c-chamchi.github.io/RRR-CYBERNETIC/) © 2026 CHAMCHI* — 로고·디스플레이
- Barlow Condensed (Google Fonts) — HUD 라벨
- Noto Serif KR 900 (Google Fonts) — 섹션 타이틀
- Pretendard (jsDelivr) — 본문
