const SHOT="images/shot.jpg";
const PHOTO1="images/photo1.jpg";
const PHOTO2="images/photo2.jpg";
const LETTER_TEXT=`For you, my beautiful wife,

Hello asawa!!! do you remember this day? when you gave us your ig account, this is also the day i decided to download yung nangangalawang ko nang ig to follow you hehe.

-Jemubee`;
const PAGE2_TEXT=`Asawa, remember this?

I went looking for a photo of Sage just to attract you into becoming my couple dp.

Sulit yung paghahanap hehe.

-Jemubee`;
const sticker=(file,x,y,w,r)=>`<img class="item st" src="images/${file}" alt="" style="left:${x}px;top:${y}px;width:${w}px;transform:rotate(${r}deg)">`;
const cut=(file,x,y,w,r)=>`<img class="item" src="images/${file}" alt="" style="left:${x}px;top:${y}px;width:${w}px;transform:rotate(${r}deg);mix-blend-mode:multiply;pointer-events:none">`;
const VALO=[
 ['lauv-valo-first-game.png','your first game'],
 ['valo-on-cam.png','duo on cam'],
 ['Valo-with-wife-2026-08-26.png','valo with my wife'],
 ['top-fragger-lauv-2026-10-04 102301.png','top fragger lauv! ♡']];
const reel=()=>VALO.map(([f,c])=>`<div class="print" style="position:relative;width:170px;height:109px;padding:5px 5px 0;box-shadow:0 2px 5px rgba(0,0,0,.25)"><img src="images/${f}" alt="${c}" style="width:160px;height:88px"><p style="font-size:16px;line-height:16px;text-align:center">${c}</p></div>`).join('');
const washi=(cls,x,y,w,r)=>`<span class="tape ${cls}" style="left:${x}px;top:${y}px;width:${w}px;transform:rotate(${r}deg)"></span>`;
const PAGE3_TEXT=`VALO

Asawa, our game days are some of my favorite days.

Naalala ko, ininvite ko kayo non nila ate abs, even though deep inside, ikaw lang talaga yung gusto ko makalaro.

Wife, Playing valorant with you makes me really happy, kahit manalo or matalo, kahit na nagkakainitan tayo or nang-aasar lang ng kampi. Having you makes every game super much more enjoyable.

Siguro gusto ko lang sabihin na I dont just enjoy playing valorant. I enjoy valorant because im with you. And kung papapiliin ako makakalaro ko araw araw, i'd choose you every single day.


-Jemubee`;
const art=(f,x,y,w,r=0)=>`<img class="item v-art" src="images/${f}page3.png" alt="" style="left:${x}px;top:${y}px;width:${w}px;transform:rotate(${r}deg)">`;
const bar=(c,x,y,w,r)=>`<span class="vbar ${c}" style="left:${x}px;top:${y}px;width:${w}px;transform:rotate(${r}deg)"></span>`;
const gun=(f,h,r)=>`<img class="gun" src="images/${f}page3.png" alt="" style="--h:${h}deg;transform:rotate(${r}deg)">`;
const LEFT_PAGE3=`
  <div class="vbg"></div>
  ${bar('r',-30,262,190,-32)}${bar('t',370,478,200,-32)}
  ${art('valorant',16,234,92,-6)}${art('heart',408,232,100,10)}
  <div class="item fan">${gun('vandal',-40,-20)}${gun('phantom',125,0)}${gun('sheriff',-95,21)}</div>
  ${art('jett',4,502,180,-4)}${art('chamber',336,502,180,4)}${art('sage',166,494,196)}
  <p class="item v-tag" style="left:178px;top:654px">DUO QUEUE ♡</p>
  <div class="item fold" role="button" tabindex="0" aria-label="Open the folded message">
   <div class="pane p1"></div><div class="pane p2"></div><div class="pane p3"></div>
   <p class="fold-msg">${PAGE3_TEXT}</p>
   <div class="flap"><b>CLICK ME</b><span>a message for my duo ♡</span></div>
  </div>`;
const mc=(f,x,y)=>`<div class="item mine" style="left:${x}px;top:${y}px"><div class="print mc-print locked"><img src="images/${f}" alt="Our Minecraft memory"></div><button class="blk" style="left:0" aria-label="Mine block"></button><button class="blk" style="left:117px" aria-label="Mine block"></button></div>`;
const mcArt=(f,x,y,w)=>`<img class="item" src="images/${f}" alt="" style="left:${x}px;top:${y}px;width:${w}px;pointer-events:none">`;
const mcSet=a=>a.map((f,i)=>mc(f,20+(i%2)*246,170+(i>>1)*142)).join('');
const LEFT_PAGE4=`
  <div class="mcbg"></div><i class="cloud" style="left:40px;top:128px"></i><i class="cloud" style="left:390px;top:40px"></i>
  <p class="item sign" style="left:120px;top:54px;width:280px">OUR LITTLE WORLD ♡</p>
  ${mcSet(['minecraftpage4.png','minecraftpage4.2.png','minecraftpage4.3.png','4.4.png'])}
  <div class="ground"></div>
  ${mcArt('steve2page4.png',126,436,268)}`;
const PAGE5_TEXT=`Asawa,

Kahit anong laro pa yan, basta ikaw kasama ko, masaya na ako.

Tumakas man tayo sa 3008, umakyat ng bundok, o maglaro ng egg game natin.

Wala akong screenshot nung egg game, sayang, pero sobrang love ko yun.

Kasi hindi lang laro yung ine-enjoy ko, ikaw. Ikaw yung favorite player 2 ko.

-Jemubee`;
const rb=(f,x,y,w,h,r)=>`<div class="item print" style="left:${x}px;top:${y}px;width:${w+14}px;height:${h+14}px;padding:7px;transform:rotate(${r}deg)"><img src="images/${f}" alt="Us playing Roblox"></div>`;
const blox=(c,x,y,r)=>`<i class="blox" style="left:${x}px;top:${y}px;background:${c};transform:rotate(${r}deg)"></i>`;
const LEFT_PAGE5=`
  <div class="rbg green"></div>
  <div class="item chat" style="left:40px;top:34px;width:440px"><h3>Player 2 ♡</h3><p>${PAGE5_TEXT}</p></div>
  ${rb('purple-3008-2026-09-25 224911.png',34,508,200,108,-3)}
  ${rb('redroom-2026-09-25 224716.png',270,516,200,108,3)}
  <p class="item badge" style="left:110px;top:648px;width:300px">🏅 Badge earned: Best Duo</p>`;
const PAGE6_TEXT=`Now that we're nearing the end, I just want you to know how much I truly love you.

And also... hehehe

Next page will be funny up to the end. HEHEHEHE`;
const beat=(x,y,w,r)=>sticker('heart.png',x,y,w,r).replace('item st','item st beat');
const spark=(x,y,size,d)=>`<span class="item spark" style="left:${x}px;top:${y}px;font-size:${size}px;animation-delay:${d}s">✦</span>`;
const LEFT_PAGE6=`
  ${sticker('roses-hanging.png',-8,-6,110,-4)}${sticker('roses-hanging.png',414,-6,104,5)}
  <div class="item ticket" style="left:185px;top:56px;text-align:center;transform:rotate(-3deg)">ALMOST<br>THE END ♡</div>
  <svg class="item ecg" style="left:0;top:172px" width="520" height="120" viewBox="0 0 520 120" aria-hidden="true"><path pathLength="100" d="M0 60H70l14-20 18 55 22-80 18 60 12-15H360l14-20 18 55 22-80 18 60 12-15H520"/></svg>
  ${beat(182,160,156,-6)}${beat(96,126,48,14)}${beat(386,304,54,-12)}
  <p class="item scrib" style="left:0;width:520px;text-align:center;top:326px;font-size:30px">jas min di on mag lu yan cle mi no</p>
  ${sticker('couple.png',168,388,188,2)}
  ${sticker('rose.png',412,388,80,10)}
  ${sticker('bouquets.png',16,492,154,-10)}
  <div class="item stamp" style="left:390px;top:580px;transform:scale(.85) rotate(8deg)"><div>MADE<br>WITH<br>LOVE</div></div>
  ${washi('c',214,380,96,-4)}
  ${spark(70,240,30,0)}${spark(440,130,24,.5)}${spark(128,400,22,.9)}${spark(372,420,28,.3)}`;
const LEFT_PAGE2=`
  <div class="item" style="left:50px;top:90px;width:400px;height:500px;transform:rotate(-1.5deg)">
   <img src="images/paper.png" alt="" style="position:absolute;inset:0;width:100%;height:100%;mix-blend-mode:multiply">
   <p style="position:absolute;inset:80px 36px 50px 70px;overflow:hidden;white-space:pre-line;font-size:27px;line-height:1.3">${PAGE2_TEXT}</p>
   <span class="tape c" style="left:160px;top:-8px;width:96px;transform:rotate(-4deg)"></span></div>
  ${cut('flower.jpg',368,548,100,18)}
  ${sticker('roses-hanging.png',-6,-4,90,-5)}
  ${sticker('heart.png',60,600,54,-12)}
  ${sticker('heart.png',414,60,44,14)}`;
const PAGE7_TEXT=`Asawa, I have to be honest: your beauty is blinding. I needed sunglasses on day 1, and I'm still wearing them. 🕶️

Seriously though, I love you so much. Ikaw ang paborito kong tingnan, kahit nakakasilaw ka.

-Jemubee`;
const PAGE8_TEXT=`Salamat sa pagbabasa ng lahat ng pages na to, asawa.

Nakakasilaw ka man, hinding-hindi ako titigil tumingin. I love you, today and every day. ♡

-Jemubee`;
const sp=(f,x,y,w,h,r,c)=>`<div class="item print sp" style="left:${x}px;top:${y}px;width:${w+18}px;height:${h+48}px;transform:rotate(${r}deg)"><img src="images/${f}" alt="${c}" style="height:${h}px"><p>${c}</p></div>`;
const fs=(x,y,w,r)=>sticker('face7.png',x,y,w,r);
const LEFT_PAGE7=`<div class="sbg"></div><div class="faces"></div>
  <div class="item s-title"><small>A FIELD GUIDE TO</small>BEING BLINDED</div>
  ${sp('2.jpg',40,150,190,180,-4,'A: who turned on the sun??')}
  ${sp('6.jpg',276,160,200,112,4,'B: still hydrated, still blinded')}
  ${sp('framecutie2.jpg',280,336,190,170,-3,'C: cat ears = illegal cuteness')}
  ${sp('7.jpg',44,396,180,180,3,'D: "trying" = already the best')}
  ${fs(412,562,96,8)}${fs(244,592,66,-12)}${fs(198,128,62,-12)}${fs(452,136,58,12)}
  <p class="item scrib" style="left:28px;top:626px;width:200px;transform:rotate(-3deg)">(the blinding never stops)</p>
  ${spark(246,130,26,0)}${spark(236,360,24,.6)}${spark(490,520,22,.3)}`;
const LEFT_PAGE8=`<div class="sbg"></div><div class="faces"></div>
  <div class="item s-title"><small>BONUS:</small>ORIGIN STORY</div>
  ${sp('1.jpg',40,150,210,280,-3,'the main character ✓')}
  ${sp('3.jpg',284,150,190,190,3,'level 1 cute: already blinding at age 2')}
  ${sp('4.jpg',280,404,190,130,-2,'plot twist: it was always this bad')}
  ${sticker('cutie2.png',56,490,120,2)}
  <p class="item scrib" style="left:182px;top:560px;width:90px;transform:rotate(-6deg)">same energy, honestly →</p>
  ${fs(414,552,96,-8)}${fs(226,448,64,10)}${spark(260,520,26,.2)}${spark(20,448,22,.8)}`;
const PAGES=[
 ()=>`
  <div class="title"><small>Chapter 1:</small><b>Our Story</b></div>
  <p class="sub">where it all began…</p>
  <div class="item print" style="left:44px;top:196px;width:206px;height:446px;transform:rotate(-2.2deg)">
   <img src="${SHOT}" alt="Screenshot of the voice chat room where it started">
   <span class="tape" style="left:-30px;top:-8px;transform:rotate(-38deg)"></span>
   <span class="tape b" style="right:-34px;bottom:14px;transform:rotate(-38deg)"></span>
  </div>
  <p class="item cap" style="left:276px;top:196px;width:200px;transform:rotate(1.5deg)">The start of my favorite adventure. I'm so glad I found you.</p>
  <ul class="item note" style="left:262px;top:286px;width:230px;font-size:21px;transform:rotate(-1.8deg)">
   <li>Room P111367</li><li>Mic on, chat moving</li><li>Nobody planned the rest</li></ul>
  <div class="item env" style="left:282px;top:478px;transform:rotate(2deg)"><i>For you, my beautiful wife</i><u></u></div>
  <div class="item ticket" style="left:310px;top:612px;transform:rotate(-3deg)">ADMIT ONE<br>PAGE 02 &rarr;<br>TURN TO CONTINUE</div>
  <span class="heart" style="left:260px;top:540px"></span>
  <span class="tape c" style="left:384px;top:276px;width:70px;transform:rotate(4deg)"></span>
  ${sticker('youre-mine.png',346,26,150,-7)}
  ${sticker('heart.png',430,116,58,10)}
  <span class="pn">01</span>`,
 ()=>`
  <div class="title"><small>Chapter 2:</small><b>Small Things</b></div>
  <p class="sub">the ones we keep</p>
  <div class="item print" style="left:40px;top:192px;width:200px;height:433px;transform:rotate(-2deg)">
   <img src="${PHOTO1}" alt="Voice room screenshot 1">
   <span class="tape" style="left:52px;top:-14px;transform:rotate(-3deg)"></span></div>
  <div class="item print" style="left:268px;top:196px;width:200px;height:433px;transform:rotate(2deg)">
   <img src="${PHOTO2}" alt="Voice room screenshot 2">
   <span class="tape b" style="left:52px;top:-14px;transform:rotate(4deg)"></span></div>
  ${cut('bouquet.jpg',392,536,116,8)}
  ${cut('flower.jpg',300,132,62,18)}
  ${sticker('roses-hanging.png',424,-4,96,5)}
  ${sticker('roses-hanging.png',-10,-4,56,-6)}
  ${sticker('heart.png',262,146,40,-10)}
  ${sticker('heart.png',234,400,40,12)}
  <span class="pn">02</span>`,
 ()=>`
  <div class="vbg"></div>
  ${bar('r',-40,78,150,-32)}${bar('t',420,108,140,-32)}
  <div class="item v-title"><small>CHAPTER 3</small>GAME ON</div>
  <p class="item v-sub">pull the tab to see our games ♡</p>
  <div class="item" style="left:66px;top:150px;width:420px;height:100px;background:#8f2733;clip-path:polygon(0 0,100% 0,100% 72%,94% 100%,0 100%)"></div>
  <div class="item" style="left:171px;top:240px;width:210px;height:458px;overflow:hidden">
   <div class="reel" style="width:170px;margin:0 20px;transform:translateY(-436px);transition:transform 1.4s cubic-bezier(.35,.8,.3,1)">${reel()}
    <button class="pull" style="display:block;margin:0 auto;width:90px;height:22px;border:0;border-radius:0 0 8px 8px;background:#ff4655;font:700 18px var(--game);color:#fff;cursor:pointer">pull ↓</button></div></div>
  <div class="item" style="left:168px;top:150px;width:216px;height:94px;background:#ff4655;box-shadow:0 6px 8px -3px rgba(0,0,0,.5)"></div>
  <button class="item pull v-btn">PULL HERE FOR<br>GOOD TIMES ♡</button>
  <p class="item v-tag" style="left:400px;top:190px;transform:rotate(4deg)">OUR LITTLE<br>GAMES</p>
  <p class="item v-note" style="left:392px;top:266px">← open me! ♡</p>
  <p class="item v-note" style="left:100px;top:262px">pull<br>down ↓</p>
  ${art('sagewall',14,296,160,-5)}${art('jett',374,306,150,6)}
  ${art('chamber',14,462,156,4)}${art('sage',372,462,156,-4)}
  <p class="item v-tag" style="left:48px;top:626px;transform:rotate(-6deg)">GG WP</p>
  <p class="item v-tag" style="left:402px;top:626px;transform:rotate(6deg)">CLUTCH ♡</p>
  <span class="pn">03</span>`,
 ()=>`
  <div class="mcbg"></div><i class="cloud" style="left:24px;top:130px"></i><i class="cloud" style="left:420px;top:36px"></i>
  <div class="item mc-title"><small>Chapter 4:</small>Our World</div>
  <p class="item sign m-hint" style="left:60px;top:118px;width:400px">grab the pickaxe first ♡</p>
  ${mcSet(['minecraftpage4.5.png','minecraftpage4.6.png','minecraftpage4.7.png','minecraftpage4.8.png'])}
  <div class="ground"></div>
  <button class="item slotbtn" style="left:204px;top:486px" aria-label="Grab the pickaxe"><img src="images/pickaxepage4.png" alt=""></button>
  <p class="item sign" style="left:352px;top:510px;width:146px">memories<br><b class="m-count">0 / 8</b></p>
  ${mcArt('stevepage4.png',8,452,190)}
  <span class="pn">04</span>`,
 ()=>`
  <div class="rbg"></div>
  <div class="item rb-title"><small>Chapter 5:</small>Player 2</div>
  <p class="item rb-sub">any game, basta ikaw kasama ♡</p>
  ${rb('mount-everest.png',34,168,180,176,-3)}
  ${rb('looking-far-away-2026-12-13 114212.png',250,172,226,170,3)}
  ${rb('muscle-girl.png',30,376,220,176,2)}
  ${rb('dizzle-bibble-2026-12-03 144618.png',280,382,200,129,-3)}
  <div class="item print egg-card" style="left:306px;top:532px;transform:rotate(3deg)"><div class="egg"></div><b>the egg game</b><span>no screenshot, but I love it ♡</span></div>
  ${blox('#e5484d',52,596,-10)}${blox('#ffd23f',108,616,8)}${blox('#35b866',164,592,-4)}
  ${sticker('heart.png',236,560,44,-12)}
  <span class="pn">05</span>`,
 ()=>`
  <div class="item" style="left:40px;top:34px;width:440px;height:470px;transform:rotate(-1.2deg)">
   <img src="images/paper.png" alt="" style="position:absolute;inset:0;width:100%;height:100%;mix-blend-mode:multiply">
   <p style="position:absolute;inset:82px 30px 36px 70px;white-space:pre-line;font-size:30px;line-height:1.3">${PAGE6_TEXT}</p>
   ${washi('c',172,-8,96,-3)}</div>
  <div class="item ready">ARE YOU<br>READY??!!!!!</div>
  ${sticker('roses-hanging.png',-10,-6,72,-5)}${sticker('roses-hanging.png',450,-6,76,6)}
  ${dz(52,600,-12)}${dz(468,606,12)}
  ${beat(30,512,58,-14)}${beat(432,514,52,14)}
  ${washi('',212,492,100,3)}
  ${spark(96,640,28,.2)}${spark(402,646,24,.7)}${spark(488,300,22,.4)}${spark(14,330,26,1)}
  <span class="pn">06</span>`,
 ()=>`
  <div class="sbg"></div><div class="faces"></div><div class="item rays" style="left:66px;top:22px"></div>
  <div class="title"><small>Chapter 7:</small><b>Too Bright</b></div>
  <p class="sub" style="color:#c0392b">⚠ warning: beauty overload</p>
  <div class="item print sframe" style="left:168px;top:176px;width:316px;height:212px;transform:rotate(2deg)"><img src="images/5.jpg" alt="Her, framed in gold"></div>
  <p class="item sb" style="left:14px;top:188px">AAAH!!<br>MY EYES!! 😵</p>
  ${sticker('cutie.png',4,236,176,-3)}
  <div class="item note" style="left:30px;top:424px;width:462px;font-size:21px;line-height:1.15;transform:rotate(-1deg)"><p style="white-space:pre-line">${PAGE7_TEXT}</p></div>
  <div class="item rays" style="left:352px;top:-34px;width:220px;height:220px"></div>${fs(412,26,100,6)}${fs(436,558,84,10)}${spark(28,150,26,0)}${spark(486,402,22,.5)}${spark(150,398,24,.9)}
  <span class="pn">07</span>`,
 ()=>`
  <div class="sbg"></div><div class="faces"></div>
  <div class="item s-title"><small>~ the end ~</small>I LOVE YOU</div>
  <p class="item scrib" style="left:0;width:520px;text-align:center;top:128px;font-size:30px;color:#c0392b">and I'd choose you again. every time. ♡</p>
  ${sticker('couple.png',160,184,200,2)}
  <div class="item note" style="left:40px;top:410px;width:440px;font-size:23px;line-height:1.15;transform:rotate(1deg)"><p style="white-space:pre-line">${PAGE8_TEXT}</p></div>
  <div class="item ticket" style="left:40px;top:196px;transform:rotate(-4deg)">ADMIT ONE<br>BEST SEAT IN<br>MY HEART</div>
  <div class="item stamp" style="left:394px;top:200px;transform:rotate(7deg)"><div>100%<br>WOULD<br>LOVE<br>AGAIN</div></div>
  ${fs(40,312,92,-10)}${fs(396,318,92,10)}${sticker('roses-hanging.png',-8,16,90,-4)}${sticker('roses-hanging.png',440,16,84,5)}
  ${spark(130,170,26,0)}${spark(376,380,24,.5)}${spark(30,620,26,.9)}${spark(470,630,22,.3)}
  <span class="pn">08</span>`
];
const dz=(x,y,r)=>`<div class="daisy" style="left:${x}px;top:${y}px;transform:rotate(${r}deg)"><s></s><em></em>${[0,45,90,135,180,225,270,315].map(a=>`<i style="transform:rotate(${a}deg) translateY(-20px)"></i>`).join('')}<b></b></div>`;
const BACKS=[()=>`
  <span class="tape" style="left:-24px;top:40px;transform:rotate(-42deg)"></span>
  <ul class="item note rule" style="left:46px;top:60px;width:262px;transform:rotate(-1.4deg)"><p style="font-size:25px;line-height:1.1">Reasons I'd pick you again, in no particular order:</p><li></li><li></li><li></li></ul>
  <div class="item print strip" style="left:352px;top:96px;transform:rotate(2.5deg)"><div class="slot">booth 1</div><div class="slot">booth 2</div><div class="slot">booth 3</div><span class="tape c" style="left:10px;top:-12px;width:70px;transform:rotate(-5deg)"></span></div>
  ${dz(128,470,-8)}${dz(204,520,12)}
  <div class="item stamp" style="left:350px;top:500px;transform:rotate(5deg)"><div>POSTED<br>WITH<br>LOVE<br>2026</div></div>
  <p class="item scrib" style="left:60px;top:330px;transform:rotate(-2deg);width:240px">(the list is longer than this page)</p>`,
 ()=>`
  <div class="item print" style="left:60px;top:70px;width:250px;height:290px;transform:rotate(-2.5deg)"><div class="slot" style="width:100%;height:100%">polaroid<br>your photo here</div><span class="tape b" style="left:70px;top:-14px;transform:rotate(3deg)"></span></div>
  <p class="item cap" style="left:340px;top:110px;width:150px;transform:rotate(2deg)">you, mid-laugh. every time.</p>
  <div class="item compass" style="left:380px;top:250px;transform:rotate(12deg)">N</div>
  <div class="item ticket" style="left:70px;top:410px;transform:rotate(2deg)">ROW 4 / SEAT 12<br>THE ONE WE<br>TALKED ABOUT</div>
  <span class="heart" style="left:300px;top:430px"></span><span class="heart" style="left:330px;top:470px;transform:rotate(-45deg) scale(.7)"></span>
  <ul class="item note rule" style="left:230px;top:520px;width:250px;transform:rotate(-1.5deg)"><p style="font-size:24px">Added later, in pen:</p><li></li><li></li></ul>
  ${dz(120,520,6)}`];
const N=PAGES.length,leaves=document.getElementById('leaves'),book=document.getElementById('book');
let cur=0;
PAGES.forEach((p,i)=>{const l=document.createElement('div');l.className='leaf';
 l.innerHTML=`<div class="face front">${p()}</div><div class="face back">${[LEFT_PAGE2,LEFT_PAGE3,LEFT_PAGE4,LEFT_PAGE5,LEFT_PAGE6,LEFT_PAGE7,LEFT_PAGE8][i]||''}<span class="pn">${String(i+1).padStart(2,'0')}</span></div>`;
 l.style.zIndex=N-i;l.onclick=()=>go(l.classList.contains('flipped')?-1:1);leaves.appendChild(l)});
const rg=document.getElementById('rings');for(let y=26;y<690;y+=40){const r=document.createElement('i');r.className='ring';r.style.top=y+'px';rg.appendChild(r)}
const all=()=>[...leaves.children];
const flipSound=document.createElement('audio');flipSound.preload='auto';
['mp3','wav','ogg','m4a'].forEach(x=>{const o=document.createElement('source');o.src='sounds/pageflip.'+x;flipSound.appendChild(o)});
function playFlip(){try{flipSound.currentTime=0}catch(e){}flipSound.play().catch(()=>{})}
let sent=false;
const env=document.querySelector('.env'),letter=document.createElement('div');
letter.className='item letter';
letter.innerHTML=`<span class="tape c" style="left:130px;top:-14px;width:80px;transform:rotate(-3deg)"></span><p>${LETTER_TEXT}</p><span class="heart seal"></span>`;
book.appendChild(letter);
[['roses-hanging','left:-5px;top:-3px;width:110px;transform:rotate(-4deg)'],['couple','left:252px;top:372px;width:232px;transform:rotate(3deg)'],['rose','left:34px;top:470px;width:84px;transform:rotate(-12deg)']].forEach(([n,st])=>{
 const i=document.createElement('img');i.src='images/'+n+'.png';i.alt='';i.className='item st front';i.style.cssText=st;book.appendChild(i)});
function setSent(v){sent=v;env.classList.toggle('sent',v);letter.classList.toggle('show',v)}
env.addEventListener('click',e=>{e.stopPropagation();if(cur!==0||sent)return;setSent(true)});
letter.addEventListener('click',()=>{if(sent)setSent(false)});
function go(d){const n=cur+d;if(viewing||n<0||n>N-1)return;cur=n;if(sent)setSent(false);fold.classList.remove('open');playFlip();draw()}
function draw(){book.classList.toggle('turned',cur>0);all().forEach((l,i)=>{const f=i<cur;l.classList.toggle('flipped',f);
 setTimeout(()=>{l.style.zIndex=f?i+1:N-i},450)});
 document.getElementById('prev').disabled=cur===0;document.getElementById('next').disabled=cur===N-1;
 document.getElementById('count').textContent=`page ${cur+1} / ${N}`;fit()}
let camS=1,viewing=null;
function fit(){
 const two=innerWidth>=(innerHeight-60)*1.2;
 camS=Math.min(innerWidth/(two?1120:580),(innerHeight-60)/760,1.25);
 book.style.transform=`translateX(${two?0:-260*camS}px) scale(${camS})`}

function openPhoto(el){
 const r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,
  w=el.offsetWidth,h=el.offsetHeight,
  tilt=(el.style.transform.match(/rotate\(([-\d.]+)deg/)||[0,0])[1],
  hover=parseFloat(getComputedStyle(el).scale)||1,
  k=Math.min(innerWidth*.92/w,innerHeight*.9/h),
  home=`translate(0px,0px) scale(${camS}) rotate(${tilt}deg)`;
 const shade=document.createElement('div');shade.className='shade';
 const copy=el.cloneNode(true);copy.classList.add('lifted');
 Object.assign(copy.style,{left:cx-w/2+'px',top:cy-h/2+'px',width:w+'px',height:h+'px',
  transform:`translate(0px,0px) scale(${camS*hover}) rotate(${tilt}deg)`});
 document.body.append(shade,copy);
 el.style.visibility='hidden';
 copy.offsetWidth;
 copy.style.transform=`translate(${innerWidth/2-cx}px,${innerHeight/2-cy}px) scale(${k}) rotate(0deg)`;
 shade.classList.add('on');
 viewing={el,copy,shade,home};
 shade.onclick=closePhoto}

function closePhoto(){
 const v=viewing;if(!v||v.closing)return;v.closing=true;
 v.copy.style.transform=v.home;v.shade.classList.remove('on');
 setTimeout(()=>{v.el.style.visibility='';v.copy.remove();v.shade.remove();viewing=null},550)}

const fold=document.querySelector('.fold'),msg=fold.querySelector('.fold-msg');
fold.addEventListener('click',e=>{e.stopPropagation();fold.classList.toggle('open')});
fold.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fold.classList.toggle('open')}});
document.fonts.ready.then(()=>{let z=26;msg.style.fontSize=z+'px';while(msg.scrollHeight>msg.clientHeight&&z>15)msg.style.fontSize=--z+'px'});

let pulled=false;
document.querySelectorAll('.pull').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();pulled=!pulled;
 document.querySelector('.reel').style.transform=`translateY(${pulled?0:-436}px)`}));
document.querySelectorAll('.print').forEach(p=>p.addEventListener('click',e=>{e.stopPropagation();openPhoto(p)}));
let pick=false,found=0;
const hint=document.querySelector('.m-hint'),slot=document.querySelector('.slotbtn');
slot.addEventListener('click',e=>{e.stopPropagation();pick=!pick;slot.classList.toggle('on',pick);
 hint.textContent=pick?'now tap the blocks! (2 hits each)':'grab the pickaxe first ♡'});
function swing(b){const r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
 const add=(el,cls,top,frames,ms)=>{el.className=cls;el.style.left=x+'px';el.style.top=top+'px';document.body.append(el);el.animate(frames,ms).onfinish=()=>el.remove()};
 const i=new Image();i.src='images/pickaxepage4.png';add(i,'swing',y-60,[{rotate:'35deg'},{rotate:'-40deg'}],220);
 for(let k=0;k<7;k++)add(document.createElement('i'),'bit',y,[{translate:'0 0'},{translate:`${Math.random()*130-65}px ${Math.random()*110-35}px`,opacity:0}],450)}
document.querySelectorAll('.mine').forEach(m=>m.addEventListener('click',e=>{e.stopPropagation();
 const b=e.target.closest('.blk');if(!b)return;
 if(!pick){hint.textContent='get the pickaxe first!';slot.animate([{translate:'0'},{translate:'-9px'},{translate:'9px'},{translate:'0'}],300);return}
 swing(b);
 if(!b.classList.contains('cracked')){b.classList.add('cracked');return}
 b.classList.add('broken');
 if(m.querySelectorAll('.broken').length<2)return;
 m.querySelector('.print').classList.remove('locked');
 document.querySelector('.m-count').textContent=`${++found} / 8`;
 if(found===8)hint.textContent='all found ♡ tap a photo!'}));

addEventListener('keydown',e=>{if(e.key==='Escape')closePhoto()});
addEventListener('resize',closePhoto);

document.getElementById('next').onclick=()=>go(1);document.getElementById('prev').onclick=()=>go(-1);
addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
addEventListener('resize',fit);
let tx=null;addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
addEventListener('touchend',e=>{if(tx===null)return;const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)go(d<0?1:-1);tx=null});
draw();
