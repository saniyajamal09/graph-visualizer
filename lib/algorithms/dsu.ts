export class DSU {
  parent: Record<string, string>;
  rank: Record<string, number>;
  size: Record<string, number>;

  constructor(nodes: string[]) {
    this.parent = {};
    this.rank = {};
    this.size = {};
    for (const n of nodes) {
      this.parent[n] = n;
      this.rank[n] = 0;
      this.size[n] = 1;
    }
  }

  find(x: string): string {
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x]); // path compression
    }
    return this.parent[x];
  }

  union(x: string, y: string): boolean {
    const rx = this.find(x);
    const ry = this.find(y);
    if (rx === ry) return false; // already in same component

    // Union by rank
    if (this.rank[rx] < this.rank[ry]) {
      this.parent[rx] = ry;
      this.size[ry] += this.size[rx];
    } else if (this.rank[rx] > this.rank[ry]) {
      this.parent[ry] = rx;
      this.size[rx] += this.size[ry];
    } else {
      this.parent[ry] = rx;
      this.size[rx] += this.size[ry];
      this.rank[rx]++;
    }
    return true;
  }

  connected(x: string, y: string): boolean {
    return this.find(x) === this.find(y);
  }

  getComponents(): string[][] {
    const groups: Record<string, string[]> = {};
    for (const n of Object.keys(this.parent)) {
      const root = this.find(n);
      if (!groups[root]) groups[root] = [];
      groups[root].push(n);
    }
    return Object.values(groups);
  }

  snapshot(): Record<string, string> {
    return { ...this.parent };
  }
}
