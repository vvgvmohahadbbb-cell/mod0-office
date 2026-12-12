// مكتب MOD0 — نسخة مستقلة تشتغل على أي استضافة ثابتة، وتنثبت كتطبيق.
const STAGES = ['فكرة', 'بحث', 'سكربت', 'مونتاج', 'نشر'];
const ROOM_OF = { 'فكرة': 'غرفة القرار', 'بحث': 'غرفة البحث', 'سكربت': 'غرفة الكتابة', 'مونتاج': 'غرفة المونتاج', 'نشر': 'غرفة النشر' };
const OWNER_OF = { 'فكرة': 'أنت', 'بحث': 'أمين', 'سكربت': 'سعد', 'مونتاج': 'معاذ', 'نشر': 'هاني' };
const CHANNEL_URL = 'https://youtube.com/channel/UCm9iILH0RaDxs867pd9hHvg';
const VERSION = '7';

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


// ---------- محادثة العضو: ردود جاهزة داخل التطبيق ----------
function stamp() {
  return new Date().toLocaleTimeString('ar-LB', { hour: '2-digit', minute: '2-digit' });
}

function memberProgress(member) {
  const all = items();
  const idx = STAGES.indexOf(member.stage);
  const now = all.filter((item) => stageOf(item) === member.stage);
  const done = all.filter((item) => STAGES.indexOf(stageOf(item)) > idx).length;
  return { now, done };
}

// ================= محادثة العضو: ردود مكتوبة داخل التطبيق، وكل رقم فيها من المسار الحقيقي =================
const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const AR = (value) => String(value).replace(/[0-9]/g, (d) => AR_DIGITS[Number(d)]);
const quote = (title) => `«${title}»`;

function trackFacts(member) {
  const all = items();
  const myIdx = STAGES.indexOf(member.stage);
  const now = all.filter((item) => stageOf(item) === member.stage);
  const delivered = all.filter((item) => STAGES.indexOf(stageOf(item)) > myIdx);
  const upstream = all.filter((item) => STAGES.indexOf(stageOf(item)) < myIdx);
  const published = all.filter(isPublished);
  const pending = all.filter(waitingApproval);
  return {
    all, now, delivered, upstream, published, pending, myIdx,
    nextStage: STAGES[myIdx + 1] || null,
    nextMember: MEMBERS[myIdx + 1] || null,
    count: now.length,
    total: all.length
  };
}

// أول عنوانين عند العضو، بشكل طبيعي
function titlesPhrase(list) {
  if (!list.length) return '';
  if (list.length === 1) return quote(list[0].title);
  return `${quote(list[0].title)} و${quote(list[1].title)}`;
}

function firstTitle(list) {
  return list.length ? quote(list[0].title) : '';
}

// لكل عضو صوته: أمين فصيح، سعد بالحكي، معاذ مختصر عملي، هاني تنظيمي
const VOICE = {
  researcher: {
    progress: [
      (f) => `عندي هلق ${AR(f.count)} على مرحلتي: ${titlesPhrase(f.now)}. شغلي واقف عند تحرير محل النزاع قبل الأدلة، وبعدها أرجع كل دليل لمصدره.`,
      (f) => `اللي بين إيديّ: ${titlesPhrase(f.now)}. الأدلة مجموعية، ولسا بدي أراجع أقوال أهل العلم بالجزء والصفحة قبل ما أسلّم.`
    ],
    progressEmpty: [
      (f) => `ما في موضوع واقف عندي هلق. سلّمت ${AR(f.delivered.length)} موضوع لمرحلة الكتابة، وأول ما يوصلني شي جديد ببلّش فيه منيح.`,
      (f) => `مرحلتي فاضية. اللي خلّصته ${AR(f.delivered.length)} موضوع، كل واحد فيهن مع مراجعه.`
    ],
    remaining: [
      (f) => `باقي على مرحلتي ${AR(f.count)}: ${titlesPhrase(f.now)}. ما بعطيك وقت محدد وأخلف بوعد، بس أول ما يخلص بتشوفه بمرحلة الكتابة بالتقارير.`,
      (f) => `باقي ${AR(f.count)} ${f.count === 1 ? 'موضوع' : 'مواضيع'} عندي. الشغل ما بينزل بضغطة زر: تنقيح المصادر بياخد وقته.`
    ],
    done: [
      (f) => `لسا. ${firstTitle(f.now)} بين إيديّ، ولما أخلّصها بتشوفها على مرحلة الكتابة بالتقارير.`,
      (f) => `مو كلّه. ${titlesPhrase(f.now)} لسا عندي، وباقي مراجعة الأدلة.`
    ],
    doneAll: [
      (f) => f.delivered.length ? `خلص اللي عندي. سلّمت ${AR(f.delivered.length)} موضوع للي بعدي، وما في شي واقف على مرحلتي.` : `ما في شي عندي أصلاً: لسا ما وصلني ولا موضوع.`,
      (f) => `إيه، مرحلتي فاضية: ${AR(f.delivered.length)} موضوع سلّمتهن ومصادرهن معهن.`
    ],
    slow: [
      (f) => `ما في تعطيل من ناحيتي: عندي ${AR(f.count)} موضوع على مرحلتي${f.upstream.length ? `، وفي ${AR(f.upstream.length)} لسا ما وصلوني من قبل` : ''}. كل خطوة بتنسجل بالتقارير، وما بخبّي شي.`,
      (f) => `الشغل عم يمشي، بس البحث ما بيستعجل. عندي ${AR(f.count)} موضوع${f.upstream.length ? `، و${AR(f.upstream.length)} لسا بالطريق إلي` : '، وما في شي لسا بالطريق'}.`
    ],
    when: [
      (f) => `ما عندي تاريخ أعطيك ياه وأخلف بوعد. عندي ${AR(f.count)} على مرحلتي${f.upstream.length ? `، و${AR(f.upstream.length)} لسا بالطريق` : ''}. أول ما يخلص بيبين بالتقارير.`
    ],
    ack: [
      (f, m) => `تمام، وصلت. أنا على «${m.stage}» وعندي ${AR(f.count)}.`,
      (f) => `ماشي. بكمّل شغلي وبترجع تشوف التحديث بالتقارير.`
    ],
    how: [
      () => `أبدأ بتحرير محل النزاع، بعدها الأدلة من مصادرها، بعدها الخلاف وأقوال أهل العلم، وآخر شي خلاصة ومراجع.`
    ],
    task: [
      (f, m) => `سجّلتها. بتنزل على مرحلتي «${m.stage}» وبتشوفها بالتقارير. مخرجي: ${m.output}`,
      (f, m) => `تمام، صار عندي موضوع جديد على «${m.stage}». ببلّش فيه بعد ${f.count ? firstTitle(f.now) : 'ما أخلّص اللي بين إيديّ'}.`
    ],
    edit: [
      () => `فهمت. إذا بدك تغيّر الزاوية أو المصدر، انقل الموضوع لمرحلتي من التقارير واكتبلي شو بدك بالضبط، وبرجع أحرّره.`
    ],
    greet: [
      () => `أهلًا. أنا على البحث: أراجع المسألة وأدلّتها. اسألني وين وصلت أو شو ناقص.`
    ],
    thanks: [
      () => `تسلم. أي مسألة بدك أحرّرها، اكتبها هون.`
    ],
    other: [
      (f) => `مسجّل عندي. أنا على مرحلة «بحث» وعندي ${AR(f.count)} موضوع${f.count ? `، أولّها ${firstTitle(f.now)}` : ''}. إذا بدك أعطيك تفصيل عن أي واحد فيهن، سمّيه.`,
      (f) => `سامعك. شغلي البحث والأدلة، وعندي هلق ${AR(f.count)} على مرحلتي. تحب أحكيلك عن ${f.count ? firstTitle(f.now) : 'اللي سلّمته'}؟`
    ]
  },

  writer: {
    progress: [
      (f) => `عندي ${AR(f.count)}: ${titlesPhrase(f.now)}. قاعد اكتبه بلغة إلقاء مو لغة مكتوبة، جملة قصيرة لكل مقطع.`,
      (f) => `اللي عندي هلق ${titlesPhrase(f.now)}. صار نصّه سكربت والباقي توقيت ومقاطع، وكل مقطع مسكّر لحاله.`
    ],
    progressEmpty: [
      (f) => `ما في شي عندي هلق. سلّمت ${AR(f.delivered.length)} سكربت للمونتاج، وأول ما يوصلني بحث جديد بكتبه.`,
      (f) => `مرحلتي فاضية: ${AR(f.delivered.length)} سكربت خلصوا وراحوا لمعاذ.`
    ],
    remaining: [
      (f) => `باقي ${AR(f.count)} عليّ: ${titlesPhrase(f.now)}. أول ما يخلص بيشوفه معاذ وبتبيّن بالتقارير.`,
      (f) => `باقي ${AR(f.count)} ${f.count === 1 ? 'سكربت' : 'سكربتات'} عندي. ما بحب احكي وقت وبعدين أتأخر.`
    ],
    done: [
      (f) => `لسا، ${firstTitle(f.now)} بين إيديّ. باقي عليه تظبيط المقاطع والتوقيت.`,
      (f) => `مو بعد. ${titlesPhrase(f.now)} لسا عندي، ولما يخلص بينزل على المونتاج وبتشوفه بالتقارير.`
    ],
    doneAll: [
      (f) => f.delivered.length ? `خلص. ${AR(f.delivered.length)} سكربت سلّمتهن، وما في شي واقف عندي.` : `ما في شي عندي: لسا ما وصلني ولا سكربت.`,
      (f) => `إيه خلص، مرحلتي فاضية هلق: ${AR(f.delivered.length)} سكربت راحوا لمعاذ.`
    ],
    slow: [
      (f) => `ما في تعطيل: عندي ${AR(f.count)} سكربت شغال عليهن${f.upstream.length ? `، وفي ${AR(f.upstream.length)} لسا ما وصلوني من البحث` : ''}. الكتابة بدها قعدة، مو ضغطة زر.`,
      (f) => `الشغل ماشي. عندي ${AR(f.count)} على طاولتي${f.upstream.length ? `، و${AR(f.upstream.length)} بالطريق` : ''}. كل شي بيبين بالتقارير أول بأول.`
    ],
    when: [
      (f) => `ما بعطيك وقت محدد. عندي ${AR(f.count)} سكربت${f.upstream.length ? `، و${AR(f.upstream.length)} لسا بالبحث` : ''}. الكتابة بدها قعدة.`
    ],
    ack: [
      (f) => `وصلت. أنا على السكربت وعندي ${AR(f.count)}.`,
      () => `تمام. بكمّل وبخبّرك أول ما يخلص.`
    ],
    how: [
      () => `أستلم البحث، أقسّمه لمقاطع قصيرة، وأكتبه بصيغة الحكي: جملة وحدة لكل مقطع، ونسخة للطويل ونسخة للشورت.`
    ],
    task: [
      (f, m) => `تمام، صار عندي «${m.stage}» جديد. بكتبه وأسلّمه لمعاذ، وبتشوفه بالتقارير.`,
      (f, m) => `سجّلتها. بتنزل على «${m.stage}» وببلّش فيها بعد ${f.count ? firstTitle(f.now) : 'ما أخلّص اللي عندي'}.`
    ],
    edit: [
      () => `ماشي. قوللي شو بدك يتغيّر بالنص بالضبط، وإذا بدك نغيّر الترتيب انقل الموضوع لمرحلتي من التقارير.`
    ],
    greet: [
      () => `هلا. أنا سعد، على الكتابة. اسألني وين وصلت أو شو بدك يتغيّر بالسكربت.`
    ],
    thanks: [
      () => `يعافيك. أي سكربت بدك ياه، اكتبلي هون.`
    ],
    other: [
      (f) => `فهمانك. أنا على السكربت وعندي ${AR(f.count)}${f.count ? `، أولّها ${firstTitle(f.now)}` : ''}. بدك تفصيل عن واحد فيهن؟`,
      (f) => `تمام. اللي عندي ${AR(f.count)} سكربت. إذا بدك، احكيلي عن أي موضوع وأنا بقولك وين وصلت فيه.`
    ]
  },

  producer: {
    progress: [
      (f) => `عندي ${AR(f.count)}: ${titlesPhrase(f.now)}. شغال عليه: ترتيب مشاهد ومؤثرات طبيعية، بدون موسيقى.`,
      (f) => `عندي ${titlesPhrase(f.now)}. ترتيب المشاهد صار، وباقي تظبيط الصوت والنسخة القصيرة.`
    ],
    progressEmpty: [
      (f) => `ما في شي عندي. ${AR(f.delivered.length)} فيديو خلصوا وراحوا لهاني، وأول ما يوصلني سكربت ببلّش.`,
      (f) => `فاضي هلق: ${AR(f.delivered.length)} فيديو سلّمتهن لهاني.`
    ],
    remaining: [
      (f) => `باقي ${AR(f.count)}: ${titlesPhrase(f.now)}. بيطلع على النشر أول ما يخلص.`,
      (f) => `باقي ${AR(f.count)} ${f.count === 1 ? 'فيديو' : 'فيديوهات'} عندي. المونتاج بياخد وقته.`
    ],
    done: [
      (f) => `لسا. ${firstTitle(f.now)} بالمونتاج، وباقي تظبيط الصوت.`,
      (f) => `مو بعد. ${titlesPhrase(f.now)} عندي، ولما يخلص بينزل على النشر.`
    ],
    doneAll: [
      (f) => f.delivered.length ? `خلص. ${AR(f.delivered.length)} فيديو سلّمتهم لهاني، وما في شي على طاولتي.` : `ما في شي عندي: لسا ما وصلني ولا سكربت للمونتاج.`,
      (f) => `إيه، ما في شي عندي هلق. ${AR(f.delivered.length)} فيديو ممنتجين وراحوا للنشر.`
    ],
    slow: [
      (f) => `ما في تأخير: عندي ${AR(f.count)} فيديو${f.upstream.length ? `، وفي ${AR(f.upstream.length)} لسا بالسكربت` : ''}. المونتاج بدّه وقت، والمؤثرات الطبيعية بتاخد أكتر من الموسيقى الجاهزة.`,
      (f) => `ماشي الشغل. ${AR(f.count)} عندي${f.upstream.length ? ` و${AR(f.upstream.length)} بالطريق` : ''}. أول ما يخلص بينزل على النشر.`
    ],
    when: [
      (f) => `ما في وقت محدد. عندي ${AR(f.count)} فيديو${f.upstream.length ? `، و${AR(f.upstream.length)} لسا بالسكربت` : ''}. أول ما يخلص بينزل على النشر.`
    ],
    ack: [
      (f) => `وصلت. عندي ${AR(f.count)} بالمونتاج.`,
      () => `تمام. بكمّل وبخبّرك.`
    ],
    how: [
      () => `أستلم السكربت، أرتّب المشاهد على قواعد ثابتة، أركّب مؤثرات طبيعية فقط، وبعدها نسخة للطويل ونسخة للشورت.`
    ],
    task: [
      (f, m) => `تمام، صار عندي «${m.stage}». ببلّش فيه وأسلّمه لهاني، وبتشوفه بالتقارير.`,
      (f, m) => `سجّلتها على «${m.stage}». ببلّش بعد ${f.count ? firstTitle(f.now) : 'ما أخلّص اللي عندي'}.`
    ],
    edit: [
      () => `ماشي. قوللي شو بدك يتغيّر بالمونتاج: ترتيب المشاهد، الصوت، أو النسخة القصيرة.`
    ],
    greet: [
      () => `أهلين. أنا معاذ، على المونتاج. اسألني وين وصلت أو شو بدك يتغيّر بالفيديو.`
    ],
    thanks: [
      () => `تسلم. أي فيديو بدك ياه، اكتبلي.`
    ],
    other: [
      (f) => `تمام. عندي ${AR(f.count)} فيديو بالمونتاج${f.count ? `، أولّها ${firstTitle(f.now)}` : ''}. بدك تفصيل؟`,
      (f) => `سامعك. ${AR(f.count)} عندي على طاولتي، وكل شي بيبين بالتقارير أول ما يخلص.`
    ]
  },

  publisher: {
    progress: [
      (f) => `عندي ${AR(f.count)}: ${titlesPhrase(f.now)}.${f.pending.length ? ` ومنهن ${AR(f.pending.length)} ناقصهن موافقتك قبل النشر.` : ' وكل اللي عندي موافقاتهن كاملة.'}`,
      (f) => `${titlesPhrase(f.now)}. جهّزت العنوان والوصف والكلمات المفتاحية وفكرة المصغرة${f.pending.length ? `، وناطر موافقتك على ${AR(f.pending.length)}` : ''}.`
    ],
    progressEmpty: [
      (f) => `ما في شي عندي هلق. ${AR(f.published.length)} موضوع منشور، وأول ما يوصلني فيديو ممنتج بجهّز نشره.`,
      (f) => `فاضي: كل اللي عندي خلص، و${AR(f.published.length)} موضوع منشور على القناة.`
    ],
    remaining: [
      (f) => `باقي ${AR(f.count)}: ${titlesPhrase(f.now)}.${f.pending.length ? ` وناقص موافقتك على ${AR(f.pending.length)}، وما بينشر قبلها.` : ' وكلّهن موافقاتهن كاملة.'}`,
      (f) => `باقي ${AR(f.count)} ${f.count === 1 ? 'موضوع' : 'مواضيع'} عندي. النشر بيوقف على موافقتك، مو عليّ.`
    ],
    done: [
      (f) => `لسا. ${firstTitle(f.now)} بين إيديّ${f.pending.length ? '، وناطر موافقتك عليه' : ''}.`,
      (f) => `مو بعد. ${titlesPhrase(f.now)} لسا عندي على النشر.`
    ],
    doneAll: [
      (f) => f.published.length ? `خلص اللي عندي، و${AR(f.published.length)} موضوع منشور على القناة.` : `ما في شي عندي للنشر، ولسا ما في موضوع جاهز.`,
      (f) => `إيه، ما في شي ناقص عندي. ${AR(f.published.length)} موضوع طلع للناس.`
    ],
    slow: [
      (f) => `ما في تأخير من ناحيتي: عندي ${AR(f.count)} على النشر${f.pending.length ? `، ومنهن ${AR(f.pending.length)} ناطر موافقتك` : ''}. النشر ما بيمشي إلا بموافقة شرعية وفنية.`,
      (f) => `الشغل واقف على الموافقات مو عليّ: ${AR(f.pending.length)} ناقصهن موافقة، و${AR(f.published.length)} منشورين.`
    ],
    when: [
      (f) => `النشر ما بيمشي بوقت محدّد: بيوقف على موافقتك. عندي ${AR(f.count)}${f.pending.length ? `، و${AR(f.pending.length)} ناقصهن موافقة` : ''}.`
    ],
    ack: [
      (f) => `وصلت. عندي ${AR(f.count)} على النشر${f.pending.length ? `، و${AR(f.pending.length)} ناطر موافقتك` : ''}.`,
      () => `تمام. بجهّز النشر وبخبّرك.`
    ],
    how: [
      () => `أجهّز ثلاثة عناوين، الوصف والكلمات المفتاحية، فكرة المصغرة، وبعدها مراجعة الدقة والملاءمة قبل النشر.`
    ],
    task: [
      (f, m) => `تمام، صار عندي «${m.stage}». بجهّز نشره، وبيوقف على موافقتك قبل ما يطلع.`,
      (f, m) => `سجّلتها على «${m.stage}»، وبتبين بالتقارير.`
    ],
    edit: [
      () => `ماشي. قوللي بدك تغيّر العنوان أو الوصف أو المصغرة، وأنا بظبّطها قبل النشر.`
    ],
    pending: [
      (f) => f.pending.length
        ? `ناقص موافقتك على ${AR(f.pending.length)}: ${titlesPhrase(f.pending)}. ما بينشر ولا واحد قبل الموافقة الشرعية والفنية.`
        : `ما في شي ناقص موافقة. ${AR(f.published.length)} موضوع منشور، والباقي لسا ما وصلني.`
    ],
    greet: [
      () => `أهلًا. أنا هاني، على النشر والمراجعة. اسألني وين وصلت أو شو ناقص قبل النشر.`
    ],
    thanks: [
      () => `تسلم. أي شي بدك ياه قبل النشر، اكتبلي.`
    ],
    other: [
      (f) => `تمام. عندي ${AR(f.count)} على النشر${f.pending.length ? `، و${AR(f.pending.length)} ناقصهن موافقة` : ''}. بدك أعطيك تفصيل عن واحد فيهن؟`,
      (f) => `سامعك. اللي عندي ${AR(f.count)}، و${AR(f.published.length)} منشور. تحب أحكيلك عن ${f.count ? firstTitle(f.now) : 'اللي منشور'}؟`
    ]
  }
};

// لما ما يكون في شي على مرحلته: كلام طبيعي بدل أرقام فاضية
const EMPTY_LINES = {
  researcher: {
    remaining: [
      (f) => `ما في شي باقي عندي: مرحلتي فاضية. ${AR(f.delivered.length)} موضوع سلّمتهن، و${AR(f.upstream.length)} لسا بغرفة القرار ما وصلوني.`,
      (f) => `ولا شي. كل اللي عندي خلص وراح للكتابة، و${AR(f.upstream.length)} لسا بالطريق.`
    ],
    slow: [
      (f) => `ما في شي عندي عشان يتأخر: مرحلتي فاضية هلق. ${AR(f.upstream.length)} موضوع لسا بغرفة القرار، وأول ما يوصلوني ببلّش فيهم.`,
      (f) => `التأخير مو عندي: ما في ولا موضوع على مرحلتي. ${AR(f.upstream.length)} لسا ما وصلوني.`
    ],
    other: [
      (f) => `سامعك. ما في شي واقف عندي هلق، و${AR(f.upstream.length)} موضوع لسا بغرفة القرار. تحب نحكي عن واحد فيهن؟`,
      (f) => `تمام. مرحلتي فاضية، وأنا جاهز أول ما يوصلني موضوع جديد.`
    ]
  },
  writer: {
    remaining: [
      (f) => `ما في شي باقي عندي. سكربتاتي خلصت، و${AR(f.upstream.length)} موضوع لسا بالبحث قبل ما يوصلوني.`,
      (f) => `ولا سكربت. سلّمت ${AR(f.delivered.length)} لمعاذ، والباقي لسا ما وصلني من البحث.`
    ],
    slow: [
      (f) => `ما في شي عندي يتأخر: ما في سكربت على طاولتي هلق. ${AR(f.upstream.length)} لسا بالبحث.`,
      (f) => `الشغل مو واقف عندي، ${AR(f.upstream.length)} موضوع لسا ما وصلوني من البحث.`
    ],
    other: [
      (f) => `سامعك. ما في سكربت عندي هلق، و${AR(f.upstream.length)} لسا بالبحث. أول ما يوصلني بكتبه.`,
      () => `تمام. أنا جاهز، بس ما في شي على طاولتي هلق.`
    ]
  },
  producer: {
    remaining: [
      (f) => `ما في شي باقي عندي. ${AR(f.delivered.length)} فيديو سلّمتهم لهاني، و${AR(f.upstream.length)} لسا بالسكربت.`,
      (f) => `ولا فيديو. الباقي لسا ما وصلني من الكتابة.`
    ],
    slow: [
      (f) => `ما في تأخير عندي: ما في فيديو بالمونتاج هلق. ${AR(f.upstream.length)} لسا بالسكربت.`,
      (f) => `ما في شي عندي عشان يتأخر، ${AR(f.upstream.length)} لسا قبل ما يوصلني.`
    ],
    other: [
      (f) => `تمام. ما في فيديو عندي هلق، و${AR(f.upstream.length)} لسا بالسكربت. أول ما يوصلني ببلّش.`,
      () => `ماشي. أنا فاضي وجاهز.`
    ]
  },
  publisher: {
    remaining: [
      (f) => `ما في شي باقي عندي. ${AR(f.published.length)} موضوع منشور، و${AR(f.upstream.length)} لسا قبل النشر.`,
      (f) => `ولا شي ناقص عندي هلق، و${AR(f.published.length)} منشور على القناة.`
    ],
    slow: [
      (f) => `ما في تأخير من ناحيتي: ما في شي على النشر هلق. ${AR(f.upstream.length)} لسا قبل ما يوصلني.`,
      (f) => `الشغل مو واقف عندي: ${AR(f.published.length)} منشور وما في شي ناقص.`
    ],
    other: [
      (f) => `تمام. ما في شي عندي على النشر هلق، و${AR(f.published.length)} منشور. تحب نحكي عن اللي منشور؟`,
      (f) => `سامعك. ${AR(f.published.length)} موضوع منشور، وما في شي ناقص موافقة.`
    ]
  }
};

function hashText(text) {
  let h = 0;
  for (let i = 0; i < text.length; i += 1) h = (h * 31 + text.charCodeAt(i)) % 1000003;
  return h;
}

function replyIntent(q) {
  if (/(بطيء|بطي|بيطول|كتير وقت|متأخر|تأخير|ليش هالطول|ما خلص|لهلق|صارلي|طولت)/.test(q)) return 'slow';
  if (/(متى|امتى|ايمتى|وقت|بكرا|اليوم|كم ساعة|كم يوم|قديش بدك|قديش بياخد)/.test(q)) return 'when';
  if (/(كم ضل|كم بقي|كم باقي|قديش ضل|قديش باقي|باقي|شو ضل|كم بعد)/.test(q)) return 'remaining';
  if (/(خلص|خلصت|خالص|انتهيت|جاهز|خلصتي|خلصنا)/.test(q)) return 'done';
  if (/(وين وصلت|وصلت فيه|شو وصلت|شو عملت|شو صار|شو الاخبار|اخبار|تقدم|تطور|شو عندك|وين انت|شو شغلك|وين صرت)/.test(q)) return 'progress';
  if (/(كيف بتشتغل|كيف تشتغل|شو الطريقة|من وين بتجيب|كيف تعمل|شو بتعمل بالضبط)/.test(q)) return 'how';
  if (/(ناقص|موافق|موافقة|نشر|ينتظر)/.test(q)) return 'pending';
  if (/(مهمة|شغل جديد|اعمل|ابدا|اشتغل|بدي منك|طلب|جهز|نفذ|ضيف)/.test(q)) return 'task';
  if (/(مشكل|خطا|غلط|ما عجبني|بدل|عدل|غير|زبط|صحح)/.test(q)) return 'edit';
  if (/(شكرا|مشكور|يعطيك|تسلم|الله يبارك|يعافيك)/.test(q)) return 'thanks';
  if (/(سلام|مرحبا|هلا|اهلا|كيفك|شو اخبارك|كيف حالك|صباح|مساء|هاي)/.test(q)) return 'greet';
  if (/(^| )(وصلت|تمام|طيب|اوك|ماشي|ايوه|اي|نعم|اكيد|حلو)( |$)/.test(q)) return 'ack';
  return 'other';
}

function replyFor(member, text, nonce) {
  const f = trackFacts(member);
  const voice = VOICE[member.id] || VOICE.researcher;
  const raw = String(text == null ? '' : text);
  const q = ` ${raw.replace(/[.,!؟?،؛:…"'«»]/g, ' ').replace(/\s+/g, ' ')} `;
  let intent = replyIntent(q);
  if (intent === 'progress' && f.count === 0) intent = 'progressEmpty';
  if (intent === 'done' && f.count === 0) intent = 'doneAll';
  let bucket = voice[intent] || voice.other;
  if (f.count === 0) {
    const emptySet = EMPTY_LINES[member.id] || {};
    if (intent === 'remaining' && emptySet.remaining) bucket = emptySet.remaining;
    else if (intent === 'slow' && emptySet.slow) bucket = emptySet.slow;
    else if (intent === 'other' && emptySet.other) bucket = emptySet.other;
  }
  const pick = bucket[hashText(`${member.id}|${q}|${nonce || 0}`) % bucket.length];
  return pick(f, member);
}

function addTaskFor(member, title, note) {
  const id = `task-${Date.now()}`;
  state.ideas.push({ id, title, angle: note || 'مهمة منك مباشرة', sourceLabel: 'بلا مصدر محدد بعد', sourceHref: '', kind: 'حكم', format: 'طويل' });
  write(KEY.ideas, state.ideas);
  state.stages[id] = member.stage;
  write(KEY.stages, state.stages);
  const thread = read(KEY.chat(member.id), []);
  thread.push({ at: stamp(), text: `مهمة جديدة: ${title}${note ? ' — ' + note : ''}`, from: 'me' });
  const f = trackFacts(member);
  const total = f.count;
  thread.push({ at: stamp(), text: `${member.name}: صار عندي «${title}» على «${member.stage}». صار عندي ${AR(total)} ${total === 1 ? 'موضوع' : 'مواضيع'}، وبتشوفه بالتقارير.`, from: 'them' });
  write(KEY.chat(member.id), thread);
}

const typingState = {};

function talkHtml(member, opts) {
  const compact = !!(opts && opts.compact);
  const p = memberProgress(member);
  const thread = read(KEY.chat(member.id), []);
  const shown = thread.slice(compact ? -4 : -20);
  const rows = shown.map((m) => {
    const mine = m.from !== 'them';
    return `<li class="talk-${mine ? 'me' : 'them'}"><time>${esc(m.at || '')}</time>${esc(m.text)}</li>`;
  }).join('');
  const nowList = p.now.length
    ? `<ul class="talk-now">${p.now.slice(0, 4).map((item) => `<li>${esc(item.title)} <span class="talk-stage">${esc(stageOf(item))}</span></li>`).join('')}</ul>`
    : '<p class="caption">ما في موضوع واقف عنده هلق.</p>';
  return `<div data-talk="${esc(member.id)}">
    <div class="talk-head">
      <strong>${esc(member.name)}، ${esc(member.title)}</strong>
      <span class="talk-stat">عنده ${AR(p.now.length)} · سلّم ${AR(p.done)}</span>
    </div>
    ${compact ? '' : '<p class="caption" style="margin:2px 0 6px">شغله الآن</p>'}
    ${nowList}
    <ul class="talk-log">${rows || '<li class="talk-them">اكتبلي تحت وأنا بجاوبك.</li>'}${typingState[member.id] ? '<li class="talk-them"><em>يكتب…</em></li>' : ''}</ul>
    <div class="talk-send">
      <input data-talk-input type="text" placeholder="اكتب لـ ${esc(member.name)}…" />
      <button class="btn small primary" data-talk-send>أرسل</button>
    </div>
    <div class="btn-row">
      <button class="btn small" data-talk-speak>اسمع ردّه</button>
    </div>
    <details class="talk-task">
      <summary>اعطيه مهمة جديدة</summary>
      <label class="field"><span>عنوان المهمة</span><input data-task-title type="text" placeholder="مثال: حلقة عن صلاة المسافر" /></label>
      <label class="field"><span>ملاحظة (اختياري)</span><input data-task-note type="text" placeholder="شو بدك يركز عليه" /></label>
      <button class="btn small primary" data-task-add>ضيفها عند ${esc(member.name)}</button>
    </details>
    <p class="caption">الردود مكتوبة جوّا التطبيق وبتتختار حسب كلماتك، وكل رقم فيها من مسارك الحقيقي. ما في ذكاء اصطناعي ولا شخص حقيقي بيرد. المهمة اللي بتضيفها بتنزل على مرحلته وبتبين بالتقارير.</p>
  </div>`;
}

function wireTalk(root, member, refresh) {
  if (!root || !member) return;
  const input = root.querySelector('[data-talk-input]');
  const send = root.querySelector('[data-talk-send]');
  const doSend = () => {
    if (!input) return;
    const text = (input.value || '').trim();
    if (!text) return;
    const thread = read(KEY.chat(member.id), []);
    thread.push({ at: stamp(), text, from: 'me' });
    write(KEY.chat(member.id), thread);
    typingState[member.id] = true;
    refresh();
    window.setTimeout(() => {
      typingState[member.id] = false;
      const latest = read(KEY.chat(member.id), []);
      latest.push({ at: stamp(), text: replyFor(member, text, latest.length), from: 'them' });
      write(KEY.chat(member.id), latest);
      refresh();
    }, 600 + Math.min(900, text.length * 30));
  };
  if (send) send.addEventListener('click', doSend);
  if (input) input.addEventListener('keydown', (event) => { if (event.key === 'Enter') { event.preventDefault(); doSend(); } });
  const speak = root.querySelector('[data-talk-speak]');
  if (speak) speak.addEventListener('click', () => {
    const thread = read(KEY.chat(member.id), []);
    const last = [...thread].reverse().find((m) => m.from === 'them');
    speakScript(`${member.name}. ${last ? last.text : member.task}`);
  });
  const log = root.querySelector('.talk-log');
  if (log) log.scrollTop = log.scrollHeight;
  const add = root.querySelector('[data-task-add]');
  if (add) add.addEventListener('click', () => {
    const titleEl = root.querySelector('[data-task-title]');
    const noteEl = root.querySelector('[data-task-note]');
    const title = (titleEl.value || '').trim();
    if (!title) return;
    addTaskFor(member, title, (noteEl.value || '').trim());
    refresh();
  });
}

function viewMember(member) {
  const all = items();
  const here = all.filter((item) => stageOf(item) === member.stage);
  const from = member.id === 'researcher' ? 'غرفة القرار' : MEMBERS[MEMBERS.indexOf(member) - 1].name;
  const next = member.id === 'publisher' ? 'النشر على القناة بعد موافقتك' : MEMBERS[MEMBERS.indexOf(member) + 1].name;
  const work = here.length === 0
    ? `<p class="caption">ما في حلقة واقفة عنده الآن. انقل موضوع لمرحلته من التقارير، أو ارفع فكرة في غرفة القرار.</p>`
    : here.map((item) => `<div class="rows" style="margin-bottom:8px"><div class="row"><span><span class="rname">${esc(item.title)}</span><span class="rdetail">جاي من: ${esc(from)} · رايح لـ: ${esc(next)}</span></span><span class="rvalue">${esc(stageOf(item))}</span></div></div>`).join('');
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
    ${talkHtml(member)}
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
    <p class="closing">الاسم MOD0، والأدوار والمخرجات من خطتك. قناة العمل: <a href="${CHANNEL_URL}" target="_blank" rel="noopener">قاسم الصفدي على يوتيوب</a>. كل شي محفوظ على جهازك. نسخة ${VERSION}.</p>`;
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

  const talkRoot = document.querySelector('[data-talk]');
  if (talkRoot) {
    const member = MEMBERS.find((m) => m.id === talkRoot.dataset.talk);
    wireTalk(talkRoot, member, render);
  }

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

// ================= الشركة: مكتب ثلاثي الأبعاد =================
const OFFICE = {
  corridor: { x1: 0.7, z1: 7.5, x2: 23.3, z2: 10.5 },
  rooms: [
    { id: 'researcher', label: 'غرفة البحث', x1: 0.7, z1: 2, x2: 7.7, z2: 7.5, side: 'south', tint: '#d8e6d6' },
    { id: 'writer', label: 'غرفة الكتابة', x1: 8.4, z1: 2, x2: 15.4, z2: 7.5, side: 'south', tint: '#efe0cb' },
    { id: 'producer', label: 'غرفة المونتاج', x1: 16.1, z1: 2, x2: 23.3, z2: 7.5, side: 'south', tint: '#e2d8ef' },
    { id: 'publisher', label: 'غرفة النشر', x1: 0.7, z1: 10.5, x2: 11, z2: 16, side: 'north', tint: '#f3e3bd' },
    { id: 'meeting', label: 'غرفة القرار', x1: 11.7, z1: 10.5, x2: 23.3, z2: 16, side: 'north', tint: '#e7dcd3' }
  ]
};
const GAME_MEMBERS = [
  { id: 'researcher', name: 'أمين', x: 4.4, z: 5.0, color: '#3b2a26' },
  { id: 'writer', name: 'سعد', x: 11.6, z: 5.0, color: '#3b2a26' },
  { id: 'producer', name: 'معاذ', x: 19.6, z: 5.0, color: '#3b2a26' },
  { id: 'publisher', name: 'هاني', x: 5.6, z: 13.4, color: '#3b2a26' }
];
const MEETING_SEATS = [[15.4, 12.4], [19.6, 12.4], [15.4, 14.6], [19.6, 14.6]];
const WALL_H = 1.15;
let game = null;

function officeRoomAt(x, z) {
  return OFFICE.rooms.find((r) => x >= r.x1 && x <= r.x2 && z >= r.z1 && z <= r.z2) || null;
}

function officeWalkable(x, z) {
  if (x < 1.1 || x > 22.9 || z < 2.4 || z > 15.6) return false;
  const c = OFFICE.corridor;
  if (x >= c.x1 && x <= c.x2 && z >= c.z1 && z <= c.z2) return true;
  const room = officeRoomAt(x, z);
  if (!room) return false;
  const doorC = (room.x1 + room.x2) / 2;
  const inDoor = Math.abs(x - doorC) < 1.3;
  const nearEdge = room.side === 'south' ? z > room.z2 - 0.9 : z < room.z1 + 0.9;
  if (nearEdge && !inDoor) return false;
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
  return `
  <section class="group">
    <p class="group-label">الشركة</p>
    <h2>امشِ في المكتب</h2>
    <div class="game-wrap"><canvas id="game-canvas" aria-label="مكتب ثلاثي الأبعاد"></canvas></div>
    <div class="btn-row" id="game-goto">
      ${OFFICE.rooms.map((r) => `<button class="btn small" data-goto="${esc(r.id)}">${esc(r.label)}</button>`).join('')}
    </div>
    <div class="note" id="game-panel">اقرأ الخريطة…</div>
    <div class="btn-row"><button class="btn small" id="game-speak">اسمع العضو القريب</button></div>
    <p class="caption">حرّك بإصبعك على الشاشة أو بأسهم الكيبورد. قرّب من أي عضو ليحكي معك.</p>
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

let gameToken = 0;
async function startGame() {
  stopGame();
  const token = ++gameToken;
  const canvas = document.getElementById('game-canvas');
  if (!canvas) return;
  let THREE;
  try {
    THREE = await import('./three.module.min.js');
  } catch (error) {
    canvas.insertAdjacentHTML('afterend', '<p class="caption">ما قدرنا نحمّل ملف الـ3D. جرّب تحديث الصفحة، أو استعمل التابات: المحادثات والتقارير شغالة بدون الـ3D.</p>');
    return;
  }
  if (token !== gameToken || !canvas.isConnected) return;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (error) {
    canvas.insertAdjacentHTML('afterend', '<p class="caption">جهازك ما بيدعم WebGL، فما فينا نعرض المكتب ثلاثي الأبعاد. المحادثات والتقارير شغالة عادي من التابات.</p>');
    return;
  }

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf4efec);
  scene.fog = new THREE.Fog(0xf4efec, 20, 46);

  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 120);
  const state = { x: 12, z: 9, keys: {}, joy: null, room: null, near: null, last: 0, face: 0 };
  const camTarget = new THREE.Vector3(state.x, 1.45, state.z + 1.6);
  const camPos = new THREE.Vector3(state.x, 5.1, state.z - 6.0);
  camera.position.copy(camPos);
  camera.lookAt(camTarget);

  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  if ('outputColorSpace' in renderer) renderer.outputColorSpace = THREE.SRGBColorSpace;

  // ---- إضاءة ----
  const hemi = new THREE.HemisphereLight(0xfff6ec, 0xcdbcb1, 1.0);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff1df, 1.55);
  sun.position.set(9, 16, -5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -16;
  sun.shadow.camera.right = 16;
  sun.shadow.camera.top = 16;
  sun.shadow.camera.bottom = -16;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 48;
  sun.shadow.bias = -0.0007;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xdfe8ff, 0.28);
  fill.position.set(-10, 9, 10);
  scene.add(fill);
  scene.add(new THREE.AmbientLight(0xffffff, 0.12));

  // ---- مواد ----
  const mat = (color, roughness, metalness) => new THREE.MeshStandardMaterial({ color, roughness: roughness ?? 0.9, metalness: metalness ?? 0 });
  const M = {
    ground: mat(0xe2d7cb, 1),
    corridor: mat(0xe4d8ce, 1),
    wall: mat(0xe9dcd1, 0.95),
    wallEdge: mat(0xd6c2b4, 0.95),
    wood: mat(0xc9a184, 0.75),
    woodDark: mat(0xa07f66, 0.8),
    metal: mat(0x8d8f93, 0.45, 0.55),
    screen: new THREE.MeshStandardMaterial({ color: 0x2b343a, roughness: 0.32, metalness: 0.25, emissive: 0x22303a, emissiveIntensity: 0.9 }),
    plantPot: mat(0xc2a08c, 0.9),
    leaf: mat(0x6f8f63, 0.95),
    chair: mat(0x4a3a35, 0.85),
    rug: mat(0xd9c6b8, 1)
  };
  const roomFloorMat = (tint) => new THREE.MeshStandardMaterial({ color: new THREE.Color(tint), roughness: 1, metalness: 0 });

  const box = (w, h, d, material, x, y, z, opts) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.position.set(x, y, z);
    mesh.castShadow = !(opts && opts.noCast);
    mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
  };

  const labelSprite = (text, options) => {
    const opts = options || {};
    const font = `${opts.weight || 600} ${opts.size || 30}px system-ui, -apple-system, sans-serif`;
    const probe = document.createElement('canvas').getContext('2d');
    probe.font = font;
    const pad = 16;
    const width = Math.ceil(probe.measureText(text).width) + pad * 2;
    const height = (opts.size || 30) + 22;
    const canvas2 = document.createElement('canvas');
    canvas2.width = width;
    canvas2.height = height;
    const g = canvas2.getContext('2d');
    g.font = font;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = opts.bg || 'rgba(255,253,251,0.95)';
    const r = 14;
    g.beginPath();
    g.moveTo(r, 0);
    g.lineTo(width - r, 0);
    g.quadraticCurveTo(width, 0, width, r);
    g.lineTo(width, height - r);
    g.quadraticCurveTo(width, height, width - r, height);
    g.lineTo(r, height);
    g.quadraticCurveTo(0, height, 0, height - r);
    g.lineTo(0, r);
    g.quadraticCurveTo(0, 0, r, 0);
    g.closePath();
    g.fill();
    g.fillStyle = opts.color || '#5b4642';
    g.fillText(text, width / 2, height / 2 + 1);
    const texture = new THREE.CanvasTexture(canvas2);
    if ('colorSpace' in texture) texture.colorSpace = THREE.SRGBColorSpace;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false }));
    const scale = opts.scale || 0.011;
    sprite.scale.set(width * scale, height * scale, 1);
    return sprite;
  };

  // ---- الأرض والغرف ----
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), M.ground);
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(12, -0.02, 9);
  ground.receiveShadow = true;
  scene.add(ground);

  const corridor = new THREE.Mesh(
    new THREE.PlaneGeometry(OFFICE.corridor.x2 - OFFICE.corridor.x1, OFFICE.corridor.z2 - OFFICE.corridor.z1),
    M.corridor
  );
  corridor.rotation.x = -Math.PI / 2;
  corridor.position.set((OFFICE.corridor.x1 + OFFICE.corridor.x2) / 2, 0.005, (OFFICE.corridor.z1 + OFFICE.corridor.z2) / 2);
  corridor.receiveShadow = true;
  scene.add(corridor);

  const runner = new THREE.Mesh(new THREE.PlaneGeometry(OFFICE.corridor.x2 - OFFICE.corridor.x1 - 2, 1.5), mat(0xcbb0a0, 1));
  runner.rotation.x = -Math.PI / 2;
  runner.position.set((OFFICE.corridor.x1 + OFFICE.corridor.x2) / 2, 0.012, (OFFICE.corridor.z1 + OFFICE.corridor.z2) / 2);
  runner.receiveShadow = true;
  scene.add(runner);

  [OFFICE.corridor.x1 + 1.6, OFFICE.corridor.x2 - 1.6].forEach((bx) => {
    box(1.6, 0.12, 0.6, M.wood, bx, 0.46, (OFFICE.corridor.z1 + OFFICE.corridor.z2) / 2);
    box(0.12, 0.44, 0.5, M.woodDark, bx - 0.6, 0.22, (OFFICE.corridor.z1 + OFFICE.corridor.z2) / 2);
    box(0.12, 0.44, 0.5, M.woodDark, bx + 0.6, 0.22, (OFFICE.corridor.z1 + OFFICE.corridor.z2) / 2);
  });

  const H = 1.35;
  const T = 0.16;
  const wallAt = (x1, z1, x2, z2) => {
    const len = Math.hypot(x2 - x1, z2 - z1);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(len, H, T), M.wall);
    mesh.position.set((x1 + x2) / 2, H / 2, (z1 + z2) / 2);
    mesh.rotation.y = Math.atan2(-(z2 - z1), x2 - x1);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(len, 0.06, T + 0.06), M.wallEdge);
    cap.position.set(mesh.position.x, H + 0.03, mesh.position.z);
    cap.rotation.y = mesh.rotation.y;
    cap.castShadow = true;
    scene.add(cap);
    return mesh;
  };

  OFFICE.rooms.forEach((room) => {
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(room.x2 - room.x1, room.z2 - room.z1), roomFloorMat(room.tint));
    floor.rotation.x = -Math.PI / 2;
    floor.position.set((room.x1 + room.x2) / 2, 0.008, (room.z1 + room.z2) / 2);
    floor.receiveShadow = true;
    scene.add(floor);

    const doorC = (room.x1 + room.x2) / 2;
    const d1 = doorC - 1.3;
    const d2 = doorC + 1.3;
    wallAt(room.x1, room.z1, room.x2, room.z1);
    wallAt(room.x1, room.z2, room.x2, room.z2);
    wallAt(room.x1, room.z1, room.x1, room.z2);
    wallAt(room.x2, room.z1, room.x2, room.z2);
    const edgeZ = room.side === 'south' ? room.z2 : room.z1;
    wallAt(room.x1, edgeZ, d1, edgeZ);
    wallAt(d2, edgeZ, room.x2, edgeZ);

    const label = labelSprite(room.label, { size: 24, scale: 0.0062 });
    label.position.set(room.x1 + 1.9, H + 1.55, room.z2 - 0.4);
    scene.add(label);

    // مكتب وكرسي وشاشة ونبتة
    const cx = (room.x1 + room.x2) / 2;
    const cz = room.side === 'south' ? room.z1 + 2.1 : room.z2 - 2.1;
    box(2.6, 0.08, 1.1, M.wood, cx, 0.74, cz);
    box(0.1, 0.74, 0.1, M.woodDark, cx - 1.2, 0.37, cz - 0.45);
    box(0.1, 0.74, 0.1, M.woodDark, cx + 1.2, 0.37, cz - 0.45);
    box(0.1, 0.74, 0.1, M.woodDark, cx - 1.2, 0.37, cz + 0.45);
    box(0.1, 0.74, 0.1, M.woodDark, cx + 1.2, 0.37, cz + 0.45);
    box(0.75, 0.5, 0.05, M.screen, cx - 0.35, 1.02, cz - 0.3);
    box(0.08, 0.18, 0.08, M.metal, cx - 0.35, 0.85, cz - 0.3);
    box(0.55, 0.06, 0.5, M.chair, cx + 0.75, 0.42, cz + 0.85);
    box(0.5, 0.55, 0.06, M.chair, cx + 0.75, 0.7, cz + 1.08);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.34, 12), M.plantPot);
    pot.position.set(room.x2 - 0.55, 0.17, cz + 0.4);
    pot.castShadow = true;
    scene.add(pot);
    const leaves = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 10), M.leaf);
    leaves.position.set(room.x2 - 0.55, 0.62, cz + 0.4);
    leaves.castShadow = true;
    scene.add(leaves);

    // رف جانبي ونبتة بالزاوية
    box(1.5, 0.08, 0.34, M.wood, room.x1 + 1.15, 1.05, room.side === 'south' ? room.z1 + 0.32 : room.z2 - 0.32);
    box(1.5, 0.08, 0.34, M.wood, room.x1 + 1.15, 0.62, room.side === 'south' ? room.z1 + 0.32 : room.z2 - 0.32);
    const pot2 = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.2, 0.38, 12), M.plantPot);
    pot2.position.set(room.x2 - 0.6, 0.19, room.side === 'south' ? room.z2 - 0.6 : room.z1 + 0.6);
    pot2.castShadow = true;
    scene.add(pot2);
    const leaves2 = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), M.leaf);
    leaves2.position.set(room.x2 - 0.6, 0.66, room.side === 'south' ? room.z2 - 0.6 : room.z1 + 0.6);
    leaves2.castShadow = true;
    scene.add(leaves2);
  });

  // طاولة القرار
  const table = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.1, 28), M.wood);
  table.position.set(17.5, 0.76, 13.5);
  table.castShadow = true;
  table.receiveShadow = true;
  scene.add(table);
  const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.76, 16), M.woodDark);
  leg.position.set(17.5, 0.38, 13.5);
  leg.castShadow = true;
  scene.add(leg);
  const rug = new THREE.Mesh(new THREE.CircleGeometry(3.2, 32), M.rug);
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(17.5, 0.012, 13.5);
  rug.receiveShadow = true;
  scene.add(rug);

  // ---- الشخصيات ----
  const SHIRTS = [0x8fb3d0, 0xd98f6d, 0x86bd9c, 0xb392c6, 0xd6c07a, 0x9aa9bb, 0xc98f9a, 0x8fbdb8];
  const makePerson = (name, color, options) => {
    const opts = options || {};
    const group = new THREE.Group();
    const shirt = opts.shirt !== undefined ? opts.shirt : SHIRTS[0];
    const bodyMat = new THREE.MeshStandardMaterial({ color: shirt, roughness: 0.78, metalness: 0 });
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.5, 6, 16), bodyMat);
    body.position.y = 0.6;
    body.castShadow = true;
    group.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 20, 16), mat(0xf0d2b6, 0.85));
    head.position.y = 1.14;
    head.castShadow = true;
    group.add(head);
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.196, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.58), mat(0x2f2523, 0.9));
    hair.position.y = 1.16;
    hair.castShadow = true;
    group.add(hair);
    if (!opts.noName) {
      const tag = labelSprite(name, { size: 26, scale: 0.0086, weight: 700 });
      tag.position.y = 1.68;
      group.add(tag);
    }
    if (opts.ring) {
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.34, 0.44, 24), new THREE.MeshBasicMaterial({ color: 0x7f9c7d, transparent: true, opacity: 0.85, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.02;
      group.add(ring);
    }
    group.userData.body = body;
    group.userData.head = head;
    scene.add(group);
    return group;
  };

  const memberMeshes = GAME_MEMBERS.map((member, index) => {
    const mesh = makePerson(member.name, member.color, { shirt: SHIRTS[index % SHIRTS.length] });
    mesh.position.set(member.x, 0, member.z);
    return { member, mesh };
  });

  MEETING_SEATS.forEach(([x, z], index) => {
    const mesh = makePerson('', 0x4a3a35, { noName: true, shirt: SHIRTS[(index + 3) % SHIRTS.length] });
    mesh.position.set(x, 0, z);
    mesh.rotation.y = Math.atan2(17.5 - x, 13.5 - z);
    mesh.userData.seat = index;
    return mesh;
  });

  const player = makePerson('أنت', 0x7f9c7d, { ring: true, shirt: 0x7f9c7d });
  player.position.set(state.x, 0, state.z);

  // ---- التحكم ----
  const onKey = (event, down) => {
    const map = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right', W: 'up', S: 'down', A: 'left', D: 'right' };
    const dir = map[event.key];
    if (!dir) return;
    state.keys[dir] = down;
    event.preventDefault();
  };
  const onKeyDown = (e) => onKey(e, true);
  const onKeyUp = (e) => onKey(e, false);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  let joyStart = null;
  const onPointerDown = (event) => { joyStart = { x: event.clientX, y: event.clientY }; canvas.setPointerCapture?.(event.pointerId); };
  const onPointerMove = (event) => {
    if (!joyStart) return;
    const dx = event.clientX - joyStart.x;
    const dy = event.clientY - joyStart.y;
    const len = Math.hypot(dx, dy);
    state.joy = len < 8 ? null : { dx: dx / len, dy: dy / len };
  };
  const onPointerUp = () => { joyStart = null; state.joy = null; };
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerUp);
  canvas.addEventListener('pointerleave', onPointerUp);

  document.querySelectorAll('[data-goto]').forEach((btn) => btn.addEventListener('click', () => {
    const room = OFFICE.rooms.find((r) => r.id === btn.dataset.goto);
    if (!room) return;
    const member = GAME_MEMBERS.find((m) => m.id === room.id);
    if (member) { state.x = member.x + 1.15; state.z = member.z - 1.35; }
    else { state.x = (room.x1 + room.x2) / 2; state.z = (room.z1 + room.z2) / 2 + 0.8; }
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
    const room = state.room ? OFFICE.rooms.find((r) => r.id === state.room) : null;
    const memberHere = state.near ? MEMBERS.find((m) => m.id === state.near.id) : null;
    if (memberHere) {
      panel.classList.add('is-talk');
      panel.innerHTML = talkHtml(memberHere, { compact: true });
      if (message) panel.insertAdjacentHTML('beforeend', `<p class="caption">${esc(message)}</p>`);
      wireTalk(panel, memberHere, () => updatePanel());
      return;
    }
    panel.classList.remove('is-talk');
    const lines = [];
    if (room) {
      const stage = room.id === 'meeting' ? null : MEMBERS.find((m) => m.id === room.id).stage;
      const here = stage ? items().filter((item) => stageOf(item) === stage) : [];
      const who = room.id === 'meeting' ? 'الأربعة قاعدين عالطاولة.' : `${MEMBERS.find((m) => m.id === room.id).name} هون.`;
      lines.push(`<strong>${esc(room.label)}</strong><br />${esc(who)}${stage ? (here.length ? ` في ${here.length} موضوع بهالمرحلة.` : ' ما في موضوع بهالمرحلة.') : ''}`);
    } else lines.push('<strong>الممر</strong><br />امشِ لغرفة، أو استخدم أزرار الانتقال تحت الخريطة.');
    if (message) lines.push(esc(message));
    panel.innerHTML = lines.join('<br />');
  };

  const resize = () => {
    if (!canvas.isConnected) return;
    const dpr = Math.min((navigator.hardwareConcurrency || 4) <= 4 ? 1.4 : 1.8, window.devicePixelRatio || 1);
    const width = canvas.clientWidth || 320;
    const height = Math.round(width * 0.72);
    canvas.style.height = height + 'px';
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener('resize', resize);

  const update = (dt) => {
    let dx = 0;
    let dz = 0;
    if (state.keys.up) dz += 1;
    if (state.keys.down) dz -= 1;
    if (state.keys.left) dx -= 1;
    if (state.keys.right) dx += 1;
    if (state.joy) { dx += state.joy.dx; dz -= state.joy.dy; }
    const len = Math.hypot(dx, dz);
    if (len > 0.01) {
      const speed = 3.3;
      const nx = state.x + (dx / len) * speed * dt;
      const nz = state.z + (dz / len) * speed * dt;
      if (officeWalkable(nx, state.z)) state.x = nx;
      if (officeWalkable(state.x, nz)) state.z = nz;
      state.face = Math.atan2(dx, dz);
    }
    player.position.x += (state.x - player.position.x) * Math.min(1, dt * 14);
    player.position.z += (state.z - player.position.z) * Math.min(1, dt * 14);
    player.rotation.y += ((state.face || 0) - player.rotation.y) * Math.min(1, dt * 10);

    const room = officeRoomAt(state.x, state.z);
    const roomId = room ? room.id : null;
    let near = null;
    let best = 1.9;
    GAME_MEMBERS.forEach((member) => {
      const d = Math.hypot(member.x - state.x, member.z - state.z);
      if (d < best) { best = d; near = member; }
    });
    const changed = roomId !== state.room || (near && near.id) !== (state.near && state.near.id);
    state.room = roomId;
    state.near = near;
    if (changed) updatePanel();

    memberMeshes.forEach(({ mesh }, index) => {
      const target = state.near && state.near.id === GAME_MEMBERS[index].id ? Math.atan2(state.x - GAME_MEMBERS[index].x, state.z - GAME_MEMBERS[index].z) : 0;
      mesh.rotation.y += (target - mesh.rotation.y) * Math.min(1, dt * 5);
      mesh.position.y = Math.sin(performance.now() / 900 + index) * 0.012;
    });

    camPos.set(state.x, 5.1, state.z - 6.0);
    camTarget.set(state.x, 1.45, state.z + 1.6);
    camera.position.lerp(camPos, Math.min(1, dt * 5));
    camera.lookAt(camTarget);
    sun.position.set(state.x + 9, 16, state.z - 5);
    sun.target.position.set(state.x, 0, state.z);
    sun.target.updateMatrixWorld();
  };

  const clock = new THREE.Clock();
  const loop = () => {
    if (!game) return;
    const dt = Math.min(0.05, clock.getDelta());
    update(dt);
    renderer.render(scene, camera);
    game.raf = requestAnimationFrame(loop);
  };

  game = { canvas, renderer, scene, camera, state, raf: 0, onKeyDown, onKeyUp, onResize: resize, dispose: () => { renderer.dispose(); } };
  resize();
  scene.add(sun.target);
  updatePanel();
  game.raf = requestAnimationFrame(loop);
}

let readerTopic = null;

render();
