import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy · Style Scout",
  description: "Privacy policy for the Style Scout local visual research application.",
};

const sections = [
  ["1. 适用范围 / Scope", "本政策适用于由 STYLE 运营的 Style Scout 本地视觉研究应用及其公开说明网站。当前应用仅供应用所有者本人使用，不向公众提供账号注册。"],
  ["2. 处理的数据 / Data processed", "在用户主动发起搜索时，应用会处理输入的主题词，并通过获授权的 Pinterest API 读取与查询相关的 Pin 元数据，例如标题、描述、缩略图 URL、原始 Pin 链接及公开归属信息。"],
  ["3. 使用目的 / Purpose", "这些数据仅用于把主题扩展为艺术风格方向、展示视觉参考和链接回原始来源。应用不会使用 Pinterest 数据建立广告画像、出售数据或进行与视觉研究无关的分析。"],
  ["4. 授权与凭证 / Authorization", "应用不会收集或保存 Pinterest 密码。Pinterest Access Token 仅保存在应用所有者的本地电脑中，不发送到公开网页前端，不写入公开代码仓库，也不与第三方共享。"],
  ["5. 保存与删除 / Retention", "Style Scout 不建立 Pinterest 内容数据库，也不批量下载 Pin 图片。为提高本地使用速度，搜索结果可能在内存中短暂缓存，应用重启或缓存过期后自动清除。用户可以通过删除本机 Token 或在 Pinterest 中撤销授权来停止访问。"],
  ["6. 共享与出售 / Sharing and sale", "我们不会出售、出租或交易个人信息与 Pinterest 数据。除为完成请求而向 Pinterest API 发送必要查询外，不会把该数据披露给其他服务或人员。"],
  ["7. 来源与版权 / Sources and rights", "展示的缩略图用于帮助用户发现灵感，均应链接回原始 Pin。Style Scout 不授予对第三方图片的版权或使用许可；用户应在原始来源核对作者、许可与使用条件。"],
  ["8. 安全 / Security", "应用采用本地优先设计、最小权限和只读访问范围。任何 Access Token 都应被视为机密；若凭证疑似泄露，用户应立即在 Pinterest 开发者后台撤销或重置。"],
  ["9. 变更与联系 / Changes and contact", "若应用的受众、数据用途或保存方式发生实质变化，本政策会在变更生效前更新。隐私问题可通过 Pinterest 开发者申请中登记的开发者联系渠道提交。"],
];

export default function PrivacyPage() {
  return (
    <main className="privacy-shell">
      <header className="site-header compact">
        <Link className="brand" href="/" aria-label="Style Scout home">
          <span className="brand-mark">S</span>
          <span><strong>风格雷达</strong><small>STYLE SCOUT</small></span>
        </Link>
        <Link className="back-link" href="/">← 返回产品主页</Link>
      </header>
      <article className="privacy-document">
        <div className="privacy-title">
          <p className="eyebrow">PRIVACY POLICY</p>
          <h1>隐私政策</h1>
          <p>Style Scout · Operated by STYLE</p>
          <time dateTime="2026-07-22">最后更新 / Last updated: 2026-07-22</time>
        </div>
        <div className="privacy-intro">
          <strong>简要说明</strong>
          <p>Style Scout 是本地优先、只读使用 Pinterest API 的视觉研究工具。它不收集 Pinterest 密码、不出售数据，也不批量保存 Pin 图片。</p>
        </div>
        <div className="policy-sections">
          {sections.map(([title, copy]) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{copy}</p>
            </section>
          ))}
        </div>
      </article>
      <footer className="privacy-footer"><span>© 2026 STYLE · Style Scout</span><Link href="/">Product information</Link></footer>
    </main>
  );
}
