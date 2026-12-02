(function(){
  const KEY = "rapEmpireSave_v2";
  const freshState = () => ({
    version:2, created:true, artist:null, day:1, balance:850, xp:0, level:1, skillPoints:0,
    reputation:10, fans:0, totalStreams:0, releases:[], events:[], transactions:[],
    skills:{vocal:0,production:0,creativity:0,marketing:0,stage:0,business:0},
    cityFans:{"Амстердам":0,"Лондон":0,"Берлин":0,"Париж":0,"Нью-Йорк":0,"Лос-Анджелес":0,"Токио":0,"Сеул":0},
    genreFans:{}, genrePopularity:{}, social:{insta:0,tiktok:0,youtube:0,soundcloud:0,posts:0}, inventory:[], prestige:0, mediaHype:0, incomeTotal:0, expenseTotal:0, lastDaySummary:null
  });
  let state = load();
  function load(){
    try {
      const raw = localStorage.getItem(KEY) || localStorage.getItem("rapEmpireSave_v1");
      if(!raw) return freshState();
      const parsed = JSON.parse(raw);
      if(!parsed || ![1,2].includes(parsed.version) || typeof parsed.balance !== "number" || !Array.isArray(parsed.releases)) return freshState();
      const base=freshState();
      return Object.assign(base, parsed, {version:2, skills:Object.assign(base.skills,parsed.skills||{}), cityFans:Object.assign(base.cityFans,parsed.cityFans||{}), social:Object.assign(base.social,parsed.social||{}), genrePopularity:parsed.genrePopularity||{}, inventory:parsed.inventory||[]});
    } catch(e){ return freshState(); }
  }
  function save(){
    try { localStorage.setItem(KEY, JSON.stringify(state)); return true; }
    catch(e){ return false; }
  }
  function format(n){ return new Intl.NumberFormat("ru-RU").format(Math.floor(n||0)); }
  function money(n){ return "€" + format(n); }
  function addEvent(title,text,icon="✦"){
    state.events.unshift({title,text,icon,day:state.day,id:Date.now()+Math.random()});
    state.events=state.events.slice(0,40);
  }
  function transaction(title,amount,kind){
    state.transactions.unshift({title,amount,kind,day:state.day});
    state.transactions=state.transactions.slice(0,40);
    if(amount>=0) state.incomeTotal+=amount; else state.expenseTotal+=Math.abs(amount);
  }
  function addXP(amount,reason){
    state.xp+=amount;
    let levels=0;
    while(state.xp >= state.level*100){
      state.xp-=state.level*100; state.level++; state.skillPoints++; levels++;
    }
    if(levels) addEvent("Новый уровень!",`Вы достигли ${state.level}-го уровня. Получено очко навыка.`,`✦`);
    if(reason) addEvent("Получен опыт",`${reason}: +${amount} XP`,"↗");
  }
  function createArtist(data){
    state.artist={name:data.name.trim(),genre:data.genre,city:data.city,origin:data.origin,createdAt:Date.now()};
    REData.genres.forEach(g=>state.genrePopularity[g.name]=g.base);
    state.genreFans[data.genre]=0;
    addEvent("Карьера началась",`${state.artist.name} начинает путь независимого артиста в городе ${data.city}.`,"♫");
    transaction("Стартовый капитал",850,"income");
    save(); return true;
  }
  function skillCost(){return 1;}
  function upgradeSkill(id){
    if(!state.skills.hasOwnProperty(id) || state.skillPoints<skillCost() || state.skills[id]>=10) return false;
    state.skillPoints--; state.skills[id]++;
    addXP(10, "Развитие навыка");
    addEvent("Навык улучшен",`${id} получил новый уровень. Ваши возможности растут.`,"✧");
    save(); return true;
  }
  function release(data){
    const costs={basic:0,standard:120,premium:300};
    const cost=costs[data.production] + Number(data.promo||0);
    if(state.balance<cost) return {ok:false,error:"Недостаточно средств. Уменьшите бюджет или выберите более доступную студию."};
    const skill=state.skills;
    const quality=Math.min(100,Math.round(43 + skill.production*4 + (data.production==="standard"?13:data.production==="premium"?25:0) + Math.random()*12));
    const ideaLength=String(data.idea||"").trim().length;
    const originality=Math.min(100,Math.round(40 + skill.creativity*5 + Math.min(15,Math.floor(ideaLength/12)) + Math.random()*18));
    const promo=Math.min(100,Math.round(Number(data.promo||0)/3 + skill.marketing*4));
    const popularity=state.genrePopularity[data.genre]||60;
    const genreFit=Math.min(100,Math.round(35 + popularity*.55 + (data.genre===state.artist.genre?8:0) + Math.random()*12));
    const creativeBonus=(data.mood==="Атмосферное"&&["Cloud Rap","Lo-fi Hip-Hop","Alternative R&B"].includes(data.genre)?9:0)+(data.mood==="Агрессивное"&&["Drill","Rage","Phonk"].includes(data.genre)?9:0)+(data.beat==="808 / Bass"&&["Trap","Drill","Rage","Phonk"].includes(data.genre)?8:0)+(data.beat==="Lo-fi"&&["Lo-fi Hip-Hop","Boom Bap","Cloud Rap"].includes(data.genre)?8:0)+(data.theme==="Личная история"&&["Emo Rap","Cloud Rap","R&B"].includes(data.genre)?6:0)+(data.theme==="Ночная жизнь"&&["Jersey Club","UK Garage","Rage"].includes(data.genre)?6:0);
    const fame=Math.min(100,Math.round(state.reputation*.65 + skill.vocal*3));
    const score=Math.min(100,Math.round(quality*.30+originality*.18+promo*.15+fame*.12+genreFit*.18+creativeBonus));
    const type=data.type==="ep"?"EP":"Сингл";
    const multiplier=type==="EP"?1.65:1;
    const streams=Math.max(80,Math.round((score*score*1.05 + state.fans*1.35 + 100 + state.mediaHype*2)*(0.65+popularity/150)*multiplier*(.82+Math.random()*.36)));
    state.mediaHype=Math.max(0,state.mediaHype-10);
    const newFans=Math.max(3,Math.round(streams*(.012+skill.marketing*.0015)));
    const revenue=Math.max(1,Math.round(streams*.0035));
    const id=Date.now();
    const item={id,title:data.title.trim(),genre:data.genre,type,production:data.production,mood:data.mood||"Уверенное",beat:data.beat||"Мелодичный",theme:data.theme||"Личная история",idea:String(data.idea||"").trim(),cost,promo:Number(data.promo||0),quality,originality,promoScore:promo,genreFit,score,streams,newFans,revenue,day:state.day,palette:REData.palettes[state.releases.length%REData.palettes.length]};
    state.balance-=cost; transaction(`Производство: ${item.title}`,-cost,"expense");
    state.balance+=revenue; transaction(`Доход от релиза: ${item.title}`,revenue,"income");
    state.releases.unshift(item); state.totalStreams+=streams; state.fans+=newFans;
    state.reputation=Math.min(100,state.reputation+Math.max(1,Math.round(score/24)));
    state.cityFans[state.artist.city]=(state.cityFans[state.artist.city]||0)+newFans;
    state.genreFans[data.genre]=(state.genreFans[data.genre]||0)+newFans;
    addXP(35+Math.round(score*.55),"Выпуск музыкального релиза");
    addEvent("Новый релиз опубликован",`«${item.title}» вышел на площадки. Первые результаты: ${format(streams)} прослушиваний.`,"♫");
    save(); return {ok:true,item};
  }
  function postSocial(platform,kind){
    const p=REData.platforms.find(x=>x.id===platform); if(!p) return {ok:false,error:"Платформа не найдена."};
    const costs={story:0,teaser:45,clip:110,live:25}; const cost=costs[kind]??0;
    if(state.balance<cost)return {ok:false,error:"Не хватает средств на публикацию."};
    const base=({story:10,teaser:28,clip:48,live:20}[kind]||10);
    const reach=Math.max(5,Math.round((base+state.skills.marketing*5+state.reputation*.3+Math.random()*25)*p.base));
    const gained=Math.max(1,Math.round(reach*(.35+Math.random()*.35)));
    state.balance-=cost;if(cost)transaction(`Продвижение в ${p.name}`,-cost,"expense");
    state.social[platform]=(state.social[platform]||0)+gained;state.social.posts++;state.mediaHype=Math.min(250,state.mediaHype+reach*.7);
    state.fans+=Math.max(1,Math.round(gained*.22));state.reputation=Math.min(100,state.reputation+(kind==="clip"?1:0));
    addXP(8+Math.round(reach/5),"Активность в соцсетях");
    addEvent("Новая публикация",`${p.name}: ${kind==="clip"?"клип":kind==="teaser"?"тизер":kind==="live"?"эфир":"история"} собрал охват ${format(reach)} и +${format(gained)} подписчиков.`,"↗");save();return {ok:true,reach,gained};
  }
  function buyItem(id){
    const item=REData.shop.find(x=>x.id===id);if(!item)return {ok:false,error:"Предмет не найден."};
    if(state.inventory.some(x=>x.id===id))return {ok:false,error:"Эта покупка уже есть в вашей коллекции."};
    if(state.balance<item.price)return {ok:false,error:"Недостаточно средств."};
    state.balance-=item.price;transaction(`Покупка: ${item.name}`,-item.price,"expense");
    state.inventory.push({id:item.id,name:item.name,type:item.type,price:item.price,prestige:item.prestige});state.prestige+=item.prestige;
    addXP(Math.max(5,Math.round(item.prestige*.8)),"Новая покупка");addEvent("Покупка совершена",`${item.name} теперь принадлежит вашему артисту. Престиж +${item.prestige}.`,"◆");save();return {ok:true,item};
  }
  function getPopularity(){return REData.genres.map(g=>({name:g.name,popularity:state.genrePopularity[g.name]??g.base,desc:g.desc})).sort((a,b)=>b.popularity-a.popularity);}
  function endDay(){
    state.day++;
    REData.genres.forEach(g=>{const current=state.genrePopularity[g.name]??g.base;const drift=(g.base-current)*.08+(Math.random()-.5)*g.volatility*.38;state.genrePopularity[g.name]=Math.max(8,Math.min(100,Math.round(current+drift)));});
    let dailyStreams=0,dailyRevenue=0,dailyFans=0;
    state.releases.forEach((r,i)=>{
      const decay=Math.max(.08,1-(state.day-r.day)*.075);
      const daily=Math.round((r.streams*.025+state.fans*.09+state.mediaHype*.65)*(0.75+(state.genrePopularity[r.genre]||60)/180)*decay*(.8+Math.random()*.4));
      dailyStreams+=daily;
    });
    if(dailyStreams>0){
      dailyRevenue=Math.max(1,Math.round(dailyStreams*.002));
      dailyFans=Math.max(1,Math.round(dailyStreams*.0018));
      state.totalStreams+=dailyStreams; state.fans+=dailyFans; state.balance+=dailyRevenue;
      state.cityFans[state.artist.city]=(state.cityFans[state.artist.city]||0)+dailyFans;
      transaction("Ежедневные музыкальные доходы",dailyRevenue,"income");
    }
    let eventText="Проведите день с пользой: создайте релиз или улучшите навыки.";
    if(state.releases.length && Math.random()>.48){
      const r=state.releases[Math.floor(Math.random()*state.releases.length)];
      const bonus=Math.round(r.streams*(.08+Math.random()*.12));
      state.totalStreams+=bonus; state.fans+=Math.max(1,Math.round(bonus*.001));
      eventText=`Композиция «${r.title}» получила дополнительное внимание слушателей: +${format(bonus)} прослушиваний.`;
      addEvent("Волна интереса к треку",eventText,"↗");
    } else {
      const t=REData.eventTemplates[Math.floor(Math.random()*REData.eventTemplates.length)];
      addEvent(t.title,t.text,t.icon);
    }
    state.mediaHype=Math.max(0,Math.round(state.mediaHype*.58));
    const socialGrowth=Object.entries(state.social).filter(([k])=>k!=="posts").reduce((a,[,b])=>a+b,0);
    state.lastDaySummary={streams:dailyStreams,revenue:dailyRevenue,fans:dailyFans,socialGrowth};
    save();
    return state.lastDaySummary;
  }
  function reset(){state=freshState();save();}
  function importState(obj){
    if(!obj || ![1,2].includes(obj.version) || !obj.artist || typeof obj.balance!=="number" || !Array.isArray(obj.releases)) return false;
    try{const base=freshState();state=Object.assign(base,obj,{version:2});state.skills=Object.assign(base.skills,obj.skills||{});state.cityFans=Object.assign(base.cityFans,obj.cityFans||{});state.social=Object.assign(base.social,obj.social||{});state.inventory=obj.inventory||[];state.genrePopularity=obj.genrePopularity||{};save();return true;}catch(e){return false;}
  }
  window.REGame={get state(){return state;},format,money,save,createArtist,release,addXP,upgradeSkill,endDay,reset,importState,postSocial,buyItem,getPopularity};
})();