// The landing page's stairs at night: a small path tracer with rounded boxes.
//   cc -O3 -ffast-math -o /tmp/night scripts/landing/night.c -lpthread
//   /tmp/night <view> <level> <width> <samples> out.ppm
//   magick out.ppm -bilateral-blur 5x5+1.2+4% -depth 8 -quality 82 basic-wide-night.webp
// View 0 is the wide one, 1 the end of the page and 2 the phone. The level is the step the
// ball is on, 0 for the floor. The wide ones are 2000 with 150 samples, about half a minute
// each, and the phone's 1000 with 200. The floor has to be `--scene` in styles.css.
#include <math.h>
#include <pthread.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
typedef struct { float x, y, z; } V;
static inline V v(float x, float y, float z) { return (V){x, y, z}; }
static inline V add(V a, V b) { return v(a.x + b.x, a.y + b.y, a.z + b.z); }
static inline V sub(V a, V b) { return v(a.x - b.x, a.y - b.y, a.z - b.z); }
static inline V mul(V a, float k) { return v(a.x * k, a.y * k, a.z * k); }
static inline V had(V a, V b) { return v(a.x * b.x, a.y * b.y, a.z * b.z); }
static inline float dot(V a, V b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static inline V norm(V a) { return mul(a, 1 / sqrtf(dot(a, a))); }
// Position, forward, right, up and focal length, fitted to the light picture.
static const float CAMS[3][13] = {
  {-9.75310, 7.34924, -15.81587, 0.43968, -0.32361, 0.83783, 0.88548, 0, -0.46468, 0.15038, 0.94619, 0.28655, 2.31194},
  {-6.94418, 4.35550, -12.83118, 0.38763, -0.26172, 0.88388, 0.91580, 0, -0.40163, 0.10512, 0.96514, 0.23969, 2.43569},
  {-5.22479, 8.04680, -10.69905, 0.45808, -0.47627, 0.75055, 0.85358, 0, -0.52096, 0.24812, 0.87930, 0.40653, 2.62626}};
#define H 0.6f
#define D 1.5f
#define R 0.28f
static V ball;
static int W, HT, SPP, view;
static float *img;
typedef struct { V c, h; float r; } Box;
static Box boxes[4];
static inline float box(V p, Box b) {
  float x = fabsf(p.x - b.c.x) - b.h.x + b.r, y = fabsf(p.y - b.c.y) - b.h.y + b.r, z = fabsf(p.z - b.c.z) - b.h.z + b.r;
  float ax = fmaxf(x, 0), ay = fmaxf(y, 0), az = fmaxf(z, 0);
  return sqrtf(ax * ax + ay * ay + az * az) + fminf(fmaxf(x, fmaxf(y, z)), 0) - b.r;
}
static const V CYL = {2.9f, 0.17f, -0.55f};
static inline float cyl(V p) {
  float r = 0.02f, dx = p.x - CYL.x, dz = p.z - CYL.z;
  float a = sqrtf(dx * dx + dz * dz) - 0.27f + r, b = fabsf(p.y - CYL.y) - 0.17f + r;
  float ma = fmaxf(a, 0), mb = fmaxf(b, 0);
  return sqrtf(ma * ma + mb * mb) + fminf(fmaxf(a, b), 0) - r;
}
// Distance to the nearest thing, and which: 0 floor, 1 stairs, 2 small shapes, 3 ball.
static inline float map(V p, int *id) {
  float d = p.y; int k = 0;
  for (int i = 0; i < 4; i++) { float e = box(p, boxes[i]); if (e < d) { d = e; k = i < 3 ? 1 : 2; } }
  float e = cyl(p); if (e < d) { d = e; k = 2; }
  V q = sub(p, ball); e = sqrtf(dot(q, q)) - R; if (e < d) { d = e; k = 3; }
  *id = k; return d;
}
// Everything but the floor is inside this box, so a ray that misses it is quick.
static int near_things(V o, V d, float *t0, float *t1) {
  float lo = 0, hi = 1e9f; const float mn[3] = {-1.6f, -0.01f, -1.2f}, mx[3] = {3.6f, 2.5f, 1.9f};
  const float *O = &o.x, *I = &d.x;
  for (int i = 0; i < 3; i++) {
    float a = (mn[i] - O[i]) / I[i], b = (mx[i] - O[i]) / I[i];
    if (a > b) { float t = a; a = b; b = t; }
    lo = fmaxf(lo, a); hi = fminf(hi, b);
  }
  *t0 = lo; *t1 = hi; return lo < hi;
}
static int hit(V o, V d, float far, float *t, int *id) {
  float fl = d.y < -1e-5f ? -o.y / d.y : 1e9f, a, b;
  if (near_things(o, d, &a, &b)) {
    float s = a; if (b > far) b = far;
    for (int i = 0; i < 160 && s < b; i++) {
      V p = add(o, mul(d, s)); int k; float m = map(p, &k);
      if (m < 0.0006f) { if (k == 0) break; *t = s; *id = k; return 1; }
      s += m;
    }
  }
  if (fl < far) { *t = fl; *id = 0; return 1; }
  return 0;
}
static V normal(V p) {
  int k; float e = 0.0006f;
  return norm(v(map(v(p.x + e, p.y, p.z), &k) - map(v(p.x - e, p.y, p.z), &k), map(v(p.x, p.y + e, p.z), &k) - map(v(p.x, p.y - e, p.z), &k), map(v(p.x, p.y, p.z + e), &k) - map(v(p.x, p.y, p.z - e), &k)));
}
static inline float rnd(unsigned *s) { *s ^= *s << 13; *s ^= *s >> 17; *s ^= *s << 5; return (*s >> 8) * (1.f / 16777216); }
static V any(unsigned *s) { float z = 1 - 2 * rnd(s), a = 6.2831853f * rnd(s), r = sqrtf(fmaxf(0, 1 - z * z)); return v(r * cosf(a), r * sinf(a), z); }
static const V ALBEDO[4] = {{.060f, .076f, .092f}, {.37f, .47f, .56f}, {.15f, .26f, .35f}, {.20f, .42f, .70f}};
static const V MOON = {.62f, .82f, 1.0f}, SKY = {.045f, .062f, .078f}, GLOW = {.62f, 1.75f, 3.5f};
static V trace(V o, V d, unsigned *s) {
  V sum = v(0, 0, 0), w = v(1, 1, 1);
  for (int depth = 0; depth < 4; depth++) {
    float t; int id;
    if (!hit(o, d, 1e8f, &t, &id)) return add(sum, had(w, SKY));
    V p = add(o, mul(d, t)), n = id ? normal(p) : v(0, 1, 0);
    if (id == 3) {
      // The ball shines. Darker at its edge, so it stays round.
      if (depth == 0) { float f = fmaxf(0, -dot(n, d)); sum = add(sum, had(w, mul(v(.085f, .29f, .66f), .22f + .85f * f * f + .35f * fmaxf(0, n.y)))); }
      return sum;
    }
    w = had(w, ALBEDO[id]);
    V q = add(p, mul(n, 0.002f));
    // The moon, a wide one, so shadows are soft.
    V m = norm(add(norm(v(.80f, .72f, -.22f)), mul(any(s), .075f)));
    float c = dot(n, m), tt; int k;
    if (c > 0 && !hit(q, m, 1e8f, &tt, &k)) sum = add(sum, had(w, mul(MOON, c * .135f)));
    // The ball as a lamp: a point on the half that faces here.
    V to = sub(ball, q); float dist2 = dot(to, to); V dir = norm(to), off = any(s);
    if (dot(off, dir) > 0) off = mul(off, -1);
    V l = sub(add(ball, mul(off, R)), q); float ll = sqrtf(dot(l, l)); l = mul(l, 1 / ll); c = dot(n, l);
    if (c > 0 && (!hit(q, l, ll + .01f, &tt, &k) || k == 3)) {
      float reach = R * R / dist2, fade = expf(-dist2 * .05f);
      sum = add(sum, had(w, mul(GLOW, c * reach * fade)));
    }
    d = norm(add(n, mul(any(s), .999f))); o = q;
  }
  return sum;
}
static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER; static int next_row;
static void *work(void *_) {
  const float *C = CAMS[view]; V pos = v(C[0], C[1], C[2]), fw = v(C[3], C[4], C[5]), rt = v(C[6], C[7], C[8]), up = v(C[9], C[10], C[11]);
  for (;;) {
    pthread_mutex_lock(&lock); int y = next_row++; pthread_mutex_unlock(&lock);
    if (y >= HT) return 0;
    unsigned s = 2463534242u ^ (y * 7919u + 1);
    for (int x = 0; x < W; x++) {
      V c = v(0, 0, 0);
      for (int i = 0; i < SPP; i++) {
        float a = (x + rnd(&s) - W * .5f) / (C[12] * W), b = (y + rnd(&s) - HT * .5f) / (C[12] * W);
        c = add(c, trace(pos, norm(add(fw, add(mul(rt, a), mul(up, -b)))), &s));
      }
      img[(y * W + x) * 3] = c.x / SPP; img[(y * W + x) * 3 + 1] = c.y / SPP; img[(y * W + x) * 3 + 2] = c.z / SPP;
    }
  }
}
int main(int n, char **a) {
  view = atoi(a[1]); int level = atoi(a[2]); W = atoi(a[3]); SPP = atoi(a[4]); HT = view == 2 ? W : W * 9 / 16;
  for (int i = 0; i < 3; i++) boxes[i] = (Box){v(i + .5f, H * (i + 1) / 2, D / 2), v(.4965f, H * (i + 1) / 2, D / 2), .016f};
  boxes[3] = (Box){v(-.79f, .185f, -.12f), v(.185f, .185f, .185f), .014f};
  ball = level ? v(level - .5f, H * level + R, .72f) : v(-.80f, R, .82f);
  img = malloc(sizeof(float) * 3 * W * HT);
  pthread_t th[8]; for (int i = 0; i < 8; i++) pthread_create(&th[i], 0, work, 0); for (int i = 0; i < 8; i++) pthread_join(th[i], 0);
  FILE *f = fopen(a[5], "wb"); fprintf(f, "P6\n%d %d\n65535\n", W, HT);
  for (int i = 0; i < W * HT * 3; i++) {
    float c = fminf(1, fmaxf(0, img[i])); c = c <= .0031308f ? c * 12.92f : 1.055f * powf(c, 1 / 2.4f) - .055f;
    unsigned u = c * 65535; fputc(u >> 8, f); fputc(u & 255, f);
  }
  fclose(f);
}
