import { readFileSync } from 'node:fs';
import { config } from './config.mjs';
import { esc, pageIntro } from './components.mjs';
import { policyStatus } from './policy-status.mjs';
import { release } from './release.mjs';

const documents = [
  ['app-privacy','Windows 앱 개인정보처리방침','APP-PRIVACY-1.0.md','Windows 로컬 문서·작업 데이터, 지원 문의와 Zoho 메일의 처리 내용을 설명합니다.'],
  ['android-app-privacy','Android 앱 개인정보처리방침','APP-PRIVACY-ANDROID-1.0.md','Android 문서·미디어, Google Play Pro 구매 및 지원 문의의 처리 내용을 설명합니다.'],
  ['viewer-windows-privacy','Windows 뷰어 개인정보처리방침','VIEWER-WINDOWS-PRIVACY-1.0.md','Windows용 ZinniaShark Note Viewer의 로컬 문서, 읽기 기록, Store 업데이트와 지원 문의의 처리 내용을 설명합니다.'],
  ['eula','소프트웨어 이용약관','EULA.md','무료 사용권, 이용자 문서의 권리와 이용 조건을 설명합니다.'],
  ['license','배포 및 라이선스 정책','DISTRIBUTION-AND-LICENSE-POLICY.md','Windows·Android 앱의 배포 방식, Pro 구매와 기존 문서 보존 원칙을 안내합니다.'],
  ['lifecycle','지원 수명주기 및 업데이트 정책','SUPPORT-LIFECYCLE-AND-UPDATES.md','지원 기간, 업데이트, 지원 종료와 주요 버전 업그레이드 절차를 설명합니다.'],
];
const destinations = Object.fromEntries(documents.map(([id,,file]) => [file, `${id}.html`]));
destinations['PRIVACY-POLICY.md']='app-privacy.html';
destinations['ZOHO-MAIL-VERIFICATION.md']='policies.html#before-publication';

// Render trusted local Markdown as escaped HTML; no raw HTML or executable URLs.
function inline(text) {
  return esc(text).replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, target) => {
    const href=destinations[target] || (/^https:\/\//.test(target) || /^[a-z][a-z0-9-]*\.html(?:[?#][\w=&-]+)?$/.test(target) ? target : null);
    return href ? `<a href="${esc(href)}">${label}</a>` : label;
  }).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/`([^`]+)`/g,'<code>$1</code>');
}
function markdown(source) {
  const lines=source.replace(/\r/g,'').split('\n');
  const result=[]; let section=0;
  for(let i=0;i<lines.length;){
    const line=lines[i].trim();
    if(!line || /^# /.test(line)){i++;continue;}
    if(/^#{2,4} /.test(line)) {const level=line.match(/^#+/)[0].length;result.push(`<h${level} id="policy-section-${++section}">${inline(line.replace(/^#+ /,''))}</h${level}>`);i++;continue;}
    if(line.startsWith('|')) {
      const rows=[];
      while(i<lines.length && lines[i].trim().startsWith('|')) rows.push(lines[i++].trim());
      const cells=row=>row.replace(/^\||\|$/g,'').split('|').map(s=>s.trim());
      const header=cells(rows.shift());
      const body=rows.filter(row=>!/^\|[\s:|\-]+\|$/.test(row));
      result.push(`<div class="policy-table" role="region" aria-label="${inline(header.join(' · '))}" tabindex="0"><table><thead><tr>${header.map(c=>`<th scope="col">${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map(row=>`<tr>${cells(row).map(c=>`<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);continue;
    }
    if(/^(?:- |\d+\. )/.test(line)) {
      const ordered=/^\d/.test(line), tag=ordered?'ol':'ul', pattern=ordered?/^\d+\. /:/^- /, items=[];
      while(i<lines.length && pattern.test(lines[i].trim())) items.push(lines[i++].trim().replace(pattern,''));
      result.push(`<${tag}>${items.map(item=>`<li>${inline(item)}</li>`).join('')}</${tag}>`);continue;
    }
    const paragraph=[line]; i++;
    while(i<lines.length && lines[i].trim() && !/^(?:#|\||- |\d+\. )/.test(lines[i].trim())) paragraph.push(lines[i++].trim());
    result.push(`<p>${paragraph.map(inline).join('<br>')}</p>`);
  }
  return result.join('\n');
}
function draftNotice() {
  return `<div class="policy-draft" role="note"><strong>이 문서는 검토 초안입니다.</strong><p>시행일과 운영 조건을 확정하기 전이며 현재 시행 중인 최종 약관이 아닙니다. 문서에 포함된 향후 버전 계획은 현재 제공·판매되는 기능을 뜻하지 않습니다.</p><a href="policies.html#before-publication">검토 중인 정책 보기</a></div>`;
}
function effectiveLabel(id) {
  const date=config.policies[id]?.effectiveDate;
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date||''))throw Error(`Missing policy date: ${id}`);
  const [year,month,day]=date.split('-').map(Number);
  return `${year}년 ${month}월 ${day}일`;
}
function platformLinks(id) {
  if(!['app-privacy','android-app-privacy'].includes(id))return '';
  return `<nav class="policy-platforms" aria-label="플랫폼별 개인정보처리방침"><a href="app-privacy.html"${id==='app-privacy'?' aria-current="true"':''}>Windows 방침</a> · <a href="android-app-privacy.html"${id==='android-app-privacy'?' aria-current="true"':''}>Android 방침</a> · <a href="privacy.html">웹사이트 안내</a></nav>`;
}
function windowsVersionNote(locale) {
  if (locale === 'en') {
    return `<aside class="policy-version-note" role="note"><strong>Windows version scope</strong>
<p>This notice describes document handling from Windows Free 1.1.7. The session resumption described in the original 1.0 policy applies to earlier releases. Windows Free 1.1.7 supports manual saving and optional autosave of the active document. Autosave is off by default.</p>
<p>When you share a folder from the Android app and approve the PC, the apps send the selected document data between your phone and PC over the local network. A trusted PC registration stores connection details and a Windows user key on the PC. Use <strong>Forget saved Wi-Fi connection</strong> on Windows or remove the registered PC on your phone to remove the corresponding registration.</p>
<p>After Windows verifies a save to the phone, it keeps the latest ADQ copy of that document on the PC. A protected document stays protected in the copy. Open the backup folder from the app's File menu to manage or delete those copies.</p>
<p>See the <a href="guide.html#save">saving guide</a> for document storage steps.</p></aside>`;
  }
  return `<aside class="policy-version-note" role="note"><strong>Windows 버전 적용 안내</strong>
<p>이 안내는 Windows Free 1.1.7부터의 문서 처리에 적용합니다. 아래 1.0 방침의 작업 이어하기는 구버전 기능입니다. Windows Free 1.1.7은 수동 저장과 활성 문서의 선택적 자동 저장을 지원합니다. 자동 저장은 기본적으로 꺼져 있습니다.</p>
<p>Android 앱에서 폴더를 공유하고 PC를 승인하면 선택한 문서 데이터가 로컬 네트워크를 통해 휴대폰과 PC 사이에서 전송됩니다. 신뢰하는 PC로 등록하면 PC에 연결 정보와 Windows 사용자 키가 저장됩니다. Windows의 <strong>저장된 Wi-Fi 연결 잊기</strong> 또는 휴대폰의 PC 등록 해제로 각 기기의 등록을 삭제할 수 있습니다.</p>
<p>Windows에서 휴대폰으로 저장하고 원본 저장을 확인하면 해당 문서의 최신 ADQ 사본을 PC에 보관합니다. 보호 문서는 사본에서도 보호 상태를 유지합니다. 파일 메뉴에서 스마트폰 문서 백업 폴더를 열어 사본을 관리하거나 삭제할 수 있습니다.</p>
<p>문서 저장 절차는 <a href="guide.html#save">사용 가이드</a>를 참고하세요.</p></aside>`;
}
export const policyPages=documents.map(([id,title,file,description])=>({
  id,title,description,policy:true,policyStatus:policyStatus(id),
  socialImage:id==='android-app-privacy'?config.appIcon:undefined,
  socialImageAlt:id==='android-app-privacy'?'ZinniaShark Note 앱 아이콘':undefined,
  render:(locale='ko')=>`${pageIntro('PRODUCT POLICIES',title,description)}<article class="container legal-content policy-content">${platformLinks(id)}${id==='app-privacy'?windowsVersionNote(locale):''}${policyStatus(id)==='draft'?draftNotice():`<p class="policy-effective">시행일: ${effectiveLabel(id)} · 문서 버전 ${config.policies[id].version}</p>`}${markdown(readFileSync(new URL(`../content/policies/${locale==='en'?'en/':''}${file}`,import.meta.url),'utf8'))}<a href="policies.html">정책·라이선스 목록으로</a></article>`,
}));
export const policyIndex={
  id:'policies',policy:true,policyStatus:'draft',title:'정책·라이선스',
  description:'Windows·Android 앱의 개인정보처리방침과 웹사이트 안내, 문서별 적용일·검토 상태를 확인하세요.',
  render:()=>`${pageIntro('POLICIES & LICENSE','사용 조건을<br>분명하게.','문서별로 시행일과 검토 상태를 구분합니다.')}<article class="container legal-content policy-content"><p>Windows 앱 개인정보처리방침은 2026년 11월 1일, Android 앱 개인정보처리방침은 2026년 12월 9일부터 적용합니다. 이용약관·라이선스·지원 수명주기 문서는 아직 검토 초안입니다.</p><div class="policy-cards">${documents.map(([id,title,,description])=>`<a href="${id}.html"><h2>${title}</h2><p>${description}</p><span>${policyStatus(id)==='final'?`${effectiveLabel(id)} 시행 · 본문 보기`:'검토 초안 보기'} →</span></a>`).join('')}</div><section><h2>현재와 향후 계획</h2><p>${release.summary} Windows Free는 무료, Pro는 30일 체험과 일회성 구매 방식입니다. <a href="development.html#editions">플랫폼별 개발 정책</a>을 확인할 수 있습니다. Store 게시와 각 정책 문서의 확정 여부는 별도로 관리합니다.</p></section><section id="before-publication"><h2>다른 정책의 검토 항목</h2><p>이용약관·라이선스·지원 정책의 시행일, 지원 운영 시간과 향후 지원 범위, 실제 주요 버전 업그레이드 절차는 해당 문서에서 별도로 확정합니다.</p></section><section><h2>운영자와 연락처</h2><p>지니아샥(ZINNIASHARK) · 대표 이대식<br>사업자등록번호 690-07-03662<br>대한민국 거제시 진목2길 1, 404호(옥포동, 주은아트빌라)<br>개인정보 보호 담당자 이대식<br>문의 <a href="mailto:${config.email}">${config.email}</a><br>통신판매업 관련 정보: 약관 초안의 확인 항목을 참고하세요.</p></section><p><a href="privacy.html">웹사이트 개인정보 안내</a>는 앱 개인정보처리방침과 적용 범위가 다릅니다.</p></article>`,
};
