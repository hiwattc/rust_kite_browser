// New-tab page, shown inside a content tab. It may only call `content_event` (like any web page).
import { invoke } from "@tauri-apps/api/core";
import "./newtab.css";
import { initTheme } from "../shared/theme";

initTheme();

const isMac = navigator.platform.toLowerCase().includes("mac");
const k = (s: string) => `<kbd>${s}</kbd>`;
const m = isMac ? "⌘" : "Ctrl";

document.title = "새 탭";
document.body.innerHTML = `
  <main>
    <div class="logo"><span>Kite</span></div>
    <button class="search" id="open">
      <span>탭 · 북마크 · 기록 검색, 또는 주소 입력</span>
      ${k("Ctrl")}${k("Shift")}${k("P")}
    </button>
    <ul class="tips">
      <li>${k(">")} 명령 실행 &nbsp; ${k("*")} 북마크 &nbsp; ${k("#")} 방문 기록 &nbsp; ${k("@")} 열린 탭</li>
      <li>${k(m)}${k("L")} 주소창 &nbsp; ${k(m)}${k("T")} 새 탭 &nbsp; ${k(m)}${k("D")} 북마크</li>
      <li>명령 팔레트에서 <b>크롬 북마크 가져오기</b>, <b>Claude Code 연결 명령 복사</b></li>
    </ul>
  </main>
`;

// Incognito window (Kite opens this page with `?incognito`).
if (new URLSearchParams(location.search).has("incognito")) {
  document.title = "새 시크릿 탭";
  document.documentElement.dataset.incognito = "";
  const note = document.createElement("section");
  note.className = "incognito";
  note.innerHTML = `
    <h2>시크릿 모드입니다</h2>
    <p>이 창에서 연 페이지는 <b>방문 기록·세션·닫은 탭·사이트 아이콘</b>에 남지 않고, 쿠키와 사이트 데이터는 시크릿 창을 모두 닫으면 지워집니다.</p>
    <p class="dim">다운로드한 파일과 추가한 북마크는 남습니다. 회사·학교·인터넷 서비스 제공업체와 방문한 웹사이트에는 활동이 보일 수 있습니다.</p>`;
  document.querySelector("main")!.appendChild(note);
}

document.getElementById("open")!.addEventListener("click", () => {
  invoke("content_event", { kind: "shortcut", action: "palette" }).catch(() => {});
});
