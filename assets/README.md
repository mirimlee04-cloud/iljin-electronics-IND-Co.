# assets

사이트에서 사용하는 이미지·아이콘을 보관하는 폴더입니다.

- `favicon.svg` — 브라우저 탭 아이콘 (배선/커넥터 모티프)

## 사진을 추가하려면
`index.html`의 다음 위치에 실제 사진을 넣으면 됩니다.

1. **제품·공정 사진 영역** (`.ph-frame`)
   - 와이어하네스 양산 라인, 후방카메라 모듈 사진
   - 예: 이 폴더에 `factory.jpg`를 넣고
     `<div class="ph-frame">...</div>` 를
     `<img src="assets/factory.jpg" alt="와이어하네스 양산 라인">` 으로 교체

2. **지도 영역** (`.map-frame`)
   - 네이버/구글 지도 임베드 코드(iframe)로 교체

권장 사진 사양: 가로 1600px 이상, JPG/WebP, 1MB 이하로 최적화.
