/* AniLens reads MyAnimeList-style XML locally, without executing markup. */
const AniLens = (() => {
  function day(s) {
    const d = new Date(s + 'T12:00:00Z');
    return /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(+d) &&
      d.toISOString().slice(0,10)===s ? s : '';
  }
  const number = s => /^\d+$/.test(s) && Number.isSafeInteger(+s) ? +s : 0;

  function parse(xml) {
    if(/<!DOCTYPE|<!ENTITY/i.test(xml)) throw Error('Choose XML without a document type or entity declarations.');
    const doc = new DOMParser().parseFromString(xml,'application/xml');
    if(doc.querySelector('parsererror') || doc.documentElement.localName!=='myanimelist')
      throw Error('Choose a valid MyAnimeList anime XML export. Unzip .gz files first.');
    const result = [];
    for (const row of doc.documentElement.children) {
      if (row.localName!=='anime') continue;
      const fields = new Map([...row.children].map(n=>[n.localName,n.textContent.trim()]));
      const read = key => fields.get(key) || '';
      const rawStatus = read('my_status');
      const status = new Map([
        ['1','Watching'],['2','Completed'],['3','On hold'],['4','Dropped'],['6','Planning'],
        ['watching','Watching'],['completed','Completed'],['on-hold','On hold'],
        ['on hold','On hold'],['dropped','Dropped'],['plan to watch','Planning']
      ]).get(rawStatus.toLowerCase()) || 'Other';
      const score = number(read('my_score'));
      const count = number(read('my_watched_episodes'));
      const total = number(read('series_episodes'));
      const first = day(read('my_start_date')), last = day(read('my_finish_date'));
      const flags = [];
      if (first && last && first>last) flags.push('Reversed dates');
      if (status==='Completed' && !last) flags.push('No finish date');
      if (status==='Completed' && total && count<total) flags.push('Short of total');
      if (total && count>total) flags.push('Above total');
      result.push({
        title: read('series_title') || 'Untitled', count, total, status, first, last,
        score: score>0 && score<=10 ? score : null, flags
      });
    }
    if(!result.length) throw Error('No anime entries found. Check that this is an anime export.');
    return result;
  }

  function stats(items) {
    const ratings = items.filter(x=>x.score!=null);
    return {
      titles:items.length,
      episodes:items.reduce((n,x)=>n+x.count,0),
      complete:items.filter(x=>x.status==='Completed').length,
      score:ratings.length ? (ratings.reduce((n,x)=>n+x.score,0)/ratings.length).toFixed(1) : '—',
      flagged:items.filter(x=>x.flags.length>0).length,
      scores:Array.from({length:10},(_,i)=>ratings.filter(x=>x.score===i+1).length)
    };
  }
  return {parse,stats};
})();
