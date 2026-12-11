import { config } from './config.mjs';
import { release } from './release.mjs';
import { androidGuidePage, androidGuideTitle } from './android-guide.mjs';
import { phoneGuidePage, phoneGuideTitle } from './phone-guide.mjs';
import { developmentPage } from './development-page.mjs';
import { consentPage } from './support-consent.mjs';
import { policyPages, policyIndex } from './policies.mjs';
import { helpPages, realScreen, installSummary, helpLinks } from './help-pages.mjs';
import { icon, esc, eyebrow, pageIntro, cta, mail, sampleLink, faqs, releaseLink, storeActions, editionComparison, androidAction } from './components.mjs';

function home() {
  return `<div class="container product-home">
    <img class="sample-panorama" src="assets/one-file-banner.png" width="2172" height="724" alt="More Than Just a Document. Text, Image, MP3, MP4. All Your Content. One File.">
    <section class="note-lead">
      <div class="note-copy">
        <p class="note-name"><img src="${esc(config.appIcon)}" width="34" height="34" alt="">ZinniaShark Note</p>
        <h1>글과 자료를<br>한 문서에 담으세요.</h1>
        <p>${release.description}</p>
        <div class="hero-actions">${storeActions()}${androidAction()}</div>
        <p class="platform-line">${release.released ? release.windowsVersions : release.status} · <a href="download.html#editions">Windows 에디션 비교 보기 →</a></p>
        <p class="platform-line">${release.systemRequirements}<br><a href="download.html#android">Android 설치 안내 →</a></p>
      </div>
      ${realScreen()}
    </section>
    <section id="features" class="note-features"><h2>한 문서에서 할 수 있는 일</h2>
      <div class="task-cards">
        <a href="guide.html#password">${icon('lock')}<h3>비밀번호로 문서 보호하기</h3><p>보호가 필요한 문서에 비밀번호를 설정하세요. 글과 표는 물론, 문서에 담은 사진·녹음·영상도 함께 보호됩니다.</p></a>
        <a href="guide.html#media">${icon('image')}<h3>사진·녹음·영상 담기</h3><p>관찰한 장면과 인터뷰 녹음을 설명 옆에 두고 문서 안에서 다시 확인하세요.</p></a>
        <a href="guide.html#save">${icon('folder')}<h3>내 파일로 보관하기</h3><p>글과 첨부 자료를 함께 저장하고, 필요한 곳으로 .adq 파일을 옮기세요.</p></a>
      </div>
    </section>
    <section id="platform-status" class="platform-news"><h2>플랫폼별 제공 상태</h2>
      <p><a href="download.html">Windows 에디션 비교 및 설치 →</a></p>
      <p><a href="development.html#android">Android 앱과 업데이트 소식 →</a></p>
      <p><a href="phone-to-pc.html">${phoneGuideTitle} →</a></p>
    </section>
  </div>`;
}

function download() {
  return `${pageIntro('WINDOWS & ANDROID','다운로드','Windows는 Microsoft Store에서, Android는 Google Play에서 설치하세요.')}
    <nav class="container help-jump" aria-label="플랫폼별 다운로드"><a href="#windows">Windows · Microsoft Store</a><a href="#android">Android · Google Play</a></nav>
    <section id="windows" class="container download-layout"><div class="store-card"><img src="${esc(config.appIcon)}" width="88" height="88" alt="ZinniaShark Note 앱 아이콘"><span class="pill"><span class="status-dot"></span>${release.status}</span><h2>ZinniaShark Note</h2><p>글과 미디어가 함께하는<br>Windows 문서 작성 앱.</p>${storeActions()}<small>${release.released ? release.windowsVersions : release.status}</small><a class="text-link" href="#editions">Windows 에디션 비교 보기 →</a></div><div class="release-information"><div class="info-heading">${icon('monitor')}<h2>설치 전에 알아두세요</h2></div><dl class="requirements"><div><dt>플랫폼</dt><dd>Windows PC · x64</dd></div><div><dt>지원 환경</dt><dd>${release.systemRequirements}</dd></div><div><dt>문서 형식</dt><dd>.adq 문서 <span>Word·한글·PDF 변환 미지원</span></dd></div><div><dt>편집 환경</dt><dd>Microsoft Edge WebView2 Runtime</dd></div><div><dt>배포 경로</dt><dd>Microsoft Store <span>Free와 Pro는 별도 앱입니다.</span></dd></div></dl><div class="callout">${icon('help')}<p>Store에 등록된 최소 OS는 Windows 10 빌드 19045.0 이상입니다. x64 PC와 WebView2 Runtime이 필요하며, 설치 전 Store의 최신 요구 사항을 확인하세요.</p></div></div></section>${release.released ? editionComparison() : ''}
    <section id="android" class="container preparation">
      <div class="edition-android">
        <h2>Android · Google Play</h2>
        <p>${release.androidDescription}</p>
        <p>${release.android.version} · <span>${release.androidRequirements}</span></p>
        <p>무료로 시작할 수 있습니다. 지원 지역에서는 앱에서 Google Play를 통해 Pro 평생 이용권이나 월간·연간 구독을 구매하고 복원할 수 있습니다.</p>
        <div class="edition-actions">${androidAction()}</div>
        <p><a href="android-guide.html">${androidGuideTitle}</a> · <a href="development.html#android">Android 앱 안내</a> · <a href="android-app-privacy.html">Android 앱 개인정보처리방침</a></p>
      </div>
    </section>${installSummary()}<section class="container release-bottom"><div><span class="section-number">RELEASE NOTES</span><h2>새로운 소식</h2><p>현재 Windows 앱의 저장 방법과 이전 버전의 변경 기록을 확인하세요.</p><a href="releases.html">버전 소식과 알려진 제한 보기 →</a></div><aside class="before-install"><h3>궁금한 점이 있으신가요?</h3><p>지원 환경이나 제품에 대해 궁금한 내용을<br>이메일로 보내주세요.</p><a class="inline-link" href="${mail('설치 및 제품 문의')}">${icon('mail')}${config.email} ${icon('external')}</a><a class="text-link" href="support.html#faq">자주 묻는 질문 보기 ${icon('arrow')}</a></aside></section><section class="container compact-banner"><div>${icon('book')}<span><strong>첫 문서부터 차근차근.</strong> 사용 가이드에서 시작해보세요.</span></div><a class="text-link" href="guide.html">사용 가이드 ${icon('arrow')}</a></section>`;
}

const guideNav=[['start','첫 문서 만들기'],['editing','글의 구조와 편집'],['media','이미지·음성·영상'],['save','파일 저장과 다시 열기'],['password','문서 비밀번호'],['settings','나에게 맞는 작업 환경']];
function guide() {
  return `${pageIntro('A LITTLE GUIDE TO GET STARTED','Windows 공개판<br>사용 가이드','현재 Windows Free·Pro의 편집·파일 저장 안내입니다. 작업 이어하기와 주기적 복구 사본 기록은 제공하지 않습니다.')}${helpLinks()}<p class="container phone-guide-link"><a href="android-guide.html">${androidGuideTitle}</a> · <a href="phone-to-pc.html">${phoneGuideTitle} →</a></p><div class="container guide-layout"><aside class="guide-sidebar"><p>사용 가이드</p><nav aria-label="가이드 목차">${guideNav.map(([id,title],i)=>`<a href="#${id}"${i===0?' class="active" aria-current="location"':''}><span>0${i+1}</span>${title}</a>`).join('')}</nav><a class="sidebar-support" href="support.html">${icon('help')}도움이 필요하신가요? ${icon('arrow')}</a></aside><div class="guide-content"><section id="start" class="guide-section"><span class="section-number">01 / GET STARTED</span><h2>나의 첫 문서 만들기</h2><p class="guide-lead">작은 문장 하나면 충분합니다. 자료와 설명을 담을 문서부터 시작하세요.</p><ol class="step-list"><li><span>01</span><div><h3>새 문서를 만드세요</h3><p>앱을 실행한 뒤 새 문서를 만들고, 기록하고 싶은 주제와 첫 문장을 적어보세요.</p></div></li><li><span>02</span><div><h3>제목으로 큰 흐름을 잡으세요</h3><p>문단 스타일에서 제목을 선택하세요. 제목은 목차에 표시되어 문서 안을 이동하는 길잡이가 됩니다.</p></div></li><li><span>03</span><div><h3>나의 파일로 저장하세요</h3><p><kbd>Ctrl</kbd> + <kbd>S</kbd>로 저장하고 이름과 위치를 정하세요. 로컬 고정 NTFS 드라이브의 일반 폴더를 사용하세요.</p></div></li></ol><a class="guide-sample" href="${sampleLink()}" target="_blank" rel="noopener">${icon('file')}먼저 샘플 문서로 감을 잡아보세요. ${icon('external')}</a></section>
  <section id="editing" class="guide-section"><span class="section-number">02 / WRITE & ORGANIZE</span><h2>읽고 고치기 좋은 구조 만들기</h2><p>제목 1~6으로 내용을 나누고, 표와 목록, 인용, 코드 블록으로 자료의 성격에 맞게 정리하세요. 중요한 단어에는 굵게·기울임·밑줄·글자색을 사용할 수 있습니다.</p><div class="guide-tool-grid"><div>${icon('list')}<strong>제목과 목차</strong><span>제목을 선택해 필요한 곳으로 이동합니다.</span></div><div>${icon('file')}<strong>표와 목록</strong><span>비교할 내용과 작업 순서를 정리합니다.</span></div><div>${icon('pen')}<strong>서식과 블록</strong><span>인용·코드·글자 서식으로 흐름을 만듭니다.</span></div><div>${icon('search')}<strong>찾기·바꾸기</strong><span>반복되는 표현을 찾아 고칩니다.</span></div></div><div class="callout">${icon('help')}<p>실제 탭 전환 후에는 이전 탭의 실행 취소 기록이 초기화되며, 앱을 재시작해도 실행 취소 기록은 새로 시작합니다.</p></div></section>
  <section id="media" class="guide-section"><span class="section-number">03 / ADD YOUR MATERIALS</span><h2>자료와 설명을 함께 담기</h2><p>삽입 기능으로 미디어를 넣거나 탐색기에서 지원 파일을 문서로 끌어 넣으세요. 삽입한 자료는 .adq 파일 안에 포함됩니다.</p><div class="format-table"><div><span>${icon('image')}이미지</span><strong>PNG · JPEG · GIF</strong><p>크기·정렬·회전·뒤집기를 조절하고 설명을 더하세요. 화면 표시 조정과 원본 자산은 구분됩니다.</p></div><div><span>${icon('music')}오디오</span><strong>MP3</strong><p>문서 안에서 재생하며 중요한 표현과 다시 확인할 지점을 기록하세요.</p></div><div><span>${icon('video')}비디오</span><strong>MP4</strong><p>장면을 살펴보고 관찰한 점과 떠오른 생각을 본문에 적어두세요.</p></div></div><p class="small-copy">지원 형식이어도 실제 코덱·파일 상태와 재생 환경에 따라 동작이 달라질 수 있습니다. 음성 인식·자동 녹음·영상 편집 기능은 제공하지 않습니다.</p></section>
  <section id="save" class="guide-section"><span class="section-number">04 / SAVE & OPEN</span><h2>파일 저장과 다시 열기</h2><p class="guide-lead">변경 내용은 Ctrl+S로 .adq 파일에 저장합니다.</p><p>${release.windowsAutosave}</p><div class="save-comparison"><article><span class="icon-tile">${icon('folder')}</span><h3>파일 저장</h3><p><kbd>Ctrl</kbd> + <kbd>S</kbd></p><p>지금의 변경을 원본 .adq 파일에 반영합니다. 새 문서는 저장 위치와 이름을 정하고, 다른 이름으로 저장하면 별도 사본을 만들 수 있습니다.</p></article><article><span class="icon-tile">${icon('file')}</span><h3>다시 열기</h3><p>저장한 .adq 파일 선택</p><p>일반 실행은 빈 문서에서 시작합니다. 파일 열기 또는 최근 문서에서 디스크에 저장한 파일을 다시 여세요. 최근 문서는 미저장 작업을 복원하지 않습니다.</p></article></div><div class="callout callout-warm">${icon('help')}<p>현재 Windows 앱은 작업 이어하기와 주기적 복구 사본 기록을 제공하지 않습니다. 강제 종료·전원 장애에서는 마지막 파일 저장 이후의 변경을 잃을 수 있습니다.</p></div><h3>종료할 때</h3><p>변경된 문서마다 저장·버리기·취소를 선택합니다. 저장은 변경을 파일에 반영하고, 버리기는 마지막 저장 이후의 변경을 버리며, 취소는 편집 화면으로 돌아갑니다. 여러 문서는 모두 저장 후 종료할 수 있습니다. 저장에 실패하면 해당 문서를 확인하고 다시 저장하세요.</p><h3>이렇게 확인해보세요</h3><ol class="plain-steps"><li>새 문서를 만들고 내용을 입력합니다.</li><li>Ctrl+S로 .adq 파일의 이름과 저장 위치를 정합니다.</li><li>문서를 닫고 저장한 파일을 다시 엽니다.</li><li>추가 편집 후에는 다시 Ctrl+S로 저장합니다.</li></ol><h3>구버전 작업 내보내기</h3><p>이전 버전 작업 문서나 복구 사본이 남아 있으면 파일 → 이전 버전 문서 내보내기에서 새 .adq 파일로 내보낼 수 있습니다. 현재 작업을 자동으로 보존하는 기능은 아닙니다. 중요한 문서는 별도 사본으로 백업하고, 앱 제거·초기화 전에 내보낸 파일을 확인하세요.</p></section>
  <section id="password" class="guide-section"><span class="section-number">05 / PROTECT YOUR DOCUMENT</span><h2>필요한 문서에 비밀번호 설정하기</h2><p>문서별로 비밀번호를 설정·변경·해제할 수 있습니다. 암호화된 문서는 제목줄과 탭의 자물쇠 표시로 저장 상태를 확인하세요.</p><div class="security-note">${icon('lock')}<div><strong>문서 내용과 포함 자산을 함께 암호화합니다.</strong><p>ADQ2 암호화에는 Argon2id 키 유도와 AES-256-GCM을 사용합니다. 암호 문서를 다시 열 때에는 비밀번호를 입력합니다.</p></div></div><p>처음이라면 연습용 사본에서 비밀번호 설정과 다시 열기를 체험하세요. 비밀번호를 잊으면 문서의 암호를 해제할 수 없으므로 안전하게 보관해주세요.</p></section>
  <section id="settings" class="guide-section"><span class="section-number">06 / FIND YOUR FLOW</span><h2>나에게 맞는 작업 환경</h2><ul class="check-list"><li>${icon('check')}툴바에 자주 쓰는 도구를 표시하고 순서를 조절하세요.</li><li>${icon('check')}익숙한 작업에 맞춰 단축키를 지정하세요.</li><li>${icon('check')}문서 표시 너비와 목차 너비를 조절하세요.</li><li>${icon('check')}목차 경계를 드래그해 읽기 좋은 공간을 만드세요.</li></ul><div class="shortcut-strip"><span><kbd>Ctrl</kbd> + <kbd>S</kbd> 저장</span><span><kbd>Ctrl</kbd> + <kbd>Tab</kbd> 문서 탭 이동</span><span><kbd>F6</kbd> 주요 영역 이동</span></div><div class="guide-end"><h3>더 궁금한 내용이 있나요?</h3><p>자주 묻는 질문을 확인하거나 이메일로 알려주세요.</p><a class="text-link" href="support.html">지원 페이지로 ${icon('arrow')}</a></div></section></div></div>`;
}

function support() {
  return `${pageIntro('HERE TO HELP','궁금한 점을,<br>함께 풀어가요.','설치 전의 질문부터 사용 중의 작은 불편까지. 필요한 도움을 찾아보세요.')}<section class="container contact-panel"><div class="contact-icon">${icon('mail')}</div><div class="contact-copy">${eyebrow('ZINNIASHARK NOTE CONTACT')}<h2>여러분의 이야기를 기다립니다.</h2><p>일반 문의, 제품 관련 질문, 의견 또는 지원 요청을 보내주세요.</p><a class="contact-email" href="${mail()}">${config.email} ${icon('external')}</a></div><button class="button button-outline copy-email" data-copy-email="${config.email}" type="button">${icon('copy')}주소 복사</button></section><section class="container contact-topics" aria-label="문의 유형"><a href="${mail('일반 및 제품 문의')}">${icon('help')}<div><h2>일반·제품 문의</h2><p>앱과 출시에 대해 궁금한 점</p></div>${icon('external')}</a><a href="${mail('의견 및 기능 제안')}">${icon('pen')}<div><h2>의견·기능 제안</h2><p>더 나은 기록을 위한 아이디어</p></div>${icon('external')}</a><a href="${mail('사용 중 문제 및 지원 요청','앱 버전:\nWindows 버전:\n문제가 발생한 순서:\n화면에 표시된 오류:\n')}">${icon('settings')}<div><h2>문제 해결·지원</h2><p>오류와 사용 중 겪은 불편</p></div>${icon('external')}</a></section>${helpLinks()}<section id="faq" class="section container faq-section"><div class="section-heading"><div>${eyebrow('FREQUENTLY ASKED QUESTIONS')}<h2>자주 묻는 질문</h2></div><label class="faq-search">${icon('search')}<span class="sr-only">자주 묻는 질문 검색</span><input id="faq-search" type="search" placeholder="궁금한 내용을 검색하세요" autocomplete="off"></label></div><p class="faq-search-status sr-only" role="status" aria-live="polite"></p><div class="faq-list">${faqs.map(([q,a,tags],i)=>`<details class="faq-item" data-search="${esc(q+' '+a+' '+tags)}"><summary><span class="faq-number">${String(i+1).padStart(2,'0')}</span><span>${q}</span>${icon('chevron')}</summary><div class="faq-answer"><p>${a}</p>${i===1?storeActions()+'<a class="inline-link" href="download.html">다운로드·설치 안내 보기 '+icon('arrow')+'</a>':i===2?'<a class="inline-link" href="download.html#editions">Windows 에디션 비교 보기 →</a>':i===6?'<a class="inline-link" href="guide.html#save">파일 저장 방법 보기 '+icon('arrow')+'</a>':''}</div></details>`).join('')}</div><div class="faq-empty" hidden>${icon('search')}<h3>검색 결과가 없습니다.</h3><p>다른 단어로 검색하거나 이메일로 문의해주세요.</p><button class="text-link" type="button" data-clear-search>검색 초기화 ${icon('arrow')}</button></div></section><section class="container support-note"><div>${eyebrow('WHEN YOU NEED A HAND')}<h2>오류를 알려주실 때</h2><p>아래 정보를 함께 보내주시면<br>상황을 파악하는 데 도움이 됩니다.</p></div><ol><li><span>01</span>사용 중인 앱 버전과 Windows 또는 Android 버전</li><li><span>02</span>문제가 발생하기까지의 실행 순서</li><li><span>03</span>표시된 오류 메시지 또는 화면 캡처</li></ol><p class="support-privacy"><a href="support-consent.html">담당자가 요청한 선택 진단 자료 제공 안내</a><br>비밀번호와 민감한 문서 내용은 보내지 마세요. 화면 캡처에도 개인정보가 포함되어 있는지 확인해주세요.</p></section>`;
}

function privacy() {
  return `${pageIntro('WEBSITE PRIVACY','웹사이트 개인정보 안내','이 안내는 ZinniaShark Note 소개 웹사이트에 적용됩니다.')}<article class="container legal-content"><section><h2>웹사이트 이용</h2><p>이 웹사이트에는 회원가입, 서버로 전송하는 문의 양식, 광고·방문 분석 도구를 두지 않았습니다. FAQ 검색은 브라우저 안에서 동작하며, 검색어를 서버로 전송하거나 별도로 저장하지 않습니다.</p><p>이미지와 미디어, 스타일과 스크립트는 사이트 안의 파일을 사용합니다. 이 사이트의 코드에서는 추적 쿠키를 설정하지 않습니다.</p><p>언어 선택은 이 브라우저의 로컬 저장소에 보관하며 사이트 경로별로 적용합니다. 시스템 설정 따르기는 브라우저의 선호 언어 목록을 사용합니다. 이 선택값을 문의 서버나 분석 서비스로 전송하지 않으며, 브라우저의 사이트 데이터 삭제로 초기화할 수 있습니다.</p></section><section><h2>이메일 문의</h2><p>문의 링크를 누르면 사용 중인 이메일 앱에서 메일을 작성할 수 있습니다. 직접 전송한 이메일의 주소와 문의 내용은 질문 확인과 지원 답변을 위해 사용됩니다. 문의에 불필요한 민감정보나 문서 비밀번호는 포함하지 마세요.</p><p>문의 내용의 삭제 등 요청은 <a href="${mail('개인정보 관련 문의')}">${config.email}</a>로 보내주세요.</p></section><section><h2>외부 서비스와 앱</h2><p>Microsoft Store 등 외부 서비스로 이동하면 해당 서비스의 정책이 적용됩니다. 웹사이트 호스팅 서비스가 처리하는 접속 기록 등은 해당 제공자의 정책과 설정에 따릅니다.</p><p>이 페이지는 앱 자체의 개인정보 처리에 대한 안내를 대신하지 않습니다. <a href="app-privacy.html">Windows 앱 개인정보처리방침</a>과 <a href="android-app-privacy.html">Android 앱 개인정보처리방침</a>은 각각 별도 페이지에서 확인할 수 있습니다. 다른 이용 조건은 정책·라이선스 페이지의 문서별 상태를 확인하세요.</p></section><section><h2>앱 정책과 운영자</h2><p>앱의 로컬 데이터와 지원 문의에 관한 <a href="app-privacy.html">앱 개인정보처리방침</a>을 별도로 확인할 수 있습니다. 앱 방침은 2026년 11월 1일부터 적용합니다.</p><p>운영자: 지니아샥(ZINNIASHARK), 대표·개인정보 담당자 이대식. 사업자등록번호 690-07-03662. 대한민국 거제시 진목2길 1, 404호(옥포동, 주은아트빌라).</p></section><a class="text-link" href="support.html">문의·지원 페이지로 ${icon('arrow')}</a></article>`;
}

export const pages = [
  policyIndex, ...policyPages, ...helpPages, consentPage, developmentPage, phoneGuidePage, androidGuidePage,
  {id:'index',title:'제품 소개',description:'ZinniaShark Note는 글, 표, 사진, 오디오와 비디오를 한 파일에 담는 Windows·Android 문서 편집기입니다.',render:home},
  {id:'download',title:'다운로드',description:'ZinniaShark Note를 다운로드하세요. Windows Free·Pro는 Microsoft Store에서, Android 앱은 Google Play에서 설치할 수 있습니다.',render:download},
  {id:'guide',title:'사용 가이드',description:'문서 작성, 미디어 삽입, 파일 저장과 다시 열기, 문서 비밀번호 등 ZinniaShark Note의 사용 방법을 알아보세요.',render:guide},
  {id:'support',title:'문의·지원',description:`ZinniaShark Note의 자주 묻는 질문과 문의 안내. 일반 문의, 제품 질문, 의견 및 지원 요청은 ${config.email}으로 보내주세요.`,render:support},
  {id:'privacy',title:'웹사이트 개인정보 안내',description:'ZinniaShark Note 웹사이트의 검색, 이메일 문의 및 외부 서비스 이용에 관한 개인정보 안내입니다.',render:privacy},
];
