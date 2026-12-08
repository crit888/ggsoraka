/* ORAKA website demo. Data and accounts are stored only in this browser. */
const games = [
  {name:"LARP YARD",type:"COMMUNITY EXPERIENCE",symbol:"LY",description:"Meet other players and explore the Oraka community.",url:"https://rokori.com/games/12983434/Larp-Yard"},
  {name:"CUBE WORLD",type:"PUZZLE / CASUAL",symbol:"◇",description:"A clean puzzle-inspired experience for curious players.",url:"#"},
  {name:"GREEN TOWER",type:"OBBY / ADVENTURE",symbol:"↑",description:"Take on a challenge, reach the top, and keep improving.",url:"#"}
];
const players = [
  {name:"TACTICAL",level:99,points:98500},{name:"JEN",level:82,points:82400},
  {name:"KYLE",level:76,points:76850},{name:"KOR",level:70,points:70120},
  {name:"PLAYER_05",level:54,points:54200}
];
const updates = [
  {date:"DEC 08, 2026",title:"Welcome to ORAKA",desc:"The Oraka community website is taking shape. Explore the games, meet the staff, and check back for updates."},
  {date:"COMING SOON",title:"Player profiles",desc:"A place to show your player name and community progress. Profile features will expand as the community grows."},
  {date:"COMING SOON",title:"Community events",desc:"Watch this space for future events, announcements, and ways to get involved."}
];
const staff = [
  {name:"ORAKA OWNER",role:"FOUNDER / OWNER",initial:"O",desc:"Leads the community and oversees the direction of Oraka."},
  {name:"DEVELOPER",role:"DEVELOPMENT",initial:"D",desc:"Works on the website and community experiences."},
  {name:"MODERATOR",role:"COMMUNITY STAFF",initial:"M",desc:"Helps keep the community welcoming and respectful."}
];
const $ = s => document.querySelector(s);
let authMode = "login";
let currentUser = JSON.parse(localStorage.getItem("oraka_current_user") || "null");
const getUsers = () => JSON.parse(localStorage.getItem("oraka_users") || "{}");
const saveUsers = users => localStorage.setItem("oraka_users", JSON.stringify(users));
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2600)}
function initials(name){return (name||"?").trim().slice(0,2).toUpperCase()}
function renderGames(){$("#gameGrid").innerHTML=games.map((g,i)=>`<article class="game-card"><div><div class="game-visual"><span class="game-symbol">${g.symbol}</span></div><div class="game-meta"><span>0${i+1} / FEATURED</span><span>ORAKA</span></div><h3>${g.name}</h3><p>${g.description}</p></div><a class="game-link" href="${g.url}" ${g.url!=="#"?'target="_blank" rel="noopener"':''}>${g.url==="#"?"COMING SOON":"PLAY / VISIT ↗"}</a></article>`).join("");}
function renderLeaderboard(){const list=[...players];if(currentUser&&!list.some(p=>p.name.toLowerCase()===currentUser.username.toLowerCase()))list.push({name:currentUser.username,level:currentUser.level||1,points:currentUser.points||0});list.sort((a,b)=>b.points-a.points);$("#leaderboardBody").innerHTML=list.slice(0,10).map((p,i)=>`<tr><td class="rank">#${String(i+1).padStart(2,"0")}</td><td><div class="player-cell"><span class="mini-avatar">${initials(p.name)}</span>${escapeHtml(p.name)}</div></td><td>${p.level}</td><td class="points">${Number(p.points).toLocaleString()}</td></tr>`).join("");}
function renderUpdates(){$("#updatesList").innerHTML=updates.map(u=>`<article class="update-row"><div class="update-date">${u.date}</div><div><h3>${u.title}</h3><p>${u.desc}</p></div><span class="update-arrow">↗</span></article>`).join("")}
function renderStaff(){$("#staffGrid").innerHTML=staff.map(s=>`<article class="staff-card"><div class="staff-avatar">${s.initial}</div><h3>${s.name}</h3><div class="staff-role">${s.role}</div><p>${s.desc}</p></article>`).join("")}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function openModal(id){$("#"+id).hidden=false;document.body.style.overflow="hidden"}
function closeModal(id){$("#"+id).hidden=true;document.body.style.overflow=""}
function setAuthMode(mode){authMode=mode;document.querySelectorAll("[data-auth-mode]").forEach(b=>b.classList.toggle("active",b.dataset.authMode===mode));$("#authTitle").innerHTML=mode==="login"?'WELCOME <span>BACK.</span>':'JOIN <span>ORAKA.</span>';$("#authSubmit").innerHTML=mode==="login"?'Sign in <span>↗</span>':'Create profile <span>↗</span>';$("#passwordInput").autocomplete=mode==="login"?"current-password":"new-password";$("#authError").textContent="";$("#passwordInput").value=""}
function openAuth(){setAuthMode("login");$("#authForm").reset();openModal("authModal")}
function updateAuthButton(){$("#authButton").innerHTML=currentUser?`@${escapeHtml(currentUser.username)}`:'Sign in <span>↗</span>';$("#profileButton").textContent=currentUser?"My profile":"Profile"}
function showProfile(){if(currentUser){$("#profileAvatar").textContent=initials(currentUser.username);$("#profileTitle").innerHTML=`${escapeHtml(currentUser.username)} <span>PROFILE</span>`;$("#profileHandle").textContent="@"+currentUser.username.toLowerCase();$("#profilePoints").textContent=Number(currentUser.points||0).toLocaleString();$("#profileLevel").textContent=currentUser.level||1;$("#profileStatus").textContent="MEMBER";$("#profileMessage").textContent="This is your local demo profile on this browser.";$("#signOutButton").hidden=false}else{$("#profileAvatar").textContent="?";$("#profileTitle").innerHTML='PLAYER <span>PROFILE</span>';$("#profileHandle").textContent="@guest";$("#profilePoints").textContent="0";$("#profileLevel").textContent="1";$("#profileStatus").textContent="GUEST";$("#profileMessage").textContent="Sign in or register to create a local demo profile.";$("#signOutButton").hidden=true}openModal("profileModal")}
$("#authForm").addEventListener("submit",e=>{e.preventDefault();const username=$("#usernameInput").value.trim();const password=$("#passwordInput").value;const key=username.toLowerCase();const users=getUsers();if(!/^[a-zA-Z0-9_]{3,18}$/.test(username)){ $("#authError").textContent="Use 3–18 letters, numbers, or underscores.";return}
if(authMode==="register"){if(password.length<4){$("#authError").textContent="Use at least 4 characters for this demo.";return}if(users[key]){$("#authError").textContent="That username is already registered in this browser.";return}users[key]={username,password,points:0,level:1};saveUsers(users);currentUser={username,points:0,level:1};toast("Your Oraka demo profile is ready!")}
else{if(!users[key]||users[key].password!==password){$("#authError").textContent="Username or password doesn't match this browser's demo accounts.";return}currentUser={username:users[key].username,points:users[key].points||0,level:users[key].level||1};toast("Welcome back, "+username+"!")}
localStorage.setItem("oraka_current_user",JSON.stringify(currentUser));closeModal("authModal");updateAuthButton();renderLeaderboard();});
document.querySelectorAll("[data-auth-mode]").forEach(b=>b.addEventListener("click",()=>setAuthMode(b.dataset.authMode)));
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>closeModal(b.dataset.close)));
document.querySelectorAll(".modal-backdrop").forEach(b=>b.addEventListener("click",e=>{if(e.target===b)closeModal(b.id)}));
$("#authButton").addEventListener("click",()=>currentUser?showProfile():openAuth());
$("#profileButton").addEventListener("click",showProfile);
$("#heroJoin").addEventListener("click",()=>currentUser?showProfile():openAuth());
$("#bannerJoin").addEventListener("click",()=>currentUser?showProfile():openAuth());
$("#signOutButton").addEventListener("click",()=>{currentUser=null;localStorage.removeItem("oraka_current_user");closeModal("profileModal");updateAuthButton();renderLeaderboard();toast("You have signed out.")});
$("#menuToggle").addEventListener("click",()=>{const open=$("#nav").classList.toggle("open");$("#menuToggle").setAttribute("aria-expanded",String(open))});
document.querySelectorAll(".nav-link").forEach(a=>a.addEventListener("click",()=>{$("#nav").classList.remove("open");$("#menuToggle").setAttribute("aria-expanded","false")}));
const sections=[...document.querySelectorAll("main section[id]")];const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){document.querySelectorAll(".nav-link").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+entry.target.id))}}),{rootMargin:"-35% 0px -55% 0px"});sections.forEach(s=>observer.observe(s));
$("#year").textContent=new Date().getFullYear();renderGames();renderLeaderboard();renderUpdates();renderStaff();updateAuthButton();
