import { readFileSync } from 'node:fs';
import { pageIntro, icon, esc, releaseLink, storeActions } from './components.mjs';
import { release } from './release.mjs';
import { config } from './config.mjs';
const firstRelease=JSON.parse(readFileSync(new URL('../content/releases/1.0.1.0.json',import.meta.url),'utf8'));
const currentRelease=release.released?JSON.parse(readFileSync(new URL('../content/releases/'+release.version+'.json',import.meta.url),'utf8')):null;

export function realScreen() {
  const { src, width, height, alt } = config.appScreenshot;
  return `<figure class="editor-example" id="app-screen">
    <a href="${esc(src)}" target="_blank" rel="noopener" aria-label="Windows 편집 화면 원본 크기로 보기">
      <img src="${esc(src)}" width="${width}" height="${height}" alt="${esc(alt)}">
    </a>
    <figcaption>ZinniaShark Note Pro 개발판(Windows) · 선택하면 확대됩니다.</figcaption>
  </figure>`;
}
export function installSummary() {
  return `<section class="container download-section">
    <h2>설치 전에 알아두세요</h2>
    <div class="download-requirements">
      <div>
        <h3>Windows</h3>
        <p>${release.systemAnswer}</p>
        <ul class="download-help-links">
          <li><a href="installation.html#webview2">설치 조건 확인하기</a></li>
          <li><a href="installation.html#storage">저장 위치 선택하기</a></li>
          ${release.released ? '<li><a href="download.html#editions">Windows 에디션 비교 보기 →</a></li>' : ''}
        </ul>
      </div>
      <div>
        <h3>Android</h3>
        <p>${release.androidDescription}</p>
        <p>무료로 시작할 수 있습니다. 지원 지역에서는 앱에서 Google Play를 통해 Pro 평생 이용권이나 월간·연간 구독을 구매하고 복원할 수 있습니다.</p>
      </div>
    </div>
    <p class="download-note">문서는 .adq 형식으로 저장합니다. Word·한글·PDF 가져오기·내보내기는 현재 제공하지 않습니다.</p>
  </section>`;
}
export function helpLinks() {
  return `<section class="container preparation"><h2>필요한 안내를 바로 찾으세요</h2><div class="help-grid"><a class="help-card" href="installation.html"><h3>설치·시작 가이드</h3><p>지원 환경, WebView2와 저장 폴더를 확인합니다.</p></a><a class="help-card" href="troubleshooting.html"><h3>문제 해결</h3><p>실행·저장·문서 열기·미디어 문제를 순서대로 살펴봅니다.</p></a><a class="help-card" href="releases.html"><h3>버전 소식과 알려진 제한</h3><p>공개 상태와 업데이트 전 확인 사항을 안내합니다.</p></a></div></section>`;
}
const installation={id:'installation',title:'설치 및 시작 가이드',description:'ZinniaShark Note의 Windows x64, WebView2, 저장 위치와 첫 문서 작성 안내입니다.',render:()=>`${pageIntro('INSTALL & START','Windows 공개판 설치','Windows Free·Pro의 설치 조건과 저장 위치를 확인하세요.')}<article class="container legal-content help-content"><section><h2>1. 설치 경로와 지원 환경</h2><p>${release.summary}</p><p>공식 설치 경로는 <a href="download.html">다운로드 안내</a>에서 확인하세요.</p><p>${release.systemAnswer}</p><p>Windows 실행 가능 여부와 운영체제 자체의 보안 지원 상태는 구분해서 확인하세요.</p>${release.released?`<h3>Microsoft Store에서 설치하기</h3><ol><li><a href="download.html#editions">Free와 Pro를 비교</a>하고 원하는 에디션의 공식 Store 버튼을 선택합니다.</li><li>앱 이름과 게시자 ZINNIASHARK를 확인합니다. Free는 무료로 설치하며 Pro는 30일 체험 또는 일회성 구매를 선택합니다.</li><li>Store의 설치 안내를 따릅니다. Free와 Pro는 별도 앱입니다.</li><li>설치가 끝나면 시작 메뉴에서 ZinniaShark Note를 실행합니다.</li><li>새 문서를 만들고 Ctrl+S로 로컬 .adq 파일을 저장해보세요.</li></ol>${storeActions()}<p>설치·업데이트·Pro 체험과 구매에는 Store의 네트워크·계정 조건이 적용될 수 있습니다. 설치 버전은 각 Store 제품 페이지에서 확인하세요.</p>`:''}</section><section id="webview2"><h2>2. WebView2 Evergreen Runtime</h2><p>Microsoft Edge 브라우저와 WebView2 Runtime은 별도 구성요소입니다. 편집 화면 실행에는 Runtime이 필요합니다.</p><ol><li>앱에서 Runtime 누락 안내가 나오거나 편집 화면이 열리지 않으면 작업을 저장한 뒤 앱을 종료합니다.</li><li><a href="https://developer.microsoft.com/en-us/microsoft-edge/webview2/">Microsoft 공식 WebView2 다운로드 페이지</a>에서 Evergreen Runtime을 선택합니다. 온라인 설치에는 Bootstrapper, 오프라인 설치에는 x64 Standalone Installer를 사용할 수 있습니다.</li><li>설치가 끝나면 앱을 다시 실행합니다. 회사 관리 PC는 조직의 설치 정책을 확인하세요.</li><li>문제가 계속되면 오류 메시지·앱 버전·Windows 버전을 <a href="support.html">지원 채널</a>에 알려주세요.</li></ol><p>앱을 먼저 제거하거나 초기화하지 마세요. 내부 작업 데이터가 삭제될 수 있습니다.</p></section><section id="storage"><h2>3. 저장 폴더 선택</h2><p>동기화되지 않는 로컬 고정 NTFS 드라이브의 일반 폴더를 사용하세요. 예를 들어 내 PC의 고정 C: 드라이브가 NTFS이고 동기화 대상이 아니라면, 쓰기 권한이 있는 개인 작업 폴더를 선택할 수 있습니다.</p><p>문서·바탕 화면 폴더도 OneDrive에 연결되어 있을 수 있으므로 실제 경로를 확인하세요. OneDrive 등 동기화 폴더, 네트워크 공유, USB 등 이동식 저장소는 현재 앱에서 저장 대상으로 지원하지 않습니다. 파일 탐색기의 드라이브 속성에서 파일 시스템을 확인할 수 있습니다.</p><p>설치 폴더나 관리자 권한이 필요한 시스템 폴더에 문서를 저장하지 마세요. 다른 저장소로 백업하려면 먼저 지원 폴더에 저장하고 파일을 닫은 뒤 파일 탐색기에서 사본을 복사하세요.</p></section><section><h2>4. 첫 문서 만들기</h2><ol><li>새 문서를 만들고 본문을 입력합니다.</li><li>제목 스타일을 적용하고 목차에서 이동해 봅니다.</li><li>Ctrl+S로 지원 폴더에 .adq 파일을 저장합니다.</li><li>문서를 닫고 Ctrl+O로 다시 열어 내용을 확인합니다.</li></ol><p>이미지·오디오·비디오 사용법은 <a href="guide.html#media">사용 가이드</a>를 확인하세요.</p></section><section id="updates"><h2>5. 업데이트·제거 전</h2><p>열린 문서와 미저장 작업을 필요한 외부 .adq 파일로 저장하고 별도 백업한 뒤 앱을 종료하세요. Store판의 업데이트는 Microsoft Store에서 확인합니다.</p><p>현재 앱은 작업 이어하기와 주기적 복구 사본 기록을 제공하지 않습니다. 제거·초기화 전에 구버전 작업이 남아 있다면 내보내고 외부 문서 사본을 확인하세요. 재설치로 미저장 작업이 돌아오지는 않습니다.</p><p>주요 버전이 바뀔 때는 <a href="lifecycle.html">지원·업그레이드 정책 초안</a>과 해당 버전의 변경 안내를 먼저 확인합니다.</p></section></article>`};
const problems=[
  ['launch','앱이 실행되지 않거나 편집 화면이 비어 있어요',['Windows x64 및 배포 버전의 지원 조건을 확인합니다.','WebView2 누락 안내가 있으면 설치·시작 가이드에 따라 Evergreen Runtime을 설치합니다.','오류 메시지를 기록하고 앱을 다시 실행합니다. 초기화·제거는 작업을 외부 파일로 저장하기 전에 진행하지 마세요.']],
  ['save','문서를 저장할 수 없어요',['실제 저장 경로가 동기화되지 않는 로컬 고정 NTFS 폴더인지 확인합니다.','폴더의 쓰기 권한과 남은 디스크 공간을 확인합니다. OneDrive·네트워크 공유·이동식 드라이브를 피하세요.','원본을 덮어쓰지 말고 지원 폴더에서 다른 이름으로 저장을 시도합니다. 오류 메시지와 수행 순서를 기록하세요.']],
  ['open','ADQ 문서가 열리지 않아요',['현재 지원 형식은 ADQ2 컨테이너·논리 v3입니다. 과거 .adq 파일은 같은 확장자여도 지원되지 않을 수 있습니다.','오류 메시지와 파일 크기를 확인합니다. 확장자를 바꾸거나 원본 파일을 직접 수정하지 마세요.','중요한 원본을 보존한 뒤 사본으로 확인하세요. 손상 파일의 완전 복구는 보장하지 않습니다.']],
  ['media','미디어가 재생되지 않아요',['지원 형식인 PNG·JPEG·GIF 이미지, MP3 오디오, MP4 비디오인지 확인합니다.','원본 오디오·비디오가 Windows에서 재생되는지, 볼륨·출력 장치가 올바른지 확인합니다.','형식이 같아도 코덱·손상·자원 한도에 따라 재생이 달라질 수 있습니다. 파일 형식·크기·오류를 알려주세요.']],
  ['password','문서 비밀번호를 잊었어요',['키보드 입력 언어와 Caps Lock을 확인합니다.','문서 비밀번호를 잊으면 암호를 해제할 수 없습니다. 비밀번호를 보관한 곳과 별도 사본을 확인하세요.','제공자가 암호를 해독하거나 분실 비밀번호를 재설정할 수 있다고 보장하지 않습니다. 문의 메일에 문서 비밀번호를 보내지 마세요.']],
  ['resume','저장한 내용·실행 취소가 예상과 달라요',['현재 Windows 앱은 작업 이어하기와 주기적 복구 사본 기록을 제공하지 않습니다. Ctrl+S로 저장한 .adq 파일을 열었는지 확인하세요.','강제 종료·전원 장애에서는 마지막 파일 저장 이후의 변경을 잃을 수 있습니다. 구버전 작업이 남아 있으면 파일 → 이전 버전 문서 내보내기를 이용하세요.','실제 탭 전환 후에는 이전 탭의 Undo/Redo 기록이 초기화되며 앱 재시작 시에도 실행 취소 기록은 새로 시작합니다.']],
];
const troubleshooting={id:'troubleshooting',title:'문제 해결',description:'실행, 저장, 문서 열기, 미디어 재생, 암호와 파일 저장 문제의 확인 순서를 안내합니다.',render:()=>`${pageIntro('TROUBLESHOOTING','문제가 생겼을 때,<br>하나씩 확인하세요.','현재 Windows Free·Pro의 문제 해결 안내입니다. 저장한 파일과 구버전 작업 내보내기를 구분해서 확인하세요.')}<article class="container legal-content help-content"><nav class="help-jump" aria-label="문제 유형">${problems.map(([id,title])=>`<a href="#${id}">${title}</a>`).join('')}</nav>${problems.map(([id,title,steps])=>`<section id="${id}"><h2>${title}</h2><ol>${steps.map(step=>`<li>${step}</li>`).join('')}</ol>${id==='launch'?'<p><a href="installation.html#webview2">WebView2 설치 안내</a></p>':''}</section>`).join('')}<section><h2>문의할 때 알려주세요</h2><p>앱 버전, Windows 버전, 재현 순서와 오류 메시지를 <a href="support.html">지원 페이지</a>를 통해 보내주세요. 원본 문서·비밀번호·개인정보 대신 민감정보를 제거한 최소 재현 정보를 사용하세요. <a href="app-privacy.html">앱 개인정보처리방침</a>도 확인할 수 있습니다.</p></section></article>`};
const releases={id:'releases',title:'버전 소식과 알려진 제한',description:'Windows Free·Pro의 현재 저장 방식과 이전 공개 버전의 변경 기록을 안내합니다.',render:()=>`${pageIntro('RELEASE NOTES','버전 소식과<br>알려진 제한.','현재 앱 안내와 이전 버전 기록을 구분합니다.')}<article class="container legal-content help-content"><section><h2>현재 Windows Free·Pro</h2><p>${release.windowsVersions}</p><p>${release.summary}</p><p>${release.freeAnswer}</p><p>${release.priceAnswer}</p><p>현재 앱은 Ctrl+S로 파일에 저장하며, 종료 시 변경된 문서마다 저장·버리기·취소를 선택합니다. 작업 이어하기와 주기적 복구 사본 기록은 제공하지 않습니다.</p><p>${release.windowsAutosave}</p>${storeActions()}<p><a href="download.html#editions">Windows 에디션 비교</a> · <a href="guide.html#save">파일 저장과 다시 열기</a></p></section><section id="release-history"><h2>이전 공개 버전 ${release.version} — 변경 기록</h2><p class="release-meta"><time datetime="${release.date}">${release.dateLabel}</time> · Microsoft Store · 당시 무료 Windows x64 앱</p><p>아래는 해당 버전의 과거 기록이며 현재 Free·Pro의 버전 번호나 기능 안내가 아닙니다. 최초 공개일은 ${release.firstReleaseDateLabel}입니다.</p><ul>${(currentRelease?.notes||[]).map(note=>`<li>${esc(note)}</li>`).join('')}</ul><p>이전 1.0 버전에는 로컬 작업 이어하기가 있었으나 현재 Windows 앱에서는 제거되었습니다.</p></section><section><h2>지원 환경과 알려진 제한</h2><p>${release.systemAnswer}</p><ul><li>.adq 중 ADQ2 컨테이너·논리 v3를 지원합니다. 문서 형식 지원은 사용하는 버전의 안내를 확인하세요.</li><li>저장은 동기화되지 않는 로컬 고정 NTFS 폴더를 사용합니다.</li><li>클라우드 동기화와 기기 간 자동 작업 재개는 제공하지 않습니다.</li><li>실제 탭 전환 및 앱 재시작 시 실행 취소 기록이 초기화됩니다.</li><li>미디어 재생은 지원 형식·코덱·파일 상태와 실행 환경에 영향을 받습니다.</li></ul></section><section><h2>업데이트와 지원 안내</h2><p>각 에디션의 Microsoft Store 페이지에서 업데이트와 현재 배포 버전을 확인하세요. 업데이트 전 변경 내용을 .adq 파일로 저장하고 별도 사본을 보관하세요. 구버전 작업이나 복구 사본이 남아 있으면 제거·초기화 전에 이전 버전 문서 내보내기를 이용하세요.</p><p><a href="lifecycle.html">지원 수명주기·주요 버전 업그레이드 정책</a>은 현재 검토 초안이며 문서별 상태를 확인하세요.</p><p><a href="troubleshooting.html">문제 해결 안내</a> · <a href="support.html">문의·지원</a></p></section></article>`};
export const helpPages=[installation,troubleshooting,releases];
