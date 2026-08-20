# 오늘의 할 일

하루의 할 일을 가볍게 기록하고 체크할 수 있는 작은 Electron 데스크톱 앱입니다.

## 주요 기능

- 할 일 추가/삭제 및 완료 체크
- 전체 / 진행 중 / 완료 필터
- 오늘의 진행률(완료 비율) 표시
- 완료한 항목 일괄 삭제
- `localStorage`를 이용한 로컬 저장 (앱을 껐다 켜도 목록 유지)

## 시작하기

```bash
npm install
npm start
```

## 배포용 빌드

```bash
npm run dist
```

`electron-builder`를 사용해 Windows용 포터블 실행 파일을 `dist/` 폴더에 생성합니다.

## 테스트

```bash
npm test
```

순수 유틸 함수(`utils.js`)에 대한 단위 테스트를 Node.js 내장 테스트 러너로 실행합니다.

## 프로젝트 구조

```
.
├── main.js       # Electron 메인 프로세스 (창 생성)
├── index.html    # 앱 UI 마크업
├── style.css     # 스타일
├── app.js        # 렌더러 로직 (상태 관리, 렌더링)
├── utils.js       # 순수 유틸 함수 (테스트 대상)
└── utils.test.js  # utils.js에 대한 단위 테스트
```
