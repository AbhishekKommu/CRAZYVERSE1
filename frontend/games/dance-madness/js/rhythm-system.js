const Rhythm = {
  BPM: 120, LEAD: 2.5, PITCH: [262, 330, 392, 523],
  makeChart(beats = 64) {
    const spb = 60 / this.BPM, notes = []; let last = -1;
    const pick = () => { let l; do { l = Math.floor(Math.random() * 4); } while (l === last && Math.random() < 0.6); last = l; return l; };
    for (let b = 0; b < beats; b++) {
      const t = this.LEAD + b * spb;
      if (b % 4 !== 3 || Math.random() < 0.5) notes.push({t, lane: pick(), state: 0});
      if (b > 16 && Math.random() < 0.35) notes.push({t: t + spb / 2, lane: pick(), state: 0});
      if (b > 32 && Math.random() < 0.2) notes.push({t, lane: (notes[notes.length - 1].lane + 2) % 4, state: 0});
    }
    return notes;
  }
};
