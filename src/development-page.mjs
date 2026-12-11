import { androidAction, pageIntro } from './components.mjs';
import { androidGuideTitle } from './android-guide.mjs';
import { phoneGuideTitle } from './phone-guide.mjs';
import { release } from './release.mjs';

export const developmentPage = {
  id: 'development',
  title: 'Windows와 Android 앱 소식',
  description: 'Windows Free·Pro 배포와 저장 안내, Android 앱의 기능과 다운로드를 확인하세요.',
  render: () => `${pageIntro('WINDOWS & ANDROID', 'Windows와<br>Android 앱 소식', '현재 배포 중인 앱의 기능과 사용 방법을 확인하세요.')}
    <article class="container legal-content help-content">
      <p>${release.released ? `<a href="download.html#editions">Windows 에디션 비교와 다운로드</a> · <a href="guide.html">사용 가이드</a>` : '공개판 제공 상태는 <a href="download.html">다운로드 안내</a>에서 확인할 수 있습니다.'}</p>
      <nav class="help-jump" aria-label="개발 소식 목차">
        <a href="#windows">Windows 저장과 복구</a>
        <a href="#editions">Free와 Pro</a>
        <a href="#android">Android 앱 안내</a>
        <a href="#media">미디어 삽입 한도</a>
      </nav>
      <section id="windows"><h2>Windows 파일 저장과 다시 열기</h2><p>일반 실행은 빈 문서로 시작합니다. 파일 열기나 최근 문서에서 디스크에 저장된 .adq 파일을 엽니다. 현재 앱은 작업 이어하기와 주기적 복구 사본 기록을 제공하지 않습니다.</p><ul><li><strong>파일에 저장</strong> · Ctrl+S로 변경 내용을 .adq 파일에 반영합니다. 파일을 닫기 전에 저장하세요.</li><li><strong>종료</strong> · 변경된 문서마다 저장·버리기·취소를 선택합니다. 저장 실패 시 문서를 확인하고 다시 저장하세요.</li><li><strong>구버전 작업</strong> · 남아 있는 작업 문서나 복구 사본은 파일 → 이전 버전 문서 내보내기에서 새 .adq 파일로 내보낼 수 있습니다. 현재 문서의 자동 보존 기능이 아닙니다.</li></ul><p>강제 종료·전원 장애에서는 마지막 파일 저장 이후의 변경을 잃을 수 있습니다. <a href="guide.html#save">파일 저장과 다시 열기</a>를 확인하세요.</p><p>${release.windowsAutosave}</p></section>
      <section id="editions"><h2>Windows Free와 Pro</h2><p>${release.freeAnswer}</p><p>${release.priceAnswer}</p><p>Windows Free와 Pro는 별도 Microsoft Store 앱으로 설치합니다. Pro의 블록·미디어 개수 제한 해제와 별개로 파일 용량·구조·메모리 등 기술적 제한은 계속 적용됩니다.</p><p><a href="download.html#editions">Windows 에디션 비교와 다운로드</a></p></section>
      <section id="android">
        <h2>Android 앱 안내</h2>
        <p>${release.androidDescription}</p>
        <p>첫 저장에서 파일 위치를 선택하세요. 홈의 최근 문서나 즐겨찾기에서 다시 열 수 있습니다. Markdown 파일을 새 문서로 가져오거나, 문서와 미디어를 브라우저에서 열 수 있는 HTML 한 파일로 내보낼 수 있습니다.</p>
        <p>같은 Wi-Fi에서 Android 앱의 설정으로 공유할 폴더를 선택하고 PC를 승인하세요. Windows 앱에서 폴더 열기 → 스마트폰(Wi-Fi)를 선택하면 해당 폴더의 문서를 열고 저장할 수 있습니다.</p>
        <p><a href="android-guide.html">${androidGuideTitle}</a> · <a href="phone-to-pc.html">${phoneGuideTitle}</a></p>
        <p><a href="download.html#android">Android 설치 안내</a></p>
        <div class="edition-actions">${androidAction()}</div>
        <p><a href="android-app-privacy.html">Android 앱 개인정보처리방침</a></p>
      </section>
      <section id="media">
        <h2>미디어 삽입 한도</h2>
        <p>Windows와 Android의 신규 미디어 삽입 기준입니다.</p>
        <ul>
          <li>PNG·JPEG·GIF 이미지 8 MiB</li>
          <li>MP3 오디오 16 MiB</li>
          <li>MP4 비디오 32 MiB</li>
        </ul>
        <p>새 미디어를 삽입할 때 문서가 참조하는 미디어 합계는 256 MiB, 예상 문서 크기는 352 MiB까지입니다. Android의 HTML 내보내기 한도는 128 MiB입니다.</p>
      </section>
    </article>`,
};
