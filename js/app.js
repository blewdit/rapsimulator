(function(){
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const game=window.REGame;
  const state=()=>game.state;
  const pageTitles={dashboard:"Обзор",studio:"Студия",catalog:"Дискография",career:"Карьера",audience:"Аудитория",social:"Соцсети",lifestyle:"Образ жизни",events:"События",finances:"Финансы",world:"Музыкальный мир"};
  let sound=false;
  function toast(message,type="success"){const el=document.createElement("div");el.className=`toast ${type}`;el.textContent=message;$("#toastRegion").append(el);setTimeout(()=>el.remove(),3300);}
  function go(page){
    if(page==="world"){}
    $$(".page").forEach(p=>p.classList.toggle("active",p.id===`page-${page}`));
    $$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
    $("#pageName").textContent=pageTitles[page]||"Обзор";
    $("#sidebar").classList.remove("open");
    render();
  }
  function showModal(html){$("#modalContent").innerHTML=html;$("#modalBackdrop").classList.add("open");}
  function closeModal(){$("#modalBackdrop").classList.remove("open");}
  function artistInitial(){return state().artist?.name?.trim()?.[0]?.toUpperCase()||"?";}
  function renderHeader(){
    const s=state(),a=s.artist;
    $("#dayLabel").textContent=`ДЕНЬ ${s.day}`;
    $("#sideArtist").textContent=a?.name||"Новый артист";
    $("#sideGenre").textContent=a?`${a.genre} · ${a.city}`:"Начало карьеры";
    $("#sideAvatar").textContent=artistInitial();$("#topAvatar").textContent=artistInitial();
    $("#heroArtist").textContent=a?.name||"Новый артист";
    $("#heroLevel").textContent=`Уровень ${s.level}`;$("#heroCity").textContent=a?.city||"Амстердам";$("#heroGenre").textContent=a?.genre||"Hip-Hop";
    $("#heroDescription").textContent=a?`Вы строите карьеру независимого артиста. Следующий шаг — новый релиз, развитие навыков и расширение аудитории.`:"Время заявить о себе. Создайте артиста и начните музыкальную карьеру.";
  }
  function renderDashboard(){
    const s=state();
    $("#statBalance").textContent=game.money(s.balance);$("#statFans").textContent=game.format(s.fans);$("#statStreams").textContent=game.format(s.totalStreams);$("#statRep").textContent=`${s.reputation} / 100`;
    $("#xpText").textContent=`${s.xp} / ${s.level*100} XP`;$("#xpFill").style.width=`${Math.min(100,s.xp/(s.level*100)*100)}%`;
    $("#progressLevel").textContent=s.level;$("#xpRemaining").textContent=`Ещё ${s.level*100-s.xp} XP до следующего уровня`;
    const latest=s.releases[0];
    $("#latestRelease").innerHTML=latest?`<div class="release-cover" style="width:67px;height:67px;font-size:19px;background:linear-gradient(140deg,${latest.palette[0]},${latest.palette[1]})">${escapeHtml(latest.title.slice(0,2).toUpperCase())}</div><div><b>${escapeHtml(latest.title)}</b><p>${latest.genre} · ${latest.type} · ${game.format(latest.streams)} прослушиваний</p><button class="inline-action" data-go="catalog">Открыть релиз →</button></div>`:`<div class="empty-cover">♫</div><div><b>Пока нет релизов</b><p>Первый трек может стать началом большой истории.</p><button class="inline-action" data-go="studio">Перейти в студию →</button></div>`;
    $("#dashboardEvents").innerHTML=eventMarkup(s.events.slice(0,3));
  }
  function eventMarkup(events){
    if(!events.length)return `<div class="event-copy"><b>Пока тихо</b><p>События появятся по мере развития карьеры.</p></div>`;
    return events.map(e=>`<div class="event-item"><div class="event-mark">${escapeHtml(e.icon||"✦")}</div><div class="event-copy"><b>${escapeHtml(e.title)}</b><p>${escapeHtml(e.text)}</p></div><span class="event-time">ДЕНЬ ${e.day}</span></div>`).join("");
  }
  function renderCatalog(){
    const s=state();
    $("#catalogSummary").innerHTML=`<div><b>${s.releases.length}</b><span>Релизов</span></div><div><b>${game.format(s.totalStreams)}</b><span>Прослушиваний</span></div><div><b>${game.format(s.fans)}</b><span>Фанатов</span></div>`;
    $("#releaseGrid").innerHTML=s.releases.length?s.releases.map(r=>`<article class="release-card"><div class="release-cover" style="background:linear-gradient(140deg,${r.palette[0]},${r.palette[1]})">${escapeHtml(r.title.slice(0,2).toUpperCase())}</div><div class="release-info"><b>${escapeHtml(r.title)}</b><p>${escapeHtml(r.genre)} · ${r.type} · День ${r.day}</p><div class="release-metrics"><span>♫ ${game.format(r.streams)}</span><b>Оценка ${r.score}/100</b></div></div></article>`).join(""):`<div class="no-releases"><div style="font-size:28px">♫</div><b>Дискография пока пуста</b>Запишите и выпустите свой первый релиз.<br><button class="inline-action" data-go="studio">Открыть студию →</button></div>`;
  }
  function renderCareer(){
    const s=state(),a=s.artist;
    $("#careerLevel").textContent=String(s.level).padStart(2,"0");$("#careerAvatar").textContent=artistInitial();$("#careerName").textContent=a?.name||"Новый артист";$("#careerMeta").textContent=`Независимый артист · ${a?.city||"Амстердам"} · ${a?.genre||"Hip-Hop"}`;
    $("#careerXp").textContent=`${s.xp} / ${s.level*100} XP`;$("#careerXpFill").style.width=`${s.xp/(s.level*100)*100}%`;$("#careerRep").textContent=s.reputation;$("#skillPoints").textContent=`${s.skillPoints} очков навыков`;
    $("#skillsGrid").innerHTML=REData.skills.map(k=>`<article class="skill-card"><div class="skill-head"><div class="skill-icon">${k.icon}</div><div><b>${k.name}</b><small>Уровень ${s.skills[k.id]} / 10</small></div></div><p>${k.desc}</p><div class="skill-footer"><span class="skill-level">+${s.skills[k.id]} улучшений</span><button data-skill="${k.id}" ${s.skillPoints<1||s.skills[k.id]>=10?"disabled":""}>Улучшить · 1 очко</button></div></article>`).join("");
  }
  function renderAudience(){
    const s=state(),cities=Object.entries(s.cityFans).sort((a,b)=>b[1]-a[1]),max=Math.max(1,...cities.map(x=>x[1]));
    $("#audFans").textContent=game.format(s.fans);$("#audStreams").textContent=game.format(s.totalStreams);$("#audEngagement").textContent=s.totalStreams?`${(s.fans/s.totalStreams*100).toFixed(1)}%`:"—";
    $("#cityAudience").innerHTML=cities.map(([name,n])=>`<div class="city-row"><span>${name}</span><div class="mini-track"><i style="width:${n/max*100}%"></i></div><b>${game.format(n)}</b></div>`).join("");
    const genres=Object.entries(s.genreFans).sort((a,b)=>b[1]-a[1]);
    $("#genreAudience").innerHTML=genres.length?genres.map(([name,n])=>`<div class="genre-row"><span>${escapeHtml(name)}</span><div class="mini-track"><i style="width:${n/Math.max(1,...genres.map(x=>x[1]))*100}%"></i></div><b>${game.format(n)}</b></div>`).join(""):`<p class="small-muted">Статистика жанров появится после первых релизов.</p>`;
  }
  function renderEvents(){
    $("#fullEventList").innerHTML=eventMarkup(state().events);
    $("#calendarDay").textContent=`ДЕНЬ ${state().day}`;$("#calendarStatus").textContent="Активна";
  }
  function renderFinance(){
    const s=state();
    $("#financeBalance").textContent=game.money(s.balance);
    $("#transactions").innerHTML=s.transactions.length?s.transactions.slice(0,12).map(t=>`<div class="transaction"><div class="transaction-icon ${t.amount<0?"negative":""}">${t.amount<0?"−":"+"}</div><div class="transaction-copy"><b>${escapeHtml(t.title)}</b><small>День ${t.day}</small></div><strong class="${t.amount<0?"negative-text":"positive"}">${t.amount<0?"−":"+"}${game.money(Math.abs(t.amount))}</strong></div>`).join(""):`<p class="small-muted">Операций пока нет.</p>`;
    $("#financeSummary").innerHTML=`<div><span>Общий доход</span><b class="positive">${game.money(s.incomeTotal)}</b></div><div><span>Общие расходы</span><b class="negative-text">${game.money(s.expenseTotal)}</b></div><div><span>Выпущено релизов</span><b>${s.releases.length}</b></div><div><span>Текущая репутация</span><b>${s.reputation}/100</b></div>`;
  }
  function renderSocial(){
    const s=state();const total=Object.entries(s.social).filter(([k])=>k!=="posts").reduce((a,[,b])=>a+b,0);
    $("#socialStats").innerHTML=`<article class="social-stat"><span>Подписчики в соцсетях</span><b>${game.format(total)}</b></article><article class="social-stat"><span>Публикаций</span><b>${game.format(s.social.posts||0)}</b></article><article class="social-stat"><span>Медийность</span><b>${Math.min(100,Math.round(total/35+s.skills.marketing*2))}/100</b></article><article class="social-stat"><span>Общая аудитория</span><b>${game.format(s.fans)}</b></article><article class="social-stat"><span>Медийный хайп</span><b>${Math.round(s.mediaHype||0)} / 250</b></article>`;
    $("#socialActions").innerHTML=REData.platforms.map(p=>`<div class="social-platform"><div class="social-platform-head"><b>${p.icon} ${p.name}</b><span>${p.desc}</span><strong>${game.format(s.social[p.id]||0)}</strong></div><div class="social-buttons"><button data-post="${p.id}" data-kind="story">История · бесплатно</button><button data-post="${p.id}" data-kind="teaser">Тизер · €45</button><button data-post="${p.id}" data-kind="clip">Клип · €110</button><button data-post="${p.id}" data-kind="live">Эфир · €25</button></div></div>`).join("");
    $("#socialFeed").innerHTML=s.events.filter(e=>e.title==="Новая публикация").slice(0,5).map(e=>`<div class="social-feed-note"><b>${escapeHtml(e.title)}</b><br>${escapeHtml(e.text)} <small>· День ${e.day}</small></div>`).join("")||`<p class="small-muted">Пока публикаций нет. Выберите платформу и попробуйте первый пост.</p>`;
  }
  function renderLifestyle(){const s=state();$("#shopBalance").textContent=game.money(s.balance);$("#prestigeLabel").textContent=`ПРЕСТИЖ ${s.prestige||0}`;
    $("#shopGrid").innerHTML=REData.shop.map(x=>{const owned=s.inventory.some(i=>i.id===x.id);return `<article class="shop-card"><div class="shop-icon">${x.type==="Автомобиль"?"🚘":x.type==="Недвижимость"?"⌂":x.type==="Одежда"?"◇":"✧"}</div><small>${x.type.toUpperCase()}</small><b>${escapeHtml(x.name)}</b><p>${escapeHtml(x.desc)}</p><strong>${game.money(x.price)}</strong><small>Престиж +${x.prestige}</small><button data-buy="${x.id}" ${owned||s.balance<x.price?"disabled":""}>${owned?"Уже куплено":s.balance<x.price?"Недостаточно средств":"Приобрести"}</button></article>`;}).join("");
    $("#ownedItems").innerHTML=s.inventory.length?s.inventory.map(i=>`<span class="owned-chip">◆ ${escapeHtml(i.name)} · ${i.type}</span>`).join(""):`<p class="small-muted">Пока коллекция пуста. Первые покупки появятся здесь.</p>`;
  }
  function renderMarket(){const rows=game.getPopularity();const el=$("#genreMarket");if(el)el.innerHTML=rows.map(g=>`<div class="genre-market-row"><span>${escapeHtml(g.name)}</span><div class="market-track"><i style="width:${g.popularity}%"></i></div><b>${g.popularity}</b></div>`).join("");}
  function render(){renderHeader();renderDashboard();renderCatalog();renderCareer();renderAudience();renderEvents();renderFinance();renderSocial();renderLifestyle();renderMarket();}
  function escapeHtml(str){return String(str??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function setupArtist(){
    showModal(`<div class="eyebrow">WELCOME TO RAP EMPIRE</div><h2>Ваша карьера начинается здесь.</h2><p>Создайте артиста. Эти данные станут основой вашего первого музыкального проекта.</p><form class="modal-form" id="artistForm"><label>Сценическое имя<input name="name" maxlength="24" placeholder="Например, NOVA" required></label><label>Начальный жанр<select name="genre">${REData.genres.map(g=>`<option>${g.name}</option>`).join("")}</select></label><label>Родной город<select name="city">${REData.cities.map(c=>`<option>${c}</option>`).join("")}</select></label><label>Стартовый путь<select name="origin"><option value="independent">Независимый артист</option><option value="producer">С поддержкой продюсера</option><option value="collective">Участник коллектива</option></select></label><button class="primary-button full-button" type="submit">Создать артиста →</button></form>`);
    $("#artistForm").addEventListener("submit",e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));if(d.name.trim().length<2){toast("Имя должно содержать хотя бы 2 символа.","error");return;}game.createArtist(d);closeModal();render();toast("Артист создан. Добро пожаловать в индустрию!");});
  }
  function endDay(){
    if(!state().artist){setupArtist();return;}
    const summary=game.endDay();
    render();
    showModal(`<div class="eyebrow">DAY ${state().day-1} · DAILY REPORT</div><h2>День завершён.</h2><p>Вот как прошёл ваш день в музыкальной индустрии.</p><div class="catalog-summary" style="margin-top:18px"><div><b>${game.format(summary.streams)}</b><span>Прослушиваний</span></div><div><b>${game.money(summary.revenue)}</b><span>Доход</span></div><div><b>+${game.format(summary.fans)}</b><span>Новых фанатов</span></div></div><div class="modal-actions"><button class="primary-button" id="continueDay">Продолжить карьеру →</button></div>`);
    $("#continueDay").addEventListener("click",closeModal);
  }
  function exportSave(){
    const blob=new Blob([JSON.stringify(state(),null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");
    a.href=url;a.download="rap-empire-save.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast("Файл сохранения подготовлен.");
  }
  function importSave(file){
    if(!file)return;
    if(file.size>2*1024*1024){toast("Файл слишком большой.","error");return;}
    const reader=new FileReader();
    reader.onload=()=>{try{const obj=JSON.parse(reader.result);if(!game.importState(obj)){toast("Файл сохранения не подходит.","error");return;}render();toast("Сохранение восстановлено.");}catch(e){toast("Не удалось прочитать файл.","error");}};
    reader.readAsText(file);
  }
  $("#trackGenre").innerHTML=REData.genres.map(g=>`<option value="${g.name}">${g.name} — ${g.desc}</option>`).join("");
  document.addEventListener("click",e=>{
    const nav=e.target.closest("[data-page]");if(nav){go(nav.dataset.page);return;}
    const goBtn=e.target.closest("[data-go]");if(goBtn){go(goBtn.dataset.go);return;}
    const skill=e.target.closest("[data-skill]");if(skill){if(game.upgradeSkill(skill.dataset.skill)){render();toast("Навык улучшен.");}else toast("Недостаточно очков навыков.","error");}
    const post=e.target.closest("[data-post]");if(post){const r=game.postSocial(post.dataset.post,post.dataset.kind);if(r.ok){render();toast(`Охват ${game.format(r.reach)} · +${game.format(r.gained)} подписчиков`);}else toast(r.error,"error");}
    const buy=e.target.closest("[data-buy]");if(buy){const r=game.buyItem(buy.dataset.buy);if(r.ok){render();toast(`Покупка совершена: ${r.item.name}`);}else toast(r.error,"error");}
  });
  $("#releaseForm").addEventListener("submit",e=>{
    e.preventDefault();if(!state().artist){setupArtist();return;}
    const data={title:$("#trackName").value,genre:$("#trackGenre").value,type:$("#releaseType").value,production:$("#production").value,promo:$("#promo").value,mood:$("#trackMood").value,beat:$("#trackBeat").value,theme:$("#trackTheme").value,idea:$("#trackIdea").value};
    if(data.title.trim().length<2){toast("Название должно содержать хотя бы 2 символа.","error");return;}
    const result=game.release(data);
    if(!result.ok){toast(result.error,"error");return;}
    $("#trackName").value="";$("#trackIdea").value="";render();
    showModal(`<div class="eyebrow">RELEASE PUBLISHED</div><h2>Ваш релиз вышел!</h2><p>«${escapeHtml(result.item.title)}» теперь доступен слушателям. Результат: ${escapeHtml(result.item.mood)}, ${escapeHtml(result.item.beat)}, тема — ${escapeHtml(result.item.theme)}.</p><div class="catalog-summary" style="margin-top:18px"><div><b>${game.format(result.item.streams)}</b><span>Прослушиваний</span></div><div><b>+${game.format(result.item.newFans)}</b><span>Фанатов</span></div><div><b>${result.item.score}/100</b><span>Оценка релиза</span></div></div><div class="modal-actions"><button class="primary-button" id="releaseDone">Отлично →</button></div>`);
    $("#releaseDone").addEventListener("click",()=>{closeModal();go("catalog");});
  });
  $("#promo").addEventListener("input",e=>$("#promoValue").textContent=game.money(Number(e.target.value)));
  $("#modalClose").addEventListener("click",closeModal);$("#modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeModal();});
  $("#mobileMenu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
  $("#endDaySide").addEventListener("click",endDay);
  $("#saveButton").addEventListener("click",()=>toast(game.save()?"Игра сохранена в этом браузере.":"Не удалось сохранить игру.","success"));
  $("#backupButton").addEventListener("click",exportSave);
  $("#resetButton").addEventListener("click",()=>showModal(`<div class="eyebrow">RESET CAREER</div><h2>Начать заново?</h2><p>Текущий прогресс будет удалён из этого браузера. Если он вам нужен, сначала экспортируйте сохранение.</p><div class="modal-actions"><button class="secondary-button" id="cancelReset">Отмена</button><button class="primary-button" id="confirmReset">Сбросить игру</button></div>`));
  $("#modalContent").addEventListener("click",e=>{if(e.target.id==="cancelReset")closeModal();if(e.target.id==="confirmReset"){game.reset();closeModal();render();setupArtist();}});
  $("#soundButton").addEventListener("click",()=>{sound=!sound;$("#soundButton").style.background=sound?"#edf2ff":"#fff";toast("Звуковое сопровождение появится в следующей версии.");});
  $("#profileButton").addEventListener("click",()=>go("career"));$("#topAvatar").addEventListener("click",()=>go("career"));
  if(!state().artist){render();setupArtist();}else render();
})();