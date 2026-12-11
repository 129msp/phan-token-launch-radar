'use strict';
const data = window.RADAR;
const byId = id => document.getElementById(id);
const usd = value => new Intl.NumberFormat('en-US', {style:'currency', currency:'USD', notation:'compact', maximumFractionDigits:2}).format(value);
const pct = value => value == null ? 'Unreported' : (value > 0 ? '+' : '') + value.toFixed(1) + '%';
function element(tag, text, cls) {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}
function protocolLink(row, text) {
  const link = element('a',text);
  link.href = '#' + encodeURIComponent(row.slug);
  return link;
}
function metric(title,value) {
  const box = element('div',null,'metric');
  box.append(element('span',title),element('strong',value));
  return box;
}
function populate(id,values) {
  for (const value of [...new Set(values.filter(Boolean))].sort()) byId(id).add(new Option(value,value));
}
function renderRows() {
  const q = byId('query').value.trim().toLowerCase();
  const sector = byId('sector').value, chain = byId('chain').value, scope = byId('scope').value;
  const matches = data.rows.filter(r => (r.name+' '+r.slug).toLowerCase().includes(q)
    && (!sector || sector === r.category) && (!chain || r.chains.includes(chain))
    && (!scope || r.watchlist === (scope === 'watch')));
  const body = document.createDocumentFragment();
  for (const r of matches) {
    const tr = element('tr'), name = element('td');
    name.append(protocolLink(r,r.name),element('small',r.chains.slice(0,2).join(' · ') || 'Network unreported'));
    tr.append(element('td',String(r.rank).padStart(2,'0'),'rank'),name,element('td',r.category || 'Unclassified'),
      element('td',usd(r.tvl_usd)),element('td',pct(r.change_7d),r.change_7d>0?'positive':''),element('td',usd(r.implied_value_usd),'estimate'));
    body.append(tr);
  }
  byId('rows').replaceChildren(body);
  byId('count').value = matches.length+' of '+data.rows.length+' protocols';
  byId('empty').hidden = matches.length!==0;
}
function panel(title,cls) {
  const section = element('section',null,'panel '+cls);
  section.append(element('h2',title));
  return section;
}
function showDetail(r) {
  const detail = byId('detail'), back = element('a','←  Protocol directory','back');
  back.href = '#';
  const head = element('div',null,'intro');
  const label = element('div');
  label.append(element('p','Rank '+r.rank+' / '+data.rows.length+'   ·   '+(r.watchlist?'Watchlist':'Early radar'),'eyebrow'),
    element('h1',r.name),element('p',[r.category,...r.chains].filter(Boolean).join('  /  ')));
  head.append(label);
  const grid = element('div',null,'analysis');
  const modeled = panel('Implied launch value','modeled');
  modeled.prepend(element('p','Model estimate','eyebrow'));
  modeled.append(element('strong',usd(r.implied_value_usd),'big'),
    element('p','Scenario valuation using locked capital and tokenized peers. Launch timing and rewards are unknown.'),
    metric('Market cap / TVL multiple',r.multiple.toFixed(3)+'×'),
    metric('Comparable sector peers',String(r.peers)),
    metric('Growth × maturity',r.growth_multiplier.toFixed(3)+' × '+r.maturity_multiplier.toFixed(3)));
  const observed = panel('Protocol fundamentals','observed');
  observed.prepend(element('p','Observed snapshot','eyebrow'));
  observed.append(metric('Total value locked',usd(r.tvl_usd)),metric('TVL change · 7 days',pct(r.change_7d)),
    metric('First listed',r.listed_at || 'Unreported'),metric('Token in snapshot','None recorded'));
  grid.append(modeled,observed);
  const explanation = element('p',r.peers ? 'The sector median is blended with five observations at the market median. The model applies that multiple to TVL, then adjusts for growth and age.' : 'Without sector peers, the model uses the market median, then adjusts for growth and age.','method');
  const plan = panel('Participation plan','plan'), ol=element('ol');
  for(const step of r.steps) ol.append(element('li',step));
  plan.append(element('p','Illustrative steps, costs and durations. Eligibility depends on protocol rules.'),ol);
  detail.replaceChildren(back,head,grid,explanation,plan);
}
function route() {
  const row = data.rows.find(r=>'#'+encodeURIComponent(r.slug)===location.hash);
  byId('detail').hidden = !row;
  byId('overview').hidden = Boolean(row);
  if(row) showDetail(row);
  window.scrollTo(0,0);
}
function start() {
  byId('stamp').textContent='Snapshot  /  '+data.as_of;
  byId('total').textContent=data.rows.length;
  for(const row of data.rows.slice(0,3)) {
    const link=protocolLink(row,'');
    link.append(element('span','0'+row.rank,'ordinal'),element('b',row.name),element('strong',usd(row.implied_value_usd)));
    byId('leaders').append(link);
  }
  populate('sector',data.rows.map(r=>r.category));
  populate('chain',data.rows.flatMap(r=>r.chains));
  byId('filters').addEventListener('input',renderRows);
  byId('filters').addEventListener('reset',()=>queueMicrotask(renderRows));
  byId('filters').addEventListener('submit',e=>e.preventDefault());
  window.addEventListener('hashchange',route);
  renderRows();route();
}
if(data) start(); else byId('overview').textContent='Snapshot data unavailable. Open the generated dashboard beside data.js.';