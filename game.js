{
    const WORDS =
    "cat dog sun moon star fire rock tree fish bird jump run fast blue red king ship code game play word type wave lava ice snow rain wind cloud storm laser rocket planet comet alien robot pixel ninja tiger dragon castle shield sword magic power energy blast orbit galaxy meteor turbo zebra pizza candy music dance happy lucky jungle river ocean island monkey banana cookie hammer ladder pencil window garden yellow purple orange silver golden thunder volcano penguin dolphin captain monster rainbow".split(
      " ",
    );

    const cv = document.getElementById("c"),
    ctx = cv.getContext("2d"),
    kb = document.getElementById("kb");

    const $ = (id) => document.getElementById(id);

    let w = 0,

    H = 0,
    dpr = 1;

    const bgImg = new Image();
    bgImg.src = "images/bg.jpg";
    
    // Baller dude bro leans towards the word your typing at from

    const baller = new Image();
    baller.src = "images/baller.png";
    const BALL = [0.18, 0.11];
    let tilt = 0

    face = 1;
    const ballerH = () => Math.min(120, H * 0.18);
    function aimPoint() {
        if (boss) return [boss.x, boss.y];
        if (target) return [target.x + target.w / 2, target.y];
        return null;

    }
}

function tip() {
    const p = aimPoint();
    let f = face;
    if (p && Math.abs(p[0] - W / 2) > 20) f = p[0] < W / 2 ? -1 : 1;
    const bh = ballerH(),
      bw = (bh * (baller.width || 312)) / (baller.height || 400);
    const lx = (-bw / 2 + BALL[0] * bw) * f,
      ly = -bh + BALL[1] * bh;
    return {
      x: W / 2 + lx * Math.cos(tilt) - ly * Math.sin(tilt),
      y: H - 6 + lx * Math.sin(tilt) + ly * Math.cos(tilt),
    };
  }


  function resize() {
    dpr = window.devicePixelRatio || 1;
    w= cv.clientWidth;
    H= cv.clientHeight;
    cv.width = W * dpr;
    cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  }

  const ro = new ResizeObserver(resize);
  ro.observe(cv);

  // ------ SOUNDS BABY ------

  const AC = window.AudioContext || window.webkitAudioContext;
  const ac = AC ? new AC() : null,
  buf = {};
  const SHOTS = [

    [0.17, 1.18],

    [1.35, 1.2],

    [2.55, 1.0],

    [3.55, 0.8],

    [4.36, 1.09],

    [5.45, 1.2],

  ];

  let shotVoice = null,

  shotN = 0;

  async function load(name) {
    if (!ac) return;
    try {
        const r = await fetch ("sounds/" + name + ".mp3");
        buf[name] = await ac.decodeAudioData(await r.arrayBuffer());

    } catch (e) {}

  }

  ["blaster", "explosion", "damage", "budots", "relapse"].forEach(load);
  function play(name, vol, offset = 0, dur) {
    if (!ac || !buf[name]) return null;

    const s = ac.createBufferSource(),

    g = ac.createGain();
    s.buffer = buf[name];
    
    g.gain.value = vol;

    s.connect(g).connect(ac.destination);

    dur === undefined ? s.start(0, offset) : s.start(0, offset, dur);
    return {s, g};

  }

  function blasterSound() {
    if (shotVoice) {
        try {

            shotVoice.g.gain.settargetAtTime(0, ac.currentTime, 0.03);

            shotVoice.s.stop(ac.currentTime + 0.15);

        }catch (e) {}

    }

    const [o, d] = SHOTS[shotN++ % SHOTS.length];
    shotVoice = play("blaster", 0.45, o, d);

  }

  let words = []
  shots = []
  bits = []
  score = 0,
  hp = 100,
  level = 1,
  target = null,
  typed = ""
  spawnT = 0,
  running = false,
  last = 0,
  shake = 0,
  flast = 0;

  const GROUND = () => H - 70;


  // --------------- POWER UPSS ----------------------------

  const PU = {
    heal: { col: "#4dff88", tag: "+30 HP"},

    slow: { col: "#7db8ff", tag: "SLOW TIME"},

    bomb: { col: "#ffd23f", tag: " CLEAR ALL"},

    shield: { col: "#c08cff", tag: "SHIELD"},

  };

  let slowT = 0,
  shields = 0;

  function usePU(k) {
    if (k === "heal") {
        hp = Math.min(100, hp + 30);       //HEAL FUNCTION
        msg = " +30 HP!";
    }
if (k === "slow") {
    slowT = 8;
    msg = "SLOW TIME!"; // SLOW FUNCTION


}
if (k === "shield") {
    shields = 3;
    msg = "SHIELD UP!";  // SHIELD FUNCTION

}
if (k === "bomb") {
    for (const w of words) {
        if (w === target) continue;
        boom(w.x + w.w / 2, w.y, "#ffd23f", 20); // KABOOM
        score += w.text.length * 10;
    }
    words = words.filter((w) => w === target);

    shake = 0.4;

    flash = 0;

    msg = "KABOOM!";

    setTimerout(() => play("explosion", 0.9), 120);

}
msgT = 1.6;
 hud();
  }

  // ------------- SHIELD TAKING THE HIT LIKE A CHAD -------------

  function hit(n, x) {
    if (shields > 0) {
        shields--;
        boom(x, GROUND() - 30, "#c08cff", 24);
        play("explosion", 0.4);

        return;

    }
     hurt(n, x);
  }

  function spawn() {
    const pool = WORDS.filter((w) => w.length <= 3 + level * 2);
    let t,
    pu = null;

   
  if (score >= 50 && Math.random() < 0.3 && words.filter((w) => w.pu).length < 2) {
      const ks = Object.keys(PU).filter((k) => !words.some((w) => w.text[0] === k[0]));
      if (ks.length) {
        pu = ks[(Math.random() * ks.length) | 0];
        t = pu;
      }
    }
}
    

function spawn() {
    const pool = WORDS.filter((w) => w.length <= 3 + level * 2);
    let t,
      pu = null;
    if (score >= 50 && Math.random() < 0.3 && words.filter((w) => w.pu).length < 2) {
      const ks = Object.keys(PU).filter((k) => !words.some((w) => w.text[0] === k[0]));
      if (ks.length) {
        pu = ks[(Math.random() * ks.length) | 0];
        t = pu;
      }
    }
}


if (!t)
    for (let i = 0; i < 10; i++) {

t = pool[(Math.random() * pool.length) | 0];
if (!words.some((w) => w.text[0] === t[0])) break;
    }

    ctx.font = 'bold 20px "Space Grotesk",sans-serif';
    const tw = ctx.measureText(t).width + 24;
    words.push( {

        text: t,
        pu,
        x: 12 + Math.random() * Math.max(1, W - tw - 24),

        y: -20,

        w: tw,

        v: ( 28 + level * 7) * (0.8 + Math.random() * 0.4) * (pu ? 0.75 : 1)

    });

// ------ BOSS --------------------


const ok = (c) => /[a-z]/i.test(c);
const bossImg = new Image();
bossImg.src = "images/boss.png";
const dinoImg = new Image();

dinoImg.src = "images/dino.png";

// SCORES THAT SPAWNS THE OVERLORDSSS

const BOSSES = [
    {

        at: 1000,

        name: "BOSS",
        sent: "Beneath the neon stars where young makers dream in code, Hackclub is the goat",
        draw: drawBoss1,
    },

    {
        at: 2000,
        name: " DJ BUDOTS BOT",

        sent: "When the budots beats drops on a hot Davao night, every street turns into a dance floor",
        draw: drawBoss2,
        music: "budots",

    },

    {
        at: 3000,
        name: "AVOIDANT DINO",
        sent: "She loved me most from afar away, and every time I came closer, she drifted out like the tide.",

        draw: (t) => drawImgBoss(dinoImg, t),

        music: "relapse",
        drift: true,
        proj: "heart",

    },

];

let bossN = 0,
SENT = "",
BOSS_HP = 1,
music = null;

function playMusic(name) {
    stopMusic();
    music = play(name, 0.55);

    if (music) music.s.loop = true;
}

function stopMusic() {
    if (music) {
      try {
        music.s.stop();
      } catch (e) {}
      music = null;
    }
  }

  const bossH = () => Math.min(280, H * 0.4);
  let mode = "normal",
  boss = null,

  fire = [],
  msg = "",
  msgT = 0,
  idx = 0;

  function skipPunct() {
    while (idx < SENT.length && !ok(SENT[idx])) idx++;

  }

  function esc(s) {

    return s.replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  }

  function bosstext() {
    const n = SENT[idx] || "";

    $("bosstext").innerHTML =
    '<span class="d">' +

    esc(SENT.slice(0, idx)) +
    '</span><span class="r">' +
    esc(SENT.slice(idx + 1)) +
    "</span>";

  }

  function startBoss() {
    mode = "intro";
    target = null;

    typed = "";

    for (const w of words) boom(w.x + w.w / 2, w.y, "#ffd23f", 14);
    if (words.length) play("explosion", 0.7);

    words = [];
    fire = [];

    const B = BOSSES[bossN];

    SENT = B.sent;

    BOSS_HP = [...SENT].filter(ok).length;

    idx = 0;

    skipPunct();

    boss = {x: W / 2, y: -200, hp: BOSS_HP, fireT: 4, hit: 0, def: B};
    if (B.music) playMusic(B.music);

    msg = "WARNING:" + B.name + "INCOMING";

    msgT = 2.5;

    hud();

  }

  function bossKey(ch) {

    if (mode !== "boss") return;
    if (!ok(ch)) return;
    if (ch.toLowerCase() === SENT[idx]. toLowerCase()) {

        idx++;

        skipPunct();

        boss.hp--;

        boss.hit = 1.12;

        shots.push({...tip(), tx: boss.x + (Math.random() - 0.5) * 60, ty: boss.y, life: 0.12});


        blasterSound();

        boom(boss.x + (Math.random() - 0.5) * 60, boss.y, "#3ff0ff", 5);

        if ( idx >= SENT.length) winBoss();

        else bosstext();

    } else flash = 0.2;

  }

  function winBoss() {

    mode = "normal";
    bossN++;
    fire = [];

    stopMusic();

    play("explosion", 1);

    setTimeout(() => play("explosion", 0.8), 250);

    for(let i = 0; i < 5; i++)

        boom(
  boss.x + (Math.random() - 0.5) * 200,
  boss.y + (Math.random() - 0.5) * 60,
  i % 2 ? "#ff3d7f" : "#ffd23f",
  40,
);

        shake = 0.6;
        boss = null;
        score += 500;
        level = 1 + Math.floor(score / 300);

        spawnT = 2.5;


        $("bossline").hidden = true;

        msg = "BOSS DEFEAYED! +500";

        msgT = 2.5;

        hud();

  }

  function hurt(n, x) {

    hp = Math.max(0, hp - n);
    shake - 0.35;

    play("damage", 0.9);

    boom(x, GROUND(), "#ff3d7f", 30);

    hud();

    if (hp <= 0 && running) {

        running = false;

        stopMusic();

        $("bossline").hidden = true;

        $("final").textContent = "your scored" + score + "points and reached level" + level + ".";

        $("over").hidden = false;

        $("again").focus();

    }
    }

    function start() {

        words = [];

        shots = [];

        bits = [];

        score = 0;

        hp = 100;

        level = 1;

        target = null;

        typed = "";

        spawnT = 0;

        mode = "normal";

        boss = null;

        bossN = 0;

        stopMusic();

        slowT = 0;

        shields = 0;

        fire = [];

        msgT = 0;

        $("bossline").hidden = true;

        $("start").hidden = true;

        $("over").hidden = true;

        running = true;


        hud();

        kb.focus();

        if (ac && ac.state !== "running") ac.resume().catch(() => {});

    

    }

    function hud() {

      $("score").textContent = score;

      $("level").textContent = level;

      $("hp").textContent = hp;

      $("hpbar").style.width = hp + "%";

      $("typed").textContent = typed;

    }

    function boom(x, y, col, n) {

      for (let i = 0; i < n; i++) {

        const a = Math.random() * 6.28,

        s = 60 + Math.random() * 220;

        bits.push({x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0.7, col});

      }
    }

    function key(ch) {
      if (!running) return;
      if (mode !== "normal") {
        bossKey(ch);

        return;
      }

      ch = ch.toLowerCase();

      if (!/^[a-z]$/.test(ch)) return;

      if (!target) {

        const c = words.filter((w) => w.text[0] === ch).sort((a, b) => b.y - a.y)[0];

        if (!c) {

          flash = 0.2;

          return;

        }

        target = c;
        typed = "";

      }
    }

    if (target.text[typed.length] === ch) {
      typed += ch;

      shots.push({...tip(), tx: target.x + target.w / 2, ty: target.y, life: 0.12});

      blasterSound();

      if (typed === target.text) {

        play("explosion", 0.8);

        boom(target.x + target.w / 2, target.y, "#ffd23f", 26);

        score += target.text.length * 10;

        const done = target;

        words = words.filter((w) => w !== target);

        target = null;

        typed = "";

        if (done.pu) usePU(done.pu);

        level = 1 + Math.floor(score / 300);

        if (bossN < BOSSES.length && score >= BOSSES[bossN].at) {

          hud();

          startBoss();

          return;

        }
      }
    } else flash = 0.2;
    hud();
  
  kb.addEventListener("input", () => {
    for (const ch of kb.value) key(ch);
    kb.value = "";
  });

  kb.addEventListener("keydown", (e) => {
    if (e.key === "Backspace" || e.key === "Escape") {
      target = null;
      typed = "";

      hud();

      e.preventDefault();

    }
    if (e.key === "Enter" && !running) start();
  }) ;


  cv.addEventListener("pointerdown", () => kb.focus());

  $("go").addEventListener("click", start);

  $("again").addEventListener("click", start);

  document.addEventListener("keydown", (e) => {

    if (document.activeElement !== kb && running) {
      kb.focus();

    }
  });


  function loop(t) {

    const dt = Math.min(0.05, (t - last) / 1000 || 0);

    last = t;

    if (running) {
      if (mode === "normal") {
        spawnT -= dt;

        if (spawnT <=0) {
          spawn();

          spawnT = Math.max(0.9, 2.6 - level * 0.18);
        }
      }

      slowT = Math.max(0, slowT - dt);
      const sdt = slowT > 0 ? dt * 0.4 : dt;

      for (const w of words) w.y += w.v * sdt;

      for (const w of words.filter((w) => w.y > GROUND()))  {

        if (w === target) {
          target = null;
          typed = "";

        }
        words = words.filter((x) => x !== w);
        if (w.pu) boom(w.x + w.w / 2, GROUND(), PU[w.pu].col, 12);
        else hit(20, w.x + w.w / 2);

      }

      if (boss) {
        boss.hit = Math.max(0, boss.hit - dt);


        // ------  AVOIDANT FOID keeps drifting on the middle

        if (boss.def.drift)
          boss.x = W / 2 + Math.sin((t / 1000) * 0.7) * Math.min(W * 0.3, W/ 2 - bossH() * 0.5);
        else boss.x = W/2;
        if (mode === "intro") {
          boss.y = Math.min(40 + bossH() / 2, boss.y + 160 * dt);
          if (msgT <= 0) {

            mode = "boss";
            msg = "";

            bosstext();

            $("bossline").hidden = false;
          }
        } else {

          // BOSS MAN DROPS THE FIREBALLS ON THE BOTTOM 

          boss.y += Math.max(4, (GROUND() - bossH() - 80) / 75) * sdt;

          boss.fireT -= sdt;

         if (boss.fireT <= 0) {
  boss.fireT = 5;

  fire.push({

    x: boss.x + (Math.random() < 0.5 ? -1 : 1) * bossH() * 0.38,

    y: boss.y - bossH() * 0.25,

    tx: 40 + Math.random() * (W - 80),
  });
}
          

        }

        if (boss.y + bossH() / 2 > GROUND() - 20) {
          hurt(100, w/ 2);

        }
      }
    }
     for (const f of fire) {
        f.y += 170 * sdt;
        f.x += (f.tx - f.x) * sdt * 0.8;
      }
      for (const f of fire.filter((f) => f.y > GROUND())) {
        fire = fire.filter((x) => x !== f);
        hit(10, f.x);
    }
  }


  msgT = Math.max(0, msgT - dt);
  for (const s of shots) s.life -= dt;

  shots = shots.filter((s) => s.life > 0);

  for (const b of bits) {

    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.vy += 300 * dt;
    b.life -= dt;

  }

  bits = bits.filter((b) => b.life > 0);
  shake = Math.max(0, shake - dt);
  flash = Math.max(0, flash - dt);

    draw(t / 1000);

    requestAnimationFrame(loop);

    function draw(time) {
      ctx.save();

      if (shake)
        ctx.translate(
      ((Math.random() - 0.5) * 12 * shake) / 0.35,

        ((Math.random() - 0.5) * 12 * shake) / 0.35,
      );

      const gy = GROUND();

      if (bgImg.complete && bgImg.width) {

        // MY BACKGROUND SETTING SCALED

        ctx.fillstyle = "#fff";

        ctx.fillRect(-20, -20, W + 40, H + 40);

        const k = Math.max(W / bgImg.width, H / bgImg.height),

        bw = bgImg.width * k,

        bh = bgImg.height * k;

        ctx.drawImage(bgImg, (W - bw) / 2, (H - bh) / 2, bw, bh);

      } else {
        ctx.fillStyle = "#fff";

        ctx.fillRext(-20, -20, W + 40, H + 40);

      }
      if (boss) boss.def.draw(time);

    }

    // ---------- FIRE BALLZZ -------------

    if (boss && boss.def.proj === "heart") {
      ctx.font = "30px sans-serif";
      ctx.textAlign = "center";

      ctx.textbaseline = "middle";

      for (const f of fire) ctx.fillText("💔", f.x, f.y);

      ctx.textAlign = "start";

    } else if (boss && boss.def.music) {

      ctx.font = "bold 30px sans-serif";

      ctx.textAlign = "center";

      ctx.textBaseline = "middle";

      for (const f of fire) {

        ctx.shadowColor = "#4dff88";

        ctx.shadowBlur = 12;
        ctx.fillStyle = "4dff88";

        ctx.fillText("♪", f.x, f.y);

        ctx.shadowBlur = 0;

      }

      ctx.textAlign = "start";

    }else

      for (const f of fire) {
        ctx.fillStyle = "rgba(255,120,40,.35";

        ctx.beginPath();

        ctx.arc(f.x, f.y - 10, 14, 0, 7);

        ctx.fill();

        ctx.fillStyle = "#ffb13d";

        ctx.beginPath();

        ctx.arc(f.x, f.y, 9, 0, 7);

        ctx.fill();

        ctx.fillStyle = "#fff3c4";

        ctx.beginPath();

        ctx.arc(f.x, f.y, 4, 0, 7);

        ctx.fill();

      }

    

  


  
// Up, Up, Down, Down, Left, Right, Left, Right, B, A


// seperate all the codes after  this whole ass spaghetti code