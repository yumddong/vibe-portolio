# 포트폴리오 웹사이트

## 📝 프로젝트 설명

개인 포트폴리오 웹사이트입니다. 현대적이고 전문적인 디자인으로 자신을 어필할 수 있는 웹 애플리케이션입니다.

## ✨ 주요 특징

- 🎨 **모던한 디자인**: 보라색 그라데이션 테마
- 📱 **반응형 레이아웃**: 모든 기기에서 완벽한 표시
- ⚡ **부드러운 애니메이션**: 사용자 경험 향상
- 🛠️ **순수 HTML/CSS/JS**: 외부 프레임워크 불필요

## 📁 파일 구조

```
portfolio/
├── portfolio.html      # 메인 포트폴리오 페이지
├── portfolio.css        # 포트폴리오 스타일시트
├── portfolio.js         # 포트폴리오 기능 자바스크립트
├── index.html           # 여름 의류 홍보 페이지 (이전 버전)
├── styles.css           # 여름 의류 스타일
└── script.js            # 여름 의류 기능
```

## 🚀 시작 방법

1. **클론하기**
   ```bash
   git clone [repository-url]
   cd portfolio
   ```

2. **브라우저에서 열기**
   ```bash
   # 방법 1: 직접 열기
   start portfolio.html
   
   # 방법 2: 로컬 서버
   python -m http.server 8000
   # 브라우저에서 http://localhost:8000/portfolio.html 열기
   ```

3. **VS Code Live Server**
   - VS Code에서 Live Server 확장프로그램 설치
   - `portfolio.html` 우클릭 → "Open with Live Server"

## 🎨 섹션 구성

### 🏠 히어로 섹션
- 자기소개와 강렬한 첫인상
- 타이핑 애니메이션 효과
- 소셜 미디어 링크

### 👤 소개 섹션
- 경력과 통계 정보
- 개인 정보 상세
- 이력서 다운로드

### 🛠️ 기술 스택
- 프론트엔드 기술
- 백엔드 기술  
- 개발 도구

### 💼 프로젝트
- 대표 프로젝트 3개 소개
- 기술 스택 태그
- 라이브 데모 및 GitHub 링크

### 📧 연락처
- 문의 폼
- 연락 정보
- 소셜 링크

## 🛠️ 사용 기술

### 프론트엔드
- **HTML5**: 시맨틱 마크업
- **CSS3**: 그리드, 플렉스박스, 애니메이션
- **JavaScript ES6+**: DOM 조작, 이벤트 핸들링

### 디자인
- **Google Fonts**: Noto Sans KR, Roboto
- **Font Awesome**: 아이콘 라이브러리
- **CSS Grid & Flexbox**: 반응형 레이아웃

### 기능
- **Intersection Observer**: 스크롤 애니메이션
- **Local Storage**: 테마 저장
- **Form Validation**: 연락처 폼 검증

## 📱 반응형 디자인

- **데스크탑**: 1200px 이상
- **태블릿**: 768px - 1199px
- **모바일**: 480px - 767px
- **소형 모바일**: 480px 이하

## 🎯 커스터마이징

### 개인 정보 수정
```html
<!-- portfolio.html -->
<h3>홍길동</h3>  <!-- 이름 변경 -->
<p>example@email.com</p>  <!-- 이메일 변경 -->
```

### 색상 테마 변경
```css
/* portfolio.css */
:root {
    --primary-color: #667eea;  /* 주요 색상 */
    --secondary-color: #764ba2;  /* 보조 색상 */
}
```

### 프로젝트 추가
```html
<div class="project-card">
    <div class="project-image">
        <!-- 프로젝트 이미지 -->
    </div>
    <div class="project-content">
        <h3>새 프로젝트</h3>
        <p>프로젝트 설명</p>
        <!-- 기술 스택과 링크 -->
    </div>
</div>
```

## 🔧 배포

### GitHub Pages
1. GitHub 저장소 생성
2. `gh-pages` 브랜치에 푸시
3. 설정에서 GitHub Pages 활성화

### Netlify/Vercel
1. 저장소 연결
2. 빌드 설정: 없음 (정적 사이트)
3. 배포

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.

## 🤝 기여

버그 리포트, 기능 요청, 풀 리퀘스트는 환영합니다!

## 📞 연락처

- **이메일**: example@email.com
- **GitHub**: [@username](https://github.com/username)
- **LinkedIn**: [LinkedIn](https://linkedin.com/in/username)

---

⭐ 만드셨다면 스타留给 주세요!
