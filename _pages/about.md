---
permalink: /
title: "Mingjia (Samuel Jayden) Shi"
hide_title: true
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

<canvas class="homepage-ink__canvas" aria-hidden="true"></canvas>

Welcome! I am Mingjia (Samuel Jayden) Shi (石明佳). You can find my academic CV [here](https://drive.google.com/file/d/1Ay1hWzACDLNuKZuzFZQ2OoxA0Ae9coiR/view?usp=sharing). I am an ENFP who probably should say less but usually has more to share. If the photo in the sidebar feels too casual, here is a [formal version](images/a_pic_of_mine_2.jpg). The numbers on <a href="https://github.com/BDeMo?tab=repositories"><img id="github-total-stars" src="https://img.shields.io/badge/GitHub-{{ site.data.github_badge.message | uri_escape }}%20stars-409ba5?logo=github" alt="GitHub: {{ site.data.github_badge.message | escape }} stars" data-checked-at="{{ site.data.github_badge.checkedAt }}" title="Last verified {{ site.data.github_badge.checkedAt }} (UTC)"></a> and <a href="{{ site.author.googlescholar }}"><img id="scholar-citations" src="https://img.shields.io/badge/Google%20Scholar-{{ site.data.scholar_badge.message | uri_escape }}%20citations-4285F4?logo=googlescholar&amp;logoColor=white" alt="Google Scholar: {{ site.data.scholar_badge.message | escape }} citations" data-checked-at="{{ site.data.scholar_badge.checkedAt }}" title="Last verified {{ site.data.scholar_badge.checkedAt }} (UTC)"></a> are still going up, and one day they'll be so impressive that they won't matter. Please feel free to contact me about research collaborations, technical discussions, or simply to say hello.

<script defer src="{{ '/assets/js/most-starred-projects.js' | relative_url }}?v={{ site.github.build_revision }}"></script>
<script defer src="{{ '/assets/js/homepage-ink.js' | relative_url }}?v={{ site.github.build_revision }}"></script>

<p>
  <a href="https://github.com/BDeMo#year-list-container">
    <img src="https://ghchart.rshah.org/409ba5/BDeMo" alt="GitHub contributions over the past year" loading="lazy" style="max-width: 100%; height: auto;">
  </a>
  <br><small>I’m on it, I’m on it! No need to rush me. I’ll push it in a sec. 😅</small>
</p>

<details class="homepage-section" open markdown="1">
<summary>👨‍🎓 Biography</summary>

- I am a Ph.D. student in the VAST Lab at the University of Virginia, advised by [Jundong Li](https://jundongli.github.io/index.html).
- I was an AI R&D Intern at [Nokia](https://www.nokia.com/) in Sunnyvale, California, from May to August 2026, where I worked on long-context compression and robustness.
- I interned at [HoumoAI](https://www.houmoai.com/) until July 2025, working on resource-efficient AI for real-world and industrial applications.
<!-- - It's the 2nd year (written in 2024) as an intern student at [NUS HPC-Lab](https://ai.comp.nus.edu.sg/), and I enojoy the challenges and interesting topics here (e.g. efficient AI, generative model, parameter generation and etc.). -->
- I spent two years as a research intern at [NUS HPC-AI Lab](https://ai.comp.nus.edu.sg/), where I worked on resource-efficient AI and generative models.
<!-- - From Sep. 2021 to June. 2024, I completed my master degree at Sichuan University majored in Artificial Intelligence, right where I had completed my 4-year bachelor's degree before, supervised by Prof. [Jiancheng Lv](https://center.dicalab.cn/). The majors of my career in Sichuan University are distributed optimization and learning (e.g., decentralized optimization and federated learning). -->
- From September 2021 to June 2024, I completed my master's degree in Artificial Intelligence (Data Science) at Sichuan University, where I had also earned my bachelor's degree. I was supervised by Prof. [Jiancheng Lv](https://center.dicalab.cn/) and studied federated learning, decentralized data analysis, and large-scale learning systems.


</details>

<details class="homepage-section" open markdown="1">
<summary>🎉 Latest News</summary>

- [Sep. 26] My first-author paper SAP was accepted by NeurIPS 2026, and two co-authored papers, DD-Ranking and MemSuit, were accepted by NeurIPS 2026 (Oral) and EMNLP 2026, respectively.
- [Jul. 26] One first-author paper was accepted by ECCV 2026, and one collaborative paper was accepted by ICML 2026.
- [Aug. 25] I began my Ph.D. in Computer Engineering at UVA. I welcome research collaborations, joint proposals, and other academic partnerships.

<details>
<summary>Earlier news</summary>
<br>
[Jan. 25] My Fall 2025 Ph.D. plans and gap-year internship have been finalized. Research collaborations are still welcome.
<!--
<br>
[Dec. 24] Waiting for 2025 Fall PhD and projects in my gap year.
<br>
[Aug. 24] Actively applying for a 2025 Fall PhD! If you are interested in a student familiar with theoretical analysis, generative model with extensive industry experiences as well, feel free to mail!
<br>
[Aug. 24] Actively applying for a 2025 Fall PhD! If you are interested in a student familiar with theoretical analysis, feel free to mail!
-->

</details>

</details>

{% assign essays = site.pages | where: 'essay', true | sort: 'date' | reverse %}
{% if essays.size > 0 %}
<details class="homepage-section" open>
<summary>✍️ Blog</summary>
{% for essay in essays limit:3 %}
<p><a href="{{ essay.url | relative_url }}">{{ essay.title | escape }}</a><br><small>Essay {{ essay.essay_number }} &middot; <time datetime="{{ essay.date | date_to_xmlschema }}">{{ essay.date | date: "%B %-d, %Y" }}</time></small></p>
{% endfor %}
{% if essays.size > 3 %}<p><a href="{{ '/blog/' | relative_url }}">All essays</a></p>{% endif %}
</details>
{% endif %}

<details class="homepage-section" open markdown="1">
<summary>👣 Current Career</summary>

I am currently based at the University of Virginia in Charlottesville. My research focuses on efficient AI, with an emphasis on making modern AI systems more capable, scalable, and resource-efficient. I welcome research collaborations and joint proposals in these areas.

<!-- During my research period, as an author and a reviewer of Top conferences and journals, I have appreciated the fascination and what I want to do, so I pursue a PhD career further. I am busy with my visa now. -->

</details>

<details class="homepage-section" open markdown="1">
<summary>🔍 Research Interests</summary>

My primary research focus is **Efficient AI**. I study efficiency across the AI lifecycle, including efficient training and inference, model and data efficiency, multimodal systems, and AI-native approaches that jointly design models, algorithms, and systems around real computational constraints.
<!-- - 🖐️ **Works in hands**. My works are mainly both theoretical analyses and corresponding methods about Efficient AI on Trends, Generative Models, AI Privacy and Safety and Federated Learning. -->
<!-- The former "Works in hands" section described projects that have now been published. -->
- 🎓 **Overall background**. My background spans mathematics and computer science, optimization and generalization, systems, control and information theory, generative modeling, multimodal learning, and AI-native efficiency.
- 🤝 **Collaboration**. I welcome collaborations on efficient AI, particularly projects connecting learning algorithms, multimodal models, and systems-level efficiency.
- 🌟 **Broader interests**. Beyond technical AI research, I remain interested in fundamental questions across physics and the natural sciences.
<!-- - **Distributed Learning and Optimization**: -->
<!-- Distributed learning is the last one I majored in. The works explore the heterogeneity composition in federated learning primarily from the perspective of information composition, with methods towards information theory and optimization. -->
<!-- - **Efficient AI**: -->
<!-- Efficient AI is the recent major engagements and expected future major directions. To improve efficiency, especially training, in AI applications, the works in hands are mainly about data-centric AI and optimization. -->
<!-- - **Generative Model**: -->
<!-- Works about Generative Model interest me the most recently. The big hitter, generative model well-supported by diffusion theory, bring me back to the wonders of physics. A theoretically grounded approach is always fascinating. -->
<!-- - **AI Safety and Privacy**: -->
<!-- Another big hitter, LLM, and its practical generation tasks are also of my interests. A lot of industrial issues that need to be solved, effiicency, human value alignment and privacy. -->


</details>

<details class="homepage-section" open markdown="1">
<summary>📄 Selected Publications</summary>

📅 **2026**:

1. **NeurIPS 2026** Saliency-Aware Multi-Route Thinking: Grounding and Reasoning on Vision-Language Agents.
<u>M. Shi</u>, Y. He, Y. Zhu, C. Dong, J. Li
([conference](https://neurips.cc/virtual/2026/poster/150336), [preprint](https://arxiv.org/abs/2602.16702), [details]({{ '/publication/2026-SAP' | relative_url }}))
1. **ECCV 2026** Dive Into the Implicit Biases of Low-Rank Vision-Language Alignment.
<u>M. Shi</u>, S. Wang, X. Wang, S. Zhou, K. Wang, T. Fu, C. Zhao, A. Su, P. Jiang, M. Wu
([paper](https://doi.org/10.1007/978-3-032-37531-5_14))
1. **NeurIPS 2026 (Oral)** DD-Ranking: Rethinking the Evaluation of Dataset Distillation.
Z. Li, X. Zhong, S. Khaki, Z. Liang, Y. Zhou, <u>M. Shi,</u> Z. Wang, X. Zhao, W. Zhao, Z. Qin, M. Wu, P. Zhou, H. Wang, D. J. Zhang, J. Liu, S. Wang, D. Liu, L. Zhang, G. Li, K. Wang, Z. Zhu, Z. Ma, J. T. Zhou, J. Lv, Y. Jin, P. Wang, K. Zhang, Y. Huang, Z. Deng, X. Wu, G. Cazenavette, Y. Shang, J. Cui, J. Gu, Q. Zheng, H. Ye, S. Wang, X. Wang, Y. Yan, A. Yao, M. Z. Shou, T. Chen, H. Bilen, B. Mirzasoleiman, M. Kellis, K. N. Plataniotis, Z. Wang, B. Zhao, Y. You, K. Wang
([conference](https://neurips.cc/virtual/2026/poster/139355), [preprint](https://arxiv.org/abs/2505.13300))
1. **EMNLP 2026** Grounding Memory Summarization in Utility Intent.
Z. Lei, <u>M. Shi</u>, X. Fu, H. He, Q. R. Wang, J. Li
([paper](https://aclanthology.org/2026.emnlp-main.358/), [details]({{ '/publication/2026-MemSuit' | relative_url }}))
1. **ICML 2026** IAPO: Information-Aware Policy Optimization for Token-Efficient Reasoning.
Y. He, Y. Zhu, <u>M. Shi</u>, W. Zheng, L. Su, X. Wang, Q. Guo, J. Li
([paper](https://proceedings.mlr.press/v306/he26ba.html), [code](https://github.com/YinhanHe123/IAPO))

1. **arXiv 2026 (preprint)** Adapting Context Compression for Long-Horizon Agents with Counterfactual Continuations.
G. Min, L. Wu, <u>M. Shi</u>, Y. He, M. Darbari, L. Hong, C. Chen ([paper](https://arxiv.org/abs/2609.36526))

📅 **2025**:

1. **arXiv 2025 (preprint)** Make Optimization Once and for All with Fine-grained Guidance. <u>M. Shi</u>\*, R. Lin\*, X. Chen, Y. Zhou, Z. Ding, P. Li, T. Wang, K. Wang, Z. Wang, J. Zhang, T. Chen.
([paper](https://arxiv.org/abs/2503.11462))
1. **CVPR 2025** A Closer Look at Time Steps is Worthy of Triple Speed-Up for Diffusion Model Training.
K. Wang\*, <u>M. Shi</u>\*, Y. Zhou, Z. Li, Z. Yuan, Y. Shang, X. Peng, H. Zhang, Y. You
([paper](https://openaccess.thecvf.com/content/CVPR2025/html/Wang_A_Closer_Look_at_Time_Steps_is_Worthy_of_Triple_CVPR_2025_paper.html), [code](https://github.com/NUS-HPC-AI-Lab/SpeeD))
<!-- **CVPR 2025** -->
1. **NeurIPS 2025** Drag-and-Drop LLMs: Zero-Shot Prompt-to-Weights.
Z. Liang, D. Tang, Y. Zhou, X. Zhao, <u>M. Shi,</u> W. Zhao, Z. Li, P. Wang, K. Schürholt, D. Borth, M. M. Bronstein, Y. You, Z. Wang, K. Wang
([paper](https://arxiv.org/abs/2506.16406))
1. **NeurIPS 2025** Pruning-Robust Mamba with Asymmetric Multi-Scale Scanning Paths. J. Lv, Y. Zhou, <u>M. Shi</u>, Z. Liang, P.  Zhang, X. Peng, W. Zhao, Z. Zhu, J. Lv, Q. Ye, K. Wang
([paper](https://scholar.google.com/citations?view_op=view_citation&hl=zh-CN&user=B6f3ImkAAAAJ&citation_for_view=B6f3ImkAAAAJ:XiSMed-E-HIC))
1. **NeurIPS 2025** Tackling Feature-Classifier Mismatch in Federated Learning via Prompt-Driven Feature Transformation.
X. Wu, X. Liu, J. Niu, G. Zhu, <u>M. Shi</u>, S. Tang, J. Yuan
([paper](https://papers.nips.cc/paper_files/paper/2025/hash/6a9b9b04ecf1e0b230fd39b8ed9c65ca-Abstract-Conference.html))
1. **NeurIPS 2025** REPA Works Until It Doesn't: Early-Stopped, Holistic Alignment Supercharges Diffusion Training.
Z. Wang, W. Zhao, Y. Zhou, Z. Li, Z. Liang, <u>M. Shi,</u> X. Zhao, P. Zhou, K. Zhang, Z. Wang, K. Wang, Y. You
([paper](https://arxiv.org/abs/2505.16792))
1. **CVPR 2025** Ferret: An Efficient Online Continual Learning Framework under Varying Memory Constraints.
Y. Zhou, Y. Tian, J. Lv, <u>M. Shi</u>, Y. Li, Q. Ye, S. Zhang, J. Lv
([paper](https://openaccess.thecvf.com/content/CVPR2025/html/Zhou_Ferret_An_Efficient_Online_Continual_Learning_Framework_under_Varying_Memory_CVPR_2025_paper.html))
<!-- **CVPR 2025** -->
1. **IEEE TNNLS 2025** E-3SFC: Communication-Efficient Federated Learning With Double-Way Features Synthesizing.
Y. Zhou*, Y. Tian*, <u>M. Shi</u>, Y. Li, Y. Sun, Q. Ye, J. Lv
([paper](https://arxiv.org/pdf/2502.03092))
1. **ACL 2025 Findings** GSQ-Tuning: Group-Shared Exponents Integer in Fully Quantized Training for LLMs On-Device Fine-tuning. S. Zhou*, S. Wang*, Z. Yuan*, <u>M. Shi,</u> Y. Shang, D. Yang ([paper](https://arxiv.org/abs/2502.12913))
1. **IJCNN 2025** FedSH: Tackling Staleness By Scheduling High-order Approximation in Asynchronous Federated Learning.
H. Gao, <u>M. Shi</u>, Y. Zhou, D. Xiong, Q. Ye, J. Lv
([paper](https://doi.org/10.1109/IJCNN64981.2025.11227823))

📅 **Early Selected**:

*Released Pre-Print*
1. **Arxiv 2024** Faster Vision Mamba is Rebuilt in Minutes via Merged Token Re-training.
<u>M. Shi</u>\*, Y. Zhou*, R. Yu, Z. Li, Z. Liang, X. Zhao, X. Peng, S. R. Vedantam, W. Zhao, K. Wang, Y. You.
([paper](https://arxiv.org/abs/2412.12496), [code](https://github.com/NUS-HPC-AI-Lab/R-MeeTo), [page](https://bdemo.github.io/R-MeeTo/))
<!-- **Arxiv** -->
<!-- 1. **Arxiv 2024** Tackling Feature-Classifier Mismatch in Federated Learning via Prompt-Driven Feature Transformation.
X. Wu, J. Niu, X. Liu, <u>M. Shi</u>, G. Zhu, S. Tang
([paper](https://arxiv.org/abs/2407.16139)) -->
<!-- **Arxiv** -->

*Conference*
1. **ICASSP 2024** Federated CINN Clustering for Accurate Clustered Federated Learning.
Y. Zhou, <u>M. Shi</u>, Y. Tian, Y. Li, Q. Ye, J. Lv ([paper](https://ieeexplore.ieee.org/abstract/document/10447282/))
<!-- **ICASSP 2024** -->
1. **NeurIPS 2023** PRIOR: Personalized Prior for Reactivating the Information Overlooked in Federated Learning.
<u>M. Shi</u>, Y. Zhou, K. Wang, H. Zhang, S. Huang, Q. Ye, J. Lv ([paper](https://proceedings.neurips.cc/paper_files/paper/2023/hash/5a3674849d6d6d23ac088b9a2552f323-Abstract-Conference.html), [code](https://github.com/BDeMo/pFedBreD_public))
<!-- **NeurIPS 2023** -->
1. **ICONIP 2023** Unconstrained Feature Model and Its General Geometric Patterns in Federated Learning: Local Subspace Minority Collapse.
<u>M. Shi</u>, Y. Zhou, Q. Ye, J. Lv ([paper](https://link.springer.com/chapter/10.1007/978-981-99-8132-8_34))
<!-- **ICONIP 2023** -->
1. **ICCV 2023** Communication-efficient Federated Learning with Single-Step Synthetic Features Compressor for Faster Convergence.
Y. Zhou, <u>M. Shi</u>, Y. Li, Y. Sun, Q. Ye, J. Lv ([paper](https://openaccess.thecvf.com/content/ICCV2023/html/Zhou_Communication-efficient_Federated_Learning_with_Single-Step_Synthetic_Features_Compressor_for_Faster_ICCV_2023_paper.html))
<!-- **ICCV 2023** -->

*Journal*
1. **Information Sciences 2024** DeFTA: A Plug-and-Play Peer-to-Peer Decentralized Federated Learning Framework.
Y. Zhou, <u>M. Shi</u>, Y. Tian, Q. Ye, J. Lv ([paper](https://www.sciencedirect.com/science/article/pii/S002002552400495X))
<!-- **InfoSci** -->
1. **IEEE TETCI 2023** DLB: A Dynamic Load Balance Strategy for Distributed Training of Deep Neural Networks.
Q. Ye, Y. Zhou, <u>M. Shi</u>, Y. Sun, J. Lv ([paper](https://ieeexplore.ieee.org/abstract/document/9960865/))
<!-- **Trans.ETCI** -->
1. **Journal of Supercomputing 2022** FLSGD: free local SGD with parallel synchronization.
Q. Ye, Y. Zhou, <u>M. Shi</u>, J. Lv ([paper](https://link.springer.com/article/10.1007/s11227-021-04267-5))
<!-- **JoSc** -->

[View all publications]({{ '/publications/' | relative_url }}) · [Google Scholar](https://scholar.google.com/citations?user=B6f3ImkAAAAJ)

</details>

<details class="homepage-section" open markdown="1">
<summary>🛎 Services</summary>

**Selected conference reviewing:** NeurIPS, ICML, and ICLR; CVPR, ICCV, and ECCV; ACL Rolling Review (ARR), serving ACL, EMNLP, NAACL, and other ARR venues; ACM Multimedia; IJCNN, ICPP, ICASSP, ICONIP, etc.

**Journal reviewing:** TNNLS, TCSVT, TPDS, TKDE, Neurocomputing, and others.

</details>

<details class="homepage-section" open markdown="1">
<summary>🎈 Hobbies</summary>

📷 Photograph,
⛺ Travel,
🎵 Music,
🏸 Badminton,
⚽ Football (Soccer),
♟️ Chess and other Table-top Games,
🎱 Billiards,
🎮 Games,
🔬 Learning about interesting topics.

</details>
