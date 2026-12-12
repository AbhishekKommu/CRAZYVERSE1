const Scoring = {
  score: 0, perfects: 0, goods: 0, misses: 0,
  reset() { this.score = 0; this.perfects = 0; this.goods = 0; this.misses = 0; },
  judge(dt) { return dt < 0.06 ? 'PERFECT' : 'GOOD'; },
  add(j, mult) { if (j === 'PERFECT') { this.perfects++; this.score += Math.round(300 * mult); } else { this.goods++; this.score += Math.round(100 * mult); } },
  addMiss() { this.misses++; },
  summary() {
    const tot = this.perfects + this.goods + this.misses;
    return {score: this.score, perfect: this.perfects, good: this.goods, miss: this.misses, maxCombo: Combo.max,
            accuracy: tot ? Math.round((this.perfects + this.goods * 0.5) / tot * 100) : 0};
  }
};
