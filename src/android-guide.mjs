import { pageIntro } from './components.mjs';
import { illustratedSteps } from './illustrated-guide.mjs';

export const androidGuideTitle = 'Android 사용 가이드';
const description = 'Android용 ZinniaShark Note에서 첫 문서를 저장하고 다시 여는 방법과 Markdown 가져오기·HTML 내보내기를 알아보세요.';

const steps = [
  {
    id: 'first-save',
    title: '첫 문서 저장하기',
    instructions: [
      '앱 홈에서 새 문서를 누르고 내용을 입력합니다. 키보드가 보이지 않으면 편집 화면 오른쪽 아래의 키보드 버튼을 누르세요.',
      '오른쪽 위 더보기(⋮) → 저장을 선택합니다. 기본 문서 폴더 안내가 뜨면 기본 폴더를 설정하거나 다른 위치에 저장을 선택하세요. 파일 이름과 위치를 정하고 저장을 누릅니다. 예제 파일의 이름은 Day one notes.adq입니다.',
    ],
    file: 'first-save.webp', width: 800, height: 710,
    alt: 'Android 편집기의 더보기 메뉴에 표시된 Save 항목과 첫 문서 본문',
    caption: '편집 화면 · 더보기 → 저장(Save)',
  },
  {
    id: 'recent',
    title: '최근 문서 다시 열기',
    instructions: [
      '편집 화면 왼쪽 위의 홈 버튼을 누릅니다. 홈의 최근 문서 탭에서 Day one notes.adq처럼 열고 싶은 파일의 행을 누릅니다.',
      '파일을 옮겼거나 앱이 파일에 더 이상 접근할 수 없으면 홈에서 문서 열기를 누르고 현재 위치의 파일을 다시 선택하세요.',
    ],
    file: 'recent.webp', width: 800, height: 626,
    alt: 'Android 홈의 Recent Documents 목록에 표시된 Day one notes.adq 파일',
    caption: '홈 화면 · 최근 문서(Recent Documents)에서 파일 선택',
  },
  {
    id: 'markdown',
    title: 'Markdown 가져오기',
    instructions: [
      '홈에서 더보기(⋮) → Markdown 가져오기…를 선택하고 UTF-8로 저장한 .md 또는 .markdown 파일을 고릅니다.',
      '가져온 내용을 새 문서에서 확인한 뒤 더보기(⋮) → 저장으로 .adq 파일을 만듭니다. 예제의 제목, 체크리스트와 표를 편집할 수 있고 Markdown 원본 파일도 보관됩니다.',
    ],
    file: 'markdown.webp', width: 800, height: 962,
    alt: 'Android 편집기에서 Markdown을 가져온 뒤 보이는 Trail notes 제목과 체크리스트, 표',
    caption: '편집 화면 · Trail-notes.md를 가져와 변환한 문서',
  },
  {
    id: 'html',
    title: 'HTML로 내보내기',
    instructions: [
      '문서를 열고 더보기(⋮) → HTML로 내보내기…를 누릅니다. Android 파일 선택기에서 위치와 .html 이름을 지정하고 저장합니다.',
      '저장한 HTML 파일을 브라우저에서 열어 봅니다. 문서의 현재 내용과 포함된 미디어가 HTML 한 파일에 들어갑니다. 앱에서 계속 편집할 내용은 .adq에도 저장하세요.',
      '비밀번호로 보호된 문서는 암호화되지 않은 HTML을 저장한다는 확인을 거칩니다.',
    ],
    file: 'html.webp', width: 800, height: 1238,
    alt: 'Android 편집기 더보기 메뉴 아래쪽에 표시된 Export to HTML 항목',
    caption: '편집 화면 · 더보기 → HTML로 내보내기(Export to HTML)',
  },
];

export const androidGuidePage = {
  id: 'android-guide',
  title: androidGuideTitle,
  description,
  showTranslationNotice: false,
  render: () => `${pageIntro('ANDROID', androidGuideTitle, description)}
    <article class="container legal-content help-content illustrated-guide">
      <p>아래는 예제 문서로 촬영한 Android 앱 화면입니다. 메뉴는 영어로 표시되어 있습니다.</p>
      <p><a href="download.html#android">Android 설치 안내</a></p>
      ${illustratedSteps(steps, 'android-guide', 'Android 사용 가이드 목차')}
      <p><a href="phone-to-pc.html">휴대폰에서 기록하고 PC에서 이어 편집하기 →</a></p>
    </article>`,
};
