import { useEffect, useRef } from 'react'
import { Renderer, Program, Mesh, Triangle } from 'ogl'
import './Grainient.css'

const hexToRgb = (hex) => {
  const match = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return match ? [parseInt(match[1], 16) / 255, parseInt(match[2], 16) / 255, parseInt(match[3], 16) / 255] : [1, 1, 1]
}

const vertex = `#version 300 es
in vec2 position;
void main(){gl_Position=vec4(position,0.,1.);}`

const fragment = `#version 300 es
precision highp float;
uniform vec2 iResolution; uniform float iTime,uTimeSpeed,uBalance,uWarp,uFrequency,uSpeed,uGrain,uContrast,uSaturation; uniform vec3 uColor1,uColor2,uColor3; out vec4 fragColor;
mat2 rot(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
void main(){vec2 uv=gl_FragCoord.xy/iResolution.xy-.5;uv.x*=iResolution.x/iResolution.y;float t=iTime*uTimeSpeed;float n=noise(uv*2.+t*.07);uv=rot((n-.5)*2.4)*uv;uv.x+=sin(uv.y*uFrequency+t*uSpeed)*.08*uWarp;uv.y+=sin(uv.x*(uFrequency*1.4)+t*uSpeed)*.06*uWarp;float a=smoothstep(-.62,.25,uv.x-uBalance);float b=smoothstep(.45,-.3,uv.y+uBalance*.5);vec3 col=mix(uColor3,uColor2,a);col=mix(col,uColor1,b*.72);float grain=hash(gl_FragCoord.xy+iTime*.4)-.5;col+=grain*uGrain;col=(col-.5)*uContrast+.5;float l=dot(col,vec3(.2126,.7152,.0722));col=mix(vec3(l),col,uSaturation);fragColor=vec4(clamp(col,0.,1.),1.);}`

export default function Grainient({
  color1 = '#b8ff32', color2 = '#2674ff', color3 = '#05070c', timeSpeed = .18,
  colorBalance = .2, warpStrength = .7, warpFrequency = 3.6, warpSpeed = .45,
  grainAmount = .055, contrast = 1.3, saturation = 1.15, className = ''
}) {
  const ref = useRef(null)

  useEffect(() => {
    const container = ref.current
    if (!container) return undefined
    const renderer = new Renderer({ webgl: 2, alpha: true, antialias: false, dpr: Math.min(window.devicePixelRatio || 1, 2) })
    const { gl } = renderer
    const canvas = gl.canvas
    container.appendChild(canvas)
    const program = new Program(gl, {
      vertex, fragment,
      uniforms: {
        iResolution: { value: new Float32Array([1, 1]) }, iTime: { value: 0 },
        uTimeSpeed: { value: timeSpeed }, uBalance: { value: colorBalance }, uWarp: { value: warpStrength },
        uFrequency: { value: warpFrequency }, uSpeed: { value: warpSpeed }, uGrain: { value: grainAmount },
        uContrast: { value: contrast }, uSaturation: { value: saturation },
        uColor1: { value: new Float32Array(hexToRgb(color1)) }, uColor2: { value: new Float32Array(hexToRgb(color2)) }, uColor3: { value: new Float32Array(hexToRgb(color3)) }
      }
    })
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program })
    const resize = () => {
      const { width, height } = container.getBoundingClientRect()
      renderer.setSize(Math.max(1, width), Math.max(1, height))
      program.uniforms.iResolution.value.set([gl.drawingBufferWidth, gl.drawingBufferHeight])
    }
    const observer = new ResizeObserver(resize)
    observer.observe(container); resize()
    let frame = 0
    const start = performance.now()
    const render = (now) => { program.uniforms.iTime.value = (now - start) / 1000; renderer.render({ scene: mesh }); frame = requestAnimationFrame(render) }
    frame = requestAnimationFrame(render)
    return () => { cancelAnimationFrame(frame); observer.disconnect(); canvas.remove() }
  }, [color1, color2, color3, timeSpeed, colorBalance, warpStrength, warpFrequency, warpSpeed, grainAmount, contrast, saturation])

  return <div ref={ref} className={`grainient-container ${className}`.trim()} />
}
