const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/stage-D9BCuiVJ.js","assets/three-CeX_cU1O.js"])))=>i.map(i=>d[i]);
(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const t of a)if(t.type==="childList")for(const c of t.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function n(a){const t={};return a.integrity&&(t.integrity=a.integrity),a.referrerPolicy&&(t.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?t.credentials="include":a.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function s(a){if(a.ep)return;a.ep=!0;const t=n(a);fetch(a.href,t)}})();const ae={mark:`<rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5" stroke="currentColor" stroke-width="1.4"/>
    <path d="M7.5 8.75h9M7.5 12h6.25M7.5 15.25h3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`,arrowRight:'<path d="M4.5 12h14M13 6.5l5.5 5.5-5.5 5.5"/>',arrowDown:'<path d="M12 4.5v11M7.5 11l4.5 4.5 4.5-4.5M4.5 19.5h15"/>',arrowUpRight:'<path d="M7 17 17 7M8.5 7H17v8.5"/>',reset:'<path d="M4.5 9.5A8 8 0 1 1 4 14"/><path d="M4.2 4.6v5h5"/>',copy:'<rect x="9" y="9" width="10.5" height="10.5" rx="2.2"/><path d="M15 6.2A2.2 2.2 0 0 0 12.8 4H6.2A2.2 2.2 0 0 0 4 6.2v6.6A2.2 2.2 0 0 0 6.2 15"/>',check:'<path d="M4.5 12.5 9.5 17.5 19.5 6.5"/>',menu:'<path d="M4 8h16M4 16h16"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',layers:'<path d="m12 3.5 8.5 4.6L12 12.7 3.5 8.1 12 3.5Z"/><path d="m4.5 12.4 7.5 4 7.5-4M4.5 16.4l7.5 4 7.5-4"/>',sweep:'<circle cx="12" cy="12" r="2"/><path d="M12 4.5a7.5 7.5 0 0 1 7.5 7.5"/><path d="M12 1.5a10.5 10.5 0 0 1 10.5 10.5"/><path d="M4.5 12A7.5 7.5 0 0 1 12 4.5"/>',terminal:'<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="m7 9.5 3 2.5-3 2.5M12.5 15h4.5"/>',shield:'<path d="M12 3.2 19 6v6.2c0 4-3 6.6-7 8.6-4-2-7-4.6-7-8.6V6l7-2.8Z"/><path d="m9.2 12.1 2 2 3.8-4"/>',command:'<path d="M9 7.5a2.5 2.5 0 1 0-2.5 2.5H9V7.5ZM9 16.5A2.5 2.5 0 1 1 6.5 14H9v2.5ZM15 7.5A2.5 2.5 0 1 1 17.5 10H15V7.5ZM15 16.5a2.5 2.5 0 1 0 2.5-2.5H15v2.5Z"/><rect x="9" y="10" width="6" height="4" rx="0.8"/>',file:'<path d="M13.5 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9l-5.5-5.5Z"/><path d="M13.5 3.5V9H19"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 1.8"/>',lock:'<rect x="4.5" y="10" width="15" height="10" rx="2.4"/><path d="M8 10V7.8a4 4 0 0 1 8 0V10"/>',code:'<path d="m8.5 8.5-4 3.5 4 3.5M15.5 8.5l4 3.5-4 3.5M13.5 5l-3 14"/>',grid:'<rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/>'};function w(e,i=20,n=""){const s=ae[e]||"";return`<svg class="icon ${n}" width="${i}" height="${i}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${s}</svg>`}function X(e=30,i=""){return`<img class="logo ${i}" src="/cracking-mark.png" width="${e}" height="${e}" alt="" decoding="async" />`}function K(e="lg",i=""){return`<span class="product-icon product-icon--${e} ${i}" aria-hidden="true"><img src="/sagacious-icon.png" alt="" decoding="async" /></span>`}function z(e,i={},...n){const s=document.createElement(e);for(const[a,t]of Object.entries(i||{}))t==null||t===!1||(a==="class"?s.className=t:a==="html"?s.innerHTML=t:a==="text"?s.textContent=t:a==="dataset"?Object.assign(s.dataset,t):a==="style"&&typeof t=="object"?Object.assign(s.style,t):a.startsWith("on")&&typeof t=="function"?s.addEventListener(a.slice(2).toLowerCase(),t):t===!0?s.setAttribute(a,""):s.setAttribute(a,String(t)));return se(s,n),s}function se(e,i){for(const n of i.flat(1/0))n==null||n===!1||e.append(n instanceof Node?n:document.createTextNode(String(n)))}function ne(e,i,n,s){return e.addEventListener(i,n,s),()=>e.removeEventListener(i,n,s)}function ie(e){let i=!1,n;return(...s)=>{n=s,!i&&(i=!0,requestAnimationFrame(()=>{i=!1,e(...n)}))}}function qe(e,i,n){return Math.min(n,Math.max(i,e))}const D=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches,P=[{href:"/",label:"Home",match:e=>e==="/"},{href:"/products",label:"Products",match:e=>e.startsWith("/products")},{href:"/about",label:"About",match:e=>e.startsWith("/about")}];function oe(){const e=z("header",{class:"site-header",id:"site-header"});e.innerHTML=`
    <div class="nav container">
      <a class="brand" href="/" aria-label="Cracking — home">
        <span class="brand__mark">${X(30)}</span>
        <span class="brand__word">Cracking</span>
      </a>
      <nav class="nav__links" aria-label="Primary">
        <span class="nav__indicator" aria-hidden="true"></span>
        ${P.map(h=>`<a class="nav__link" href="${h.href}">${h.label}</a>`).join("")}
      </nav>
      <div class="nav__actions">
        <a class="btn btn--primary btn--sm nav__cta" href="/products/sagacious">
          Explore product
          ${w("arrowRight",15,"icon--arrow")}
        </a>
        <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu">
          <span></span><span></span>
        </button>
      </div>
    </div>
    <div class="mobile-menu" id="mobile-menu" hidden>
      <div class="mobile-menu__inner">
        <nav aria-label="Mobile">
          ${P.map((h,y)=>`<a class="mobile-menu__link" href="${h.href}"><span class="mobile-menu__index">0${y+1}</span>${h.label}</a>`).join("")}
        </nav>
        <div class="mobile-menu__foot">
          <a class="btn btn--primary" href="/products/sagacious">Explore Sagacious ${w("arrowRight",16)}</a>
          <p class="mono">Windows 10 / 11 · x64</p>
        </div>
      </div>
    </div>`;const i=e.querySelector(".nav__toggle"),n=e.querySelector(".mobile-menu");document.body.append(n);const s=e.querySelector(".nav__indicator"),a=Array.from(e.querySelectorAll(".nav__link"));let t=!1,c=null;function r(h){if(!h||window.matchMedia("(max-width: 900px)").matches){s.style.opacity="0";return}s.style.opacity="1",s.style.width=`${h.offsetWidth}px`,s.style.transform=`translateX(${h.offsetLeft}px)`}function f(h){let y=null;a.forEach((b,d)=>{const l=P[d].match(h);b.classList.toggle("is-active",l),l?(b.setAttribute("aria-current","page"),y=b):b.removeAttribute("aria-current")}),n.querySelectorAll(".mobile-menu__link").forEach((b,d)=>{P[d]?.match(h)?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current")}),requestAnimationFrame(()=>r(y)),_()}function m(){t=!0,c=document.activeElement,n.hidden=!1,n.classList.add("is-open"),i.setAttribute("aria-expanded","true"),i.setAttribute("aria-label","Close menu"),e.classList.add("is-menu-open"),document.documentElement.classList.add("is-locked"),n.querySelector("a")?.focus({preventScroll:!0})}function _({restoreFocus:h=!1}={}){t&&(t=!1,n.classList.remove("is-open"),i.setAttribute("aria-expanded","false"),i.setAttribute("aria-label","Open menu"),e.classList.remove("is-menu-open"),document.documentElement.classList.remove("is-locked"),window.setTimeout(()=>{t||(n.hidden=!0)},320),h&&(c||i).focus({preventScroll:!0}))}i.addEventListener("click",()=>t?_({restoreFocus:!0}):m()),n.addEventListener("keydown",h=>{if(h.key==="Escape"){_({restoreFocus:!0});return}if(h.key!=="Tab")return;const y=Array.from(n.querySelectorAll("a, button")).filter(l=>l.offsetParent!==null);if(!y.length)return;const b=y[0],d=y[y.length-1];h.shiftKey&&document.activeElement===b?(h.preventDefault(),d.focus()):!h.shiftKey&&document.activeElement===d&&(h.preventDefault(),b.focus())});const g=()=>e.classList.toggle("is-scrolled",window.scrollY>10);return g(),window.addEventListener("scroll",g,{passive:!0}),window.addEventListener("resize",()=>r(e.querySelector(".nav__link.is-active")),{passive:!0}),ne(window,"keydown",h=>{h.key==="Escape"&&t&&_({restoreFocus:!0})}),{el:e,setActive:f}}function re(){const e=z("footer",{class:"site-footer",id:"site-footer"});return e.innerHTML=`
    <div class="container">
      <div class="footer__top">
        <div class="footer__brand">
          <a class="brand" href="/" aria-label="Cracking — home">
            <span class="brand__mark">${X(30)}</span>
            <span class="brand__word">Cracking</span>
          </a>
          <p class="footer__tagline">Small, precise Windows software.<br />One executable, no account, nothing left behind.</p>
          <span class="footer__status"><i></i>Sagacious · released</span>
        </div>
        <div class="footer__cols">
          <div class="footer__col">
            <p class="footer__heading">Product</p>
            <a href="/products/sagacious">Sagacious</a>
            <a href="/products">All products</a>
            <a href="/products/sagacious#interface">Interface</a>
          </div>
          <div class="footer__col">
            <p class="footer__heading">Reference</p>
            <a href="/products/sagacious#coverage">Artifact coverage</a>
            <a href="/products/sagacious#capabilities">Capabilities</a>
            <a href="/products/sagacious#specs">Specifications</a>
          </div>
          <div class="footer__col">
            <p class="footer__heading">Company</p>
            <a href="/about">About</a>
            <a href="/about#principles">Principles</a>
            <a href="/about#technical">Technical notes</a>
          </div>
        </div>
      </div>
      <div class="footer__bottom">
        <p>© 2026 Cracking. Windows 10 / 11 · x64.</p>
        <div class="footer__meta">
          <button class="footer__top-link" type="button" data-top>Back to top ${w("arrowUpRight",13)}</button>
        </div>
      </div>
    </div>`,e.querySelector("[data-top]").addEventListener("click",()=>{window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}),e}const H="Cracking",le=()=>document.getElementById("route-progress");function ce(e,i){const n=e.split("/").filter(Boolean),s=i.split("/").filter(Boolean);if(n.length!==s.length)return null;const a={};for(let t=0;t<n.length;t+=1){const c=n[t];if(c.startsWith(":"))a[c.slice(1)]=decodeURIComponent(s[t]);else if(c!==s[t])return null}return a}function de({routes:e,notFound:i,main:n,onChange:s,redirects:a={}}){let t=null,c=0;function r(d){const l=d.replace(/\/+$/,"")||"/";return a[l]||null}function f(d){for(const l of e){const u=ce(l.path,d);if(u)return{route:l,params:u}}return{route:{path:"*",page:i},params:{}}}function m(d){const l=d.fullTitle||(d.title?`${d.title} — ${H}`:H);document.title=l;const u=document.querySelector('meta[name="description"]');u&&d.description&&u.setAttribute("content",d.description)}function _(d,l="smooth"){if(!d)return!1;const u=document.querySelector(d);if(!u)return!1;const S=u.getBoundingClientRect().top+window.scrollY-84;return window.scrollTo({top:S,behavior:D()?"auto":l}),!0}async function g({pathname:d,hash:l,initial:u=!1}){const S=++c,{route:k,params:E}=f(d),$=k.page,p=le();if(!u&&p&&(p.classList.add("is-active"),window.setTimeout(()=>p.classList.remove("is-active"),620)),t?.page.unmount)try{t.page.unmount()}catch(I){console.error("Page cleanup failed",I)}const R=$.render({params:E,pathname:d,hash:l,initial:u}),T=()=>{l||window.scrollTo({top:0,behavior:"auto"}),n.replaceChildren(R),n.dataset.page=$.id||"page",$.mount&&$.mount(n,{params:E,pathname:d,hash:l}),m($),s?.(d)};!u&&document.startViewTransition&&!D()?await document.startViewTransition(T).finished.catch(()=>{}):T(),S===c&&(l&&requestAnimationFrame(()=>_(l,u?"auto":"smooth")),t={page:$,pathname:d},u||n.focus({preventScroll:!0}))}function h(d,{replace:l=!1}={}){const u=new URL(d,location.href);if(u.origin!==location.origin){location.href=u.href;return}const S=r(u.pathname);if(S){u.pathname=S,history.replaceState({},"",u.href),g({pathname:u.pathname,hash:u.hash});return}l?history.replaceState({},"",u.href):history.pushState({},"",u.href),g({pathname:u.pathname,hash:u.hash})}function y(d){if(d.defaultPrevented||d.button!==0||d.metaKey||d.ctrlKey||d.shiftKey||d.altKey)return;const l=d.target.closest("a[href]");if(!l||l.target==="_blank"||l.hasAttribute("download"))return;const u=new URL(l.href,location.href);if(u.origin===location.origin){if(u.pathname===location.pathname&&u.hash){d.preventDefault(),history.pushState({},"",u.href),_(u.hash);return}if(u.pathname===location.pathname&&!u.hash){d.preventDefault(),window.scrollTo({top:0,behavior:D()?"auto":"smooth"});return}d.preventDefault(),h(u.href)}}function b(){document.addEventListener("click",y),window.addEventListener("popstate",()=>{g({pathname:location.pathname,hash:location.hash})});const d=r(location.pathname);d&&history.replaceState({},"",`${d}${location.hash}`),g({pathname:d||location.pathname,hash:location.hash,initial:!0})}return{start:b,navigate:h,scrollToHash:_}}const pe="modulepreload",he=function(e){return"/"+e},B={},G=function(i,n,s){let a=Promise.resolve();if(n&&n.length>0){let f=function(m){return Promise.all(m.map(_=>Promise.resolve(_).then(g=>({status:"fulfilled",value:g}),g=>({status:"rejected",reason:g}))))};document.getElementsByTagName("link");const c=document.querySelector("meta[property=csp-nonce]"),r=c?.nonce||c?.getAttribute("nonce");a=f(n.map(m=>{if(m=he(m),m in B)return;B[m]=!0;const _=m.endsWith(".css"),g=_?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${m}"]${g}`))return;const h=document.createElement("link");if(h.rel=_?"stylesheet":pe,_||(h.as="script"),h.crossOrigin="",h.href=m,r&&h.setAttribute("nonce",r),document.head.appendChild(h),_)return new Promise((y,b)=>{h.addEventListener("load",y),h.addEventListener("error",()=>b(new Error(`Unable to preload CSS for ${m}`)))})}))}function t(c){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=c,window.dispatchEvent(r),!r.defaultPrevented)throw c}return a.then(c=>{for(const r of c||[])r.status==="rejected"&&t(r.reason);return i().catch(t)})},C=[{tag:"BAM",name:"Background Activity Moderator",where:"Services\\bam\\State\\UserSettings",note:"Software execution log"},{tag:"SHIM",name:"AppCompatCache",where:"SYSTEM hive",note:"Shim cache entries"},{tag:"AMC",name:"Amcache",where:"Amcache.hve",note:"Installed and executed programs"},{tag:"PF",name:"Prefetch",where:"Windows\\Prefetch\\*.pf",note:"Launch counts, load times"},{tag:"UA",name:"UserAssist",where:"Registry · ROT13 value names",note:"GUI run counts"},{tag:"MUI",name:"MUICache",where:"Registry",note:"Application display names"},{tag:"REC / JMP",name:"RecentDocs, jump lists",where:"Recent\\*.lnk",note:"Per-app file history"},{tag:"PS",name:"PowerShell history",where:"Console host",note:"Command history"},{tag:"DEF",name:"Defender history",where:"Detection log",note:"Detection records"},{tag:"EVT",name:"Event logs",where:"Process and driver starts",note:"Start records"},{tag:"TMP",name:"Temp files",where:"File system",note:"Leftover working files"},{tag:"DRV",name:"Driver services",where:"Registry",note:"Install traces"},{tag:"USN",name:"Change journal",where:"NTFS $UsnJrnl",note:"File system changes"},{tag:"LIVE",name:"Live state",where:"Running processes",note:"Processes and loaded drivers"}],ue=[{index:"01",title:"Enumerate",lead:"Fourteen stores, one list.",body:"Sagacious reads the registry, the file system and the NTFS change journal, then normalises what it finds into rows you can read: artifact tag, file name, full path. No raw hives, no hex.",detail:"BAM · SHIM · AMC · PF · UA · MUI · REC · PS · DEF · EVT · TMP · DRV · USN · LIVE"},{index:"02",title:"Select",lead:"Pre-selected, not blanket.",body:"On load, one optional lookup returns a public list of tracked executables and only matching rows are ticked. Everything else loads unselected, so a stray notepad.exe is never swept by accident.",detail:"Filter by path, file name or artifact tag. SYS narrows the list to software outside \\Windows\\."},{index:"03",title:"Remove",lead:"The trace, and the files behind it.",body:"Deleting a row rewrites or prunes the store in place. Arm DELETE FILES and the software itself goes too: the folder chain, its data folders, the installer, the archive, the shortcut.",detail:"Name matching is token-based — com.solara.v3 goes, Xenoblade.png stays."},{index:"04",title:"Reconcile",lead:"Rebuild the journal.",body:"Every delete ends with a fresh USN journal on each fixed volume, so the file-deleted records produced by the wipe itself are gone as well. The status line reports how many volumes were reset.",detail:"Wipe, journal reset and self-trace cleanup run on a worker thread — the window never freezes."}],ve=[{icon:"shield",title:"Stealth, on by default",body:"Sagacious is a trace of itself. Its own BAM, Prefetch, MUICache, UserAssist, Recent, shim cache and Amcache entries are dropped at startup, swept every two seconds while it runs, and removed again on exit.",meta:"Full pass on close"},{icon:"sweep",title:"SMART background sweep",body:"Names involved in a delete stay tracked. A background pass walks every fixed drive by exact name, resuming where it stopped, and removes anything that carries them — including folders an updater rewrites later.",meta:"Idle backoff 1.5 s → 24 s"}],me=[{key:"Platform",value:"Windows 10 / 11 · x64"},{key:"Runtime",value:"Win32 · DirectX 11"},{key:"Interface",value:"GUI"},{key:"Window",value:"560 × 400, fixed"},{key:"Privileges",value:"Administrator"},{key:"Distribution",value:"Single executable"},{key:"Network",value:"One optional lookup, cached 24 h"}],fe=[{index:"01",title:"Say what it does",body:"The interface names the stores it reads and the volume count it resets. No scores, no shields, no vague promises about being “clean”."},{index:"02",title:"Local by default",body:"Everything runs on the machine. The single network request is a public list lookup that can be skipped with an environment variable and is cached for a day."},{index:"03",title:"Deletion is final",body:"Nothing is backed up, nothing goes to a recycle bin, and the app remembers nothing between runs. The confirmation is the button you pressed."},{index:"04",title:"A small surface",body:"One fixed 560 × 400 window, one executable, one worker thread. There is no tray icon, no service, no updater and no account."}],L=[{tag:"bam",path:"C:\\Program Files (x86)\\Faronics\\Deep Freeze\\Install C-0\\_$D.FrzState2k.exe"},{tag:"bam",path:"Microsoft Windows\\CloudExperienceHost_cw5n1h2txyewy"},{tag:"bam",path:"Microsoft Windows\\StartMenuExperienceHost_cw5n1h2txyewy"},{tag:"bam",path:"Microsoft Windows\\Client CBS_cw5n1h2txyewy"},{tag:"shim",path:"Microsoft Windows\\ShellExperienceHost_cw5n1h2txyewy"},{tag:"pf",path:"windows.immersivecontrolpanel_8wekyb3d8bbwe"},{tag:"ua",path:"Microsoft ScreenSketch_8wekyb3d8bbwe"},{tag:"pf",path:"C:\\Users\\Public\\Downloads\\obs-studio-31.0.1-installer.exe",selected:!0},{tag:"bam",path:"C:\\Users\\Public\\AppData\\Local\\Programs\\Signal\\Signal.exe",selected:!0}];function W(e=document){const i=Array.from(e.querySelectorAll("[data-reveal]"));if(!i.length)return()=>{};if(D())return i.forEach(a=>a.classList.add("is-in")),()=>{};const n=window.innerHeight||800;for(const a of i)a.getBoundingClientRect().top<n*.96&&a.classList.add("is-in");const s=new IntersectionObserver(a=>{for(const t of a)t.isIntersecting&&(t.target.classList.add("is-in"),s.unobserve(t.target))},{rootMargin:"0px 0px -6% 0px",threshold:.06});return i.forEach(a=>{a.classList.contains("is-in")||s.observe(a)}),()=>s.disconnect()}function _e(e=document){const i=Array.from(e.querySelectorAll("[data-parallax]"));if(!i.length||D()||window.matchMedia("(max-width: 860px)").matches)return()=>{};let n=0;const s=ie(()=>{const t=window.innerHeight;for(const c of i){const r=c.getBoundingClientRect();if(r.bottom<-200||r.top>t+200)continue;const f=Number(c.dataset.parallax)||.05,m=(r.top+r.height/2-t/2)*f;c.style.setProperty("--parallax-y",`${m.toFixed(2)}px`)}}),a=()=>{cancelAnimationFrame(n),n=requestAnimationFrame(s)};return window.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",a,{passive:!0}),s(),()=>{window.removeEventListener("scroll",a),window.removeEventListener("resize",a),cancelAnimationFrame(n)}}const ye=new Intl.NumberFormat("en-US"),ge=(e,i)=>`
  <label class="app__row" data-index="${i}">
    <input class="app__check" type="checkbox" ${e.selected?"checked":""} />
    <span class="app__tag">${e.tag}</span>
    <span class="app__path">${e.path}</span>
  </label>`,we=`
  <div class="app__chrome">
    <span class="app__mark">${w("mark",18)}</span>
    <span class="app__name">Sagacious</span>
    <span class="app__controls" aria-hidden="true">
      <span class="app__control"><svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 5h6" stroke="currentColor" stroke-width="1.2"/></svg></span>
      <span class="app__control"><svg width="10" height="10" viewBox="0 0 10 10"><rect x="2.4" y="2.4" width="5.2" height="5.2" fill="none" stroke="currentColor" stroke-width="1.1"/></svg></span>
      <span class="app__control app__control--close"><svg width="10" height="10" viewBox="0 0 10 10"><path d="M2.4 2.4l5.2 5.2M7.6 2.4L2.4 7.6" stroke="currentColor" stroke-width="1.2"/></svg></span>
    </span>
  </div>
  <div class="app__body">
    <header class="app__header" data-region="header">
      <div class="app__title-row">
        <div class="app__brand">Sagacious</div>
        <span class="app__admin"><i></i>Admin</span>
      </div>
      <p class="app__meta" data-meta>
        <b>2,114</b> traces <span aria-hidden="true">·</span> <b>2</b> selected <span aria-hidden="true">·</span> 30 on whatexpsare
      </p>
    </header>
    <div class="app__tools" data-region="tools">
      <div class="app__filter">
        <input type="text" placeholder="filter (path, name, .bam, .pf?)" aria-label="Filter traces" spellcheck="false" autocomplete="off" />
      </div>
      <button class="app__sys is-on" type="button" aria-pressed="true" title="Include system traces">SYS</button>
    </div>
    <div class="app__list" data-region="list" role="group" aria-label="Trace rows">
      ${L.map(ge).join("")}
      <div class="app__empty" hidden>no rows match this filter</div>
      <div class="app__busy" hidden>
        <div class="app__busy-card">
          <span class="app__spinner" aria-hidden="true"></span>
          <div class="app__busy-text"><b>deleting files</b><span>worker thread · 0 of 0</span></div>
        </div>
      </div>
    </div>
    <div class="app__actions" data-region="actions">
      <button class="app__icon-btn" type="button" aria-label="Reload the list" title="Reload the list">${w("reset",18)}</button>
      <button class="app__chip" type="button" title="Select every visible row">all</button>
      <span class="app__gap"></span>
      <button class="app__btn" type="button" data-action="files">Delete files</button>
      <button class="app__btn" type="button" data-action="all">Delete all</button>
      <button class="app__btn app__btn--primary" type="button" data-action="selected">Delete selected</button>
    </div>
    <div class="app__foot" data-region="foot">
      <span class="app__status" data-status role="status" aria-live="polite">whatexpsare: 30 known exe name(s), 2 match here</span>
      <span class="app__site">whatexpsare.online</span>
    </div>
  </div>`;function be({density:e="full",interactive:i=!0,presentation:n=!1}={}){const s=document.createElement("div");s.className="app",s.dataset.density=e,s.setAttribute("role","group"),s.setAttribute("aria-label","Sagacious application interface"),s.innerHTML=we;const a=o=>s.querySelector(o),t=Array.from(s.querySelectorAll(".app__row")),c=t.map(o=>o.querySelector(".app__check")),r=a("[data-meta]"),f=a("[data-status]"),m=a(".app__list"),_=a(".app__empty"),g=a(".app__busy"),h=g.querySelector("b"),y=g.querySelector(".app__busy-text span"),b=a(".app__sys"),d=a(".app__filter input"),l=a('[data-action="files"]'),u=a('[data-action="all"]'),S=a('[data-action="selected"]'),k=a(".app__icon-btn"),E=a(".app__chip"),$=new Set,p={traces:2114,selected:new Set(L.map((o,v)=>o.selected?v:-1).filter(o=>o>=0)),matches:2,sys:!0,files:!1,filter:"",busy:!1,removed:new Set},R=(o,v)=>{const x=window.setTimeout(()=>{$.delete(x),o()},v);return $.add(x),x};function T(){const o=p.filter.trim().toLowerCase();return t.map((v,x)=>x).filter(v=>p.removed.has(v)||!p.sys&&/microsoft windows\\|\\windows\\/i.test(L[v].path)?!1:o?`${L[v].tag} ${L[v].path}`.toLowerCase().includes(o):!0)}function I(){const o=new Set(T());t.forEach((v,x)=>{v.hidden=!o.has(x)}),_.hidden=o.size>0||p.busy}function F(){r.innerHTML=`<b>${ye.format(p.traces)}</b> traces <span aria-hidden="true">·</span> <b>${p.selected.size}</b> selected <span aria-hidden="true">·</span> 30 on whatexpsare`}function N(o){f.textContent=o}function Z(){if(p.files)return"files armed · folders, archives and shortcuts are included";if(!p.sys)return"software only · \\Windows\\ rows hidden";if(p.filter.trim()){const o=T().length;return`filter “${p.filter.trim()}” · ${o} match${o===1?"":"es"}`}return`whatexpsare: 30 known exe name(s), ${p.matches} match here`}function A(){I(),F(),b.classList.toggle("is-on",p.sys),b.setAttribute("aria-pressed",String(p.sys)),l.classList.toggle("is-armed",p.files);const o=T().length;E.classList.toggle("is-on",o>0&&o===p.selected.size),N(Z())}function J(o){c[o].checked?p.selected.add(o):p.selected.delete(o),A()}c.forEach((o,v)=>{o.addEventListener("change",()=>J(v))}),d.addEventListener("input",()=>{p.filter=d.value,A()}),b.addEventListener("click",()=>{p.sys=!p.sys,A()}),l.addEventListener("click",()=>{p.files=!p.files,A()}),E.addEventListener("click",()=>{const o=T(),v=o.every(x=>p.selected.has(x));o.forEach(x=>{v?p.selected.delete(x):p.selected.add(x),c[x].checked=!v}),A()});function U(o){if(p.busy)return;if(!o.length){N("nothing to do: tick a row or type a name");return}p.busy=!0,g.hidden=!1,m.classList.add("is-busy");const v=[["deleting files",`${o.length} target(s) · worker thread`],["wiping traces","rewriting stores in place"],["resetting journal","rebuilding on fixed volumes"]];let x=0;h.textContent=v[0][0],y.textContent=v[0][1];const O=()=>{if(x+=1,x<v.length){h.textContent=v[x][0],y.textContent=v[x][1],R(O,420);return}Q(o)};R(O,460)}function Q(o){o.forEach(v=>{p.removed.add(v),p.selected.delete(v),t[v].classList.add("is-removed")}),p.traces=Math.max(0,p.traces-o.length),p.matches=Math.max(0,p.matches-o.length),R(()=>{p.busy=!1,g.hidden=!0,m.classList.remove("is-busy"),I(),F(),N(`${o.length} trace${o.length===1?"":"s"} removed · journal rebuilt on 3 volume(s)`),E.classList.remove("is-on")},220)}S.addEventListener("click",()=>{U(Array.from(p.selected).filter(o=>!p.removed.has(o)))}),u.addEventListener("click",()=>{const o=T();o.forEach(v=>{p.selected.add(v),c[v].checked=!0}),F(),U(o)}),k.addEventListener("click",()=>{$.forEach(o=>window.clearTimeout(o)),$.clear(),p.selected=new Set(L.map((o,v)=>o.selected?v:-1).filter(o=>o>=0)),p.removed.clear(),p.traces=2114,p.matches=2,p.busy=!1,p.filter="",d.value="",c.forEach((o,v)=>{o.checked=!!L[v].selected}),t.forEach(o=>o.classList.remove("is-removed")),g.hidden=!0,m.classList.remove("is-busy"),A()}),i||(s.setAttribute("inert",""),s.setAttribute("aria-hidden","true"),s.classList.add("is-static"),s.querySelectorAll("input, button").forEach(o=>{o.tabIndex=-1})),n&&(s.setAttribute("aria-hidden","true"),s.querySelectorAll("input, button").forEach(o=>{o.tabIndex=-1}));function ee(o){o?s.dataset.highlight=o:delete s.dataset.highlight}function te(){$.forEach(o=>window.clearTimeout(o)),$.clear()}return A(),{el:s,setHighlight:ee,destroy:te,reset:()=>k.click()}}function j(e,{minWidth:i=0,...n}={}){const s=be(n),a=document.createElement("div");a.className="window-frame",i&&(a.style.width=`max(100%, ${i}px)`);const t=document.createElement("div");t.className="window-frame__scaler",t.style.width="1120px",t.style.height="800px",t.append(s.el),a.append(t),e.append(a);let c=0;const r=()=>{const m=getComputedStyle(a),_=parseFloat(m.paddingLeft)+parseFloat(m.paddingRight),g=parseFloat(m.paddingTop)+parseFloat(m.paddingBottom),h=a.clientWidth-_;if(!h||Math.abs(h-c)<.5)return;c=h;const y=Math.min(1.2,h/1120);t.style.transform=`scale(${y})`,a.style.height=`${Math.round(800*y+g)}px`,e.style.setProperty("--window-scale",y.toFixed(4)),e.classList.toggle("is-scrollable",i>0&&a.clientWidth>e.clientWidth+1)},f=new ResizeObserver(r);return f.observe(a),r(),{app:s,destroy(){f.disconnect(),s.destroy(),a.remove()}}}const Se=[{index:"01",title:"Header",body:"Trace count, selection count, public-list matches and administrator state."},{index:"02",title:"Filter and SYS",body:"Match a path, a file name or an artifact tag. SYS includes system traces; switch it off for software only."},{index:"03",title:"Trace rows",body:"Every row names its store, its file and its path. Pre-selected rows are the ones the public list tracks."},{index:"04",title:"Actions",body:"Wipe the selection, arm file removal, or reload the list. The status line reports what happened."}];function xe(){const e=document.createElement("div");e.className="page page--home",e.innerHTML=`
    <section class="hero">
      <div class="container hero__inner">
        <div class="hero__copy">
          <h1 class="display hero__title" data-reveal style="--reveal-delay: 60ms">
            Windows remembers.
            <span class="dim">You decide what stays.</span>
          </h1>
          <p class="lead hero__lead" data-reveal style="--reveal-delay: 130ms">
            Sagacious reads the execution records that a Windows machine keeps — registry stores,
            Prefetch files, the NTFS change journal — removes the rows you select, and rebuilds
            the journal so the record stays consistent.
          </p>
          <div class="btn-row" data-reveal style="--reveal-delay: 200ms">
            <a class="btn btn--primary" href="/products/sagacious">
              Explore Sagacious ${w("arrowRight",16,"icon--arrow")}
            </a>
            <a class="btn" href="#capabilities">See how it works</a>
          </div>
          <dl class="hero__meta" data-reveal style="--reveal-delay: 270ms">
            <div><dt>Artifact sources</dt><dd>${C.length}</dd></div>
            <div><dt>Change journal</dt><dd>USN</dd></div>
          </dl>
        </div>
        <div class="hero__stage" data-parallax="0.018">
          <div class="stage-meta">
            <span class="stage-meta__label"><i></i>Interactive preview</span>
            <span class="stage-meta__hint">${w("reset",12)}<span>Drag to rotate</span></span>
          </div>
          <div class="hero__stage-inner" id="hero-stage"></div>
        </div>
      </div>
      <div class="container hero__foot">
        <a class="hero__jump" href="#interface">Interface in detail ${w("arrowRight",13)}</a>
        <span class="hero__scroll">Scroll to inspect <i></i></span>
      </div>
    </section>

    <section class="section section--record" id="record">
      <div class="container">
        <div class="section-head">
          <div class="section-head__body" data-reveal>
            <h2 class="h2">A launch is never just a launch.</h2>
            <p class="lead">
              Windows records what ran in more places than most people expect. Each store has its
              own rules, its own format and its own idea of what “deleted” means. Removing a
              registry key is not the same as removing the record.
            </p>
          </div>
          <div class="section-head__aside" data-reveal style="--reveal-delay: 80ms">
            Registry, file system and journal. Read as one list.
          </div>
        </div>

        <div class="record">
          <div class="record__figure" data-reveal>
            <span class="record__number">${C.length}</span>
            <span class="record__caption">artifact stores read on every scan</span>
            <span class="record__rule"></span>
            <p>BAM, shim cache, Amcache, Prefetch, UserAssist, MUICache, recent items, PowerShell history, Defender history, event logs, temp files, driver services, the USN journal and live process state.</p>
          </div>
          <div class="record__table" data-reveal style="--reveal-delay: 90ms">
            <div class="record__head">
              <span>Tag</span><span>Store</span><span>Holds</span>
            </div>
            ${C.slice(0,7).map(t=>`
              <div class="record__row">
                <span class="record__tag">${t.tag}</span>
                <span class="record__name">${t.name}</span>
                <span class="record__note">${t.note}</span>
              </div>`).join("")}
            <a class="record__more" href="/products/sagacious#coverage">
              <span>All ${C.length} sources, with locations</span>
              ${w("arrowRight",15)}
            </a>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="capabilities">
      <div class="container">
        <div class="section-head">
          <div class="section-head__body" data-reveal>
            <h2 class="h2">Four steps, no ceremony.</h2>
            <p class="lead">
              The window does one pass: read the stores, show the rows, remove what you tick,
              rebuild the journal. Everything else is a detail of those four steps.
            </p>
          </div>
          <div class="section-head__aside" data-reveal style="--reveal-delay: 80ms">
            Runs as administrator. No service, no tray icon, no account.
          </div>
        </div>

        <div class="capabilities">
          ${ue.map((t,c)=>`
            <article class="capability" data-reveal style="--reveal-delay: ${c*60}ms">
              <span class="capability__index">${t.index}</span>
              <div class="capability__title">
                <h3 class="h3">${t.title}</h3>
                <p class="capability__lead">${t.lead}</p>
              </div>
              <p class="capability__body">${t.body}</p>
              <p class="capability__detail mono">${t.detail}</p>
            </article>`).join("")}
        </div>
      </div>
    </section>

    <section class="section section--interface" id="interface">
      <div class="container">
        <div class="interface">
          <div class="interface__preview" data-reveal>
            <div class="interface__window" id="home-interface"></div>
          </div>
          <div class="interface__side">
            <h2 class="h2" data-reveal style="--reveal-delay: 50ms">Everything on one screen.</h2>
            <p class="lead" data-reveal style="--reveal-delay: 90ms">
              A fixed 560 × 400 window. The list is the product: every row names its store, its
              file and its path. Nothing important is behind a menu.
            </p>
            <ul class="annotations">
              ${Se.map((t,c)=>`
                <li class="annotation" data-reveal style="--reveal-delay: ${120+c*55}ms">
                  <span class="annotation__index">${t.index}</span>
                  <div>
                    <p class="annotation__title">${t.title}</p>
                    <p class="annotation__body">${t.body}</p>
                  </div>
                </li>`).join("")}
            </ul>
            <a class="link-arrow" href="/products/sagacious#interface" data-reveal>
              Full interface anatomy ${w("arrowUpRight",15)}
            </a>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="details">
      <div class="container">
        <div class="section-head">
          <div class="section-head__body" data-reveal>
            <h2 class="h2">The parts that matter after the first delete.</h2>
          </div>
        </div>
        <div class="highlights">
          ${ve.map((t,c)=>`
            <article class="highlight" data-reveal style="--reveal-delay: ${c*70}ms">
              <span class="highlight__icon">${w(t.icon,20)}</span>
              <h3 class="highlight__title">${t.title}</h3>
              <p class="highlight__body">${t.body}</p>
              <span class="highlight__meta mono">${t.meta}</span>
            </article>`).join("")}
        </div>
      </div>
    </section>

    <section class="section section--cta">
      <div class="container cta">
        <div class="cta__body" data-reveal>
          <h2 class="h2 cta__title">Look at the interface,<br />not a screenshot.</h2>
          <p class="lead">
            Rotate the window, tick a row, run a wipe. The preview on the product page is the
            product — same layout, same states, same status line.
          </p>
          <div class="btn-row">
            <a class="btn btn--primary" href="/products/sagacious">
              Open the product page ${w("arrowRight",16,"icon--arrow")}
            </a>
            <a class="btn" href="/products">All products</a>
          </div>
        </div>
        <div class="cta__aside" data-reveal style="--reveal-delay: 100ms">
          <div class="cta__spec">
            <span class="mono">PLATFORM</span>
            <p>Windows 10 / 11 · x64</p>
          </div>
          <div class="cta__spec">
            <span class="mono">DISTRIBUTION</span>
            <p>Single executable</p>
          </div>
          <div class="cta__spec">
            <span class="mono">ACCESS</span>
            <p>Administrator</p>
          </div>
        </div>
      </div>
    </section>`;let i,n,s=!1,a=()=>{};return{id:"home",title:"Trace hygiene for Windows",fullTitle:"Cracking — Sagacious, trace hygiene for Windows",description:"Cracking builds Sagacious: it reads fourteen Windows execution-trace stores, removes the rows you select, and rebuilds the change journal so the record stays consistent.",render:()=>e,mount(){const t=W(e),c=_e(e);a=()=>{t(),c()},n=j(e.querySelector("#home-interface"),{interactive:!1,minWidth:640}),G(async()=>{const{createStage:r}=await import("./stage-D9BCuiVJ.js");return{createStage:r}},__vite__mapDeps([0,1])).then(({createStage:r})=>{s||(i=r(e.querySelector("#hero-stage"),{variant:"hero"}))})},unmount(){s=!0,a(),i?.destroy(),n?.destroy(),i=null,n=null}}}const ke=xe(),V=[{slug:"sagacious",index:"01",name:"Sagacious",category:"Windows utility",status:"Released",platform:"Windows 10 / 11 · x64",tagline:"Trace hygiene for Windows.",summary:"Finds the execution records that a Windows machine keeps, lets you choose which ones go, and rebuilds the change journal so the record stays consistent.",href:"/products/sagacious",meta:["Windows x64","Local"]}];function $e(){const e=document.createElement("div");e.className="page page--products",e.innerHTML=`
    <section class="page-head">
      <div class="container">
        <h1 class="display page-head__title" data-reveal style="--reveal-delay: 50ms">
          One product.<br /><span class="dim">Built to be used.</span>
        </h1>
        <div class="page-head__row">
          <p class="lead" data-reveal style="--reveal-delay: 100ms">
            Sagacious is Cracking’s first release. The catalogue stays small on purpose: a product
            is listed here when it is finished, documented and supported — not when it is announced.
          </p>
          <dl class="page-head__meta" data-reveal style="--reveal-delay: 140ms">
            <div><dt>Products</dt><dd>${String(V.length).padStart(2,"0")}</dd></div>
            <div><dt>Platform</dt><dd>Windows</dd></div>
          </dl>
        </div>
      </div>
    </section>

    <section class="section section--tight">
      <div class="container">
        <div class="product-list">
          ${V.map((s,a)=>`
            <a class="product-entry" href="${s.href}" data-reveal style="--reveal-delay: ${a*60}ms">
              <div class="product-entry__preview">
                <div class="product-entry__window" data-preview></div>
                <span class="product-entry__index mono">${s.index}</span>
              </div>
              <div class="product-entry__body">
                <div class="product-entry__status">
                  <span class="pill"><i></i>${s.status}</span>
                  <span class="mono">${s.category}</span>
                </div>
                <div class="product-entry__head">
                  ${K("sm")}
                  <h2 class="product-entry__name">${s.name}</h2>
                </div>
                <p class="product-entry__tagline">${s.tagline}</p>
                <p class="product-entry__summary">${s.summary}</p>
                <ul class="product-entry__meta">
                  ${s.meta.map(t=>`<li>${t}</li>`).join("")}
                </ul>
                <span class="product-entry__cta">
                  View product ${w("arrowUpRight",16)}
                </span>
              </div>
            </a>`).join("")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div class="section-head__body" data-reveal>
            <h2 class="h2">How the catalogue works.</h2>
            <p class="lead">
              Every product follows the same rules: it runs locally, it ships as one executable,
              and it explains its own behaviour in the interface.
            </p>
          </div>
        </div>
        <div class="platform-notes">
          <article data-reveal>
            <h3>Local by default</h3>
            <p>No account, no telemetry pipeline, no cloud dependency. Sagacious makes one optional public-list request that can be skipped entirely.</p>
          </article>
          <article data-reveal style="--reveal-delay: 70ms">
            <h3>One executable</h3>
            <p>No installer framework, no runtime to bootstrap, no background service. One binary, Sagacious.exe.</p>
          </article>
          <article data-reveal style="--reveal-delay: 140ms">
            <h3>Documented in the UI</h3>
            <p>Counts, volume resets and skipped system files are reported where the action happens — not in a changelog nobody reads.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section section--cta">
      <div class="container cta">
        <div class="cta__body" data-reveal>
          <h2 class="h2 cta__title">See the whole product.</h2>
          <p class="lead">The product page covers the interface, every artifact source and the specification sheet.</p>
          <div class="btn-row">
            <a class="btn btn--primary" href="/products/sagacious">Open Sagacious ${w("arrowRight",16,"icon--arrow")}</a>
          </div>
        </div>
        <div class="cta__aside" data-reveal style="--reveal-delay: 100ms">
          <div class="cta__spec"><span class="mono">PRODUCT</span><p>Sagacious</p></div>
          <div class="cta__spec"><span class="mono">PLATFORM</span><p>Windows 10 / 11 · x64</p></div>
        </div>
      </div>
    </section>`;let i=()=>{},n;return{id:"products",title:"Products",description:"The Cracking catalogue: Sagacious, one Windows utility, documented and supported.",render:()=>e,mount(){i=W(e),n=j(e.querySelector("[data-preview]"),{interactive:!1})},unmount(){i(),n?.destroy(),n=null}}}const Ee=$e(),Te="/Update.json",Y="Windows 10 / 11 · x64";function Ae(){const e=document.createElement("div");e.className="dl",e.dataset.state="idle",e.innerHTML=`
    <button class="dl__btn" type="button" data-start>
      <span class="dl__body">
        <span class="dl__icon" data-icon>${w("arrowDown",16)}</span>
        <span class="dl__text">
          <span class="dl__label" data-label>Download Sagacious</span>
          <span class="dl__meta" data-meta>${Y}</span>
        </span>
      </span>
    </button>
    <p class="dl__status" data-status role="status" aria-live="polite"></p>`;const i=e.querySelector("[data-start]"),n=e.querySelector("[data-icon]"),s=e.querySelector("[data-label]"),a=e.querySelector("[data-meta]"),t=e.querySelector("[data-status]");let c=0;function r(){e.dataset.state="idle",s.textContent="Download Sagacious",a.textContent=Y,n.innerHTML=w("arrowDown",16),t.textContent=""}function f(_){t.textContent=_}async function m(){if(e.dataset.state!=="busy"){window.clearTimeout(c),e.dataset.state="busy",s.textContent="Starting download",a.textContent="Contacting the release host",n.innerHTML=w("arrowDown",16);try{const _=await fetch(Te,{cache:"no-store"});if(!_.ok)throw new Error(`HTTP ${_.status}`);const{download_url:g}=await _.json();if(!g)throw new Error("manifest has no download_url");window.location.href=g,e.dataset.state="done",s.textContent="Download started",a.textContent="Saving to your downloads",n.innerHTML=w("check",16),f("Download started. Your browser is saving Sagacious.exe."),c=window.setTimeout(()=>{e.dataset.state==="done"&&r()},6e3)}catch{e.dataset.state="error",s.textContent="Download failed — try again",a.textContent="The release manifest could not be read",n.innerHTML=w("reset",16),f("The release manifest could not be read. Try again in a moment.")}}}return i.addEventListener("click",m),{el:e,destroy(){window.clearTimeout(c),i.removeEventListener("click",m)}}}const M=[{id:"header",index:"01",title:"Header",body:"The state of the list before anything runs: how many traces were found, how many are ticked, and how many match the public list.",points:["Trace, selection and match counts","ADMIN badge reflects elevation"]},{id:"tools",index:"02",title:"Filter and SYS",body:"One field matches a path, a file name or an artifact tag. SYS is a scope switch, not a filter menu: lit means system traces are included.",points:["Matches path, name and tag","SYS off hides \\Windows\\ rows","Filter state is reported in the footer"]},{id:"list",index:"03",title:"Trace rows",body:"Every row carries its store, its file and its full path. Pre-selected rows are the ones the public list tracks; everything else loads unticked.",points:["Stores are labelled, not abbreviated away","Click a row to include or exclude it","Running deletions dim the list, never freeze it"]},{id:"actions",index:"04",title:"Actions",body:"Wipe the selection, arm file removal, or reload the list. The armed state is visible on the button, not buried in a confirmation dialog.",points:["DELETE FILES arms recursive removal","DELETE ALL selects and wipes in one pass","Reload restores the list without restarting"]},{id:"foot",index:"05",title:"Status line",body:"The only place results are reported. Volume resets, skipped system files, background sweep finds and list lookups all land here.",points:["Volume count after a journal rebuild","Files pending at next boot","Public-list state and cache age"]}];function Le(){const e=document.createElement("div");e.className="page page--product",e.innerHTML=`
    <section class="product-hero">
      <div class="container">
        <div class="product-hero__top">
          <div class="product-hero__id">
            ${K("lg")}
            <div>
              <h1 class="display product-hero__name" data-reveal style="--reveal-delay: 50ms">Sagacious</h1>
            </div>
          </div>
          <div class="product-hero__tags" data-reveal style="--reveal-delay: 90ms">
            <span class="pill"><i></i>Released</span>
            <span class="chip mono">Windows x64</span>
          </div>
        </div>
        <div class="product-hero__row">
          <p class="lead product-hero__lead" data-reveal style="--reveal-delay: 120ms">
            Sagacious finds the execution traces that a Windows machine keeps, shows them as one
            readable list, and removes the ones you choose. Then it rebuilds the change journal on
            every fixed volume, so the file-deleted records produced by the wipe are gone too.
          </p>
          <dl class="product-hero__meta" data-reveal style="--reveal-delay: 160ms">
            <div><dt>Artifact sources</dt><dd>${C.length}</dd></div>
            <div><dt>Window</dt><dd>560 × 400</dd></div>
            <div><dt>Interface</dt><dd>GUI</dd></div>
          </dl>
        </div>
        <div class="product-hero__download" data-download data-reveal style="--reveal-delay: 200ms"></div>
      </div>
      <div class="container">
        <div class="stage-meta stage-meta--product">
          <span class="stage-meta__label"><i></i>Interactive preview</span>
          <span class="stage-meta__hint">${w("reset",12)}<span>Drag to rotate</span></span>
        </div>
        <div class="product-stage" id="product-stage" aria-label="Interactive 3D presentation of the Sagacious window"></div>
      </div>
    </section>

    <section class="section section--interface" id="interface">
      <div class="container">
        <div class="section-head">
          <div class="section-head__body" data-reveal>
            <h2 class="h2">The window, part by part.</h2>
            <p class="lead">
              Five regions carry every interaction. Select one to outline it in the interface and
              read what it is responsible for.
            </p>
          </div>
          <div class="section-head__aside" data-reveal style="--reveal-delay: 80ms">
            The preview below is live. Rows, filter, SYS and the delete flow all behave.
          </div>
        </div>

        <div class="anatomy">
          <div class="anatomy__window" data-reveal>
            <div class="anatomy__canvas" id="anatomy-window"></div>
            <div class="anatomy__caption">
              <span class="mono" data-anatomy-state></span>
            </div>
          </div>
          <div class="anatomy__panel" data-reveal style="--reveal-delay: 90ms">
            <div class="anatomy__tabs" role="tablist" aria-label="Interface regions" aria-orientation="vertical">
              ${M.map((r,f)=>`
                <button class="anatomy__tab${f===0?" is-active":""}" type="button" role="tab"
                  id="tab-${r.id}" aria-controls="panel-region" aria-selected="${f===0}" tabindex="${f===0?0:-1}"
                  data-region-tab="${r.id}">
                  <span class="anatomy__tab-index mono">${r.index}</span>
                  <span class="anatomy__tab-label">${r.title}</span>
                  <span class="anatomy__tab-mark" aria-hidden="true"></span>
                </button>`).join("")}
            </div>
            <div class="anatomy__detail" id="panel-region" role="tabpanel" aria-labelledby="tab-header" tabindex="0">
              <p class="anatomy__detail-title">${M[0].title}</p>
              <p class="anatomy__detail-body">${M[0].body}</p>
              <ul class="anatomy__points">
                ${M[0].points.map(r=>`<li>${r}</li>`).join("")}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="coverage">
      <div class="container">
        <div class="section-head">
          <div class="section-head__body" data-reveal>
            <h2 class="h2">Fourteen places a launch can hide.</h2>
            <p class="lead">
              Each store is read directly, normalised into rows and — when you delete — rewritten or
              pruned in place. A missing key is not the same as a shorter list.
            </p>
          </div>
          <div class="section-head__aside" data-reveal style="--reveal-delay: 80ms">
            Registry · file system · NTFS journal · live process state
          </div>
        </div>

        <div class="coverage" data-reveal>
          <div class="coverage__head">
            <span>Tag</span><span>Store</span><span>Location</span><span>Holds</span>
          </div>
          ${C.map(r=>`
            <div class="coverage__row">
              <span class="coverage__tag">${r.tag}</span>
              <span class="coverage__name">${r.name}</span>
              <span class="coverage__where mono">${r.where}</span>
              <span class="coverage__note">${r.note}</span>
            </div>`).join("")}
        </div>
        <p class="coverage__foot" data-reveal>
          ${w("shield",15)}
          Shim cache, BAM, Amcache and UserAssist are rewritten or pruned in place — not unlinked —
          so the store stays valid after the edit.
        </p>
      </div>
    </section>

    <section class="section" id="capabilities">
      <div class="container">
        <div class="section-head">
          <div class="section-head__body" data-reveal>
            <h2 class="h2">Deletion is more than a row disappearing.</h2>
            <p class="lead">
              Two details decide whether a wipe actually holds: what happens to the files behind
              the rows, and what happens to the journal that recorded their removal.
            </p>
          </div>
        </div>

        <div class="dives">
          <article class="dive" data-reveal>
            <div class="dive__text">
              <h3 class="h3">Files, not just rows.</h3>
              <p>
                Arm DELETE FILES and every delete also removes the software behind the ticked rows:
                the executable’s folder chain, its data folders, installers, archives, shortcuts and
                loose files that carry the name.
              </p>
              <ul class="dive__list">
                <li>Matching is token-based, so <span class="mono">com.solara.v3</span> goes and <span class="mono">Xenoblade.png</span> stays.</li>
                <li>A running copy is killed first, including WebView2 and Electron children.</li>
                <li>Anything still locked is queued for deletion at the next boot.</li>
              </ul>
            </div>
            <div class="dive__visual">
              <div class="tree">
                <div class="tree__head mono">DELETE FILES · TOKEN MATCH</div>
                <div class="tree__row tree__row--root"><span class="tree__glyph">▾</span>Xeno-v1.3.65\\</div>
                <div class="tree__row tree__row--child"><span class="tree__glyph">├─</span>Xeno.exe<span class="tree__badge">deleted</span></div>
                <div class="tree__row tree__row--child"><span class="tree__glyph">├─</span>Xeno.dll<span class="tree__badge">deleted</span></div>
                <div class="tree__row tree__row--child"><span class="tree__glyph">└─</span>WebView2\\<span class="tree__badge">deleted</span></div>
                <div class="tree__row tree__row--sibling"><span class="tree__glyph">├─</span>Xeno-v1.3.65.rar<span class="tree__badge">deleted</span></div>
                <div class="tree__row tree__row--sibling"><span class="tree__glyph">├─</span>Setup_Xeno.exe<span class="tree__badge">deleted</span></div>
                <div class="tree__row tree__row--keep"><span class="tree__glyph">└─</span>Xenoblade.png<span class="tree__keep">kept</span></div>
                <div class="tree__foot mono">C:\\Users\\Public\\Downloads</div>
              </div>
            </div>
          </article>

          <article class="dive dive--reverse" data-reveal>
            <div class="dive__text">
              <h3 class="h3">The journal is rebuilt, not edited.</h3>
              <p>
                Deleting a file writes a new record into the NTFS change journal. Wiping traces and
                leaving those records behind is a half-finished job, so every delete ends with a
                fresh journal on each fixed volume.
              </p>
              <ul class="dive__list">
                <li>The status line reports how many volumes were reset.</li>
                <li>The same pass removes the wipe’s own file-deleted records.</li>
              </ul>
            </div>
            <div class="dive__visual">
              <div class="volumes">
                <div class="volumes__head mono">JOURNAL REBUILD · FIXED VOLUMES</div>
                ${["C:","D:","E:"].map((r,f)=>`
                  <div class="volume">
                    <span class="volume__name mono">${r}</span>
                    <span class="volume__track"><i style="--d:${f*120}ms"></i></span>
                    <span class="volume__state mono">REBUILT</span>
                  </div>`).join("")}
                <div class="volumes__foot">
                  <span class="mono">$UsnJrnl</span>
                  <span class="mono">3 / 3 volumes</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section" id="specs">
      <div class="container">
        <div class="section-head">
          <div class="section-head__body" data-reveal>
            <h2 class="h2">The whole sheet.</h2>
            <p class="lead">Everything a release note would tell you, in one place.</p>
          </div>
        </div>
        <div class="specs">
          <div class="spec-table">
            ${me.map((r,f)=>`
              <div class="spec-table__row" data-reveal style="--reveal-delay: ${f*30}ms">
                <span class="spec-table__key">${r.key}</span>
                <span class="spec-table__value">${r.value}</span>
              </div>`).join("")}
          </div>
          <aside class="specs__aside" data-reveal style="--reveal-delay: 100ms">
            <div class="specs__badge">${w("lock",18)}</div>
            <h3>Administrator, by design.</h3>
            <p>
              Reading BAM, Amcache and the SYSTEM hive requires elevation, and so does rewriting
              them. The manifest requests it at launch, so the stores can be read and rewritten.
            </p>
            <div class="specs__note mono">NO SERVICE · NO TRAY ICON · NO ACCOUNT</div>
          </aside>
        </div>
      </div>
    </section>

    <section class="section section--cta">
      <div class="container cta">
        <div class="cta__body" data-reveal>
          <h2 class="h2 cta__title">That is the whole product.</h2>
          <p class="lead">One window, fourteen stores, a rebuilt journal.</p>
          <div class="btn-row">
            <a class="btn btn--primary" href="/products">All products ${w("arrowRight",16,"icon--arrow")}</a>
            <a class="btn" href="/about">About the product</a>
          </div>
        </div>
        <div class="cta__aside" data-reveal style="--reveal-delay: 100ms">
          <div class="cta__spec"><span class="mono">PLATFORM</span><p>Windows 10 / 11 · x64</p></div>
          <div class="cta__spec"><span class="mono">PRIVILEGES</span><p>Administrator</p></div>
        </div>
      </div>
    </section>`;let i,n,s,a=!1,t=()=>{},c=()=>{};return{id:"product",title:"Sagacious",fullTitle:"Sagacious — Trace hygiene for Windows",description:"Sagacious by Cracking: fourteen artifact sources, selective removal and a rebuilt change journal. Explore the interface in 3D.",render:()=>e,mount(){t=W(e),n=j(e.querySelector("#anatomy-window"),{interactive:!0,minWidth:660}),s=Ae(),e.querySelector("[data-download]").append(s.el),G(async()=>{const{createStage:l}=await import("./stage-D9BCuiVJ.js");return{createStage:l}},__vite__mapDeps([0,1])).then(({createStage:l})=>{a||(i=l(e.querySelector("#product-stage"),{variant:"product"}))});const r=Array.from(e.querySelectorAll("[data-region-tab]")),f=e.querySelector("#panel-region"),m=e.querySelector("[data-anatomy-state]"),_=f.querySelector(".anatomy__detail-title"),g=f.querySelector(".anatomy__detail-body"),h=f.querySelector(".anatomy__points");function y(l,{focus:u=!1}={}){const S=M.find(k=>k.id===l)||M[0];r.forEach(k=>{const E=k.dataset.regionTab===l;k.classList.toggle("is-active",E),k.setAttribute("aria-selected",String(E)),k.tabIndex=E?0:-1,E&&u&&k.focus({preventScroll:!0})}),f.setAttribute("aria-labelledby",`tab-${S.id}`),_.textContent=S.title,g.textContent=S.body,h.innerHTML=S.points.map(k=>`<li>${k}</li>`).join(""),m.textContent=`REGION ${S.index} / 05`,n?.app.setHighlight(S.id)}const b=l=>{const u=l.target.closest("[data-region-tab]");u&&y(u.dataset.regionTab)},d=l=>{const u=l.target.closest("[data-region-tab]");if(!u)return;const S=r.indexOf(u);l.key==="ArrowDown"||l.key==="ArrowRight"?(l.preventDefault(),y(r[(S+1)%r.length].dataset.regionTab,{focus:!0})):l.key==="ArrowUp"||l.key==="ArrowLeft"?(l.preventDefault(),y(r[(S-1+r.length)%r.length].dataset.regionTab,{focus:!0})):l.key==="Home"?(l.preventDefault(),y(r[0].dataset.regionTab,{focus:!0})):l.key==="End"&&(l.preventDefault(),y(r[r.length-1].dataset.regionTab,{focus:!0}))};e.querySelector(".anatomy__tabs").addEventListener("click",b),e.querySelector(".anatomy__tabs").addEventListener("keydown",d),c=()=>{e.querySelector(".anatomy__tabs")?.removeEventListener("click",b),e.querySelector(".anatomy__tabs")?.removeEventListener("keydown",d)},y("header")},unmount(){a=!0,t(),c(),i?.destroy(),n?.destroy(),s?.destroy(),i=null,n=null,s=null}}}const Me=Le(),Ce=[["Runtime","Win32 · DirectX 11"],["Interface layer","Dear ImGui 1.91.5, vendored"],["Window","560 × 400, fixed, borderless"],["Privileges","Administrator"],["Front ends","Sagacious.exe"],["Network","One optional request, cached for 24 hours"],["Build","MSVC v143 · Windows 10 SDK · x64"]],Re=[["No backup","Deleted means deleted. There is no vault, no recycle bin and no undo."],["No scheduling","It runs when you open it and stops when you close it. There is no service or tray agent."],["No remote control","No account, no dashboard, no fleet management. The machine is the boundary."],["No silent behaviour","The header states the trace count, the selection and the list matches before anything runs."]];function Ie(){const e=document.createElement("div");e.className="page page--about",e.innerHTML=`
    <section class="page-head">
      <div class="container">
        <h1 class="display page-head__title" data-reveal style="--reveal-delay: 50ms">
          Software that does<br /><span class="dim">one thing precisely.</span>
        </h1>
        <div class="page-head__row">
          <p class="lead" data-reveal style="--reveal-delay: 100ms">
            Cracking makes small software that does one thing precisely. Sagacious, its first
            release, makes the record Windows keeps legible: it shows what ran, lets you remove
            what you choose, and then reconciles the journal underneath it.
          </p>
          <dl class="page-head__meta" data-reveal style="--reveal-delay: 140ms">
            <div><dt>Platform</dt><dd>Windows</dd></div>
            <div><dt>Interface</dt><dd>GUI</dd></div>
          </dl>
        </div>
      </div>
    </section>

    <section class="section" id="principles">
      <div class="container">
        <div class="section-head">
          <div class="section-head__body" data-reveal>
            <h2 class="h2">Four rules the product is built around.</h2>
            <p class="lead">They are constraints, not values on a wall. Each one removes a feature that would have made the product easier to sell.</p>
          </div>
        </div>
        <div class="principles">
          ${fe.map((n,s)=>`
            <article class="principle" data-reveal style="--reveal-delay: ${s*60}ms">
              <span class="principle__index mono">${n.index}</span>
              <h3>${n.title}</h3>
              <p>${n.body}</p>
            </article>`).join("")}
        </div>
      </div>
    </section>

    <section class="section" id="technical">
      <div class="container">
        <div class="section-head">
          <div class="section-head__body" data-reveal>
            <h2 class="h2">Small stack, stated plainly.</h2>
            <p class="lead">No Electron shell, no bundled browser, no runtime installer. The interface is drawn directly with DirectX 11.</p>
          </div>
        </div>
        <div class="spec-table">
          ${Ce.map(([n,s],a)=>`
            <div class="spec-table__row" data-reveal style="--reveal-delay: ${a*35}ms">
              <span class="spec-table__key">${n}</span>
              <span class="spec-table__value">${s}</span>
            </div>`).join("")}
        </div>
      </div>
    </section>

    <section class="section" id="limits">
      <div class="container">
        <div class="section-head">
          <div class="section-head__body" data-reveal>
            <h2 class="h2">What it deliberately does not do.</h2>
            <p class="lead">A tool is defined by its refusals as much as its features. These are the ones that keep Sagacious predictable.</p>
          </div>
        </div>
        <div class="limits">
          ${Re.map(([n,s],a)=>`
            <div class="limit" data-reveal style="--reveal-delay: ${a*50}ms">
              <span class="limit__mark">${w("close",13)}</span>
              <div>
                <h3>${n}</h3>
                <p>${s}</p>
              </div>
            </div>`).join("")}
        </div>
      </div>
    </section>

    <section class="section section--cta">
      <div class="container cta">
        <div class="cta__body" data-reveal>
          <h2 class="h2 cta__title">Read the product page.</h2>
          <p class="lead">Interface anatomy, all fourteen artifact sources and the full specification.</p>
          <div class="btn-row">
            <a class="btn btn--primary" href="/products/sagacious">Open Sagacious ${w("arrowRight",16,"icon--arrow")}</a>
            <a class="btn" href="/products">Products</a>
          </div>
        </div>
        <div class="cta__aside" data-reveal style="--reveal-delay: 100ms">
          <div class="cta__spec"><span class="mono">PLATFORM</span><p>Windows 10 / 11 · x64</p></div>
          <div class="cta__spec"><span class="mono">DISTRIBUTION</span><p>Single executable</p></div>
        </div>
      </div>
    </section>`;let i=()=>{};return{id:"about",title:"About",description:"The principles, technical notes and deliberate limits behind Cracking and Sagacious, its first release.",render:()=>e,mount(){i=W(e)},unmount(){i()}}}const De=Ie();function Pe(){const e=document.createElement("div");return e.className="page page--notfound",e.innerHTML=`
    <section class="notfound">
      <div class="container">
<p class="notfound__code">404</p>
        <h1 class="h2">This route is not in the record.</h1>
        <p class="lead">The page you asked for does not exist, or it has moved. The product and the catalogue are both one click away.</p>
        <div class="btn-row">
          <a class="btn btn--primary" href="/">Back to home ${w("arrowRight",16,"icon--arrow")}</a>
          <a class="btn" href="/products/sagacious">Sagacious</a>
        </div>
      </div>
    </section>`,{id:"notfound",title:"Page not found",description:"The requested page could not be found.",render:()=>e}}const We=Pe(),q=oe(),Fe=re();document.getElementById("site-header").replaceWith(q.el);document.getElementById("site-footer").replaceWith(Fe);const Ne=document.getElementById("main"),je=de({main:Ne,notFound:We,routes:[{path:"/",page:ke},{path:"/products",page:Ee},{path:"/products/sagacious",page:Me},{path:"/about",page:De}],redirects:{"/products/sugacious":"/products/sagacious"},onChange:e=>q.setActive(e)});q.setActive(location.pathname);je.start();document.fonts?.ready&&document.fonts.ready.then(()=>document.documentElement.classList.add("fonts-ready"));export{qe as a,be as c,w as i,D as r};
