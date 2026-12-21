import { head } from "./theme.mjs";
const css = `
@page{size:210mm 297mm;margin:0}
.page{width:210mm;height:297mm;padding:15mm 16mm 14mm;background:#fff}
.ipa{font-family:"Noto Sans";font-weight:600;color:var(--forest);white-space:nowrap}
.cover{background:var(--forest);color:var(--paper);padding:18mm}
.cover h1{font-size:32mm;line-height:.95;margin-top:22mm;letter-spacing:-.05em}
.cover h1 b{color:var(--sun);font-weight:inherit;display:block}
.cover p{font-size:6mm;margin-top:10mm;max-width:120mm;line-height:1.4}
.wave{position:absolute;left:0;right:0;bottom:40mm;height:46mm;display:flex;align-items:center;gap:2.1mm;padding:0 18mm}
.wave i{flex:1;background:var(--sun);border-radius:9mm}
.brand{position:absolute;left:18mm;bottom:17mm;font-size:6mm}
.brand b{color:var(--sun);font-weight:inherit}
.for{position:absolute;right:18mm;bottom:17mm;font-size:3.7mm}
h2{font-size:8.6mm;margin-bottom:3.4mm}
h3{font-size:4.5mm;margin-bottom:1.8mm}
p,li,td{font-size:4.1mm;line-height:1.5}
.intro{max-width:150mm;color:var(--soft);font-size:4.5mm}
.foot{position:absolute;left:16mm;right:16mm;bottom:8mm;display:flex;justify-content:space-between;font-size:3mm;color:var(--soft)}
.clear{margin-top:7mm;border-top:.6mm solid var(--forest)}
.clear li{display:grid;grid-template-columns:15mm 34mm 1fr;align-items:center;padding:3mm 0;border-bottom:.25mm solid var(--line)}
.clear .l{font-size:9.5mm;color:var(--forest)}
.clear b{font-size:4.3mm}
.box{background:var(--paper);border-radius:5mm;padding:6mm 7mm;margin-top:7mm}
.dark{background:var(--forest);color:var(--paper)}
.dark h3{color:var(--sun)}
.read{font-size:4.6mm;line-height:1.6;margin:2.5mm 0;font-weight:600}
.score{display:grid;grid-template-columns:repeat(5,1fr);gap:3mm;margin-top:4mm}
.score div{background:#fff;border-radius:3mm;padding:3mm;font-size:3.3mm;line-height:1.35}
.score b{display:block;font-size:3.6mm;margin-bottom:.8mm}
.score span{display:flex;gap:1.6mm;margin-top:2.2mm}
.score i{width:5.4mm;height:5.4mm;border:.35mm solid var(--forest);border-radius:50%;font:600 2.9mm/4.7mm "Manrope Variable";text-align:center;color:var(--forest)}
table{width:100%;border-collapse:collapse;margin-top:5mm}
th{text-align:left;font-size:3.4mm;padding:2.4mm 3mm;background:var(--forest);color:var(--paper);font-weight:700}
th:first-child{border-radius:3mm 0 0 3mm}th:last-child{border-radius:0 3mm 3mm 0}
td{padding:2.75mm 3mm;border-bottom:.25mm solid var(--line);vertical-align:top;font-size:3.85mm;line-height:1.42}
td:first-child{width:27mm;font-size:4.2mm}td:nth-child(2){width:42mm}td:last-child{width:46mm;font-weight:700}
.two{display:grid;grid-template-columns:1fr 1fr;gap:6mm;margin-top:6mm}
.two>div{border-top:.6mm solid var(--forest);padding-top:3.5mm}
.demo{font-size:5.2mm;line-height:1.75;font-weight:500}
.demo b{background:var(--sun);border-radius:1.4mm;padding:.2mm 1.2mm;font-weight:800}
.demo em{color:var(--forest);font-style:normal;font-weight:800;padding:0 .8mm}
.ex{font-weight:700}
.two li{padding:1mm 0}
.plan{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4mm;margin-top:5mm}
.plan>div{background:var(--paper);border-radius:5mm;padding:5mm}
.plan p{font-size:3.85mm;margin-bottom:1.6mm}
.days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:1mm;margin-top:3.5mm}
.days i{aspect-ratio:1;border:.35mm solid var(--forest);border-radius:1.6mm;font:700 2.8mm/5.2mm "Manrope Variable";text-align:center;color:var(--forest);background:#fff}
.drills{display:grid;grid-template-columns:1fr 1fr;gap:0 8mm;margin-top:3mm}
.drills li{padding:2.6mm 0;border-bottom:.25mm solid var(--line)}
.drills b{display:block;font-size:3.9mm}
.warm{display:grid;grid-template-columns:repeat(3,1fr);gap:6mm}
.warm p{font-size:3.9mm}
.warm b{display:block;color:var(--sun);font-size:4mm;margin-bottom:.8mm}
`;
const foot = (n) => `<div class="foot"><span>Speak Clear in 21 Days</span><span>ExamAssist</span><span>${n}</span></div>`;
const wave = Array.from({ length: 34 }, (_, i) => `<i style="height:${Math.round(12 + 88 * Math.abs(Math.sin(i * 0.62) * Math.cos(i * 0.17)))}%"></i>`).join("");
const score = [
  ["Chunk", "Pauses fall between ideas, not inside them"],
  ["Lean", "One word in each idea stands out"],
  ["End", "I hear the last sound of every word"],
  ["Aim", "V, W and TH are three different sounds"],
  ["Melody", "The voice moves, it is not flat"],
].map(([b, t]) => `<div><b>${b}</b>${t}<span><i>0</i><i>1</i><i>2</i></span></div>`).join("");
const sounds = [
  ["/θ/ think", "s or t: <i>sink, tink</i>", "Tip of the tongue between the teeth. Blow air. You should see the tongue in a mirror.", "think – sink<br>three – tree"],
  ["/ð/ this", "z or d: <i>zis, dis</i>", "Same position, add voice. Touch your throat: it must buzz.", "they – day<br>breathe – breeze"],
  ["/w/ west", "v: <i>vest</i>", "Kiss first, then open. The teeth never touch the lip.", "west – vest<br>wine – vine"],
  ["/v/ vest", "w, after too much /w/ practice", "Top teeth on the bottom lip. Hold it for a second: vvv.", "very – wary<br>veil – whale"],
  ["/r/ red", "rolled r", "Pull the tongue back. It touches nothing. Start from a small /w/.", "right – light<br>pray – play"],
  ["/h/ home", "hard kh", "Only breath, as if you warm a window. No friction in the throat.", "hot, behind, perhaps"],
  ["/ŋ/ sing", "n + g: <i>singg</i>", "Say <i>sing</i> and freeze. The sound stops in the nose, there is no g.", "thin – thing<br>ran – rang"],
  ["/æ/ bad", "e: <i>bed</i>", "Drop the jaw two fingers and smile a little.", "bad – bed<br>man – men"],
  ["/ɪ/ and /iː/", "one sound for both", "/iː/ is long with a smile. /ɪ/ is short, face relaxed.", "ship – sheep<br>live – leave"],
].map((r) => `<tr><td><span class="ipa">${r[0]}</span></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("");
const days = (a) => Array.from({ length: 7 }, (_, i) => `<i>${a + i}</i>`).join("");

export default () => head(css) + `
<section class="page cover"><h1>Speak Clear<b>in 21 Days</b></h1>
<p>The CLEAR method: 15 minutes a day to speak English that people understand the first time.</p>
<div class="wave">${wave}</div><div class="brand d">Exam<b>Assist</b></div><div class="for">For TOEFL and Duolingo speakers</div></section>

<section class="page"><h2>You don't need a new accent</h2>
<p class="intro">You need people to stop asking “Sorry?”. Listeners get lost for five reasons, and four of them are not about difficult sounds. Fix them in this order.</p>
<ol class="clear">
<li><span class="l d">C</span><b>Chunk</b><p>Speak in ideas of 3–6 words. Pause between ideas, never inside one.</p></li>
<li><span class="l d">L</span><b>Lean</b><p>Make one word in each chunk longer and higher. That word carries the meaning.</p></li>
<li><span class="l d">E</span><b>End</b><p>Finish your words. <i>Work</i>, <i>worked</i> and <i>works</i> are different only at the end.</p></li>
<li><span class="l d">A</span><b>Aim</b><p>Train only the sounds you miss. For most Russian and Kazakh speakers that is nine.</p></li>
<li><span class="l d">R</span><b>Replay</b><p>Record, listen, fix one thing, record again. The second take is where you improve.</p></li>
</ol>
<div class="box"><h3>Day 0: your baseline</h3><p>Record yourself reading this once. Do not prepare. Save the file, you will need it on day 21.</p>
<p class="read">This weekend I'm planning to visit three small villages with my brother. We'll leave very early, have breakfast on the road, and walk through the woods before it gets warm. I think the weather will be good, but I've packed a thick jacket, just in case.</p>
<div class="score">${score}</div><p style="margin-top:4mm">Give yourself 0 (no), 1 (sometimes) or 2 (yes). Start with your lowest score, not with what you enjoy.</p></div>${foot(2)}</section>

<section class="page"><h2>Aim: the nine sounds that matter</h2>
<p class="intro">Read the pairs aloud. If both words sound the same in your recording, that sound goes into your daily plan. Choose three at most.</p>
<table><tr><th>Target</th><th>What we say instead</th><th>How to fix it</th><th>Train the pair</th></tr>${sounds}</table>
<div class="box dark"><h3>The dictation test</h3><p>Open a new note, switch the keyboard to English and turn on voice typing. Say: <span class="ex">“I think three very warm vests are worth it.”</span> If the phone writes something else, you know exactly which sound to fix. It never gets tired and never says “it was fine” to be polite.</p></div>${foot(3)}</section>

<section class="page"><h2>Chunk, Lean, End: the music of English</h2>
<p class="intro">Russian and Kazakh give most syllables full weight. English squeezes the small words and stretches the important ones. Copy this and you sound fluent before your grammar changes.</p>
<div class="box"><p class="demo">I've <b>lived</b> in Astana <em>/</em> for about <b>five</b> years <em>/</em> and what I <b>like</b> most <em>/</em> is how <b>fast</b> it's changing.</p>
<p style="margin-top:2.5mm">Slash: short pause. Highlight: longer, higher, louder. Everything else goes quickly and quietly.</p></div>
<div class="two">
<div><h3>Shrink the small words</h3><ul><li><span class="ex">to</span> becomes <span class="ipa">/tə/</span>: go to work</li><li><span class="ex">and</span> becomes <span class="ipa">/ən/</span>: bread and butter</li><li><span class="ex">of</span> becomes <span class="ipa">/əv/</span>: a cup of tea</li><li><span class="ex">can</span> is <span class="ipa">/kən/</span>, <span class="ex">can't</span> keeps the full vowel. Mix them up and you say the opposite.</li></ul></div>
<div><h3>Glue words together</h3><ul><li>Consonant + vowel: <span class="ex">pick it up</span> → pi-ki-tup</li><li>Same sound twice: <span class="ex">big game</span> → one long g</li><li>Vowel + vowel: <span class="ex">go on</span> → go-w-on, <span class="ex">I agree</span> → I-y-agree</li></ul></div>
<div><h3>Finish your endings</h3><ul><li>Voiced endings stay voiced: <span class="ex">bag</span> is not <span class="ex">back</span>, <span class="ex">bed</span> is not <span class="ex">bet</span>.</li><li>Trick: make the vowel longer before b, d, g, v, z. The ending then sounds right by itself.</li><li>-ed is <span class="ipa">/t/</span> worked, <span class="ipa">/d/</span> played, <span class="ipa">/ɪd/</span> only after t and d: wanted.</li></ul></div>
<div><h3>Move your voice</h3><ul><li>Statement and wh-question: fall at the end. <span class="ex">Where do you live? ↘</span></li><li>Yes/no question: rise. <span class="ex">Do you live here? ↗</span></li><li>List: rise, rise, fall. <span class="ex">Tea ↗, coffee ↗ or water ↘</span></li></ul></div>
</div>
<div class="box dark"><h3>Word stress beats every single sound</h3><p>Wrong stress hides the word completely. Learn new words with their stress: <span class="ex">deVElop, eCOnomy, phoTOgraphy, COMfortable, HOtel → hoTEL</span>. Pattern that almost always works: words in <span class="ex">-tion, -ic, -ity</span> are stressed just before the ending: eduCAtion, ecoNOmic, uniVERsity.</p></div>${foot(4)}</section>

<section class="page"><h2>Your 21-day plan</h2>
<p class="intro">15 minutes, same time each day: 3 for sounds, 7 for shadowing, 5 for record and replay. Cross out the day when it is done.</p>
<div class="plan">
<div><h3>Week 1: sounds and endings</h3><p>Your three weak sounds, in pairs, with a mirror.</p><p>Shadow one 30-second clip at 0.75 speed.</p><p>Replay for one thing only: endings.</p><div class="days">${days(1)}</div></div>
<div><h3>Week 2: chunks and stress</h3><p>Mark slashes and one strong word in a script, then read it.</p><p>Shadow the clip at normal speed.</p><p>Replay for pauses inside ideas.</p><div class="days">${days(8)}</div></div>
<div><h3>Week 3: free speech</h3><p>No script. One question a day, 60 seconds.</p><p>Shadow a new clip every two days.</p><p>Day 21: read the day 0 text and compare.</p><div class="days">${days(15)}</div></div>
</div>
<h3 style="margin-top:8mm">Six drills worth repeating</h3>
<ul class="drills">
<li><b>Build it backwards</b><p>For long phrases start from the end: today / the office today / to the office today. The melody stays correct.</p></li>
<li><b>Whisper first</b><p>Whisper a sentence, then say it. A whisper forces the lips and tongue to do the work.</p></li>
<li><b>Hum the melody</b><p>Hum the speaker's sentence with your mouth closed. Then add words to the same tune.</p></li>
<li><b>One clip, ten times</b><p>Ten repeats of 30 seconds teach more than ten different videos.</p></li>
<li><b>Silence, not “um”</b><p>Close your mouth when you need time. A one-second pause sounds confident.</p></li>
<li><b>Fix one thing per take</b><p>Correct everything at once and nothing changes. Choose one letter of CLEAR.</p></li>
</ul>
<div class="box dark"><h3>Exam morning: a three-minute warm-up</h3><div class="warm"><p><b>Minute 1</b>Hum, then stretch the lips: ooo – eee – aaa. Read your three pairs.</p><p><b>Minute 2</b>Shadow your favourite clip. You already know it by heart.</p><p><b>Minute 3</b>Answer aloud: “What did you do yesterday?” Answer, reason, example.</p></div></div>${foot(5)}</section></body></html>`;
