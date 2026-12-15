/* أسئلة لعبة شجرة الأصدقاء — مشتركة بين اللعبة وصفحة التعديل */
(function () {
  const KEY = 'friendsTreeGameQuestions';

  /*
    كل سؤال: نص + رسم اختياري (visual) + خيارات + رقم الإجابة الصحيحة.
    أنواع الرسم:
      tally  جدول إشارات       rows: [{label, n}]
      picto  تمثيل بالصور      rows: [{label, icon, n}] + key (قيمة كل صورة)
      bar    تمثيل بالأعمدة    rows: [{label, n}] + axis (عنوان المحور)
      box    كيس / درج / صندوق  rows: [{label, icon, n}] + container
    الأيقونة: رمز تعبيري مثل ⚽ أو شكل مرسوم مثل cube:#9aa3ad (مكعب، بطاقة، كرة، قلب، نجمة، وجه).
  */
  const DEFAULT_QUESTIONS = [
    {
      text: 'عدد الطالبات اللاتي يفضّلن زيارة حديقة الحيوانات:',
      visual: { type: 'tally', title: 'النشاط المفضّل', axis: 'النشاط',
        rows: [{ label: 'نزهة برّية', n: 6 }, { label: 'زيارة حديقة الحيوانات', n: 5 }, { label: 'زيارة المتحف', n: 3 }] },
      options: ['5', '6', '7'], answer: 0,
    },
    {
      text: 'صوّتت 9 طالبات لمادة الرياضيات، ما المفتاح المناسب لتمثيل ذلك العدد؟',
      visual: { type: 'picto', title: 'المادة المفضّلة', key: '',
        rows: [{ label: 'الرياضيات', icon: '📐', n: 3 }, { label: 'القراءة', icon: '📕', n: 1 }, { label: 'البدنية', icon: '👟', n: 5 }] },
      options: ['1', '2', '3'], answer: 2,
    },
    {
      text: 'خمس طالبات يفضّلن فطيرة:',
      visual: { type: 'bar', title: 'الإفطار المفضّل', axis: 'عدد الطالبات',
        rows: [{ label: 'فطيرة الجبن', n: 4 }, { label: 'فطيرة البيض', n: 5 }, { label: 'فطيرة المربّى', n: 2 }] },
      options: ['الجبن', 'البيض', 'المربّى'], answer: 1,
    },
    {
      text: 'في الكيس مكعبات رمادية فقط. اختيار مكعب رمادي:',
      visual: { type: 'box', container: 'bag', title: 'الكيس',
        rows: [{ label: 'مكعب رمادي', icon: 'cube:#9aa3ad', n: 8 }] },
      options: ['أكثر إمكانية', 'مستحيل', 'أكيد'], answer: 2,
    },
    {
      text: 'اختارت حنان ملصقًا من الدرج دون أن تنظر إليه، الملصق الذي يكون التقاطه أكثر إمكانية:',
      visual: { type: 'box', container: 'drawer', title: 'درج الملصقات',
        rows: [{ label: 'قلب', icon: 'heart:#4a90e2', n: 1 }, { label: 'مكعب', icon: 'cube:#9aa3ad', n: 3 },
               { label: 'وجه مبتسم', icon: 'smile:#4a90e2', n: 5 }, { label: 'نجمة', icon: 'star:#4a90e2', n: 2 }] },
      options: ['القلب', 'الوجه المبتسم', 'النجمة'], answer: 1,
    },
    {
      text: 'في الصندوق ثلاث بطاقات حمراء. «اختيار بطاقة حمراء مستحيل». صح أم خطأ؟',
      visual: { type: 'box', container: 'box', title: 'صندوق البطاقات',
        rows: [{ label: 'بطاقة حمراء', icon: 'card:#e53935', n: 3 }] },
      options: ['صح', 'خطأ'], answer: 1,
    },
    {
      text: 'عدد الطالبات اللاتي يفضّلن كرة السلة = ؟',
      visual: { type: 'picto', title: 'الرياضة المفضّلة', key: '1',
        rows: [{ label: 'كرة القدم', icon: '⚽', n: 7 }, { label: 'كرة السلة', icon: '🏀', n: 5 }, { label: 'كرة الطاولة', icon: '🏓', n: 4 }] },
      options: ['5', '6', '7'], answer: 0,
    },
    {
      text: 'الشراب المفضّل لدى الطالبات هو:',
      visual: { type: 'bar', title: 'الشراب المفضّل', axis: 'عدد الطالبات',
        rows: [{ label: 'الحليب', n: 8 }, { label: 'الماء', n: 7 }, { label: 'عصير الليمون', n: 3 }, { label: 'عصير البرتقال', n: 6 }] },
      options: ['الماء', 'الحليب', 'الليمون'], answer: 1,
    },
    {
      text: 'من الدرج نفسه، الملصق الذي يكون التقاطه أقل إمكانية:',
      visual: { type: 'box', container: 'drawer', title: 'درج الملصقات',
        rows: [{ label: 'قلب', icon: 'heart:#4a90e2', n: 1 }, { label: 'مكعب', icon: 'cube:#9aa3ad', n: 3 },
               { label: 'وجه مبتسم', icon: 'smile:#4a90e2', n: 5 }, { label: 'نجمة', icon: 'star:#4a90e2', n: 2 }] },
      options: ['الوجه المبتسم', 'النجمة', 'القلب'], answer: 2,
    },
    // أسئلة جديدة لإكمال اللعبة (١٢ درجة في السلّم)
    {
      text: 'كم يزيد عدد اللاتي يفضّلن التفاح على اللاتي يفضّلن العنب؟',
      visual: { type: 'tally', title: 'الفاكهة المفضّلة', axis: 'الفاكهة',
        rows: [{ label: 'التفاح', n: 8 }, { label: 'الموز', n: 6 }, { label: 'العنب', n: 3 }] },
      options: ['4', '5', '6'], answer: 1,
    },
    {
      text: 'في الكيس ٤ كرات حمراء و٤ كرات زرقاء. سحب كرة حمراء:',
      visual: { type: 'box', container: 'bag', title: 'الكيس',
        rows: [{ label: 'كرة حمراء', icon: 'ball:#e53935', n: 4 }, { label: 'كرة زرقاء', icon: 'ball:#2f7de1', n: 4 }] },
      options: ['أكثر إمكانية', 'أقل إمكانية', 'متساوي الإمكانية'], answer: 2,
    },
    {
      text: 'عدد الطالبات اللاتي يفضّلن الأرانب:',
      visual: { type: 'picto', title: 'الحيوان الأليف المفضّل', key: '2',
        rows: [{ label: 'القطط', icon: '🐱', n: 4 }, { label: 'الأرانب', icon: '🐰', n: 3 }, { label: 'العصافير', icon: '🐦', n: 2 }] },
      options: ['3', '5', '6'], answer: 2,
    },
  ];

  // أرقام عربية + رموز صحيحة
  const toArabic = s => String(s ?? '')
    .replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d])
    .replace(/(^|[\s٠-٩])-(?=[\s٠-٩]|$)/g, '$1−')
    .replace(/\*/g, '×')
    .replace(/\?/g, '؟');
  const toWestern = s => String(s ?? '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));

  const clone = o => JSON.parse(JSON.stringify(o));

  const TYPES = ['tally', 'picto', 'bar', 'box'];
  const CONTAINERS = ['bag', 'drawer', 'box'];
  const MAX_N = { tally: 30, picto: 12, bar: 20, box: 12 };

  function normVisual(v) {
    if (!v || !TYPES.includes(v.type)) return null;
    const rows = (Array.isArray(v.rows) ? v.rows : []).slice(0, 6).map(r => ({
      label: toArabic(r?.label || ''),
      icon: String(r?.icon || '').trim().slice(0, 24),
      n: Math.max(0, Math.min(MAX_N[v.type], parseInt(toWestern(r?.n), 10) || 0)),
    }));
    return {
      type: v.type,
      title: toArabic(v.title || ''),
      axis: toArabic(v.axis || ''),
      key: toArabic(v.key || ''),
      container: CONTAINERS.includes(v.container) ? v.container : 'bag',
      rows,
    };
  }

  function normalize(list) {
    if (!Array.isArray(list) || !list.length) return null;
    return list.map(q => {
      const options = (Array.isArray(q?.options) ? q.options : []).slice(0, 4).map(toArabic);
      while (options.length < 2) options.push('');
      const answer = Math.min(Math.max(0, (q?.answer | 0)), options.length - 1);
      return { text: toArabic(q?.text), visual: normVisual(q?.visual), options, answer };
    });
  }

  // رابط قابل للمشاركة: الأسئلة مضمّنة في الرابط نفسه
  function encode(list) {
    const bytes = new TextEncoder().encode(JSON.stringify(list));
    let bin = '';
    bytes.forEach(b => (bin += String.fromCharCode(b)));
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function decode(str) {
    try {
      const bin = atob(str.replace(/-/g, '+').replace(/_/g, '/'));
      const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
      return normalize(JSON.parse(new TextDecoder().decode(bytes)));
    } catch (e) { return null; }
  }

  function loadSaved() {
    try { return normalize(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return null; }
  }
  function save(list) { localStorage.setItem(KEY, JSON.stringify(list)); }
  function reset() { localStorage.removeItem(KEY); }

  // اللعبة: الرابط أولاً، ثم المحفوظ على هذا الجهاز، ثم الأسئلة الأصلية
  function loadForGame() {
    const m = location.hash.match(/[#&]q=([^&]+)/);
    if (m) { const fromLink = decode(m[1]); if (fromLink) return fromLink; }
    return loadSaved() || normalize(clone(DEFAULT_QUESTIONS));
  }

  // «سؤال» مع العدد بحسب قواعد العدد والمعدود
  function countWord(n) {
    if (n === 1) return 'سؤال واحد';
    if (n === 2) return 'سؤالين';
    if (n >= 3 && n <= 10) return toArabic(n) + ' أسئلة';
    return toArabic(n) + ' سؤالًا';
  }

  /* ---------- رسم الأشكال والجداول (مشترك بين اللعبة والمعاينة في صفحة التعديل) ---------- */
  const esc = v => String(v ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const SHAPES = { cube: 'مكعب', card: 'بطاقة', ball: 'كرة', heart: 'قلب', star: 'نجمة', smile: 'وجه مبتسم' };

  function shapeSVG(shape, c) {
    const hi = '<g fill="#fff" opacity=".4">', lo = '<g fill="#000" opacity=".18">';
    let s = '';
    if (shape === 'cube') s = `<polygon points="5,14 13,6 35,6 27,14" fill="${c}"/>${hi}<polygon points="5,14 13,6 35,6 27,14"/></g>
      <rect x="5" y="14" width="22" height="22" fill="${c}"/><polygon points="27,14 35,6 35,28 27,36" fill="${c}"/>${lo}<polygon points="27,14 35,6 35,28 27,36"/></g>
      <g fill="none" stroke="#000" stroke-opacity=".25" stroke-width="1.2" stroke-linejoin="round"><polygon points="5,14 13,6 35,6 27,14"/><rect x="5" y="14" width="22" height="22"/><polygon points="27,14 35,6 35,28 27,36"/></g>`;
    else if (shape === 'card') s = `<rect x="8" y="3" width="24" height="34" rx="4" fill="${c}"/>${lo}<rect x="8" y="30" width="24" height="7" rx="3"/></g>
      <rect x="11.5" y="6.5" width="17" height="27" rx="2.5" fill="none" stroke="#fff" stroke-width="1.6" opacity=".8"/>`;
    else if (shape === 'ball') s = `<circle cx="20" cy="20" r="16" fill="${c}"/>${lo}<path d="M6 26 A16 16 0 0 0 34 26 A18 12 0 0 1 6 26Z"/></g><ellipse cx="14" cy="13" rx="5" ry="3.5" fill="#fff" opacity=".6" transform="rotate(-30 14 13)"/>`;
    else if (shape === 'heart') s = `<path d="M20 35 C4 24 2 14 8 8.5 C13 4 18 6.5 20 10.5 C22 6.5 27 4 32 8.5 C38 14 36 24 20 35Z" fill="${c}"/><ellipse cx="12" cy="13" rx="3.5" ry="2.4" fill="#fff" opacity=".55" transform="rotate(-35 12 13)"/>`;
    else if (shape === 'star') s = `<polygon points="20,3 25,14.5 37.5,15.5 28,23.5 31,36 20,29.5 9,36 12,23.5 2.5,15.5 15,14.5" fill="${c}" stroke-linejoin="round" stroke="${c}" stroke-width="2"/>${hi}<polygon points="20,3 25,14.5 20,19 15,14.5"/></g>`;
    else if (shape === 'smile') s = `<circle cx="20" cy="20" r="16" fill="#fff" stroke="${c}" stroke-width="2.6"/><circle cx="14.5" cy="16" r="2.2" fill="${c}"/><circle cx="25.5" cy="16" r="2.2" fill="${c}"/>
      <path d="M12.5 23 Q20 31 27.5 23" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`;
    return `<svg class="shp" viewBox="0 0 40 40" aria-hidden="true">${s}</svg>`;
  }

  function iconHTML(icon) {
    const m = String(icon || '').match(/^(cube|card|ball|heart|star|smile):(#[0-9a-fA-F]{3,8})$/);
    if (m) return shapeSVG(m[1], m[2]);
    return `<span class="emo">${esc(icon || '●')}</span>`;
  }

  // علامات الإشارات: كل خمس إشارات حزمة يقطعها خط مائل
  function tallyHTML(n) {
    let out = '';
    for (let left = n; left > 0; left -= 5) {
      const k = Math.min(5, left), lines = Math.min(4, k);
      let s = '';
      for (let i = 0; i < lines; i++) s += `<line x1="${5 + i * 7}" y1="3" x2="${5 + i * 7}" y2="31"/>`;
      if (k === 5) s += '<line x1="0" y1="25" x2="31" y2="9"/>';
      out += `<svg class="tg" viewBox="0 0 ${lines === 4 ? 31 : lines * 7 + 3} 34" style="width:${(lines === 4 ? 31 : lines * 7 + 3) / 34}em">${s}</svg>`;
    }
    return out || '<span class="zero">—</span>';
  }

  const BAR_COLORS = ['#ff7a59', '#3fa9f5', '#8e6cf0', '#2fbf71', '#ffb020', '#ff5fa2'];

  function visualHTML(v) {
    if (!v) return '';
    const title = v.title ? `<div class="vt">${esc(v.title)}</div>` : '';
    const rows = v.rows.filter(r => r.label.trim() || r.n);
    if (v.type === 'tally') {
      return `<div class="viz tally">${title}<table>
        <tr><th>${esc(v.axis || 'الفئة')}</th><th>الإشارات</th></tr>
        ${rows.map(r => `<tr><td>${esc(r.label)}</td><td><div class="marks">${tallyHTML(r.n)}</div></td></tr>`).join('')}
      </table></div>`;
    }
    if (v.type === 'picto') {
      return `<div class="viz picto">${title}<table>
        ${rows.map(r => `<tr><td>${r.icon ? `<span class="ri">${iconHTML(r.icon)}</span>` : ''}${esc(r.label)}</td>
          <td><div class="pics">${Array.from({ length: r.n }, () => iconHTML(r.icon)).join('')}</div></td></tr>`).join('')}
      </table><div class="key">المفتاح: كل صورة = <b>${esc(v.key || '؟')}</b>${v.key ? '' : ' استجابات'}</div></div>`;
    }
    if (v.type === 'bar') {
      const max = Math.max(5, Math.min(20, Math.max(...rows.map(r => r.n), 0) + 2));
      const step = max > 12 ? 2 : 1;
      const ticks = [];
      for (let i = 0; i <= max; i += step) ticks.push(`<i style="right:${(i / max) * 100}%">${toArabic(i)}</i>`);
      return `<div class="viz bar">${title}<div class="bars">
        ${rows.map((r, k) => `<div class="bl">${esc(r.label)}</div><div class="bt" style="--m:${max}">
          ${Array.from({ length: max }, (_, i) => `<span class="${i < r.n ? 'on' : ''}" style="--bc:${BAR_COLORS[k % 6]};--d:${i * 40}ms"></span>`).join('')}</div>`).join('')}
        <div></div><div class="ax">${ticks.join('')}</div>
      </div>${v.axis ? `<div class="axl">${esc(v.axis)}</div>` : ''}</div>`;
    }
    if (v.type === 'box') {
      let k = 0;
      const items = rows.map(r => `<div class="grp">${Array.from({ length: r.n }, () => `<span class="it" style="--r:${((k++ * 37) % 21) - 10}deg">${iconHTML(r.icon)}</span>`).join('')}</div>`).join('');
      return `<div class="viz box c-${v.container}">${title}<div class="cont"><div class="items">${items}</div></div></div>`;
    }
    return '';
  }

  // إذا طابق نصّ الخيار اسم صف له صورة في الرسم (القلب ↔ قلب) يظهر الخيار صورةً بدل الكلمة
  const bare = t => String(t || '').trim().split(/\s+/).map(w => w.replace(/^ال(?=..)/, '')).join(' ');
  function optionIcon(visual, opt) {
    if (!visual || !String(opt || '').trim()) return '';
    const r = (visual.rows || []).find(r => r.icon && r.label && bare(r.label) === bare(opt));
    return r ? r.icon : '';
  }

  window.TreeQuestions = {
    DEFAULT_QUESTIONS, normalize, toArabic, toWestern, encode, decode, loadSaved, save, reset, loadForGame, countWord,
    visualHTML, iconHTML, optionIcon, SHAPES, esc,
    defaults: () => normalize(clone(DEFAULT_QUESTIONS)),
  };
})();
