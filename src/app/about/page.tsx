import Link from "next/link";
import Image from "next/image";
import { Principles } from "@/components/principles";
export const metadata = { title: "About the studio", description: "Meet Ryan Wessel and Hannah Sawhney, and the principles behind Wessel Studios.", alternates: { canonical: "/about" } };
export default function About() {
  return <main id="main" className="section index-page about-page">
    <p className="eyebrow">About Wessel Studios</p><h1>Different strengths.<br />A shared way forward.</h1>
    <p className="about-lead">We believe the best ideas get better when creative thinking, technical expertise, and an understanding of people come together.</p>
    <div className="people-grid">
      <article><Image className="person-photo" src="/images/ryan-wessel.webp" alt="Ryan Wessel" width={800} height={1000} sizes="232px" /><p className="eyebrow">Design / Engineering / Product</p><h2>Ryan Wessel</h2><p>Ryan is the owner of Wessel Studios. His background bridges hands-on design, software engineering, and technical leadership. His work spans visual identities, WordPress websites, enterprise applications, mobile products, and cloud systems.</p><p>Alongside the studio, he is an Engineering Director at Dataminr and writes Runtime Leadership. He brings an end-to-end perspective to turning ideas into useful digital experiences.</p><div className="profile-links"><a className="text-link" href="https://ryanjwessel.com">More about Ryan ↗</a><a className="text-link" href="https://www.linkedin.com/in/ryanjwessel/" target="_blank" rel="noreferrer">Ryan on LinkedIn ↗</a></div></article>
      <article><Image className="person-photo" src="/images/hannah-sawhney.webp" alt="Hannah Sawhney" width={233} height={233} sizes="232px" /><p className="eyebrow">Marketing / Brand / Audience</p><h2>Hannah Sawhney</h2><p>Hannah brings complementary experience in digital marketing strategy, campaign development, content, and marketing operations. Her background spans audience development, lead generation, brand positioning, and full-funnel marketing.</p><p>She connects creative direction with the systems and strategies that help brands reach people.</p><div className="profile-links"><a className="text-link" href="https://www.linkedin.com/in/hannahsawhney/" target="_blank" rel="noreferrer">Hannah on LinkedIn ↗</a></div></article>
    </div>
    <Principles />
    <section className="philosophy"><p className="eyebrow">One studio. Two ways of working.</p><h2>Our ideas.<br />Your possibilities.</h2><div><p>We build original ventures that give our curiosity a place to go. We also take on selected collaborations, bringing strategy, design, engineering, and marketing to the work that matters to you.</p><Link className="text-link" href="/contact">Start a conversation ↗</Link><br/><Link className="text-link" href="/brand">Explore our brand guide ↗</Link></div></section>
  </main>;
}
