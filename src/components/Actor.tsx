'use client';
// The 3D character. A still picture comes first. Once the page is idle, a small video plays on a canvas.
// The video is stacked: colour on top, transparency below, because browsers don't agree on see-through video.
import { useEffect, useRef } from 'react';
import { Pic } from './ui';

const VID = process.env.NEXT_PUBLIC_VID ?? '/vid/';
const VERT = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const FRAG = 'precision mediump float;varying vec2 v;uniform sampler2D t;void main(){vec3 c=texture2D(t,vec2(v.x,.5+v.y*.5)).rgb;float a=texture2D(t,vec2(v.x,v.y*.5)).r;a=smoothstep(.03,.97,a);gl_FragColor=vec4(min(c,vec3(1.))*a,a);}';

export function Actor({ name, alt, sizes, eager }: { name: 'hero' | 'wave'; alt: string; sizes: string; eager?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const c = cv.current!, host = box.current!;
    let gl: WebGLRenderingContext | null = null, video: HTMLVideoElement | null = null, raf = 0, seen = false, dead = false, moved = 0;
    const small = innerWidth < 768, onScroll = () => { moved = performance.now(); };
    if (small) addEventListener('scroll', onScroll, { passive: true }); // on phones he holds still while the page moves, so scrolling stays smooth
    const root = document.documentElement.classList, still = () => root.contains('still') || root.contains('menu-on') || document.hidden;
    const start = () => {
      gl = c.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
      if (!gl) return;
      const g = gl, pr = g.createProgram()!;
      for (const [type, src] of [[g.VERTEX_SHADER, VERT], [g.FRAGMENT_SHADER, FRAG]] as const) { const s = g.createShader(type)!; g.shaderSource(s, src); g.compileShader(s); g.attachShader(pr, s); }
      g.linkProgram(pr); g.useProgram(pr);
      g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
      g.enableVertexAttribArray(0); g.bindAttribLocation(pr, 0, 'p'); g.vertexAttribPointer(g.getAttribLocation(pr, 'p'), 2, g.FLOAT, false, 0, 0);
      g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, true);
      for (const [k, x] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, x);
      video = document.createElement('video');
      Object.assign(video, { muted: true, loop: true, playsInline: true, preload: 'auto', src: `${VID}${name}${small ? '-s' : ''}.mp4` });
      let last = -1;
      const draw = () => {
        raf = requestAnimationFrame(draw);
        const v = video!;
        if (still() || !seen) { if (!v.paused) v.pause(); return; }
        if (v.paused) v.play().catch(() => {});
        if (v.readyState < 2 || v.currentTime === last || (small && performance.now() - moved < 140)) return;
        last = v.currentTime;
        if (c.width !== v.videoWidth) { c.width = v.videoWidth; c.height = v.videoHeight / 2; g.viewport(0, 0, c.width, c.height); }
        g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, v); g.drawArrays(g.TRIANGLES, 0, 3);
        host.classList.add('live');
      };
      draw();
    };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !video && !dead) setTimeout(() => { if (!dead && !video) start(); }, eager ? 900 : 0); }, { rootMargin: '200px' });
    io.observe(host);
    return () => { dead = true; io.disconnect(); removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); video?.pause(); video?.removeAttribute('src'); gl?.getExtension('WEBGL_lose_context')?.loseContext(); host.classList.remove('live'); };
  }, [name, eager]);
  return <div className="actor" ref={box}><Pic name={`asan-${name}`} alt={alt} sizes={sizes} eager={eager} /><canvas ref={cv} aria-hidden="true" /></div>;
}
