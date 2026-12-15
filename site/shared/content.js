/* Generated from the faridlazuarda.github.io repo and the two December 2026 papers. */
window.SITE = {
 "name": "Farid Adilazuarda",
 "first": "Farid",
 "last": "Adilazuarda",
 "full": "Muhammad Farid Adilazuarda",
 "handle": "faridlazuarda",
 "role": "PhD student in AI at the University of Edinburgh",
 "visiting": "Visiting researcher at EPFL, Sep to Dec 2026",
 "question": "What should a model remember, and how can it keep that memory under a tight compute budget?",
 "bioTalk": "Farid Adilazuarda is a PhD student in AI at the University of Edinburgh, advised by Edoardo Ponti, Alexandra Birch and Ivan Titov, working on long-term memory in world models, efficient inference and evaluation as part of the AToM project. From September to December 2026, Farid is a visiting researcher at EPFL. Earlier, Farid was a research assistant at MBZUAI in Abu Dhabi and a visiting researcher at the UKP Lab at TU Darmstadt. Outside of work, Farid enjoys photography, diving and hiking.",
 "bioShort": "I'm a PhD student at the University of Edinburgh, advised by Edoardo Ponti, Alexandra Birch and Ivan Titov, and a visiting researcher at EPFL with Antoine Bosselut until December 2026. I work on memory in foundation models and world models, efficient inference, and evaluation.",
 "bio": [
  "I’m a PhD student at the <a href=\"https://www.ed.ac.uk/\">University of Edinburgh</a>, where I’m very fortunate to be advised by <a href=\"https://ducdauge.github.io/\">Edoardo Ponti</a>, <a href=\"https://sites.google.com/view/alexandra-birch/\">Alexandra Birch</a>, and <a href=\"http://ivan-titov.org/\">Ivan Titov</a>. I’m a member of the <a href=\"https://informatics.ed.ac.uk/ilcc\">Institute for Language, Cognition and Computation (ILCC)</a> and the <a href=\"https://edinburghnlp.inf.ed.ac.uk/\">Edinburgh NLP Group</a>, and I work on the <a href=\"https://atom-llm.github.io/\">AToM project</a> (Adaptive Tokenization and Memory) led by Edoardo Ponti. From September to December 2026 I’m a visiting researcher at <a href=\"https://www.epfl.ch/\">EPFL</a>, hosted by <a href=\"https://atcbosselut.github.io/\">Antoine Bosselut</a>.",
  "My research asks a big question: <strong>\"What should a model remember, and how can it keep that memory under a tight compute budget?\"</strong> I work on <strong>long-term memory mechanisms in world models</strong>, <strong>efficient inference</strong>, and <strong>evaluation</strong>. Currently, I study <strong>adaptive memory compression</strong> for long-context models (see <a href=\"https://arxiv.org/abs/2612.10052\">RefMem</a>), and I am building a culturally grounded video and world-model benchmark.",
  "Before Edinburgh, I was a Research Assistant at <a href=\"https://mbzuai.ac.ae/\">MBZUAI</a> in Abu Dhabi and a visiting researcher at the <a href=\"https://www.informatik.tu-darmstadt.de/ukp\">UKP Lab, TU Darmstadt</a>, where I worked on multilingual, multicultural, and parameter-efficient NLP. Those are topics I still enjoy discussing!",
  "I know how much research success can depend on access and opportunity. If you’re from an underrepresented group and think a conversation might help, feel free to reach out by <a href=\"mailto:farid.adilazuarda@ed.ac.uk\">email</a>."
 ],
 "photo": "me.jpg",
 "email": "farid.adilazuarda@ed.ac.uk",
 "links": [
  {
   "label": "Email",
   "href": "mailto:farid.adilazuarda@ed.ac.uk"
  },
  {
   "label": "Scholar",
   "href": "https://scholar.google.com/citations?user=YBP6plkAAAAJ"
  },
  {
   "label": "GitHub",
   "href": "https://github.com/faridlazuarda"
  },
  {
   "label": "X",
   "href": "https://x.com/faridlazuarda"
  },
  {
   "label": "LinkedIn",
   "href": "https://www.linkedin.com/in/faridlazuarda"
  },
  {
   "label": "AToM",
   "href": "https://atom-llm.github.io/"
  },
  {
   "label": "CV",
   "href": "https://faridlazuarda.github.io/assets/pdf/Farid_Adilazuarda_CV.pdf"
  }
 ],
 "topics": {
  "memory": {
   "label": "Memory and efficiency",
   "text": "What should a model keep, and what can it let go? KV memory that adapts to what it reads: refreshing, eviction, compaction, and sharing across layers."
  },
  "world": {
   "label": "World models and video",
   "text": "Do video generators continue a real event the way it really ends? ManyWorlds tests 16 generators against real footage of events from 21 cultures."
  },
  "eval": {
   "label": "Evaluation and judges",
   "text": "When can an AI judge replace human raters? In ManyWorlds, 12 judges could not yet, but their hidden states found faulty videos better than their written scores."
  },
  "multi": {
   "label": "Multilingual and multicultural NLP",
   "text": "Earlier work: benchmarks and resources for Indonesian and Southeast Asian languages, code-switching, and cultural values in LLMs."
  }
 },
 "latest": {
  "refmem": {
   "tldr": "Every key-value pair is re-assessed against the latest query each time it crosses a window boundary, so the KV cache becomes an adaptive-size recurrent state.",
   "stats": [
    [
     "~3×",
     "more context in a training step on one H200"
    ],
    [
     "6×",
     "more requests served at once on SGLang"
    ],
    [
     "160k",
     "token prompts in RLVR post-training"
    ]
   ]
  },
  "manyworlds": {
   "tldr": "Real events from 21 cultures, cut into an opening and a real ending. 16 video generators continue the opening, and native raters and 12 AI judges score the result.",
   "stats": [
    [
     "10,089",
     "clips of real events"
    ],
    [
     "27,885",
     "ratings by 640 native raters"
    ],
    [
     "12",
     "AI judges, none as good as one more rater at spotting broken physics"
    ]
   ]
  }
 },
 "timeline": [
  {
   "when": "2018 to 2023",
   "place": "Bandung",
   "what": "BSc and MSc in Computer Science, Institut Teknologi Bandung"
  },
  {
   "when": "2023",
   "place": "Zagreb",
   "what": "Erasmus+ exchange semester, University of Zagreb"
  },
  {
   "when": "2023 to 2025",
   "place": "Abu Dhabi",
   "what": "Research and teaching assistant, MBZUAI"
  },
  {
   "when": "2024",
   "place": "Darmstadt",
   "what": "Visiting researcher, UKP Lab, TU Darmstadt"
  },
  {
   "when": "2025 to now",
   "place": "Edinburgh",
   "what": "PhD in Informatics, University of Edinburgh"
  },
  {
   "when": "2026",
   "place": "Lausanne",
   "what": "Visiting researcher, NLP Lab, EPFL"
  }
 ],
 "honours": [
  "Best Theme Paper, NAACL 2025",
  "Outstanding Reviewer, EMNLP 2024",
  "Microsoft AFMR grant"
 ],
 "posts": [
  {
   "slug": "refmem",
   "status": "sample",
   "date": "2026-12-10",
   "title": "Memory survives by being revisited",
   "summary": "A short tour of RefMem: why the KV cache should be refreshed instead of kept forever, and what that buys in training and serving.",
   "tags": [
    "memory",
    "long context"
   ],
   "blocks": [
    {
     "t": "p",
     "html": "A DRAM chip stores each bit as a charge that leaks away. Unless the bit is re-read and rewritten, it is lost. The key-value memory of a Transformer is the opposite. Every token of input and output is kept and never reassessed, so the memory grows linearly with the context and comes to dominate peak memory and latency."
    },
    {
     "t": "p",
     "html": "In <a href=\"https://arxiv.org/abs/2612.10052\">RefMem</a>, with Piotr Nawrot and Edoardo Ponti, retention becomes an active choice."
    },
    {
     "t": "h2",
     "html": "The refresh rule"
    },
    {
     "t": "p",
     "html": "Every key-value pair becomes a candidate for eviction every <i>W</i> tokens. The latest query decides, per layer and head, whether to keep the pair or evict it for good. Memory size and content then adapt to the stream as it flows."
    },
    {
     "t": "side",
     "html": "The policy is learnt first by self-distillation from the model's own predictions with full memory, then from task rewards."
    },
    {
     "t": "math",
     "html": "<math display=\"block\"><mtable columnalign=\"left left\"><mtr><mtd><mo>|</mo><msub><mi>M</mi><mi>t</mi></msub><mo>|</mo><mo>=</mo><mi>t</mi></mtd><mtd><mtext>&#8195;full memory</mtext></mtd></mtr><mtr><mtd><mo>|</mo><msub><mi>M</mi><mi>t</mi></msub><mo>|</mo><mo>=</mo><mi>o</mi><mo>(</mo><mi>t</mi><mo>)</mo></mtd><mtd><mtext>&#8195;RefMem, under a penalty on memory reads</mtext></mtd></mtr></mtable></math>"
    },
    {
     "t": "code",
     "text": "# illustrative sketch, not the released code\nmemory = []                          # carried key-value pairs\nfor chunk in split(sequence, W):\n    q = chunk.last_query()\n    memory = [kv for kv in memory if policy(kv, q)]   # refresh\n    memory += chunk.key_values()"
    },
    {
     "t": "figure",
     "kind": "lifelines",
     "caption": "Each line is one token, up to its eviction. Dashed lines mark window boundaries. Schematic, not data."
    },
    {
     "t": "h2",
     "html": "What it buys"
    },
    {
     "t": "p",
     "html": "When Qwen3-4B-Thinking is post-trained by RLVR on prompts up to 160k tokens, RefMem's accuracy is statistically indistinguishable from full memory on six long-context benchmarks. One-shot eviction (DMS) and compaction into text are markedly worse."
    },
    {
     "t": "quote",
     "html": "RefMem fits about 3× more context in a training step on an H200, and serves up to 6× more requests at once on SGLang, with 2.2× the throughput."
    },
    {
     "t": "p",
     "html": "Code, models and the SGLang plugin are at <a href=\"https://github.com/atom-llm/atom\">atom-llm/atom</a>."
    }
   ]
  },
  {
   "slug": "manyworlds",
   "status": "idea",
   "date": "2026-12",
   "title": "Generating and judging real events",
   "summary": "How 16 video generators continue real events from 21 cultures, and why 12 AI judges cannot yet replace native raters.",
   "tags": [
    "video",
    "evaluation"
   ],
   "blocks": []
  },
  {
   "slug": "hidden-states",
   "status": "idea",
   "date": "2026-12",
   "title": "Judges know more than they write",
   "summary": "In ManyWorlds, a linear probe on a judge's hidden states finds faulty videos better than the judge's written score.",
   "tags": [
    "judges",
    "probing"
   ],
   "blocks": []
  }
 ],
 "news": [
  {
   "date": "2026-12-06",
   "html": "New preprint: <a href=\"https://arxiv.org/abs/2612.10052\">\"Training at Long Context via an Adaptive-Size Refreshable Memory\"</a> with <a href=\"https://pnawrot.com/\">Piotr Nawrot</a> and <a href=\"https://ducdauge.github.io/\">Edoardo Ponti</a>, part of the <a href=\"https://atom-llm.github.io/\">AToM project</a>. RefMem turns the KV cache into an adaptive-size recurrent state, in training as well as inference (<a href=\"https://x.com/faridlazuarda/status/2129954697624670368\">thread</a>) 🧠",
   "place": "",
   "id": "refmem26"
  },
  {
   "date": "2026-09-01",
   "html": "Started a research visit at <a href=\"https://www.epfl.ch/\">EPFL</a> in Lausanne 🇨🇭, hosted by <a href=\"https://atcbosselut.github.io/\">Antoine Bosselut</a> at the <a href=\"https://nlp.epfl.ch/\">NLP Lab</a>, working on judge models and post-training. The visit is supported by the <a href=\"https://www.swiss-ai.org/\">Swiss AI Initiative</a>.",
   "place": "Lausanne",
   "id": "epfl26"
  },
  {
   "date": "2026-08-20",
   "html": "<a href=\"https://arxiv.org/abs/2601.17277\">\"PingPong: A Natural Benchmark for Multi-Turn Code-Switching Dialogues\"</a> is accepted to the <a href=\"https://2026.emnlp.org/\">EMNLP 2026</a> Main conference in Budapest, Hungary 🇭🇺",
   "place": "Budapest",
   "id": "emnlp26"
  },
  {
   "date": "2026-08-10",
   "html": "Two papers on compressed KV memory, <a href=\"https://openreview.net/forum?id=50yXR3Uui7\">\"Gating Mechanisms for Continually Adapting Compressed KV Memory\"</a> and <a href=\"https://openreview.net/forum?id=rcR66RU5u1\">\"Beyond Merging and Dropping: Adaptive Online KV Cache Compaction\"</a>, are accepted to the <a href=\"https://context-beyond-window.github.io/\">Context Beyond the Window</a> workshop at <a href=\"https://colmweb.org/\">COLM 2026</a> in San Francisco 🇺🇸",
   "place": "San Francisco",
   "id": "colm26"
  },
  {
   "date": "2026-04-02",
   "html": "Received a <a href=\"https://deepmind.google/\">Google DeepMind</a> gift to build a culturally grounded video and world-model benchmark with its data collection platform, and 32k GPU hours from <a href=\"https://www.nvidia.com/\">NVIDIA</a> for permanent memory research 🎉",
   "place": "",
   "id": "gdm26"
  },
  {
   "date": "2025-09-01",
   "html": "Our new method and analysis paper <a href=\"https://arxiv.org/pdf/2505.16408\">\"From Surveys to Narratives: Rethinking Cultural Value Adaptation in LLMs\"</a> is accepted to the <a href=\"https://2025.emnlp.org/\">EMNLP 2025</a> Main conference in Suzhou, China!🎉",
   "place": "Suzhou",
   "id": "emnlp25"
  },
  {
   "date": "2025-09-01",
   "html": "Started my PhD in Informatics at the <a href=\"https://www.ed.ac.uk/\">University of Edinburgh</a> 🏴󠁧󠁢󠁳󠁣󠁴󠁿, at the <a href=\"https://informatics.ed.ac.uk/ilcc\">Institute for Language, Cognition and Computation</a>.",
   "place": "Edinburgh",
   "id": "phd25"
  },
  {
   "date": "2025-07-27",
   "html": "Our new benchmark paper <a href=\"https://arxiv.org/pdf/2502.18148\">\"NusaAksara: A Multimodal and Multilingual Benchmark for Preserving Indonesian Indigenous Scripts\"</a> is accepted to the <a href=\"https://2025.aclweb.org/\">ACL 2025</a> Main conference in Vienna, Austria!🎉",
   "place": "Vienna",
   "id": "acl25"
  },
  {
   "date": "2025-05-01",
   "html": "<a href=\"https://arxiv.org/abs/2410.12705\">\"WorldCuisines\"</a> won the 🌟 <strong>Best Theme Paper Award</strong> at <a href=\"https://2025.naacl.org/\">NAACL 2025</a> in Albuquerque, and <a href=\"https://arxiv.org/abs/2406.09297\">\"MLKV\"</a> appeared in Findings.",
   "place": "Albuquerque",
   "id": "naacl25"
  },
  {
   "date": "2024-10-10",
   "html": "Four papers: <a href=\"https://arxiv.org/pdf/2401.06034\">LinguAlchemy</a> (Findings), <a href=\"https://arxiv.org/pdf/2403.15412\">Cultural Survey</a> (Main), <a href=\"https://arxiv.org/pdf/2406.11661\">Cultural Placebo</a> (Main), and <a href=\"https://arxiv.org/pdf/2406.10118\">SEACrowd</a> (Main) have been accepted to <strong>EMNLP 2024</strong>! See you in Miami! 🇺🇸",
   "place": "Miami",
   "id": "emnlp24"
  },
  {
   "date": "2024-06-27",
   "html": "Our survey paper <a href=\"https://arxiv.org/pdf/2403.15412\">\"Towards Measuring and Modeling “Culture” in LLMs: A Survey\"</a> is accepted to the <a href=\"https://sites.google.com/view/c3nlp\">C3NLP:</a> The 2nd Workshop on Cross-Cultural Considerations in NLP, co-located with ACL 2024🎉. I will attend ACL in person in Bangkok! 🇹🇭",
   "place": "Bangkok",
   "id": "c3nlp24"
  },
  {
   "date": "2024-06-18",
   "html": "Joined <a href=\"https://www.informatik.tu-darmstadt.de/ukp/ukp_home/index.en.jsp\">UKP Lab</a> at TU Darmstadt, Germany🇩🇪 for a research visit. I will be supervised by <a href=\"https://www.informatik.tu-darmstadt.de/ukp/ukp_home/head_ukp/index.en.jsp\">Prof. Iryna Gurevych</a> to work on Parameter-Efficient Modules.",
   "place": "Darmstadt",
   "id": "ukp"
  },
  {
   "date": "2024-04-25",
   "html": "My paper <a href=\"https://arxiv.org/pdf/2311.12373\">\"Beyond Turing: A Comparative Analysis of Approaches for Detecting Machine-Generated Text\"</a> is accepted to the <a href=\"https://trustnlpworkshop.github.io/\">TrustNLP:</a> Fourth Workshop on Trustworthy Natural Language Processing at NAACL 2024 🎉",
   "place": "Mexico City",
   "id": "trustnlp24"
  },
  {
   "date": "2023-11-12",
   "html": "Started my Research Assistantship with <a href=\"https://afaji.github.io/join.html\">Dr. Alham Fikri Aji's group</a> at MBZUAI, Abu Dhabi🇦🇪",
   "place": "Abu Dhabi",
   "id": "mbzuai23"
  },
  {
   "date": "2023-11-01",
   "html": "Attended <a href=\"https://aclanthology.org/2023.findings-ijcnlp.0.pdf\">AACL 2023</a> in Nusa Dua, Bali🏝️ as a Student Volunteer",
   "place": "Bali",
   "id": "aacl23"
  },
  {
   "date": "2023-10-28",
   "html": "Graduated as the <a href=\"https://www.itb.ac.id/berita/itb-mewisuda-5420-lulusan-pada-wisuda-oktober-2023/59994\">youngest graduate</a> with a cum laude distinction from Institut Teknologi Bandung with a MSc in System Intelligence! 🎓🇮🇩",
   "place": "Bandung",
   "id": "masters23"
  },
  {
   "date": "2023-05-05",
   "html": "My paper <a href=\"https://openreview.net/pdf?id=zEGstYVHBt\">\"The Obscure Limitation of Modular Multilingual Language Models\"</a> is accepted to the <a href=\"https://dblp.org/db/conf/iclr/iclr2023tiny.html\">Tiny Papers at ICLR 2023</a> in Kigali, Rwanda 🎉",
   "place": "Kigali",
   "id": "iclr23"
  }
 ],
 "papers": [
  {
   "id": "adilazuarda2026refmem",
   "title": "Training at Long Context via an Adaptive-Size Refreshable Memory",
   "authors": [
    "Farid Adilazuarda",
    "Piotr Nawrot",
    "Edoardo M. Ponti"
   ],
   "venue": "Preprint",
   "year": 2026,
   "url": "https://arxiv.org/pdf/2612.10052",
   "code": "https://github.com/atom-llm/atom",
   "selected": true,
   "topic": "memory",
   "note": ""
  },
  {
   "id": "adilazuarda2026manyworlds",
   "title": "ManyWorlds: Generating and Judging Videos from Multiple Cultures and Environments",
   "authors": [
    "Farid Adilazuarda",
    "Damaris Stephanie Ndjebayi",
    "Saksorn Ruangtanusak",
    "Aulia Adila",
    "Abdelrahman Sadallah",
    "Peerat Limkonchotiwat",
    "Saminu Mohammad Aliyu",
    "Nina Gregorio",
    "Taiyang Guo",
    "Oscar Moreno Veliz",
    "Arturo Oncevay",
    "Jan Christian Blaise Cruz",
    "Gayuh Rahutami",
    "Junior Cedric Tonga",
    "Gilleasbuig Peterson",
    "Intan Maharani",
    "Jonibek Mansurov",
    "Sherrie Shen",
    "Diana Turmakhan",
    "Rochelle Choenni",
    "Atnafu Lambebo Tonja",
    "David Anugraha",
    "Anku Rani",
    "Simran Khanuja",
    "Jivitesh Jain",
    "Lonneke van der Plas",
    "Euan Wielewski",
    "David Ifeoluwa Adelani",
    "Alham Fikri Aji",
    "Shamsuddeen Hassan Muhammad",
    "Antoine Bosselut",
    "Alexandra Birch-Mayne",
    "Edoardo M. Ponti"
   ],
   "venue": "Preprint",
   "year": 2026,
   "url": "",
   "code": "",
   "selected": true,
   "topic": "world",
   "note": "",
   "soon": true
  },
  {
   "id": "farhansyah2026pingpong",
   "title": "PingPong: A Natural Benchmark for Multi-Turn Code-Switching Dialogues",
   "authors": [
    "Mohammad Rifqi Farhansyah",
    "Hanif Muhammad Zhafran",
    "Farid Adilazuarda",
    "Shamsuddeen Hassan Muhammad",
    "Maryam Ibrahim Mukhtar",
    "Nedjma Ousidhoum",
    "Genta Indra Winata",
    "Ayu Purwarianti",
    "Alham Fikri Aji"
   ],
   "venue": "EMNLP Main",
   "year": 2026,
   "url": "https://arxiv.org/pdf/2601.17277",
   "code": "",
   "selected": false,
   "topic": "multi",
   "note": ""
  },
  {
   "id": "nguyen2026gating",
   "title": "Gating Mechanisms for Continually Adapting Compressed KV Memory",
   "authors": [
    "Quang Minh Nguyen",
    "Phudish Prateepamornkul",
    "Tri Q. Vo",
    "Muhammad Reza Qorib",
    "Alham Fikri Aji",
    "Farid Adilazuarda"
   ],
   "venue": "CBW @COLM",
   "year": 2026,
   "url": "https://openreview.net/pdf?id=50yXR3Uui7",
   "code": "",
   "selected": false,
   "topic": "memory",
   "note": ""
  },
  {
   "id": "inhar2026beyond",
   "title": "Beyond Merging and Dropping: Adaptive Online KV Cache Compaction",
   "authors": [
    "Izaaz Inhar",
    "Faeyza Rishad Ardi",
    "Muhammad Reza Qorib",
    "Alham Fikri Aji",
    "Farid Adilazuarda"
   ],
   "venue": "CBW @COLM",
   "year": 2026,
   "url": "https://openreview.net/pdf?id=rcR66RU5u1",
   "code": "",
   "selected": false,
   "topic": "memory",
   "note": ""
  },
  {
   "id": "susanto2026visual",
   "title": "Does Visual Rendering Bypass Tokenization? Investigating Script-Tokenizer Misalignment in Pixel-Based Language Models",
   "authors": [
    "Lucky Susanto",
    "Musa Izzanardi Wijanarko",
    "Khumaisa Nur'aini",
    "Farid Adilazuarda",
    "Alham Fikri Aji",
    "Derry Tanti Wijaya"
   ],
   "venue": "Preprint",
   "year": 2026,
   "url": "https://arxiv.org/pdf/2602.06973",
   "code": "",
   "selected": false,
   "topic": "multi",
   "note": ""
  },
  {
   "id": "winata2025datarubrics",
   "title": "Datasheets Aren't Enough: DataRubrics for Automated Quality Metrics and Accountability",
   "authors": [
    "Genta Indra Winata",
    "David Anugraha",
    "Emmy Liu",
    "Alham Fikri Aji",
    "Shou-Yi Hung",
    "Aditya Parashar",
    "Patrick Amadeus Irawan",
    "Ruochen Zhang",
    "Zheng-Xin Yong",
    "Jan Christian Blaise Cruz",
    "Niklas Muennighoff",
    "Seungone Kim",
    "Hanyang Zhao",
    "Sudipta Kar",
    "Kezia Erina Suryoraharjo",
    "Farid Adilazuarda",
    "En-Shiun Annie Lee",
    "Ayu Purwarianti",
    "Derry Tanti Wijaya",
    "Monojit Choudhury"
   ],
   "venue": "Preprint",
   "year": 2025,
   "url": "https://arxiv.org/pdf/2506.01789",
   "code": "",
   "selected": false,
   "topic": "eval",
   "note": ""
  },
  {
   "id": "yong2025crosslingual",
   "title": "Crosslingual Reasoning through Test-Time Scaling",
   "authors": [
    "Zheng-Xin Yong*",
    "Farid Adilazuarda*",
    "Jonibek Mansurov*",
    "Ruochen Zhang*",
    "Niklas Muennighoff",
    "Carsten Eickhoff",
    "Genta Indra Winata",
    "Julia Kreutzer",
    "Stephen H. Bach",
    "Alham Fikri Aji"
   ],
   "venue": "Preprint",
   "year": 2025,
   "url": "https://arxiv.org/pdf/2505.05408",
   "code": "",
   "selected": true,
   "topic": "multi",
   "note": ""
  },
  {
   "id": "ananta2025qless",
   "title": "QLESS: A Quantized Approach for Data Valuation and Selection in Large Language Model Fine-Tuning",
   "authors": [
    "Moses Ananta",
    "Farid Adilazuarda",
    "Zayd Muhammad Kawakibi Zuhri",
    "Ayu Purwarianti",
    "Alham Fikri Aji"
   ],
   "venue": "Preprint",
   "year": 2025,
   "url": "",
   "code": "",
   "selected": false,
   "topic": "memory",
   "note": ""
  },
  {
   "id": "winata2025worldcuisines",
   "title": "WorldCuisines: A Massive-Scale Benchmark for Multilingual and Multicultural Visual Question Answering on Global Cuisines",
   "authors": [
    "Genta Indra Winata",
    "Frederikus Hudi",
    "Patrick Amadeus Irawan",
    "David Anugraha",
    "Rifki Afina Putri",
    "Yutong Wang",
    "Adam Nohejl",
    "Ubaidillah Ariq Prathama",
    "Nedjma Ousidhoum",
    "Afifa Amriani",
    "Anar Rzayev",
    "Anirban Das",
    "Ashmari Pramodya",
    "Aulia Adila",
    "Bryan Wilie",
    "Candy Olivia Mawalim",
    "Ching Lam Cheng",
    "Daud Abolade",
    "Emmanuele Chersoni",
    "Enrico Santus",
    "Fariz Ikhwantri",
    "Garry Kuwanto",
    "Hanyang Zhao",
    "Haryo Akbarianto Wibowo",
    "Holy Lovenia",
    "Jan Christian Blaise Cruz",
    "Jan Wira Gotama Putra",
    "Junho Myung",
    "Lucky Susanto",
    "Maria Angelica Riera Machin",
    "Marina Zhukova",
    "Michael Anugraha",
    "Farid Adilazuarda",
    "Natasha Santosa",
    "Peerat Limkonchotiwat",
    "Raj Dabre",
    "Rio Alexander Audino",
    "Samuel Cahyawijaya",
    "Shi-Xiong Zhang",
    "Stephanie Yulia Salim",
    "Yi Zhou",
    "Yinxuan Gui",
    "David Ifeoluwa Adelani",
    "En-Shiun Annie Lee",
    "Shogo Okada",
    "Ayu Purwarianti",
    "Alham Fikri Aji",
    "Taro Watanabe",
    "Derry Tanti Wijaya",
    "Alice Oh",
    "Chong-Wah Ngo"
   ],
   "venue": "NAACL Main",
   "year": 2025,
   "url": "https://arxiv.org/pdf/2410.12705",
   "code": "",
   "selected": true,
   "topic": "eval",
   "note": "Best Theme Paper, NAACL 2025"
  },
  {
   "id": "zuhri2025mlkv",
   "title": "MLKV: Multi-Layer Key-Value Heads for Memory Efficient Transformer Decoding",
   "authors": [
    "Zayd Muhammad Kawakibi Zuhri",
    "Farid Adilazuarda",
    "Ayu Purwarianti",
    "Alham Fikri Aji"
   ],
   "venue": "NAACL Findings",
   "year": 2025,
   "url": "https://arxiv.org/pdf/2406.09297",
   "code": "",
   "selected": true,
   "topic": "memory",
   "note": ""
  },
  {
   "id": "romero2024cvqa",
   "title": "CVQA: Culturally-diverse Multilingual Visual Question Answering Benchmark",
   "authors": [
    "David Romero",
    "Chenyang Lyu",
    "Haryo Akbarianto Wibowo",
    "Teresa Lynn",
    "Injy Hamed",
    "Aditya Nanda Kishore",
    "Aishik Mandal",
    "Alina Dragonetti",
    "Artem Abzaliev",
    "Atnafu Lambebo Tonja",
    "Bontu Fufa Balcha",
    "Chenxi Whitehouse",
    "Christian Salamea",
    "Dan John Velasco",
    "David Ifeoluwa Adelani",
    "David Le Meur",
    "Emilio Villa-Cueva",
    "Fajri Koto",
    "Fauzan Farooqui",
    "Frederico Belcavello",
    "Ganzorig Batnasan",
    "Gisela Vallejo",
    "Grainne Caulfield",
    "Guido Ivetta",
    "Haiyue Song",
    "Henok Biadglign Ademtew",
    "Hern\\'an Maina",
    "Holy Lovenia",
    "Israel Abebe Azime",
    "Jan Christian Blaise Cruz",
    "Jay Gala",
    "Jiahui Geng",
    "Jesus-German Ortiz-Barajas",
    "Jinheon Baek",
    "Jocelyn Dunstan",
    "Laura Alonso Alemany",
    "Kumaranage Ravindu Yasas Nagasinghe",
    "Luciana Benotti",
    "Luis Fernando D'Haro",
    "Marcelo Viridiano",
    "Marcos Estecha-Garitagoitia",
    "Maria Camila Buitrago Cabrera",
    "Mario Rodr\\'iguez-Cantelar",
    "M\\'elanie Jouitteau",
    "Mihail Mihaylov",
    "Mohamed Fazli Mohamed Imam",
    "Farid Adilazuarda",
    "Munkhjargal Gochoo",
    "Munkh-Erdene Otgonbold",
    "Naome Etori",
    "Olivier Niyomugisha",
    "Paula M\\'onica Silva",
    "Pranjal Chitale",
    "Raj Dabre",
    "Rendi Chevi",
    "Ruochen Zhang",
    "Ryandito Diandaru",
    "Samuel Cahyawijaya",
    "Santiago G\\'ongora",
    "Soyeong Jeong",
    "Sukannya Purkayastha",
    "Tatsuki Kuribayashi",
    "Teresa Clifford",
    "Thanmay Jayakumar",
    "Tiago Timponi Torrent",
    "Toqeer Ehsan",
    "Vladimir Araujo",
    "Yova Kementchedjhieva",
    "Zara Burzo",
    "Zheng Wei Lim",
    "Zheng Xin Yong",
    "Oana Ignat",
    "Joan Nwatu",
    "Rada Mihalcea",
    "Thamar Solorio",
    "Alham Fikri Aji"
   ],
   "venue": "NeurIPS",
   "year": 2024,
   "url": "https://arxiv.org/pdf/2406.05967",
   "code": "",
   "selected": false,
   "topic": "eval",
   "note": ""
  },
  {
   "id": "adilazuarda2025from",
   "title": "From Surveys to Narratives: Rethinking Cultural Value Adaptation in LLMs",
   "authors": [
    "Farid Adilazuarda",
    "Chen Cecilia Liu",
    "Iryna Gurevych",
    "Alham Fikri Aji"
   ],
   "venue": "EMNLP Main",
   "year": 2025,
   "url": "https://arxiv.org/pdf/2505.16408",
   "code": "",
   "selected": true,
   "topic": "multi",
   "note": ""
  },
  {
   "id": "adilazuarda2025nusaaksara",
   "title": "NusaAksara: A Multimodal and Multilingual Benchmark for Preserving Indonesian Indigenous Scripts",
   "authors": [
    "Farid Adilazuarda",
    "Musa Izzanardi Wijanarko",
    "Lucky Susanto",
    "Khumaisa Nur'aini",
    "Derry Wijaya",
    "Alham Fikri Aji"
   ],
   "venue": "ACL Main",
   "year": 2025,
   "url": "https://arxiv.org/pdf/2502.18148",
   "code": "",
   "selected": true,
   "topic": "multi",
   "note": ""
  },
  {
   "id": "adilazuarda-etal-2022-indorobusta",
   "title": "IndoRobusta: Towards Robustness Against Diverse Code-Mixed Indonesian Local Languages",
   "authors": [
    "Farid Adilazuarda",
    "Samuel Cahyawijaya",
    "Genta Indra Winata",
    "Pascale Fung",
    "Ayu Purwarianti"
   ],
   "venue": "SUMEval @AACL",
   "year": 2022,
   "url": "https://aclanthology.org/2022.sumeval-1.5/",
   "code": "",
   "selected": false,
   "topic": "multi",
   "note": ""
  },
  {
   "id": "adilazuarda2024lingualchemy",
   "title": "LinguAlchemy: Fusing Typological and Geographical Elements for Unseen Language Generalization",
   "authors": [
    "Farid Adilazuarda",
    "Samuel Cahyawijaya",
    "Alham Fikri Aji",
    "Genta Indra Winata",
    "Ayu Purwarianti"
   ],
   "venue": "EMNLP Findings",
   "year": 2024,
   "url": "https://arxiv.org/pdf/2401.06034v2",
   "code": "",
   "selected": false,
   "topic": "multi",
   "note": ""
  },
  {
   "id": "adilazuarda2024measuring",
   "title": "Towards Measuring and Modeling \"Culture\" in LLMs: A Survey",
   "authors": [
    "Farid Adilazuarda",
    "Sagnik Mukherjee",
    "Pradhyumna Lavania",
    "Siddhant Singh",
    "Ashutosh Dwivedi",
    "Alham Fikri Aji",
    "Jacki O'Neill",
    "Ashutosh Modi",
    "Monojit Choudhury"
   ],
   "venue": "EMNLP Main",
   "year": 2024,
   "url": "https://arxiv.org/pdf/2403.15412",
   "code": "",
   "selected": true,
   "topic": "eval",
   "note": ""
  },
  {
   "id": "adilazuarda2023obscure",
   "title": "The Obscure Limitation of Modular Multilingual Language Models",
   "authors": [
    "Farid Adilazuarda",
    "Samuel Cahyawijaya",
    "Ayu Purwarianti"
   ],
   "venue": "Tiny Papers @ICLR",
   "year": 2023,
   "url": "https://arxiv.org/pdf/2311.12375",
   "code": "",
   "selected": false,
   "topic": "multi",
   "note": ""
  },
  {
   "id": "adilazuarda2024turing",
   "title": "Beyond Turing: A Comparative Analysis of Approaches for Detecting Machine-Generated Text",
   "authors": [
    "Farid Adilazuarda"
   ],
   "venue": "TrustNLP @NAACL",
   "year": 2024,
   "url": "https://arxiv.org/pdf/2311.12373",
   "code": "",
   "selected": false,
   "topic": "eval",
   "note": ""
  },
  {
   "id": "cahyawijaya-etal-2023-nusacrowd",
   "title": "NusaCrowd: Open Source Initiative for Indonesian NLP Resources",
   "authors": [
    "Samuel Cahyawijaya",
    "Holy Lovenia",
    "Alham Fikri Aji",
    "Genta Winata",
    "Bryan Wilie",
    "Fajri Koto",
    "Rahmad Mahendra",
    "Christian Wibisono",
    "Ade Romadhony",
    "Karissa Vincentio",
    "Jennifer Santoso",
    "David Moeljadi",
    "Cahya Wirawan",
    "Frederikus Hudi",
    "Muhammad Satrio Wicaksono",
    "Ivan Parmonangan",
    "Ika Alfina",
    "Ilham Firdausi Putra",
    "Samsul Rahmadani",
    "Yulianti Oenang",
    "Ali Septiandri",
    "James Jaya",
    "Kaustubh Dhole",
    "Arie Suryani",
    "Rifki Afina Putri",
    "Dan Su",
    "Keith Stevens",
    "Made Nindyatama Nityasya",
    "Farid Adilazuarda",
    "Ryan Hadiwijaya",
    "Ryandito Diandaru",
    "Tiezheng Yu",
    "Vito Ghifari",
    "Wenliang Dai",
    "Yan Xu",
    "Dyah Damapuspita",
    "Haryo Wibowo",
    "Cuk Tho",
    "Ichwanul Karo Karo",
    "Tirana Fatyanosa",
    "Ziwei Ji",
    "Graham Neubig",
    "Timothy Baldwin",
    "Sebastian Ruder",
    "Pascale Fung",
    "Herry Sujaini",
    "Sakriani Sakti",
    "Ayu Purwarianti"
   ],
   "venue": "Findings @ACL",
   "year": 2023,
   "url": "https://aclanthology.org/2023.findings-acl.868v2.pdf",
   "code": "",
   "selected": false,
   "topic": "multi",
   "note": ""
  },
  {
   "id": "lovenia2024seacrowdmultilingualmultimodaldata",
   "title": "SEACrowd: A Multilingual Multimodal Data Hub and Benchmark Suite for Southeast Asian Languages",
   "authors": [
    "Holy Lovenia",
    "Rahmad Mahendra",
    "Salsabil Maulana Akbar",
    "Lester James V. Miranda",
    "Jennifer Santoso",
    "Elyanah Aco",
    "Akhdan Fadhilah",
    "Jonibek Mansurov",
    "Joseph Marvin Imperial",
    "Onno P. Kampman",
    "Joel Ruben Antony Moniz",
    "Muhammad Ravi Shulthan Habibi",
    "Frederikus Hudi",
    "Railey Montalan",
    "Ryan Ignatius",
    "Joanito Agili Lopo",
    "William Nixon",
    "Börje F. Karlsson",
    "James Jaya",
    "Ryandito Diandaru",
    "Yuze Gao",
    "Patrick Amadeus",
    "Bin Wang",
    "Jan Christian Blaise Cruz",
    "Chenxi Whitehouse",
    "Ivan Halim Parmonangan",
    "Maria Khelli",
    "Wenyu Zhang",
    "Lucky Susanto",
    "Reynard Adha Ryanda",
    "Sonny Lazuardi Hermawan",
    "Dan John Velasco",
    "Muhammad Dehan Al Kautsar",
    "Willy Fitra Hendria",
    "Yasmin Moslem",
    "Noah Flynn",
    "Farid Adilazuarda",
    "Haochen Li",
    "Johanes Lee",
    "R. Damanhuri",
    "Shuo Sun",
    "Muhammad Reza Qorib",
    "Amirbek Djanibekov",
    "Wei Qi Leong",
    "Quyet V. Do",
    "Niklas Muennighoff",
    "Tanrada Pansuwan",
    "Ilham Firdausi Putra",
    "Yan Xu",
    "Ngee Chia Tai",
    "Ayu Purwarianti",
    "Sebastian Ruder",
    "William Tjhi",
    "Peerat Limkonchotiwat",
    "Alham Fikri Aji",
    "Sedrick Keh",
    "Genta Indra Winata",
    "Ruochen Zhang",
    "Fajri Koto",
    "Zheng-Xin Yong",
    "Samuel Cahyawijaya"
   ],
   "venue": "EMNLP Main",
   "year": 2024,
   "url": "https://arxiv.org/abs/2406.10118",
   "code": "",
   "selected": false,
   "topic": "multi",
   "note": ""
  },
  {
   "id": "mukherjee2024culturalconditioningplaceboeffectiveness",
   "title": "Cultural Conditioning or Placebo? On the Effectiveness of Socio-Demographic Prompting",
   "authors": [
    "Sagnik Mukherjee*",
    "Farid Adilazuarda*",
    "Sunayana Sitaram",
    "Kalika Bali",
    "Alham Fikri Aji",
    "Monojit Choudhury"
   ],
   "venue": "EMNLP Main",
   "year": 2024,
   "url": "https://arxiv.org/abs/2406.11661",
   "code": "",
   "selected": false,
   "topic": "eval",
   "note": ""
  }
 ]
};
