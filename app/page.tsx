import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "理解短语",
    english: "Interpret the phrase",
    copy: "本地 AI 模型理解中文或英文主题，扩展其中的情绪、意象与视觉语义。",
  },
  {
    number: "02",
    title: "匹配艺术谱系",
    english: "Map artistic lineages",
    copy: "从经整理的艺术流派与视觉方法中，选择多个有依据、可解释的风格方向。",
  },
  {
    number: "03",
    title: "定位灵感来源",
    english: "Find visual references",
    copy: "在获得授权后读取相关 Pin 元数据，展示缩略图、来源，并始终链接回原始 Pin。",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="Style Scout home">
          <span className="brand-mark">S</span>
          <span><strong>风格雷达</strong><small>STYLE SCOUT</small></span>
        </Link>
        <nav aria-label="Primary navigation">
          <a href="#how">工作方式</a>
          <a href="#data">数据边界</a>
          <Link href="/privacy">隐私政策</Link>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">LOCAL AI · VISUAL RESEARCH · SOURCE FIRST</p>
          <h1>给一个短语，<br /><em>展开它的视觉可能。</em></h1>
          <p className="hero-en">One phrase. Many visual worlds.</p>
          <p className="lede">
            Style Scout 是由 STYLE 运营的本地视觉灵感工具。它把一个主题扩展为多个艺术风格方向，
            并在授权后通过 Pinterest API 定位相关视觉参考。
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#how">了解工作方式</a>
            <Link className="button secondary" href="/privacy">查看隐私政策</Link>
          </div>
        </div>
        <div className="visual-map" aria-label="A phrase branching into artistic directions">
          <span className="axis axis-a" />
          <span className="axis axis-b" />
          <div className="seed"><small>PHRASE</small><strong>航天</strong></div>
          <div className="node node-a">构成主义<small>CONSTRUCTIVISM</small></div>
          <div className="node node-b">未来主义<small>FUTURISM</small></div>
          <div className="node node-c">超现实主义<small>SURREALISM</small></div>
          <div className="node node-d">巴洛克<small>BAROQUE</small></div>
        </div>
      </section>

      <section id="how" className="section process">
        <div className="section-heading">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>从语义到风格，再到来源。</h2>
        </div>
        <div className="step-grid">
          {steps.map((step) => (
            <article key={step.number} className="step-card">
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <small>{step.english}</small>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="data" className="section data-section">
        <div className="section-heading inverse">
          <p className="eyebrow">DATA BOUNDARIES</p>
          <h2>只取完成视觉研究所需的数据。</h2>
        </div>
        <div className="data-grid">
          <article><b>读取</b><p>与搜索词相关的 Pin 标题、描述、图片缩略图、来源链接及必要的公开归属信息。</p></article>
          <article><b>本机保存</b><p>授权 Token 仅保存在应用所有者的电脑上，不发送到网页前端，不写入公开代码。</p></article>
          <article><b>不会做</b><p>不收集 Pinterest 密码，不出售数据，不批量下载内容，不代表用户创建或发布 Pin。</p></article>
          <article><b>尊重来源</b><p>每张缩略图链接回原始 Pin；著作权与使用许可需要在原始来源核对。</p></article>
        </div>
      </section>

      <section className="section api-note">
        <p className="eyebrow">PINTEREST API USE</p>
        <div>
          <h2>为灵感发现而设计，<br />不是内容复制工具。</h2>
          <p>
            当前版本面向应用所有者的个人视觉研究。API 访问仅用于关键词搜索与只读展示；
            如果未来扩大受众或用途，我们会在变更发生前更新隐私政策与授权范围。
          </p>
        </div>
      </section>

      <footer>
        <div className="brand footer-brand"><span className="brand-mark">S</span><span><strong>风格雷达</strong><small>STYLE SCOUT</small></span></div>
        <p>Operated by STYLE · Local-first visual research</p>
        <Link href="/privacy">Privacy Policy / 隐私政策</Link>
      </footer>
    </main>
  );
}
