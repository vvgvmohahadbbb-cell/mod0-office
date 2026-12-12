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
  approvals: 'office-approvals.v1', chat: (id) => `office-chat-${id}.v1`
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
    <div class="btn-row"><a class="btn primary" href="#/reports">افتح التقارير</a></div>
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
    <a href="#/room"${on('/room')}>غرفة القرار</a>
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
render();
