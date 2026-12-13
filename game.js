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
is (k === "shield") {
    shields = 3;
    msg = "SHIELD UP!";  // SHIELD FUNCTION

}
if (k === "bomb") {
    for (const w of words) {
        if (w === target) continue;
        boom(w.x + w.w / 2, w.y, "#ffd23f", 20); // KABOOM
        score += w.text.length * 10;
    }
    words = words.filter((w)) =>
}
  }