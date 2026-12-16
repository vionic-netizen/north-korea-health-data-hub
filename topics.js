/* Shared catalog and topic views. All series are local until a user requests a refresh. */
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const set = (id, value) => { byId(id).textContent = value; };
  const category = document.body.dataset.category;
  const data = window.HUB_DATA;
  const attributes = data?.['attributes.json'] || [];
  const snapshot = data?.['catalog.json']?.filter(s =>
    s.country === 'PRK' && (!category || s.category === category)
  );
  if (!snapshot?.length) {
    byId('dataError').hidden = false;
    set('dataError', 'The saved catalog could not be loaded. Please reload this page.');
    return;
  }

  const selector = byId('indicatorSelect');
  const catalog = byId('indicatorTableBody');
  const plot = byId('indicatorChart');
  const topicName = id => data['topics.json']?.[id] || getCategory(id)?.title || id;
  const explorer = s => 'explorer.html?indicator=' + encodeURIComponent(s.id);
  const numeric = Number.isFinite;
  const count = n => n.toLocaleString('en-US');
  const format = n => !numeric(n) ? '—' : n !== 0 && Math.abs(n) < 0.001
    ? n.toPrecision(3) : n.toLocaleString('en-US', {maximumFractionDigits:3});
  const last = rows => rows[rows.length - 1];
  const attr = row => attributes[row?.[4]] || {};
  const sourceUrl = (series,row) => series.source_by_year?.[row?.[0]] || series.source_url;
  const coverage = rows => !rows.length ? '—' : rows.length === 1 ? rows[0][0] :
    rows[0][0] + '–' + last(rows)[0];
  const bounds = row => !row || (!numeric(row[2]) && !numeric(row[3])) ? '' :
    'Bounds ' + format(row[2]) + ' to ' + format(row[3]);
  const escape = text => String(text ?? '').replace(/[&<>"']/g, char =>
    ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[char]);
  const key = s => [s.name,s.code,s.id,s.provider,s.sex,s.unit,s.category,topicName(s.category),s.dataset,s.producer].join(' ').toLowerCase();
  const saved = snapshot.map(s => ({
    ...s,
    data:(s.data || []).filter(r => Number.isInteger(r[0]) && numeric(r[1])).sort((a,b) => a[0] - b[0])
  }));
  const active = new Map();
  let filtered = [], selected;
  const requested = new URLSearchParams(location.search).get('indicator');
  if (requested && saved.some(s => s.id === requested)) selected = saved.find(s => s.id === requested);

  function fillFilter(id, values, label = x => x) {
    const select = byId(id);
    if (select) [...new Set(values)].filter(Boolean).sort().forEach(v => select.add(new Option(label(v),v)));
  }
  fillFilter('categoryFilter', saved.map(s => s.category),topicName);
  fillFilter('sourceFilter', saved.map(s => s.provider));
  fillFilter('sexFilter', saved.map(s => s.sex));

  const wanted = new URLSearchParams(location.search).get('source');
  if (saved.some(s => s.provider === wanted)) byId('sourceFilter').value = wanted;
  const period = (s,y) => y && s.period_years===3 ? (y-1)+'–'+(y+1) : y;
  const more=document.createElement('button');
  more.type='button';more.className='btn btn-light';more.style.marginTop='16px';more.hidden=true;
  catalog.closest('.table-wrap').after(more);
  let pageSize=60;
  more.onclick=()=>{const current=pageSize;pageSize+=60;render(true);catalog.rows[current]?.querySelector('button')?.focus();};
  function render(continued) {
    if(continued!==true) pageSize=60;
    more.hidden=true;
    const series = saved.map(s => active.get(s.id) || s);
    const sum = list => list.reduce((total,s) => total + s.data.length,0);
    set('categoryIndicatorCount', count(series.length));
    set('availableCount', count(series.filter(s => s.data.length).length));
    set('observationCount', count(sum(series)));
    set('providerCount', new Set(series.map(s => s.provider)).size);
    if (byId('spendingNote')) {
      const national = series.some(s => s.provider === 'World Bank' && s.data.length);
      set('spendingNote', national ? '' : 'The national health expenditure series have no PRK observations here.');
    }
    const matches = (id, value) => !byId(id)?.value || byId(id).value === value;
    const query = byId('searchInput').value.toLowerCase().trim().split(/\s+/);
    const status = byId('statusFilter').value;
    filtered = series.filter(s => {
      const text = key(s);
      return matches('categoryFilter',s.category) && matches('sourceFilter',s.provider)
        && matches('sexFilter',s.sex) && query.every(word => text.includes(word))
        && (status === 'all' || (status === 'data' && s.data.length) || statusForRows(s.data) === status);
    });
    const n = sum(filtered);
    set('resultsCount', count(filtered.length) + ' of ' + count(series.length) + ' series · ' + count(n) + (n === 1 ? ' observation' : ' observations'));
    byId('catalogDownload').disabled = !filtered.length;
    byId('filteredDownload').disabled = !n;
    selector.replaceChildren(...filtered.map(s => new Option(
      [s.name,s.provider,s.sex,s.code,!s.data.length && 'No data'].filter(Boolean).join(' · '),s.id
    )));
    byId('selection').hidden = !filtered.length;
    if (!filtered.length) {
      catalog.innerHTML = '<tr><td colspan="7">No matching indicators. Reset the filters or change the search terms.</td></tr>';
      return;
    }
    const pending=filtered.length-pageSize;
    more.hidden=pending<=0;
    more.textContent='Show '+Math.min(60,Math.max(0,pending))+' more series ('+Math.max(0,pending)+' remaining)';
    catalog.innerHTML = filtered.slice(0,pageSize).map(s => {
      const row = last(s.data);
      const years = s.data.length;
      const scope = !category ? '<small>' + escape(topicName(s.category)) + '</small>' : '';
      return '<tr data-id="' + escape(s.id) + '"><td>' + scope +
        '<button type="button">' + escape(s.name) + '</button><small class="code">' + escape(s.code) + '</small></td>' +
        '<td data-label="Source">' + escape(s.provider) + (active.has(s.id) ? '<small>Refreshed</small>' : '') + '</td>' +
        '<td data-label="Sex">' + escape(s.sex) + '</td>' +
        '<td data-label="Latest value"><strong>' + format(row?.[1]) + '</strong><small>' + (period(s,row?.[0]) ?? '') + '</small></td>' +
        '<td data-label="Unit">' + escape(s.unit) + '</td>' +
        '<td class="numbers" data-label="Coverage">' + (years ? coverage(s.data) + '<small>' + years + (years === 1 ? ' year' : ' years') + '</small>' : '<span class="status none">No data</span>') + '</td>' +
        '<td data-label="Explorer"><a class="text-link" href="' + escape(explorer(s)) + '" aria-label="Open ' + escape([s.name,s.provider,s.sex].join(', ')) + ' in the data explorer">Open ↗</a></td></tr>';
    }).join('');
    select(filtered.find(s => s.id === selected?.id) || filtered.find(s => s.data.length) || filtered[0]);
  }

  function select(series) {
    selected = series;
    selector.value = series.id;
    const row = last(series.data);
    const meta = attr(row);
    set('chartTitle',series.name);
    set('selectedMeta',[series.provider,series.sex,row && (series.category==='projections'?'Medium projection ':'Latest ') + period(series,row[0]),active.has(series.id) && 'Refreshed'].filter(Boolean).join(' · '));
    set('selectedValue',row ? format(row[1]) : 'No data');
    set('selectedUnit',series.unit);
    set('selectedBounds',bounds(row));
    byId('explorerLink').href = explorer(series);
    set('explorerLink',active.has(series.id) ? 'Open saved series in data explorer ↗' : 'Open in data explorer ↗');
    byId('annualDetails').hidden = !row;
    byId('annualRows').innerHTML = [...series.data].reverse().map(r =>
      '<tr><th scope="row">' + period(series,r[0]) + '</th><td>' + format(r[1]) + '</td><td>' +
      format(r[2]) + '</td><td>' + format(r[3]) + '</td></tr>').join('');
    const specs = [
      ['Code',series.code], ['Dataset',series.dataset], ['Producer',series.producer],
      ['Population',series.population], ['Estimate type',series.estimate_type],
      ['Latest source',meta.DATA_SOURCE],['Latest status',meta['Observation Status']],
      ['Release',series.release], ['Retrieved',series.retrieved_at],
      ['Definition',series.note], ['Reuse',series.license], ['Licence',series.license_url], ['Series note',meta.SERIES_FOOTNOTE], ['Latest note',meta.OBS_FOOTNOTE],
      ['Data link',sourceUrl(series,row)],['Documentation',series.documentation || series.methods_url],
      ...Object.entries(series.source_by_year || {}).map(([year,url]) => [year + ' source',url]),
      ['Latest source link',meta.SOURCE_LINK]
    ];
    byId('metadata').innerHTML = specs.filter(([,v]) => v != null && v !== '').map(([name,v]) => {
      const info = /^https?:\/\/\S+$/i.test(v) ? '<a class="text-link" href="' + escape(v) + '">' + escape(v) + '</a>' : escape(v);
      return '<dt>' + name + '</dt><dd>' + info + '</dd>';
    }).join('');
    for (const tr of catalog.rows) tr.classList.toggle('active', tr.dataset.id === series.id);
    draw();
  }

  // Use calendar years for x positions and leave missing years disconnected.
  function draw() {
    if (!selected || !plot.clientWidth) return;
    const rows = selected.data;
    if (!rows.length) {
      set('chartNote','');
      set('chartReadout','');
      plot.innerHTML = '<div class="empty">No PRK observations are available for this series. Missing values are left blank in the data.</div>';
      return;
    }
    const width = plot.clientWidth, height = 212;
    const firstYear = rows[0][0], lastYear = last(rows)[0];
    const values = rows.flatMap(r => r.slice(1,4).filter(numeric));
    let low = Math.min(...values), high = Math.max(...values);
    if (low === high) {
      const margin = Math.abs(low) * .05 || 1;
      low -= margin;
      high += margin;
    }
    const base = 10 ** Math.floor(Math.log10((high-low)/4));
    const interval = [1,2,2.5,5,10].map(k => k*base).find(n => n >= (high-low)/4) || 10*base;
    low = Math.floor(low/interval)*interval;
    high = Math.ceil(high/interval)*interval;
    const ticks = Array.from({length:Math.round((high-low)/interval)+1},(_,i) => low + i * interval);
    const precision = Math.min(10,Math.max(0,1-Math.floor(Math.log10(interval))));
    const labels = ticks.map(v => v.toLocaleString('en-US',{maximumFractionDigits:precision}));
    const left = Math.max(...labels.map(t => t.length))*7 + 12;
    const right = width - 19, top = 14, bottom = height - 28;
    const x = year => lastYear === firstYear ? (left+right)/2 : left + (year-firstYear)*(right-left)/(lastYear-firstYear);
    const y = v => bottom - (v-low)*(bottom-top)/(high-low);
    const scale = (a,b,c,d,color,w) => '<line x1="' + a + '" y1="' + b + '" x2="' + c + '" y2="' + d + '" stroke="' + color + '" stroke-width="' + w + '"/>';
    const label = (a,b,align,text) => '<text x="' + a + '" y="' + b + '" text-anchor="' + align + '" fill="#526073" font-size="12">' + text + '</text>';
    let svg = '<svg width="100%" height="' + height + '" role="img" aria-label="' + escape(selected.name + ', ' + selected.unit + ', ' + coverage(rows)) + '">';
    ticks.forEach((v,i) => {
      svg += scale(left,y(v),right,y(v),'#dfe4e8',1) + label(left-8,y(v)+4,'end',labels[i]);
    });
    const intervals = Math.min(lastYear - firstYear, Math.max(1,Math.floor((right-left)/62)));
    for (let i=0; i<=intervals; i++) {
      const year = firstYear + Math.round(i*(lastYear-firstYear)/(intervals || 1));
      svg += label(x(year),height-6,'middle',year);
    }
    let hasBounds = false, hasGaps = false;
    rows.forEach(([year,,lo,hi]) => {
      if (numeric(lo) && numeric(hi)) {
        svg += scale(x(year),y(lo),x(year),y(hi),'#c79ca5',3);
        hasBounds = true;
      }
    });
    rows.forEach(([year,v],i) => {
      const prev = rows[i-1];
      if (prev && year === prev[0]+1) svg += scale(x(prev[0]),y(prev[1]),x(year),y(v),'#7a0019',2);
      else if (prev) hasGaps = true;
      svg += '<circle cx="' + x(year) + '" cy="' + y(v) + '" r="' + (rows.length < 25 ? 3.2 : 1.8) + '" fill="#7a0019"/>';
    });
    plot.innerHTML = svg + '<circle r="4.5" stroke="white" stroke-width="1.5" fill="#7a0019" id="point"/></svg>';
    const show = r => {
      byId('point').setAttribute('cx',x(r[0]));
      byId('point').setAttribute('cy',y(r[1]));
      set('chartReadout',[period(selected,r[0]),format(r[1]),bounds(r)].filter(Boolean).join(' · '));
    };
    const chart = plot.firstElementChild;
    chart.onpointermove = chart.onpointerdown = e => {
      const pos = e.clientX - chart.getBoundingClientRect().left;
      show(rows.reduce((a,b) => Math.abs(pos-x(a[0])) < Math.abs(pos-x(b[0])) ? a : b));
    };
    chart.onpointerleave = () => show(last(rows));
    show(last(rows));
    set('chartNote',[selected.period_years===3?'Three-year averages by midpoint':coverage(rows),rows.length + (rows.length === 1 ? ' observation' : ' observations'),
      hasBounds && 'Vertical bars show reported bounds',hasGaps && 'Gaps indicate missing years'].filter(Boolean).join(' · '));
  }

  function csv(list,filename) {
    const columns = ['country','country_code','year','category','indicator_code','indicator_name','value','unit','source','downloaded_at',
      'series_id','sex','lower_bound','upper_bound','producer','dataset','estimate_type','population','release','note','source_url','documentation',
      'data_source','observation_status','series_footnote','observation_footnote','source_link','attributes_json','reference_period','is_un_projection','license'];
    const lines = [columns.join(',')];
    const quote = val => '"' + String(val ?? '').replace(/"/g,'""') + '"';
    for (const s of list) for (const r of s.data) {
      const a = attr(r);
      lines.push(['North Korea',s.country,r[0],s.category,s.code,s.name,r[1],s.unit,s.provider,s.retrieved_at,
        s.id,s.sex,r[2],r[3],s.producer,s.dataset,s.estimate_type,s.population,s.release,s.note,sourceUrl(s,r),s.documentation || s.methods_url,
        a.DATA_SOURCE,a['Observation Status'] || a.OBS_STATUS || s.estimate_type,a.SERIES_FOOTNOTE,a.OBS_FOOTNOTE,a.SOURCE_LINK,JSON.stringify(a),a.REF_PERIOD||r[0],Number(s.category==='projections'),s.license
      ].map(quote).join(','));
    }
    const url = URL.createObjectURL(new Blob(['\uFEFF',lines.join('\r\n')],{type:'text/csv;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'north_korea_' + filename + '.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url),1000);
  }

  const wb = saved.filter(s => s.provider === 'World Bank');
  byId('refreshOptions').hidden = !wb.length;
  byId('refreshWB').onclick = async () => {
    byId('refreshWB').disabled = byId('restoreData').disabled = true;
    let cursor = 0, done = 0, errors = 0;
    const updates = new Map();
    const progress = () => set('loadingNote',done + ' of ' + wb.length + ' checked');
    progress();
    async function worker() {
      while (cursor < wb.length) {
        const series = wb[cursor++];
        const result = await fetchWorldBankIndicator(series);
        const rows = result.rows.filter(r => Number.isInteger(r.year) && numeric(r.value));
        if (result.error) errors++;
        else if (rows.length) updates.set(series.id,{
          ...series, dataset:'World Bank Indicators API', retrieved_at:rows[0].downloaded_at,
          source_url:API_BASE + '/country/PRK/indicator/' + encodeURIComponent(series.code) + '?format=json&per_page=20000',
          data:rows.map(r => [r.year,r.value])
        });
        done++;
        progress();
      }
    }
    await Promise.all(Array.from({length:4},worker));
    active.clear();
    for (const [id,s] of updates) active.set(id,s);
    render();
    set('loadingNote',updates.size + ' refreshed · ' + (wb.length-errors-updates.size) + ' empty · ' + errors + ' failed');
    byId('refreshWB').disabled = byId('restoreData').disabled = false;
    byId('restoreData').hidden = !active.size;
  };
  byId('restoreData').onclick = () => {
    active.clear();
    byId('restoreData').hidden = true;
    set('loadingNote','Saved data restored.');
    render();
  };

  const slug = category || 'all_indicators';
  byId('filteredDownload').onclick = () => csv(filtered,slug);
  byId('singleDownload').onclick = () => csv([selected],selected.id.replace(/[^a-z0-9._-]+/gi,'_'));
  byId('catalogDownload').onclick = () => downloadJson(filtered.map(({data,...meta}) => ({
    ...meta, observations:data.length, first_year:data[0]?.[0] ?? null, last_year:last(data)?.[0] ?? null
  })),'north_korea_' + slug + '_catalog.json');
  selector.onchange = () => select(filtered.find(s => s.id === selector.value));
  byId('searchInput').oninput = render;
  const controls = document.querySelectorAll('.filters select');
  controls.forEach(el => el.onchange = render);
  byId('resetFilters').onclick = () => {
    controls.forEach(el => el.selectedIndex = 0);
    byId('searchInput').value = '';if((wanted || requested) && location.protocol!=='file:') history.replaceState(null,'',location.pathname);
    selected = null;
    render();
  };
  catalog.onclick = e => {
    if (e.target.closest('a')) return;
    const tr = e.target.closest('tr[data-id]');
    if (!tr) return;
    select(filtered.find(s => s.id === tr.dataset.id));
    selector.focus({preventScroll:true});
    byId('selection').scrollIntoView({block:'start'});
  };
  byId('topicContent').hidden = false;
  render();
  if (window.ResizeObserver) new ResizeObserver(draw).observe(plot);
  else window.addEventListener('resize',draw);
})();
