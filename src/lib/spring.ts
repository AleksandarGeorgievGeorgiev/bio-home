/**
 * Малка пружина за жестове: тръгва от текущата стойност, поема скоростта на пръста
 * и може да бъде хваната или пренасочена по всяко време.
 * damping 1 = без отскок; response = колко бързо стига целта (сек.).
 */
const reduce = matchMedia("(prefers-reduced-motion: reduce)");

export interface SpringOptions {
  velocity?: number;
  damping?: number;
  response?: number;
}

export class Spring {
  value: number;
  velocity = 0;
  target: number;
  private frame = 0;
  private onRest?: () => void;

  constructor(value: number, private onChange: (value: number) => void) {
    this.value = this.target = value;
  }
  get moving() {
    return this.frame !== 0;
  }
  /** Директно следване на пръста */
  set(value: number) {
    this.stop();
    this.value = this.target = value;
    this.onChange(value);
  }
  stop() {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
    this.onRest = undefined;
  }
  to(target: number, { velocity = this.moving ? this.velocity : 0, damping = 1, response = 0.35 }: SpringOptions = {}, onRest?: () => void) {
    this.stop();
    this.target = target;
    if (reduce.matches) {
      this.value = target;
      this.onChange(target);
      onRest?.();
      return;
    }
    this.velocity = velocity;
    this.onRest = onRest;
    const omega = (2 * Math.PI) / response;
    const eps = Math.max(Math.abs(target - this.value) * 0.001, 0.0005);
    let last = performance.now();
    const step = (now: number) => {
      let dt = Math.min(Math.max(now - last, 0) / 1000, 0.064);
      last = now;
      while (dt > 0) {
        const h = Math.min(dt, 0.004);
        this.velocity += (-omega * omega * (this.value - target) - 2 * damping * omega * this.velocity) * h;
        this.value += this.velocity * h;
        dt -= h;
      }
      if (Math.abs(this.value - target) < eps && Math.abs(this.velocity) < eps * 20) {
        const done = this.onRest;
        this.stop();
        this.velocity = 0;
        this.value = target;
        this.onChange(target);
        done?.();
        return;
      }
      this.onChange(this.value);
      this.frame = requestAnimationFrame(step);
    };
    this.frame = requestAnimationFrame(step);
  }
}

/** Къде би спряло движението, ако продължи по инерция */
export const project = (velocity: number, rate = 0.998) => ((velocity / 1000) * rate) / (1 - rate);

/** Меко съпротивление отвъд края */
export const rubberband = (over: number, size: number, c = 0.55) => (over * size * c) / (size + c * Math.abs(over));

/** Скорост от последните ~100 ms на жеста */
export class Velocity {
  private samples: { t: number; v: number }[] = [];
  add(v: number, t = performance.now()) {
    this.samples.push({ t, v });
    this.samples = this.samples.filter((s) => t - s.t < 100);
  }
  get(t = performance.now()) {
    const s = this.samples.filter((x) => t - x.t < 100);
    if (s.length < 2) return 0;
    const dt = s[s.length - 1].t - s[0].t;
    return dt > 0 ? ((s[s.length - 1].v - s[0].v) / dt) * 1000 : 0;
  }
}
