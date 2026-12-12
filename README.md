# NEKYIA-Voice-from-the-Abyss-promotion-page
음성 명령형 굴착선 운영 RTS, NEKYIA: Voice from the Abyss의 프로모션 사이트입니다.
간략한 소개와 홍보에 더해 현재 진행상황, 구인 정보까지 제공합니다.

## 구조
```
index.html              페이지 본문 (히어로 / 작전 브리핑 / 핵심 특징 / 기사 기록 / 개발 현황 / 푸터)
assets/css/style.css    스타일 (색상 변수는 :root)
assets/js/main.js       인터랙션 + CONFIG (링크, 기사 12인 공개 여부·퍼스널 컬러, 음성 대사)
assets/fonts/           RRR CYBERNETIC (SIL OFL 1.1, OFL.txt 동봉)
assets/img/             일러스트 (개발 중 시안)
```

## 자주 고치는 곳
- **개발 채널·연락처 링크**: `assets/js/main.js` 맨 위 `CONFIG.links`
- **기사 공개**: `CONFIG.knights`에서 해당 기사에 `open: true`, `color`, `img`, `alt` 추가
- **포인트 컬러**: `assets/css/style.css`의 `--accent`

## 배포
Settings → Pages → Branch를 `main` / `(root)`로 지정하면 GitHub Pages로 공개됩니다.

## 폰트
- Display: [RRR CYBERNETIC](https://c-chamchi.github.io/RRR-CYBERNETIC/) © 2026 CHAMCHI* — SIL Open Font License 1.1
- Body: [Pretendard](https://github.com/orioncactus/pretendard) — SIL Open Font License 1.1 (jsDelivr CDN)
