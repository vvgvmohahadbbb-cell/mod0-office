// مكتب MOD0 — نسخة مستقلة تشتغل على أي استضافة ثابتة، وتنثبت كتطبيق.
const STAGES = ['فكرة', 'بحث', 'سكربت', 'مونتاج', 'نشر'];
const ROOM_OF = { 'فكرة': 'غرفة القرار', 'بحث': 'غرفة البحث', 'سكربت': 'غرفة الكتابة', 'مونتاج': 'غرفة المونتاج', 'نشر': 'غرفة النشر' };
const OWNER_OF = { 'فكرة': 'أنت', 'بحث': 'أمين', 'سكربت': 'سعد', 'مونتاج': 'معاذ', 'نشر': 'هاني' };
const CHANNEL_URL = 'https://youtube.com/channel/UCm9iILH0RaDxs867pd9hHvg';

const MEMBERS = [
  {
    id: 'researcher', name: 'أمين', title: 'الباحث الشرعي', room: 'غرفة البحث', stage: 'بحث',
    task: 'أجمع المادة الشرعية وأحرّر المسألة، وأرجع لكل دليل مصدره.',
    output: 'قائمة أفكار، وملف أدلة ومراجع مختصرة لكل حلقة أو شورت.',
    duties: ['تحرير محل النزاع قبل الأدلة', 'أدلة قرآنية وحديثية من مصادرها', 'أقوال أهل العلم بالجزء والصفحة', 'الخلاف مذكور صراحة', 'خلاصة ومراجع في الآخر']
  },
  {
    id: 'writer', name: 'سعد', title: 'كاتب السكربت', room: 'غرفة الكتابة', stage: 'سكربت',
    task: 'أحوّل البحث لسكربت جاهز للإلقاء بصوتك.',
    output: 'سكربت جاهز للإلقاء بصوتك، بأسلوب سلس ومباشر.',
    duties: ['مقاطع قصيرة، جملة واحدة لكل مقطع', 'لغة إلقاء مو لغة مكتوبة', 'نسخة للفيديو الطويل ونسخة للشورت', 'توقيت مدروس لكل مقطع']
  },
  {
    id: 'producer', name: 'معاذ', title: 'الممنتج والمؤثرات الصوتية', room: 'غرفة المونتاج', stage: 'مونتاج',
    task: 'أستلم السكربت وأرجّع الفيديو ممنتج: مؤثرات طبيعية، وبدون موسيقى.',
    output: 'توجيه مونتاج وخطة تنفيذية، والفيديو معالج بمؤثرات طبيعية وبدون موسيقى.',
    duties: ['مشاهد بقواعد ثابتة', 'مؤثرات صوتية طبيعية فقط', 'بدون موسيقى نهائيًا', 'نسخة للطويل ونسخة للشورت']
  },
  {
    id: 'publisher', name: 'هاني', title: 'مسؤول النشر والتحسين والمراجعة', room: 'غرفة النشر', stage: 'نشر',
    task: 'أجهّز النشر وأراجع الدقة والملاءمة قبل ما يطلع.',
    output: 'العنوان، الوصف، الكلمات المفتاحية، فكرة المصغرة، ومراجعة الدقة والملاءمة للنشر.',
    duties: ['ثلاثة عناوين مقترحة', 'وصف وكلمات مفتاحية', 'فكرة مصغرة', 'جدول مراجعة قبل النشر']
  }
];

const SEED = [
  { id: 'riba', title: 'الربا في التقسيط والبطاقات الائتمانية', angle: 'وين بالضبط يقع القسط، بأمثلة من واقع الناس.', sourceLabel: 'مركز الفتوى في إسلام ويب', sourceHref: 'https://islamweb.net/ar/fatawa', kind: 'حكم', format: 'طويل' },
  { id: 'crypto', title: 'العملات الرقمية والتداول', angle: 'ليش اختلف أهل العلم، وما الفرق بين الحكم في الخلاف والتنزيل.', sourceLabel: 'قرارات المجامع الفقهية', sourceHref: 'https://www.iifa-aifi.org', kind: 'موضوع', format: 'طويل' },
  { id: 'sword', title: 'شبهة: الإسلام انتشر بالسيف', angle: 'الفرق بين اتساع الدولة واعتناق الناس.', sourceLabel: 'كتب السيرة والفتوحات', sourceHref: 'https://islamweb.net/ar/library', kind: 'شبهة', format: 'شورت' },
  { id: 'travel', title: 'أحكام الصلاة للمسافر', angle: 'القصر والجمع: متى يبدأ ومتى ينتهي، بأمثلة من السفر الحالي.', sourceLabel: 'الموسوعة الفقهية', sourceHref: 'https://islamweb.net/ar/library', kind: 'حكم', format: 'شورت' },
  { id: 'inherit', title: 'شبهة: لماذا ترث المرأة أقل؟', angle: 'الحكم مع السياق الكامل للميراث والإنفاق.', sourceLabel: 'كتب الفرائض', sourceHref: 'https://islamweb.net/ar/library', kind: 'شبهة', format: 'طويل' }
];

const KEY = {
  ideas: 'office-ideas.v1', stages: 'office-stages.v1', formats: 'office-formats.v1',
  approvals: 'office-approvals.v1', chat: (id) => `office-chat-${id}.v1`,
  scripts: 'office-scripts.v1'
};

function read(key, fallback) {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
}
function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* الجهاز ممتلئ أو التخزين مقفول */ }
}
function esc(text) {
  return String(text == null ? '' : text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

const state = {
  ideas: read(KEY.ideas, []),
  stages: read(KEY.stages, {}),
  formats: read(KEY.formats, {}),
  approvals: read(KEY.approvals, {})
};

const items = () => SEED.concat(state.ideas);
const stageOf = (item) => state.stages[item.id] || 'فكرة';
const formatOf = (item) => state.formats[item.id] || item.format;
const approvedOf = (item) => state.approvals[item.id] || { sharia: false, art: false };
const isPublished = (item) => stageOf(item) === 'نشر' && approvedOf(item).sharia && approvedOf(item).art;
const waitingApproval = (item) => stageOf(item) === 'نشر' && !(approvedOf(item).sharia && approvedOf(item).art);

function setStage(item, stage) { state.stages[item.id] = stage; write(KEY.stages, state.stages); render(); }
function setFormat(item, format) { state.formats[item.id] = format; write(KEY.formats, state.formats); render(); }
function setApproval(item, kind) {
  const current = approvedOf(item);
  state.approvals[item.id] = { sharia: current.sharia, art: current.art, [kind]: !current[kind] };
  write(KEY.approvals, state.approvals);
  render();
}

function statusOf(member) {
  const here = items().filter((item) => stageOf(item) === member.stage);
  if (member.id === 'publisher' && here.some(waitingApproval)) return 'ينتظر المراجعة';
  if (here.length === 0) return 'جاهز';
  return 'يعمل على مهمة';
}

function stepState(member, item) {
  const at = STAGES.indexOf(stageOf(item));
  const own = STAGES.indexOf(member.stage);
  if (at === own && member.id === 'publisher') return (approvedOf(item).sharia && approvedOf(item).art) ? 'خلص' : 'الآن';
  if (at > own) return 'خلص';
  if (at === own) return 'الآن';
  if (at === 0 && member.id === 'researcher') return 'الآن';
  return 'لسا';
}

function avatar(name) { return `<span class="avatar">${esc(name.slice(0, 1))}</span>`; }

function chip(status) {
  const cls = status === 'يعمل على مهمة' ? 'busy' : status === 'ينتظر المراجعة' ? 'wait' : '';
  return `<span class="chip ${cls}">${esc(status)}</span>`;
}

function planFor(member, title, format) {
  const subject = title.trim() || 'الفكرة';
  if (member.id === 'researcher') return `أطلع قائمة أفكار، وملف أدلة ومراجع مختصرة عن ${subject}، مع المسألة والخلاصة.`;
  if (member.id === 'writer') return `أكتب سكربت جاهز للإلقاء بصوتك، بأسلوب سلس ومباشر ${format === 'شورت' ? 'للشورت' : 'للفيديو الطويل'}.`;
  if (member.id === 'producer') return 'أحدد توجيه المونتاج المناسب للمحتوى الديني، وأعالج الفيديو بمؤثرات صوتية طبيعية وبدون موسيقى، وأجهّز خطتي التنفيذية بوضوح.';
  return 'أجهّز العنوان والوصف والكلمات المفتاحية وفكرة المصغرة، وأراجع دقة المحتوى وجاهزيته قبل النشر.';
}

// ---------- views ----------

function viewPlan() {
  const all = items();
  const ready = all.filter(isPublished).length;
  const waiting = all.filter(waitingApproval).length;
  const rooms = MEMBERS.map((member) => {
    const here = all.filter((item) => stageOf(item) === member.stage);
    const status = statusOf(member);
    const now = here.length === 0 ? 'ما في شي بيده الآن.'
      : here.length === 1 ? `<span class="dot"></span>يشتغل على: ${esc(here[0].title)}`
        : `<span class="dot"></span>يشتغل على ${here.length} مواضيع`;
    return `<a class="room${status === 'جاهز' ? '' : ' active'}" href="#/${member.id}">
      <span class="room-top"><span class="room-tag">${esc(member.room)}</span>${chip(status)}</span>
      <span class="who">${avatar(member.name)}<span><span class="name">${esc(member.name)}</span><span class="role">${esc(member.title)}</span></span></span>
      <span class="room-now">${now}</span>
    </a>`;
  }).join('');

  return `
  <section class="group">
    <p class="group-label">المكتب</p>
    <h2>مخطط الشركة</h2>
    <div class="facts">
      <div class="fact-cell"><span>أعضاء</span><strong>${MEMBERS.length}</strong></div>
      <div class="fact-cell"><span>في المسار</span><strong>${all.length}</strong></div>
      <div class="fact-cell"><span>جاهز للنشر</span><strong>${ready}</strong></div>
      <div class="fact-cell"><span>ينتظر موافقتك</span><strong>${waiting}</strong></div>
    </div>
    <div class="rooms">
      ${rooms}
      <a class="room" href="#/room">
        <span class="room-top"><span class="room-tag">غرفة القرار</span><span class="chip">الأربعة</span></span>
        <span class="who"><span style="display:flex;gap:6px">${MEMBERS.map((m) => avatar(m.name)).join('')}</span></span>
        <span class="room-now">ارفع فكرة، وشوف خطة كل عضو قبل التنفيذ.</span>
      </a>
    </div>
    <p class="caption">الحالة محسوبة من المسار: العضو بيصير "يعمل على مهمة" إذا في موضوع واقف عند مرحلته، و"ينتظر المراجعة" إذا وصل للنشر ولسا ناقص موافقتك. الحلقة بتمشي: أمين، بعدين سعد، بعدين معاذ، وبعدين هاني.</p>
  </section>

  <section class="group">
    <p class="group-label">شو بيصير الآن</p>
    <div class="rows">
      ${all.map((item) => {
        const stage = stageOf(item);
        return `<div class="row"><span><span class="rname">${esc(item.title)}</span><span class="rdetail">${esc(ROOM_OF[stage])} · ${esc(OWNER_OF[stage])}</span></span><span class="rvalue">${esc(stage)}</span></div>`;
      }).join('')}
    </div>
  </section>

  <section class="group">
    <p class="group-label">التقارير</p>
    <p>حالة كل فيديو وشورت بالمرحلة، والموافقات الناقصة قبل النشر، وملخص مخرجات كل عضو.</p>
    <div class="btn-row">
      <a class="btn primary" href="#/reports">افتح التقارير</a>
      <a class="btn" href="#/game">امشِ في الشركة</a>
      <a class="btn" href="#/reader">قارئ السكربت</a>
    </div>
  </section>

  <section class="group">
    <p class="group-label">على شاشتك</p>
    <h2>خليه أيقونة</h2>
    <p>تفتح المكتب من أيقونة على شاشة الموبايل، بلا ما تدوّر على الرابط كل مرة.</p>
    <div class="rows install-steps">
      <div class="row"><span><span class="rname">آيفون أو آيباد (سفاري)</span><span class="rdetail">زر المشاركة في الأسفل ← إضافة إلى الشاشة الرئيسية ← إضافة</span></span></div>
      <div class="row"><span><span class="rname">أندرويد (كروم)</span><span class="rdetail">الثلاث نقاط فوق ← تثبيت التطبيق أو إضافة إلى الشاشة الرئيسية ← إضافة</span></span></div>
    </div>
    <div class="btn-row" id="install-slot"></div>
    <div class="note"><strong>بصراحة</strong>الأيقونة تفتح نفس الصفحة. إذا المتصفح عرض زر التثبيت فوق، التطبيق بيفتح بلا شريط متصفح وبيشتغل بدون نت بعد أول فتحة.</div>
  </section>`;
}

function viewRoom() {
  const draft = roomDraft;
  const format = draft.format || 'طويل';
  const plan = MEMBERS.map((member) => `<div class="step"><span class="num">${MEMBERS.indexOf(member) + 1}</span><span><span class="sname">${esc(member.name)}، ${esc(member.title)}</span><span class="out">${esc(planFor(member, draft.title, format))}</span></span></div>`).join('');
  return `
  <section class="group">
    <p class="group-label">غرفة القرار</p>
    <h2>فكرة جديدة</h2>
    <label class="field"><span>الموضوع</span><input id="f-title" value="${esc(draft.title)}" placeholder="مثال: حكم التأمين على الحياة" /></label>
    <label class="field"><span>الزاوية</span><input id="f-angle" value="${esc(draft.angle)}" placeholder="من وين تمسكها؟" /></label>
    <label class="field"><span>المصدر أو المرجع اللي تعتمد عليه</span><input id="f-source" value="${esc(draft.source)}" placeholder="كتاب، موقع، أو قول عالم" /></label>
    <label class="field"><span>النوع</span><input id="f-kind" value="${esc(draft.kind || 'حكم')}" placeholder="حكم شرعي، رد على شبهة، موضوع" /></label>
    <label class="field"><span>الصيغة</span></label>
    <div class="btn-row" style="margin-top:-6px">
      <button class="btn small ${format === 'طويل' ? 'on' : ''}" data-format="طويل">فيديو طويل</button>
      <button class="btn small ${format === 'شورت' ? 'on' : ''}" data-format="شورت">شورت</button>
    </div>
  </section>
  <section class="group">
    <p class="group-label">الغرفة</p>
    <h2>كيف بيمسكها كل عضو</h2>
    <div>${plan}</div>
    <div class="note"><strong>قبل التنفيذ</strong>هاي خطة كل عضو حسب دوره. لما تعتمدها بتنضاف للمسار عند أمين على مرحلة البحث.</div>
    <div class="btn-row">
      <button class="btn primary" id="approve-plan" ${draft.title.trim() ? '' : 'disabled'}>اعتمد الخطة وأضفها للمسار</button>
    </div>
    <p class="caption" id="room-msg"></p>
  </section>`;
}

function viewReports() {
  const all = items();
  const counts = STAGES.map((stage) => ({ stage, n: all.filter((item) => stageOf(item) === stage).length }));
  const waiting = all.filter(waitingApproval);
  const ready = all.filter(isPublished);

  const cards = all.map((item, index) => {
    const stage = stageOf(item);
    const format = formatOf(item);
    const approvals = approvedOf(item);
    const open = openCycle === item.id;
    const cycle = open ? `<div class="cycle">${MEMBERS.map((member, i) => {
      const st = stepState(member, item);
      const tone = st === 'خلص' ? 'done' : st === 'الآن' ? 'now' : '';
      return `<div class="step ${tone}"><span class="num">${i + 1}</span><span><span class="sname">${esc(member.name)}، ${esc(member.title)}</span><span class="state">${esc(st)}</span><span class="out">${esc(member.output)}</span></span></div>`;
    }).join('')}</div>` : '';
    return `<article class="item">
      <h3>${index + 1}. ${esc(item.title)}</h3>
      <p class="angle">${esc(item.angle)}</p>
      <p class="source">المصدر: ${esc(item.sourceLabel)}</p>
      <div class="btn-row">
        <button class="btn small ${format === 'طويل' ? 'on' : ''}" data-format-item="${esc(item.id)}" data-value="طويل">طويل</button>
        <button class="btn small ${format === 'شورت' ? 'on' : ''}" data-format-item="${esc(item.id)}" data-value="شورت">شورت</button>
      </div>
      <div class="stage-row">
        ${STAGES.map((s) => `<button class="stage ${stage === s ? 'on' : ''}" data-stage="${esc(item.id)}" data-value="${esc(s)}">${esc(s)}</button>`).join('')}
      </div>
      <div class="btn-row">
        <button class="btn small ${approvals.sharia ? 'on' : ''}" data-approve="${esc(item.id)}" data-kind="sharia">موافقة شرعية</button>
        <button class="btn small ${approvals.art ? 'on' : ''}" data-approve="${esc(item.id)}" data-kind="art">موافقة فنية</button>
      </div>
      <div class="btn-row"><button class="btn small ghost" data-cycle="${esc(item.id)}">${open ? 'اخفي دورة الحلقة' : 'شوف دورة الحلقة'}</button></div>
      ${cycle}
    </article>`;
  }).join('');

  return `
  <section class="group">
    <p class="group-label">التقارير</p>
    <h2>حالة كل حلقة</h2>
    <div class="facts">
      ${counts.map((c) => `<div class="fact-cell"><span>${esc(c.stage)}</span><strong>${c.n}</strong></div>`).join('')}
    </div>
    <p class="caption">اضغط المرحلة لنقل الموضوع، ووافق شرعيًا وفنيًا قبل النشر.</p>
  </section>
  <section class="group">
    <p class="group-label">جاهز للنشر</p>
    <div class="rows">${ready.length ? ready.map((item) => `<div class="row"><span class="rname">${esc(item.title)}</span><span class="rvalue">منشور</span></div>`).join('') : '<div class="row"><span class="rdetail">ما في شي جاهز للنشر بعد.</span></div>'}</div>
  </section>
  <section class="group">
    <p class="group-label">ينتظر موافقتك</p>
    <div class="rows">${waiting.length ? waiting.map((item) => `<div class="row"><span class="rname">${esc(item.title)}</span><span class="rvalue">${approvedOf(item).sharia ? 'ناقص فنية' : approvedOf(item).art ? 'ناقص شرعية' : 'ناقص الاثنين'}</span></div>`).join('') : '<div class="row"><span class="rdetail">ما في شي ينتظر موافقتك.</span></div>'}</div>
  </section>
  <section class="group">
    <p class="group-label">المواضيع</p>
    ${cards}
  </section>`;
}

function viewMember(member) {
  const all = items();
  const here = all.filter((item) => stageOf(item) === member.stage);
  const from = member.id === 'researcher' ? 'غرفة القرار' : MEMBERS[MEMBERS.indexOf(member) - 1].name;
  const next = member.id === 'publisher' ? 'النشر على القناة بعد موافقتك' : MEMBERS[MEMBERS.indexOf(member) + 1].name;
  const work = here.length === 0
    ? `<p class="caption">ما في حلقة واقفة عنده الآن. انقل موضوع لمرحلته من التقارير، أو ارفع فكرة في غرفة القرار.</p>`
    : here.map((item) => `<div class="rows" style="margin-bottom:8px"><div class="row"><span><span class="rname">${esc(item.title)}</span><span class="rdetail">جاي من: ${esc(from)} · رايح لـ: ${esc(next)}</span></span><span class="rvalue">${esc(stageOf(item))}</span></div></div>`).join('');
  const notes = read(KEY.chat(member.id), []);
  return `
  <section class="group">
    <p class="group-label">${esc(member.room)}</p>
    <h2>${esc(member.title)}<br />${esc(member.name)}</h2>
    <p style="margin-top:10px">${esc(member.task)}</p>
    <ul style="margin-top:10px">${member.duties.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>
    <div class="note"><strong>المخرج</strong>${esc(member.output)}</div>
  </section>
  <section class="group">
    <p class="group-label">شغله الآن</p>
    <h2>${here.length === 0 ? 'ما في حلقة عنده' : here.length === 1 ? 'حلقة وحدة' : `${here.length} مواضيع`}</h2>
    ${work}
  </section>
  <section class="group">
    <p class="group-label">المحادثة</p>
    <h2>مع ${esc(member.name)}</h2>
    <label class="field"><span>رسالتك</span><textarea id="note-text" placeholder="اكتب ملاحظتك لـ ${esc(member.name)}"></textarea></label>
    <div class="btn-row"><button class="btn primary" id="note-save">احفظ الملاحظة</button></div>
    <p class="caption">الملاحظات محفوظة على جهازك، وما بتنرفع لأي مكان.</p>
    ${notes.length ? `<ul class="notes-log">${notes.slice().reverse().map((n) => `<li><time>${esc(n.at)}</time>${esc(n.text)}</li>`).join('')}</ul>` : ''}
  </section>`;
}

function view() {
  const hash = (location.hash || '#/').replace(/^#/, '');
  const path = hash.split('?')[0] || '/';
  if (path === '/room') return viewRoom();
  if (path === '/reports') return viewReports();
  if (path === '/game') return viewGame();
  if (path === '/reader') return viewReader();
  const member = MEMBERS.find((m) => path === `/${m.id}`);
  if (member) return viewMember(member);
  return viewPlan();
}

// ---------- state for views ----------
let roomDraft = { title: '', angle: '', source: '', kind: 'حكم', format: 'طويل' };
let openCycle = null;
let deferredPrompt = null;

function tabsHtml() {
  const path = (location.hash || '#/').replace(/^#/, '') || '/';
  const on = (p) => (p === '/' ? path === '/' : path.startsWith(p)) ? ' class="active"' : '';
  return `<nav class="tabs" aria-label="أقسام المكتب">
    <a href="#/"${on('/')}>المكتب</a>
    <a href="#/game"${on('/game')}>الشركة</a>
    <a href="#/room"${on('/room')}>القرار</a>
    <a href="#/reports"${on('/reports')}>التقارير</a>
  </nav>`;
}

function render() {
  const app = document.getElementById('app');
  if (!app) return;
  app.innerHTML = `
    <div class="wordmark">مكتب MOD0</div>
    <div class="fact">4 أعضاء · غرفة قرار · تقارير</div>
    <p class="intro">امشِ بين غرف المكتب، شوف كل عضو على شو شغال، وارفع فكرتك في غرفة القرار.</p>
    ${tabsHtml()}
    ${view()}
    <p class="closing">الاسم MOD0، والأدوار والمخرجات من خطتك. قناة العمل: <a href="${CHANNEL_URL}" target="_blank" rel="noopener">قاسم الصفدي على يوتيوب</a>. كل شي محفوظ على جهازك.</p>`;
  wire();
  afterRender();
}

function wire() {
  document.querySelectorAll('[data-format]').forEach((btn) => btn.addEventListener('click', () => {
    roomDraft.format = btn.dataset.format;
    render();
  }));

  ['title', 'angle', 'source', 'kind'].forEach((field) => {
    const input = document.getElementById(`f-${field}`);
    if (!input) return;
    input.addEventListener('input', () => { roomDraft[field] = input.value; });
    input.addEventListener('blur', render);
  });

  const approve = document.getElementById('approve-plan');
  if (approve) approve.addEventListener('click', () => {
    const title = roomDraft.title.trim();
    if (!title) return;
    const id = `idea-${Date.now()}`;
    state.ideas.push({ id, title, angle: roomDraft.angle.trim() || 'بلا زاوية محددة بعد.', sourceLabel: roomDraft.source.trim() || 'بلا مصدر محدد بعد', sourceHref: '', kind: roomDraft.kind.trim() || 'حكم', format: roomDraft.format });
    write(KEY.ideas, state.ideas);
    state.stages[id] = 'بحث';
    write(KEY.stages, state.stages);
    roomDraft = { title: '', angle: '', source: '', kind: 'حكم', format: 'طويل' };
    render();
    const msg = document.getElementById('room-msg');
    if (msg) msg.textContent = `أضفت "${title}" للمسار عند أمين على مرحلة البحث.`;
  });

  document.querySelectorAll('[data-stage]').forEach((btn) => btn.addEventListener('click', () => {
    const item = items().find((i) => i.id === btn.dataset.stage);
    if (item) setStage(item, btn.dataset.value);
  }));
  document.querySelectorAll('[data-format-item]').forEach((btn) => btn.addEventListener('click', () => {
    const item = items().find((i) => i.id === btn.dataset.formatItem);
    if (item) setFormat(item, btn.dataset.value);
  }));
  document.querySelectorAll('[data-approve]').forEach((btn) => btn.addEventListener('click', () => {
    const item = items().find((i) => i.id === btn.dataset.approve);
    if (item) setApproval(item, btn.dataset.kind);
  }));
  document.querySelectorAll('[data-cycle]').forEach((btn) => btn.addEventListener('click', () => {
    openCycle = openCycle === btn.dataset.cycle ? null : btn.dataset.cycle;
    render();
  }));

  const save = document.getElementById('note-save');
  if (save) save.addEventListener('click', () => {
    const box = document.getElementById('note-text');
    const text = box ? box.value.trim() : '';
    if (!text) return;
    const member = MEMBERS.find((m) => location.hash.replace(/^#/, '') === `/${m.id}`);
    if (!member) return;
    const notes = read(KEY.chat(member.id), []);
    notes.push({ at: new Date().toLocaleString('ar-LB'), text });
    write(KEY.chat(member.id), notes);
    render();
  });

  const slot = document.getElementById('install-slot');
  if (slot && deferredPrompt) {
    const button = document.createElement('button');
    button.className = 'btn primary';
    button.textContent = 'ثبّت التطبيق';
    button.addEventListener('click', async () => {
      deferredPrompt.prompt();
      try { await deferredPrompt.userChoice; } catch (e) { /* المستخدم سكّر النافذة */ }
      deferredPrompt = null;
      render();
    });
    slot.appendChild(button);
  }
}

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredPrompt = event;
  render();
});
window.addEventListener('appinstalled', () => { deferredPrompt = null; render(); });
window.addEventListener('hashchange', () => { openCycle = null; render(); });

// ================= قارئ السكربت (صوت المتصفح) =================
const tts = { rate: 1, voiceURI: '', speaking: false, paused: false };

function arabicVoices() {
  if (!('speechSynthesis' in window)) return [];
  return speechSynthesis.getVoices().filter((v) => /^ar/i.test(v.lang || ''));
}

function speakScript(text) {
  if (!('speechSynthesis' in window)) return;
  const clean = String(text || '').trim();
  if (!clean) return;
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(clean);
  utterance.lang = 'ar';
  utterance.rate = tts.rate;
  const voices = arabicVoices();
  const chosen = voices.find((v) => v.voiceURI === tts.voiceURI) || voices[0];
  if (chosen) utterance.voice = chosen;
  utterance.onend = () => { tts.speaking = false; tts.paused = false; paintTtsState(); };
  utterance.onerror = () => { tts.speaking = false; tts.paused = false; paintTtsState(); };
  tts.speaking = true;
  tts.paused = false;
  speechSynthesis.speak(utterance);
  paintTtsState();
}

function paintTtsState() {
  const status = document.getElementById('tts-status');
  if (!status) return;
  if (!('speechSynthesis' in window)) {
    status.textContent = 'متصفح جهازك ما بيدعم القراءة الصوتية.';
    return;
  }
  const voices = arabicVoices();
  const note = voices.length ? '' : ' ما في صوت عربي مثبّت على جهازك، فالصوت بيطلع مكسّر.';
  status.textContent = (tts.speaking ? (tts.paused ? 'واقف مؤقتًا.' : 'عم يقرأ الآن.') : 'جاهز.') + note;
}

function viewReader() {
  const all = items();
  const current = readerTopic && all.some((i) => i.id === readerTopic) ? readerTopic : all[0].id;
  const scripts = read(KEY.scripts, {});
  const text = scripts[current] || '';
  return `
  <section class="group">
    <p class="group-label">قارئ السكربت</p>
    <h2>اسمع السكربت</h2>
    <p>الصق السكربت هنا، وخليه يقرأه بصوت جوّا المتصفح، مع تحكم بالتشغيل والوقوف والسرعة.</p>
    <label class="field"><span>الموضوع</span>
      <select id="reader-topic">${all.map((item) => `<option value="${esc(item.id)}"${item.id === current ? ' selected' : ''}>${esc(item.title)}</option>`).join('')}</select>
    </label>
    <label class="field"><span>نص السكربت</span>
      <textarea id="reader-text" placeholder="الصق السكربت هنا…">${esc(text)}</textarea>
    </label>
    <div class="btn-row">
      <button class="btn primary" id="tts-play">شغّل</button>
      <button class="btn" id="tts-pause">وقف مؤقت</button>
      <button class="btn" id="tts-resume">كمّل</button>
      <button class="btn" id="tts-stop">وقف</button>
    </div>
    <div class="btn-row" id="tts-rates">
      ${[0.8, 1, 1.2, 1.5].map((r) => `<button class="btn small ${tts.rate === r ? 'on' : ''}" data-rate="${r}">${r}×</button>`).join('')}
    </div>
    <label class="field" style="margin-top:12px"><span>الصوت</span><select id="tts-voice"></select></label>
    <p class="caption" id="tts-status">جاهز.</p>
    <div class="note"><strong>بصراحة</strong>الصوت من متصفح جهازك، مو تسجيل بشري ولا صوت مذيع. جودته بتعتمد على الأصوات المثبّتة عندك. إذا ما عندك صوت عربي، بينطق الحروف العربية بلكنة غريبة، وأحسن حل تنزّل صوت عربي من إعدادات جهازك.</div>
  </section>`;
}

function wireReader() {
  const topicSelect = document.getElementById('reader-topic');
  const area = document.getElementById('reader-text');
  if (!topicSelect || !area) return;

  const scripts = () => read(KEY.scripts, {});
  const saveScript = () => {
    const all = scripts();
    all[topicSelect.value] = area.value;
    write(KEY.scripts, all);
  };

  topicSelect.addEventListener('change', () => {
    saveScript();
    readerTopic = topicSelect.value;
    render();
  });
  area.addEventListener('input', () => {
    clearTimeout(wireReader.timer);
    wireReader.timer = setTimeout(saveScript, 400);
  });

  const play = document.getElementById('tts-play');
  const pause = document.getElementById('tts-pause');
  const resume = document.getElementById('tts-resume');
  const stop = document.getElementById('tts-stop');
  play.addEventListener('click', () => { saveScript(); speakScript(area.value); });
  pause.addEventListener('click', () => { if ('speechSynthesis' in window) { speechSynthesis.pause(); tts.paused = true; paintTtsState(); } });
  resume.addEventListener('click', () => { if ('speechSynthesis' in window) { speechSynthesis.resume(); tts.paused = false; paintTtsState(); } });
  stop.addEventListener('click', () => { if ('speechSynthesis' in window) { speechSynthesis.cancel(); tts.speaking = false; tts.paused = false; paintTtsState(); } });
  document.querySelectorAll('[data-rate]').forEach((btn) => btn.addEventListener('click', () => {
    tts.rate = Number(btn.dataset.rate);
    render();
  }));

  const voiceSelect = document.getElementById('tts-voice');
  const fillVoices = () => {
    const voices = arabicVoices();
    voiceSelect.innerHTML = voices.length
      ? voices.map((v) => `<option value="${esc(v.voiceURI)}"${v.voiceURI === tts.voiceURI ? ' selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')
      : '<option value="">ما في صوت عربي على جهازك</option>';
    paintTtsState();
  };
  fillVoices();
  voiceSelect.addEventListener('change', () => { tts.voiceURI = voiceSelect.value; });
  if ('speechSynthesis' in window && typeof speechSynthesis.addEventListener === 'function') {
    speechSynthesis.addEventListener('voiceschanged', fillVoices);
  }
}

// ================= الشركة: امشِ وتجوّل =================
const WORLD = { w: 480, h: 360 };
const CORRIDOR = { x1: 14, y1: 150, x2: 466, y2: 210 };
const ROOMS = [
  { id: 'researcher', label: 'غرفة البحث', x: 14, y: 40, w: 140, h: 110, side: 'bottom', door: { x: 60, w: 48 }, tint: '#edf3ec' },
  { id: 'writer', label: 'غرفة الكتابة', x: 170, y: 40, w: 140, h: 110, side: 'bottom', door: { x: 216, w: 48 }, tint: '#f8f2ea' },
  { id: 'producer', label: 'غرفة المونتاج', x: 326, y: 40, w: 140, h: 110, side: 'bottom', door: { x: 372, w: 48 }, tint: '#efeaf4' },
  { id: 'publisher', label: 'غرفة النشر', x: 14, y: 210, w: 216, h: 110, side: 'top', door: { x: 98, w: 48 }, tint: '#fbf4e5' },
  { id: 'meeting', label: 'غرفة القرار', x: 246, y: 210, w: 220, h: 110, side: 'top', door: { x: 332, w: 48 }, tint: '#f3efeb' }
];
const GAME_MEMBERS = [
  { id: 'researcher', name: 'أمين', x: 112, y: 96 },
  { id: 'writer', name: 'سعد', x: 262, y: 96 },
  { id: 'producer', name: 'معاذ', x: 418, y: 96 },
  { id: 'publisher', name: 'هاني', x: 168, y: 264 }
];
const MEETING_SEATS = [[300, 240], [412, 240], [300, 292], [412, 292]];
let game = null;

function roomAt(x, y) {
  return ROOMS.find((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) || null;
}

function walkable(x, y) {
  if (x < 20 || x > WORLD.w - 20 || y < 30 || y > WORLD.h - 30) return false;
  const inCorridor = x >= CORRIDOR.x1 && x <= CORRIDOR.x2 && y >= CORRIDOR.y1 && y <= CORRIDOR.y2;
  if (inCorridor) return true;
  const room = roomAt(x, y);
  if (!room) return false;
  const nearEdge = room.side === 'bottom' ? y > room.y + room.h - 16 : y < room.y + 16;
  if (nearEdge) return x >= room.door.x && x <= room.door.x + room.door.w;
  return true;
}

function gameGreeting(member) {
  const here = items().filter((item) => stageOf(item) === member.stage);
  if (member.id === 'publisher') {
    const waiting = here.filter(waitingApproval).length;
    return waiting ? `عندي ${waiting} جاهزين وينتظروا موافقتك قبل النشر.` : 'ما في شي جاهز للنشر هلق.';
  }
  if (here.length === 0) return 'ما في شي عندي هلق. ارفع فكرة وأنا ببلّش.';
  return here.length === 1 ? `شغّال على: ${here[0].title}` : `شغّال على ${here.length} مواضيع.`;
}

function viewGame() {
  const hint = 'حرّك بإصبعك على الخريطة أو بأسهم الكيبورد. قرّب من أي عضو ليحكي معك.';
  return `
  <section class="group">
    <p class="group-label">الشركة</p>
    <h2>امشِ في المكتب</h2>
    <div class="game-wrap"><canvas id="game-canvas" aria-label="خريطة المكتب"></canvas></div>
    <div class="btn-row" id="game-goto">
      ${ROOMS.map((r) => `<button class="btn small" data-goto="${esc(r.id)}">${esc(r.label)}</button>`).join('')}
    </div>
    <div class="note" id="game-panel">اقرأ الخريطة…</div>
    <div class="btn-row"><button class="btn small" id="game-speak">اسمع العضو القريب</button></div>
    <p class="caption">${hint}</p>
  </section>`;
}

function afterRender() {
  wireReader();
  if (document.getElementById('game-canvas')) startGame();
  else stopGame();
}

function stopGame() {
  if (!game) return;
  if (game.raf) cancelAnimationFrame(game.raf);
  if (game.onKeyDown) window.removeEventListener('keydown', game.onKeyDown);
  if (game.onKeyUp) window.removeEventListener('keyup', game.onKeyUp);
  if (game.onResize) window.removeEventListener('resize', game.onResize);
  game = null;
}

function startGame() {
  stopGame();
  const canvas = document.getElementById('game-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const state = { x: 240, y: 180, keys: {}, joy: null, room: null, near: null, last: 0 };
  game = { canvas, ctx, state, raf: 0, scale: 1 };

  const resize = () => {
    if (!game || !canvas.isConnected) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const width = canvas.clientWidth || 320;
    const height = Math.round(width * 0.75);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.height = height + 'px';
    game.scale = canvas.width / WORLD.w;
  };
  resize();
  game.onResize = resize;
  window.addEventListener('resize', resize);

  const onKey = (event, down) => {
    const map = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right', W: 'up', S: 'down', A: 'left', D: 'right' };
    const dir = map[event.key];
    if (!dir) return;
    state.keys[dir] = down;
    event.preventDefault();
  };
  game.onKeyDown = (e) => onKey(e, true);
  game.onKeyUp = (e) => onKey(e, false);
  window.addEventListener('keydown', game.onKeyDown);
  window.addEventListener('keyup', game.onKeyUp);

  let joyStart = null;
  const pointerPos = (event) => {
    const rect = canvas.getBoundingClientRect();
    return { x: (event.clientX - rect.left) / rect.width * WORLD.w, y: (event.clientY - rect.top) / rect.height * WORLD.h };
  };
  game.onPointerDown = (event) => {
    joyStart = pointerPos(event);
    canvas.setPointerCapture?.(event.pointerId);
  };
  game.onPointerMove = (event) => {
    if (!joyStart) return;
    const now = pointerPos(event);
    const dx = now.x - joyStart.x;
    const dy = now.y - joyStart.y;
    const len = Math.hypot(dx, dy);
    state.joy = len < 4 ? null : { dx: dx / len, dy: dy / len };
  };
  game.onPointerUp = () => { joyStart = null; state.joy = null; };
  canvas.addEventListener('pointerdown', game.onPointerDown);
  canvas.addEventListener('pointermove', game.onPointerMove);
  canvas.addEventListener('pointerup', game.onPointerUp);
  canvas.addEventListener('pointercancel', game.onPointerUp);
  canvas.addEventListener('pointerleave', game.onPointerUp);

  document.querySelectorAll('[data-goto]').forEach((btn) => btn.addEventListener('click', () => {
    const room = ROOMS.find((r) => r.id === btn.dataset.goto);
    if (!room) return;
    const gmember = GAME_MEMBERS.find((m) => m.id === room.id);
    if (gmember) {
      state.x = Math.max(room.x + 26, gmember.x - 36);
      state.y = gmember.y;
    } else {
      state.x = room.door.x + room.door.w / 2;
      state.y = room.y + 54;
    }
    updatePanel();
  }));

  const speakBtn = document.getElementById('game-speak');
  if (speakBtn) speakBtn.addEventListener('click', () => {
    const member = state.near ? MEMBERS.find((m) => m.id === state.near.id) : null;
    if (!member) { updatePanel('قرّب من عضو أول.'); return; }
    speakScript(`${member.name}، ${member.title}. ${gameGreeting(state.near)}`);
  });

  const updatePanel = (message) => {
    const panel = document.getElementById('game-panel');
    if (!panel) return;
    const room = state.room ? ROOMS.find((r) => r.id === state.room) : null;
    const memberHere = state.near ? MEMBERS.find((m) => m.id === state.near.id) : null;
    const lines = [];
    if (memberHere) lines.push(`<strong>${esc(memberHere.name)}، ${esc(memberHere.title)}</strong><br />${esc(gameGreeting(state.near))}`);
    else if (room) {
      const stage = room.id === 'meeting' ? null : MEMBERS.find((m) => m.id === room.id).stage;
      const here = stage ? items().filter((item) => stageOf(item) === stage) : [];
      const who = room.id === 'meeting' ? 'الأربعة قاعدين عالطاولة.' : `${MEMBERS.find((m) => m.id === room.id).name} هون.`;
      lines.push(`<strong>${esc(room.label)}</strong><br />${esc(who)}${stage ? (here.length ? ` في ${here.length} موضوع بهالمرحلة.` : ' ما في موضوع بهالمرحلة.') : ''}`);
    } else lines.push('<strong>الممر</strong><br />امشِ لغرفة، أو استخدم أزرار الانتقال تحت الخريطة.');
    if (message) lines.push(esc(message));
    panel.innerHTML = lines.join('<br />');
  };

  const drawRoom = (room) => {
    const c = game.ctx;
    c.fillStyle = room.tint;
    c.fillRect(room.x, room.y, room.w, room.h);
    c.strokeStyle = '#4d3533';
    c.lineWidth = 3;
    c.strokeRect(room.x, room.y, room.w, room.h);
    // door gap
    c.strokeStyle = room.tint;
    c.lineWidth = 5;
    const dy = room.side === 'bottom' ? room.y + room.h : room.y;
    c.beginPath();
    c.moveTo(room.door.x, dy);
    c.lineTo(room.door.x + room.door.w, dy);
    c.stroke();
    c.fillStyle = room.tint;
    c.fillRect(room.x + 2, room.y + 2, room.w - 4, 20);
    c.fillStyle = '#6f5854';
    c.font = '600 11px system-ui, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(room.label, room.x + room.w / 2, room.y + 13);
    c.textBaseline = 'alphabetic';
  };

  const draw = () => {
    const c = game.ctx;
    const s = game.scale;
    c.setTransform(s, 0, 0, s, 0, 0);
    c.clearRect(0, 0, WORLD.w, WORLD.h);
    c.fillStyle = '#f4efec';
    c.fillRect(0, 0, WORLD.w, WORLD.h);
    c.fillStyle = '#efe7e1';
    c.fillRect(CORRIDOR.x1, CORRIDOR.y1, CORRIDOR.x2 - CORRIDOR.x1, CORRIDOR.y2 - CORRIDOR.y1);
    ROOMS.forEach(drawRoom);

    // table in the meeting room
    c.fillStyle = '#d9c7bb';
    c.beginPath();
    c.arc(356, 266, 18, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#4d3533';
    MEETING_SEATS.forEach(([x, y]) => {
      c.beginPath();
      c.arc(x, y, 11, 0, Math.PI * 2);
      c.fill();
    });

    GAME_MEMBERS.forEach((member) => {
      c.fillStyle = '#3b2a26';
      c.beginPath();
      c.arc(member.x, member.y, 12, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#fdfcfb';
      c.font = '600 11px system-ui, sans-serif';
      c.textAlign = 'center';
      c.fillText(member.name.slice(0, 1), member.x, member.y + 4);
      c.fillStyle = '#6f5854';
      c.font = '600 9px system-ui, sans-serif';
      c.fillText(member.name, member.x, member.y + 24);
    });

    // player
    c.fillStyle = '#7f9c7d';
    c.beginPath();
    c.arc(state.x, state.y, 11, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#3f5c3d';
    c.lineWidth = 2;
    c.stroke();
    c.fillStyle = '#fdfcfb';
    c.font = '700 9px system-ui, sans-serif';
    c.textAlign = 'center';
    c.fillText('أنت', state.x, state.y + 3);

    if (state.near) {
      const label = gameGreeting(state.near);
      c.font = '10px system-ui, sans-serif';
      const width = Math.min(262, c.measureText(label).width + 16);
      const bx = Math.max(4, Math.min(WORLD.w - width - 4, state.near.x - width / 2));
      const by = Math.max(4, state.near.y - 48);
      c.fillStyle = '#fffdfb';
      c.strokeStyle = '#d8c9bf';
      c.lineWidth = 1;
      c.beginPath();
      c.roundRect(bx, by, width, 24, 8);
      c.fill();
      c.stroke();
      c.fillStyle = '#4d3533';
      c.textAlign = 'right';
      c.fillText(label, bx + width - 8, by + 16, width - 14);
    }
  };

  const update = (dt) => {
    let dx = 0;
    let dy = 0;
    if (state.keys.up) dy -= 1;
    if (state.keys.down) dy += 1;
    if (state.keys.left) dx -= 1;
    if (state.keys.right) dx += 1;
    if (state.joy) { dx += state.joy.dx; dy += state.joy.dy; }
    const len = Math.hypot(dx, dy);
    if (len > 0) {
      const speed = 96;
      const nx = state.x + (dx / len) * speed * dt;
      const ny = state.y + (dy / len) * speed * dt;
      if (walkable(nx, state.y)) state.x = nx;
      if (walkable(state.x, ny)) state.y = ny;
    }
    const room = roomAt(state.x, state.y);
    const roomId = room ? room.id : null;
    let near = null;
    let best = 52;
    GAME_MEMBERS.forEach((member) => {
      const d = Math.hypot(member.x - state.x, member.y - state.y);
      if (d < best) { best = d; near = member; }
    });
    const changed = roomId !== state.room || (near && near.id) !== (state.near && state.near.id);
    state.room = roomId;
    state.near = near;
    if (changed) updatePanel();
  };

  const loop = (ts) => {
    if (!game) return;
    const dt = state.last ? Math.min(0.05, (ts - state.last) / 1000) : 0;
    state.last = ts;
    update(dt);
    draw();
    game.raf = requestAnimationFrame(loop);
  };
  updatePanel();
  game.raf = requestAnimationFrame(loop);
}

let readerTopic = null;

render();
