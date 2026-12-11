import { icon, pageIntro } from './components.mjs';

export const phoneGuideTitle = '휴대폰에서 기록하고 PC에서 이어 편집하기';

const description = 'Android에 저장한 ADQ 문서를 같은 Wi-Fi에 연결된 Windows PC에서 열고, 편집한 내용을 휴대폰의 원본에 저장하세요.';

const steps = [
  {
    id: 'android-save',
    title: 'Android에서 .adq 파일 저장',
    instructions: [
      '새 문서를 만들고 내용을 입력합니다. 편집 화면 오른쪽 위 더보기(⋮)에서 저장을 누릅니다.',
      '처음 저장할 때는 파일의 이름과 위치를 지정합니다. 별도 폴더를 쓰려면 다른 위치에 저장을 선택하세요. 예제에서는 Documents 안의 FieldNotes 폴더에 Field notes.adq를 저장합니다. 저장이 끝나면 홈으로 돌아갑니다.',
    ],
    file: 'android-save.webp', width: 800, height: 710,
    alt: 'Android 편집 화면의 더보기 메뉴에 표시된 Save 항목',
    caption: 'Android 편집기 · 더보기 → 저장(Save)',
  },
  {
    id: 'android-share',
    title: '휴대폰의 폴더를 Wi-Fi로 공유',
    instructions: [
      'Android 앱 홈에서 더보기(⋮) → Wi-Fi로 PC와 폴더 공유를 선택합니다.',
      '공유할 폴더 선택을 누르고 .adq 파일을 저장한 폴더를 고릅니다. Android 파일 선택기에서 이 폴더 사용을 누르고 접근을 허용한 뒤 앱에서 Wi-Fi 공유 시작을 누릅니다.',
    ],
    file: 'android-share.webp', width: 800, height: 545,
    alt: 'Android 공유 화면에서 FieldNotes 폴더와 Wi-Fi 공유 시작 버튼이 보이는 모습',
    caption: 'Android 공유 화면 · 폴더를 고른 뒤 Wi-Fi 공유 시작',
  },
  {
    id: 'windows-open',
    title: 'Windows에서 휴대폰 문서 열기',
    instructions: [
      'Windows의 파일 메뉴 또는 편집 툴바에서 폴더 열기… → 스마트폰(Wi-Fi)를 선택합니다.',
      '목록에서 휴대폰을 선택하고 이번에만 연결을 누릅니다. 두 화면에 표시된 연결 번호가 같으면 휴대폰과 PC 양쪽에서 승인합니다.',
      'Windows의 스마트폰 폴더 창에서 이 폴더 열기를 누르고, 파일 사이드바에서 Field notes.adq를 엽니다.',
    ],
    file: 'windows-folder.webp', width: 366, height: 102,
    alt: 'Windows 폴더 위치 선택 창에서 이 PC와 스마트폰(Wi-Fi) 버튼이 보이는 모습',
    caption: 'Windows 폴더 열기 · 스마트폰(Wi-Fi) 선택',
  },
  {
    id: 'windows-save',
    title: 'PC에서 편집하고 휴대폰 원본에 저장',
    instructions: [
      'Windows에서 문서를 편집한 뒤 Ctrl+S를 누릅니다. 휴대폰 폴더에서 연 문서는 그 폴더의 같은 .adq 파일에 저장됩니다.',
      'Windows에서 저장이 끝나면 Android 앱에서 같은 파일을 다시 열어 반영된 내용을 확인합니다. 작업을 마쳤다면 Android 공유 화면에서 공유 중지를 누릅니다.',
    ],
    file: 'windows-save.webp', width: 1100, height: 760,
    alt: 'Windows 파일 사이드바에서 연 Field notes.adq의 본문과 저장 완료 상태',
    caption: 'Windows 편집기 · 휴대폰 폴더에서 연 예제 문서를 저장한 화면',
  },
];

function stepFigure(step) {
  const src = 'assets/phone-to-pc/' + step.file;
  return `<figure class="phone-guide-figure">
    <a href="${src}"><img src="${src}" width="${step.width}" height="${step.height}" alt="${step.alt}" loading="lazy" decoding="async"></a>
    <figcaption>${step.caption}</figcaption>
  </figure>`;
}

export const phoneGuidePage = {
  id: 'phone-to-pc',
  title: phoneGuideTitle,
  description,
  render: () => `${pageIntro('ANDROID & WINDOWS', phoneGuideTitle, description)}
    <article class="container legal-content help-content phone-guide">
      <p>Android와 Windows에 ZinniaShark Note를 설치하고 두 기기를 같은 Wi-Fi에 연결하세요. 아래는 예제 문서로 촬영한 실제 앱 화면입니다. Android 화면은 영어, Windows 화면은 한국어입니다.</p>
      <p><a href="download.html">Windows·Android 다운로드 안내</a></p>
      <nav class="help-jump" aria-label="휴대폰에서 PC로 이어 편집하기 목차">
        ${steps.map(step=>`<a href="#${step.id}">${step.title}</a>`).join('')}
      </nav>
      ${steps.map(step=>`<section class="phone-guide-step" id="${step.id}">
        <div><h2>${step.title}</h2>${step.instructions.map(text=>`<p>${text}</p>`).join('')}</div>
        ${stepFigure(step)}
      </section>`).join('')}
      <section id="connection-help">
        <h2>연결하거나 저장할 수 없을 때</h2>
        <p>휴대폰이 목록에 없으면 같은 Wi-Fi에 연결되어 있는지, Android에서 공유가 시작됐는지 확인하세요. Windows에서 기기 다시 찾기를 누르거나 Android 공유 화면의 주소를 주소 직접 입력에 넣으세요.</p>
        <p>Windows에서 저장이 막히면 같은 문서가 Android 편집 화면에 열려 있는지 확인하세요. Android에서 먼저 저장하고 홈으로 돌아간 뒤 Windows에서 다시 저장합니다.</p>
      </section>
      <a href="guide.html" class="text-link">Windows 사용 가이드 ${icon('arrow')}</a>
    </article>`,
};
