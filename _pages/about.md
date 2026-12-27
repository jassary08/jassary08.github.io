---
layout: studio
permalink: /
excerpt: Jinyu Tian (田晋宇) works on Work Agent research and Nex N3 post-training at Fudan University and Shanghai Innovation Institute.
redirect_from:
  - /about/
  - /about.html
---

<h2 id="about-me">About me</h2>

I’m Jinyu Tian (田晋宇), a PhD student at [Fudan University’s College of Computer Science and Artificial Intelligence](https://ai.fudan.edu.cn/) (复旦大学计算与智能创新学院), advised by [Prof. Xipeng Qiu (邱锡鹏)](https://xpqiu.github.io/). At [Shanghai Innovation Institute (上海创智学院)](https://www.sii.edu.cn/), I’ve worked with [Prof. Jinlan Fu (傅金兰)](https://jinlanfu.github.io/) as a visiting student.

I completed my undergraduate studies at [Nankai University’s College of Cryptology and Cyber Science](https://cyber.nankai.edu.cn/) (南开大学密码与网络空间安全学院), supervised by [Prof. Xiang Li (李翔)](https://implus.github.io/). My **AI4Researchers** work explored how language models can estimate paper quality and predict research impact.

My current focus is **Work Agent**. I’m also interested in LLM agents and reinforcement learning.

<h2 id="-news">News</h2>

<ul class="timeline">
  <li>
    <time datetime="2026-12-12">2026.12.12</time>
    <div>Our team at Shanghai Innovation Institute released <a href="https://nex.sii.edu.cn/"><strong>Nex N3-Flash-Preview</strong></a>. During post-training, I worked on improving the model’s Co-Work capabilities. At launch, the model scored <strong>30.32</strong> on the Artificial Analysis Intelligence Index (v5.0.2), ahead of GLM-5.3 Flash (28) and Mistral Large 4 (26).</div>
  </li>
  <li><time datetime="2026-01">2026.01</time><div>Our paper <a href="https://arxiv.org/abs/2509.25179">NAIPv2</a> was accepted at <strong>ICLR 2026</strong>.</div></li>
  <li><time datetime="2025-09">2025.09</time><div>I was admitted to the PhD program at <strong>Fudan University</strong> under the supervision of <a href="https://xpqiu.github.io/">Prof. Xipeng Qiu</a>.</div></li>
  <li><time datetime="2024-12">2024.12</time><div>Our paper <a href="https://arxiv.org/abs/2408.03934">NAIPv1</a> was accepted at <strong>AAAI 2025</strong>.</div></li>
</ul>

<h2 id="projects">Projects</h2>

<div class="experience">
  <div class="period">Sep 2026 – Present</div>
  <div>
    <h3><a href="https://nex.sii.edu.cn/">Nex N3</a> · Post-training</h3>
    <p class="affiliation">Shanghai Innovation Institute</p>
    <p>I work on post-training Nex N3 to improve its <strong>Co-Work</strong> capabilities, helping the model collaborate with people on tasks across applications.</p>
  </div>
</div>

<h2 id="-publications">Publications</h2>

{% for paper in site.data.publications %}
<article class="publication">
  <a class="figure" href="{{ paper.image | relative_url }}" target="_blank" rel="noopener" aria-label="Open full-size {{ paper.id }} figure">
    <img src="{{ paper.image | relative_url }}" width="{{ paper.width }}" height="{{ paper.height }}" alt="{{ paper.alt }}">
  </a>
  <div>
    <div class="venue">{{ paper.venue }} · CCF-A</div>
    <h3><a href="{{ paper.url }}">{{ paper.title }}</a></h3>
    <p class="authors">{{ paper.authors | replace: "Jinyu Tian", "<strong>Jinyu Tian</strong>" }}</p>
    <div class="resources">
      <a href="{{ paper.url }}">Paper ↗</a>
      <a href="{{ paper.code }}">Code ↗</a>
      <a href="{{ paper.code }}/stargazers"><img loading="lazy" src="https://img.shields.io/github/stars/ssocean/NAIP?style=social&amp;label=Stars" alt="GitHub stars"></a>
    </div>
  </div>
</article>
{% endfor %}

<h2 id="-educations">Education</h2>

<div class="experience">
  <div class="period">Sep 2026 – Present</div>
  <div><h3>Fudan University / Shanghai Innovation Institute</h3><p>PhD student, College of Computer Science and Artificial Intelligence</p></div>
</div>
<div class="experience">
  <div class="period">Sep 2022 – Jun 2026</div>
  <div><h3>Nankai University</h3><p>Undergraduate student, College of Cryptology and Cyber Science</p></div>
</div>

<h2 id="-internships">Internships</h2>

<div class="experience">
  <div class="period">Oct 2025 – Present</div>
  <div><h3>Shanghai Innovation Institute</h3><p>Visiting student, mentored by <a href="https://jinlanfu.github.io/">Prof. Jinlan Fu</a></p></div>
</div>
