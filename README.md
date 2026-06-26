# 일진콤텍 · 일진전자산업사 랜딩페이지

자동차 와이어하네스·후방감지 시스템 전문 제조기업 **(주)일진콤텍 / 일진전자산업사**의 소개 랜딩페이지입니다.
별도 빌드 도구 없이 동작하는 **정적(static) HTML 사이트**로, GitHub에 올리면 Vercel에서 바로 배포됩니다.

## 주요 특징

- 순수 HTML · CSS · JavaScript (프레임워크 없음)
- 한 페이지 스크롤형 구성: 히어로 → 기업소개 → 사업영역 → 고객·공급망 → 연혁 → 인증·수상 → 연구개발 → 문의
- 배선(와이어하네스)을 형상화한 그래픽 모티프
- 모바일 반응형, 키보드 포커스, 모션 감소(prefers-reduced-motion) 대응
- 큰 글씨 기준으로 가독성 최적화

## 파일 구조

```
iljin-comtech/
├── index.html        # 페이지 본문 (최상위)
├── style.css         # 전체 스타일
├── script.js         # 스크롤 효과·애니메이션
├── assets/           # 이미지·아이콘
│   ├── favicon.svg   # 탭 아이콘
│   └── README.md     # 사진 추가 방법 안내
├── README.md         # 프로젝트 설명 (현재 파일)
└── .gitignore
```

## 로컬에서 미리 보기

별도 서버 없이 `index.html`을 브라우저로 열면 바로 확인할 수 있습니다.
간단한 로컬 서버로 보고 싶다면:

```bash
# Python 3
python3 -m http.server 3000
# 브라우저에서 http://localhost:3000 접속
```

## 배포 방법 (Vercel)

별도 설정 파일이 필요 없습니다. `index.html`이 최상위에 있어 Vercel이 정적 사이트로 자동 인식합니다.

### 1) GitHub에 업로드

```bash
git init
git add .
git commit -m "feat: 일진콤텍 랜딩페이지"
git branch -M main
git remote add origin https://github.com/<사용자명>/<저장소명>.git
git push -u origin main
```

### 2) Vercel에서 연결

1. [vercel.com](https://vercel.com) 로그인 → **Add New → Project**
2. 방금 올린 GitHub 저장소를 **Import**
3. Framework Preset은 **Other**(자동 감지), Build/Output 설정은 비워 둠
4. **Deploy** 클릭 → 잠시 후 `https://<프로젝트명>.vercel.app` 주소로 공개

이후 `main` 브랜치에 push할 때마다 자동으로 재배포됩니다.

## 내용 수정 가이드

- **문구·정보 수정**: `index.html`
- **색상·글씨 크기·여백**: `style.css` 상단 `:root` 변수와 각 섹션
- **사진 교체**: `assets/README.md` 참고
- **연락처**: `index.html`의 `대표전화 [번호 입력]`, `[이메일 입력]` 부분을 실제 정보로 교체

## 참고

회사 정보(연혁·인증·고객사 등)는 공개 자료를 바탕으로 정리한 것으로, 게시 전 최신 사실관계를 확인해 주세요.
대표 전화·이메일 등 일부 항목은 실제 값으로 채워 넣어야 합니다.
