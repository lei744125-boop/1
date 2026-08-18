import React, { useEffect, useLayoutEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import './portrait.css'
import './accent.css'
import './spectrum.css'
import './motion.css'
import './floating-nav.css'
import './hero-layout.css'
import './grainient-site.css'
import './works-gallery.css'

const projects = [
  {
    no: '01', title: '云上仙阙', type: 'AI 漫剧 / 场景概念设定', size: 'large group-project',
    images: ['/works/celestial-01.png', '/works/celestial-02.png', '/works/celestial-03.png', '/works/celestial-04.png', '/works/celestial-05.png', '/works/celestial-06.png']
  },
  {
    no: '02', title: '绿意留香', type: 'AI 产品视觉 / 香氛', size: 'two-up-project',
    images: ['/works/green-beauty.png', '/works/green-fragrance.png']
  },
  { no: '03', title: '抹茶新境', type: 'AI 产品视觉 / 食品', image: '/works/matcha-dessert.webp', size: '' },
]

const skills = [
  ['01', 'AIGC 创作', '以 Midjourney、ComfyUI 与即梦协作，快速探索创意边界。', '/aigc'],
  ['02', '平面设计', '熟练运用 Photoshop、Illustrator，完成商业设计与传播物料。', '/graphic-design'],
  ['03', '品牌视觉', '从策略到落地，建立统一且有辨识度的视觉语言。', '/brand-visual'],
]

const abilityPages = {
  '/aigc': { no: '01', title: 'AIGC 创作', en: 'AIGC CREATION', intro: '从灵感、提示词到画面落地，记录 AI 创作的探索与迭代。', videos: ['/works/aigc-videos/aigc-work-01.mp4', '/works/aigc-videos/aigc-work-02.mp4', '/works/aigc-videos/aigc-work-03.mp4'], images: ['/works/aigc-process/01-inspiration.png', '/works/aigc-process/02-inspiration.png', '/works/aigc-process/03-inspiration.png', '/works/aigc-process/04-inspiration.png', '/works/aigc-process/05-inspiration.png', '/works/aigc-process/06-inspiration.png', '/works/aigc-process/07-workflow-no-text.png', '/works/aigc-process/08-celestial-terrace.png', '/works/aigc-process/09-celestial-cloud-city.png', '/works/aigc-process/10-celestial-ceremony.png', '/works/aigc-process/11-celestial-cave-city.png', '/works/aigc-process/12-celestial-sky-corridor.png', '/works/aigc-process/13-celestial-cliff-palace.png'], labels: ['云上仙阙', '山水城关', '日落古城', '云海城池', '月下殿宇', '月夜山河', '创作流程', '仙境天宫', '云端仙境', '殿内仪式', '洞天望城', '高空回廊', '悬崖侧殿'] },
  '/graphic-design': {
    no: '02', title: '平面设计', en: 'GRAPHIC DESIGN', intro: '用清晰的版式、节奏与细节，让信息成为可被感知的视觉表达。',
    landscapeImages: [
      '/works/graphic-design/home-brochure-01.jpg',
      '/works/graphic-design/home-brochure-02.jpg',
      '/works/graphic-design/fitness-brochure-01.jpg',
      '/works/graphic-design/fitness-brochure-02.jpg',
      '/works/graphic-design/magazine-spread-01.jpg',
      '/works/graphic-design/magazine-spread-02.jpg',
    ],
    portraitImages: [
      '/works/green-beauty.png',
      '/works/graphic-design/poster-color-series-01.jpg',
      '/works/graphic-design/poster-exhibition-01.jpg',
    ],
  },
  '/brand-visual': { no: '03', title: '品牌视觉', en: 'BRAND VISUAL', intro: '从策略到延展，建立具备辨识度并能持续生长的品牌视觉语言。', video: '/videos/portfolio-hero.mp4' },
}

function Arrow() { return null }

function AbilityPage({ page }) {
  const [activeImage, setActiveImage] = useState(null)
  const returnToPreviousPosition = () => window.location.assign('/#capability')

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return
      if (activeImage) {
        setActiveImage(null)
        return
      }
      returnToPreviousPosition()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [activeImage])

  const renderImageCard = (image, label, className = '') => <button type="button" className={`ability-card ${className}`.trim()} key={image} onClick={() => setActiveImage({ src: image, alt: `${page.title} · ${label}` })}><img src={image} alt="" /><span>{label}</span></button>

  return <main className={`ability-page ${page.videos ? 'aigc-ability-page' : 'standard-ability-page'} ${page.landscapeImages ? 'graphic-design-page' : ''}`}>
    <nav className="nav wrap ability-nav"><a className="logo" href="/#top">辛磊{' '}<span>°</span></a><div className="nav-links"><a href="/#about">关于我</a><a href="/#works">精选作品</a><a href="/#capability">个人能力</a></div><a className="nav-contact" href="/#contact">联系我</a></nav>
    <section className="ability-hero wrap"><a className="ability-back" href="/#capability" onClick={(event) => { event.preventDefault(); returnToPreviousPosition() }}>← 返回个人能力</a><p className="section-label">{page.no} / {page.en}</p><h1>{page.title}<em>。</em></h1><p>{page.intro}</p></section>
    <section className="ability-content wrap">{page.landscapeImages ? <><div className="ability-grid landscape-ability-grid">{page.landscapeImages.map((image, index) => renderImageCard(image, `横向作品 ${index + 1}`, 'landscape-ability-card'))}</div><div className="ability-grid portrait-ability-grid">{page.portraitImages.map((image, index) => renderImageCard(image, `竖向作品 ${index + 1}`, 'portrait-ability-card'))}</div></> : page.video ? <div className="brand-video-frame"><video autoPlay muted loop playsInline controls preload="metadata"><source src={page.video} type="video/mp4" /></video></div> : <><div className="ability-heading"><span>精选内容</span><p>作品、过程与想法将在这里持续更新。</p></div>{page.videos ? <><div className="ability-category"><div className="ability-category-title"><span>01 / 作品</span><p>AI 漫剧与动态视觉作品</p></div><div className="video-strip">{page.videos.map((video) => <article className="video-card" key={video}><video controls loop playsInline preload="metadata"><source src={video} type="video/mp4" /></video></article>)}</div></div><div className="ability-category"><div className="ability-category-title"><span>02 / 创作过程 · 灵感</span><p>从想法、参考到画面生成的探索记录</p></div><div className="ability-grid aigc-image-grid">{page.images.map((image, index) => renderImageCard(image, page.labels[index], 'aigc-image-card'))}</div></div></> : <div className="ability-grid">{page.images.map((image, index) => renderImageCard(image, page.labels[index]))}</div>}</>}</section>
    <footer className="ability-footer"><div className="wrap"><p>更多内容持续更新中</p><a href="mailto:3366968725@qq.com">SAY HELLO →</a></div></footer>
    {activeImage && <div className="image-lightbox" role="dialog" aria-modal="true" aria-label={activeImage.alt} onClick={() => setActiveImage(null)}><button className="lightbox-close" type="button" aria-label="关闭原图预览" onClick={() => setActiveImage(null)}>×</button><img src={activeImage.src} alt={activeImage.alt} onClick={(event) => event.stopPropagation()} /></div>}
  </main>
}

function App() {
  const abilityPage = abilityPages[window.location.pathname]
  if (abilityPage) return <AbilityPage page={abilityPage} />
  const [isFloatingNav, setIsFloatingNav] = useState(false)
  const [activeImage, setActiveImage] = useState(null)

  useLayoutEffect(() => {
    const savedPosition = sessionStorage.getItem('ability-return-position')
    if (!savedPosition) return
    sessionStorage.removeItem('ability-return-position')
    const scrollPosition = Number(savedPosition)
    if (!Number.isFinite(scrollPosition)) return
    const previousBehavior = document.documentElement.style.scrollBehavior
    document.documentElement.style.scrollBehavior = 'auto'
    window.scrollTo(0, scrollPosition)
    window.setTimeout(() => { document.documentElement.style.scrollBehavior = previousBehavior }, 0)
  }, [])

  useEffect(() => {
    const updateNav = () => setIsFloatingNav(window.scrollY >= window.innerHeight - 40)
    updateNav()
    window.addEventListener('scroll', updateNav, { passive: true })
    window.addEventListener('resize', updateNav)
    return () => {
      window.removeEventListener('scroll', updateNav)
      window.removeEventListener('resize', updateNav)
    }
  }, [])

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setActiveImage(null)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  return <>
    <main>
    <section className="hero" id="top">
      <video className="hero-video" autoPlay muted loop playsInline poster="https://images.unsplash.com/photo-1618172193622-ae2d025f4032?auto=format&fit=crop&w=2200&q=85">
        <source src="/videos/portfolio-hero.mp4" type="video/mp4" />
      </video>
      <div className="hero-shade" />
      <nav className={`nav wrap ${isFloatingNav ? 'is-floating' : ''}`}>
        <a className="logo" href="#top">辛磊{' '}<span>°</span></a>
        <div className="nav-links"><a href="#about">关于我</a><a href="#works">精选作品</a><a href="#capability">个人能力</a></div>
        <a className="nav-contact" href="#contact">联系我 <Arrow /></a>
      </nav>
      <div className="hero-content wrap">
        <p className="eyebrow"><i /> 视觉设计师 / AI 创作者</p>
        <h1>让想象<br /><em>成为</em> 可见的<br /><span>视觉。</span></h1>
        <div className="hero-bottom"><p>将直觉、技术与叙事<br />转译为可感知的视觉体验。</p><a href="#works" className="round-link">浏览<br />作品 <Arrow /></a></div>
      </div>
      <div className="hero-metrics wrap">
        <div><small>创作领域</small><strong>AI / 平面 / 品牌视觉</strong></div>
        <div><small>设计实践</small><strong>03<span>+</span></strong><p>年</p></div>
        <div><small>项目经验</small><strong>20<span>+</span></strong><p>个</p></div>
        <a href="#about" aria-label="了解辛磊">了解我 <Arrow /></a>
      </div>
      <div className="scroll-note">向下滚动，探索更多 <span>↓</span></div>
    </section>

    <section className="intro wrap" id="about">
      <div className="section-label">01 / 关于我</div>
      <div className="intro-grid">
        <div className="portrait"><img src="/images/xin-lei-portrait.png" alt="辛磊个人肖像" /><span>辛磊 / 2026</span></div>
        <div className="intro-copy"><p className="lead">你好，我是<strong>辛磊</strong>。<br />一名专注于 AI 创意表达、平面设计与品牌视觉的设计师。</p><p className="body-copy">我从 AI 工具出发，让灵感快速变成可见的画面；再以平面设计的逻辑梳理信息、节奏与细节。无论是单张视觉、系列内容还是品牌传播，我都希望作品既有新鲜感，也能准确回应真实的沟通需求。</p><a href="mailto:3366968725@qq.com" className="text-link">SAY HELLO <Arrow /></a></div>
        <div className="profile-meta"><div><small>所在城市</small><b>中国 · 甘肃</b></div><div><small>教育经历</small><b>湖南文理学院<br />环境设计 · 本科</b></div><div><small>服务方向</small><b>AIGC / 平面 / 品牌</b></div></div>
      </div>
      <div className="statistics"><div><strong>03<span>+</span></strong><p>年创意实践经验</p></div><div><strong>20<span>+</span></strong><p>视觉与商业项目</p></div><div><strong>08</strong><p>常用创作工具</p></div><div><strong>100<span>%</span></strong><p>好奇心与细节把控</p></div></div>
    </section>

    <section className="works" id="works"><div className="wrap"><div className="work-heading"><div className="section-label">02 / 精选作品</div><h2>视觉项目<br /><em>精选集。</em></h2><p>从 AI 场景设定到产品视觉，<br />记录每一次想象的落地。</p></div><div className="projects">{projects.map((p) => <article className={`project ${p.size} ${p.image ? 'project-clickable' : ''}`} key={p.no} onClick={() => p.image && setActiveImage({ src: p.image, alt: p.title })} onKeyDown={(event) => { if (p.image && (event.key === 'Enter' || event.key === ' ')) setActiveImage({ src: p.image, alt: p.title }) }} role={p.image ? 'button' : undefined} tabIndex={p.image ? 0 : undefined}>{p.images ? <div className="project-gallery">{p.images.map((image, index) => <button className="gallery-cell" type="button" onClick={() => setActiveImage({ src: image, alt: `${p.title} 场景 ${index + 1}` })} aria-label={`放大查看 ${p.title} 场景 ${index + 1}`} key={image}><img src={image} alt="" /></button>)}</div> : <img src={p.image} alt={p.title} />}<div className="project-cover" /><div className="project-info"><span>{p.no}</span><div><small>{p.type}</small><h3>{p.title}</h3></div><Arrow /></div></article>)}</div></div></section>

    <section className="capability wrap" id="capability"><div className="cap-top"><div className="section-label">03 / 个人能力</div><h2>以思考<br /><em>构建设计。</em></h2><p>将抽象想法梳理为可执行、可交付的视觉解决方案。</p></div><div className="skill-list">{skills.map(([num,title,desc,href]) => <a className="skill" href={href} key={num} onClick={() => sessionStorage.setItem('ability-return-position', String(window.scrollY))}><span>{num}</span><h3>{title}</h3><p>{desc}</p><b aria-label={`进入${title}`}>→</b></a>)}</div></section>

    <footer id="contact"><div className="footer-orb" /><div className="wrap footer-wrap"><div className="section-label">04 / 联系方式</div><p className="footer-kicker">有想法，或者只是想打个招呼？</p><a href="mailto:3366968725@qq.com" className="footer-mail">一起创作<br /><em>新的可能。</em></a><div className="footer-bottom"><div><a href="mailto:3366968725@qq.com">3366968725@qq.com</a><a href="tel:18893612431">+86 188 9361 2431</a></div><p>© 2026 辛磊<br />DESIGNED WITH INTENTION</p><a href="#top" className="back-top">回到顶部 ↑</a></div></div></footer>
    </main>
    {activeImage && <div className="image-lightbox" role="dialog" aria-modal="true" aria-label={activeImage.alt} onClick={() => setActiveImage(null)}><button className="lightbox-close" type="button" aria-label="关闭原图预览" onClick={() => setActiveImage(null)}>×</button><img src={activeImage.src} alt={activeImage.alt} onClick={(event) => event.stopPropagation()} /></div>}
  </>
}

createRoot(document.getElementById('root')).render(<App />)
