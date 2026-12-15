/* Generated from website-redesign/source and the two December 2026 papers. */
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
 "bioShort": "I'm advised by Edoardo Ponti, Alexandra Birch and Ivan Titov, and I'm a visiting researcher at EPFL with Antoine Bosselut until December 2026. I work on memory in foundation models and world models, efficient inference, and evaluation.",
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

/* Shared helpers for the design prototypes: formatting, rendering, routing, animation. */
(function () {
  const S = window.SITE;
  const K = (window.KIT = {});
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  // Paths are resolved against this file (in shared/), so pages at any folder depth find them.
  const BASE = document.currentScript.src;
  const HOME = new URL("../index.html", BASE).href;
  S.photo = new URL(S.photo, BASE).href;

  // Every link that leaves this page opens in a new tab: papers, profiles, news, the CV and the gallery. Links between
  // the page's own sections (#/blog, #/what and so on) and email links stay as they are.
  document.addEventListener("click", (e) => {
    const a = e.target.closest?.("a[href]");
    if (!a) return;
    const u = new URL(a.href, location.href);
    if (/^https?:$/.test(u.protocol) && !(u.origin === location.origin && u.pathname === location.pathname)) { a.target = "_blank"; a.rel = "noopener"; }
  }, true);

  K.esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  K.date = (iso, style = "mon") => {
    const [y, m, d] = iso.split("-").map(Number);
    if (style === "iso") return iso;
    if (style === "year") return String(y);
    if (style === "day" && d) return `${d} ${MONTHS[m - 1]} ${y}`;
    return `${MONTHS[m - 1]} ${y}`;
  };
  K.noEmoji = (html) =>
    html
      .replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{E0020}-\u{E007F}️‍]/gu, "")
      .replace(/\s+([.!,])/g, "$1")
      .trim();
  K.topicLabel = (t) => S.topics[t].label;
  K.isMe = (a) => a.replace("*", "").trim() === S.name;

  /* ---------- papers ---------- */
  K.authors = (p, max = 8) => {
    const mark = (a) => (K.isMe(a) ? `<b class="me">${K.esc(a)}</b>` : K.esc(a));
    const A = p.authors;
    if (A.length <= max) return A.map(mark).join(", ");
    const i = A.findIndex(K.isMe);
    // a paper I lead: me, how many others, then the last two, usually the senior authors
    const n = A.length - 3;
    if (i === 0) return `${mark(A[0])}, +${n} author${n === 1 ? "" : "s"}, ${A.slice(-2).map(mark).join(", ")}`;
    const head = A.slice(0, 3).map(mark);
    if (i >= 3) head.push("…", mark(A[i]));
    return `${head.join(", ")} and ${A.length - (i >= 3 ? 4 : 3)} more`;
  };
  K.papers = ({ selected = false, topic = null, limit = 99 } = {}) =>
    S.papers.filter((p) => (!selected || p.selected) && (!topic || p.topic === topic)).slice(0, limit);
  K.paperHTML = (p, o = {}) => {
    const title = p.url
      ? `<a class="paper-title" href="${p.url}">${K.esc(p.title)}</a>`
      : `<span class="paper-title">${K.esc(p.title)}</span>`;
    const venue = `<span class="paper-venue">${K.esc(p.venue)} ${p.year}</span>`;
    const extra = [
      p.note && `<span class="paper-note">${K.esc(p.note)}</span>`,
      p.soon && `<span class="paper-soon">coming soon</span>`,
      p.code && `<a class="paper-code" href="${p.code}">code</a>`,
    ]
      .filter(Boolean)
      .join(" ");
    return `<li class="paper" data-topic="${p.topic}">${o.venueLast ? "" : venue}<div class="paper-main">${title}<div class="paper-authors">${K.authors(p, o.max)}</div>${extra ? `<div class="paper-extra">${extra}</div>` : ""}</div>${o.venueLast ? venue : ""}</li>`;
  };
  K.renderPapers = (el, o = {}) => {
    el.innerHTML = K.papers(o).map((p) => K.paperHTML(p, o)).join("");
  };

  /* ---------- news ---------- */
  K.newsHTML = (n, o = {}) =>
    `<li class="news-item"><time>${K.date(n.date, o.dateStyle || "mon")}</time><span class="news-text">${o.emoji ? n.html : K.noEmoji(n.html)}</span>${o.place !== false && n.place ? `<span class="news-place">${n.place}</span>` : ""}</li>`;
  K.renderNews = (el, o = {}) => {
    el.innerHTML = S.news.slice(0, o.limit || 6).map((n) => K.newsHTML(n, o)).join("");
  };

  /* ---------- writing ---------- */
  K.words = (post) =>
    post.blocks
      .map((b) => (b.html || b.text || b.caption || "").replace(/<[^>]+>/g, " "))
      .join(" ")
      .split(/\s+/)
      .filter(Boolean).length;
  K.minutes = (post) => Math.max(1, Math.round(K.words(post) / 220));
  K.postHTML = (p, o = {}) => {
    const live = p.blocks.length > 0;
    const title = live
      ? `<a class="post-title" href="#/post/${p.slug}">${K.esc(p.title)}</a>`
      : `<span class="post-title">${K.esc(p.title)}</span>`;
    const meta = [K.date(p.date), live ? `${K.minutes(p)} min read` : "not written yet"];
    if (o.tags !== false) meta.push(...p.tags.map((t) => `#${t}`));
    return `<li class="post-item${live ? "" : " is-idea"}" data-status="${p.status}">${title}<div class="post-meta">${meta.map((m) => `<span>${m}</span>`).join("")}<span class="post-status">${p.status === "sample" ? "sample post" : "idea"}</span></div>${o.summary === false ? "" : `<p class="post-summary">${K.esc(p.summary)}</p>`}</li>`;
  };
  K.renderPosts = (el, o = {}) => {
    el.innerHTML = S.posts.map((p) => K.postHTML(p, o)).join("");
  };
  K.linksHTML = (sep = "") => S.links.map((l) => `<a href="${l.href}">${l.label}</a>`).join(sep);
  // The short bio, with the people and places linked as in the long bio.
  K.bioShortHTML = () => {
    let h = K.esc(S.bioShort);
    for (const [, href, text] of S.bio[0].matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g)) h = h.replace(text, `<a href="${href}">${text}</a>`);
    return h;
  };
  // Fills the standard parts of a simple page, by element id: links, news, papers, writing, footer, cv.
  K.fill = (o = {}) => {
    const $ = (id) => document.getElementById(id);
    if ($("cv")) $("cv").href = S.links.find((l) => l.label === "CV").href;
    if ($("links")) $("links").innerHTML = K.linksHTML(o.sep ?? "");
    if ($("newsList")) K.renderNews($("newsList"), { limit: o.news ?? 6, dateStyle: o.dateStyle });
    if ($("postList")) K.renderPosts($("postList"), { tags: o.tags, summary: o.summary });
    if ($("foot")) $("foot").innerHTML = K.noEmoji(S.bio[3]);
    const list = $("paperList"), btn = $("allBtn");
    if (list) {
      let all = false;
      const draw = () => K.renderPapers(list, { selected: !all, max: o.max ?? 6, venueLast: o.venueLast });
      draw();
      if (btn) btn.onclick = () => { all = !all; draw(); btn.textContent = all ? o.less ?? "selected papers only" : o.more ?? "all papers"; };
    }
  };

  /* ---------- toy refresh simulation (RefMem-style lifelines) ---------- */
  // Each step one token arrives. Every W tokens, every live token is re-assessed against the latest
  // query: score = importance x (1 + boost near the query row). The top B(n) survive, B grows like
  // sqrt(n), so memory grows sub-linearly. A toy rule for pictures, not the paper's learned policy.
  K.RefreshSim = function ({ rows, W = 24, c = 3.2, rng = K.rng(3) }) {
    const sim = { t: 0, rows, W, live: [], dead: [], queryRow: rows / 2 };
    const free = Array.from({ length: rows }, (_, i) => i);
    const budget = () => Math.min(rows - W - 2, Math.floor(c * Math.sqrt(sim.t + 1)));
    sim.step = () => {
      sim.t += 1;
      if (sim.t % W === 0) {
        const sigma = rows / 10;
        const scored = sim.live.map((k) => {
          const d = (k.row - sim.queryRow) / sigma;
          return [k.imp * (1 + 2.5 * Math.exp(-d * d)), k];
        });
        scored.sort((a, b) => b[0] - a[0]);
        const keep = budget();
        scored.slice(keep).forEach(([, k]) => {
          k.died = sim.t;
          free.push(k.row);
          sim.dead.push(k);
        });
        sim.live = scored.slice(0, keep).map(([, k]) => k);
        sim.lastBoundary = sim.t;
      }
      const slot = Math.floor(rng() * free.length);
      const row = free.splice(slot, 1)[0];
      sim.live.push({ born: sim.t, died: null, row, imp: Math.pow(rng(), 2.2) });
    };
    sim.prune = (oldest) => {
      sim.dead = sim.dead.filter((k) => k.died >= oldest);
    };
    return sim;
  };
  K.lifelinesSVG = (w = 640, h = 190, seed = 11) => {
    const rows = 38;
    const sim = K.RefreshSim({ rows, W: 12, c: 2.6, rng: K.rng(seed) });
    const T = 150;
    for (let i = 0; i < T; i++) {
      sim.queryRow = rows * (0.5 + 0.35 * Math.sin(i / 23));
      sim.step();
    }
    const x = (t) => 8 + ((w - 16) * t) / T;
    const y = (r) => 10 + ((h - 30) * r) / rows;
    let out = "";
    for (let b = sim.W; b <= T; b += sim.W)
      out += `<line x1="${x(b)}" y1="6" x2="${x(b)}" y2="${h - 18}" stroke="var(--fig-grid,#cfd5df)" stroke-dasharray="2 3"/>`;
    sim.dead.forEach((k) => {
      out += `<line x1="${x(k.born)}" y1="${y(k.row)}" x2="${x(k.died)}" y2="${y(k.row)}" stroke="var(--fig-evicted,#aab1bd)" stroke-width="1.4"/>`;
      out += `<line x1="${x(k.died)}" y1="${y(k.row) - 2.5}" x2="${x(k.died)}" y2="${y(k.row) + 2.5}" stroke="var(--fig-evicted,#aab1bd)"/>`;
    });
    sim.live.forEach((k) => {
      out += `<line x1="${x(k.born)}" y1="${y(k.row)}" x2="${x(T)}" y2="${y(k.row)}" stroke="var(--fig-kept,#3451e0)" stroke-width="1.6"/>`;
    });
    out += `<text x="${x(T)}" y="${h - 4}" text-anchor="end" font-size="11" fill="currentColor">now</text>`;
    out += `<text x="${x(0)}" y="${h - 4}" font-size="11" fill="currentColor">kept ${sim.live.length} of ${T} tokens</text>`;
    return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Token lifelines under a refresh rule">${out}</svg>`;
  };

  /* ---------- post view ---------- */
  K.blockHTML = (b) => {
    if (b.t === "p") return `<p>${b.html}</p>`;
    if (b.t === "h2") return `<h2>${b.html}</h2>`;
    if (b.t === "side") return `<aside class="sidenote">${b.html}</aside>`;
    if (b.t === "math") return `<div class="math">${b.html}</div>`;
    if (b.t === "code") return `<pre class="code"><code>${K.esc(b.text)}</code></pre>`;
    if (b.t === "quote") return `<blockquote>${b.html}</blockquote>`;
    if (b.t === "figure") return `<figure class="fig">${K.lifelinesSVG()}<figcaption>${b.caption}</figcaption></figure>`;
    throw new Error(`unknown block ${b.t}`);
  };
  K.articleHTML = (p, o = {}) =>
    `<article class="post"><header class="post-head"><p class="post-kicker">${o.kicker || "Sample post, written from the RefMem paper to show how writing looks in this design"}</p><h1>${K.esc(p.title)}</h1><div class="post-meta"><span>${K.date(p.date, "day")}</span><span>${K.minutes(p)} min read</span>${p.tags.map((t) => `<span>#${t}</span>`).join("")}</div></header><div class="post-body">${p.blocks.map(K.blockHTML).join("")}</div><footer class="post-foot"><a href="#/">← back home</a></footer></article>`;
  K.route = ({ home, post, render }) => {
    const go = () => {
      const m = location.hash.match(/^#\/post\/([\w-]+)/);
      const p = m && S.posts.find((x) => x.slug === m[1] && x.blocks.length);
      home.hidden = !!p;
      post.hidden = !p;
      document.body.dataset.view = p ? "post" : "home";
      if (p) {
        post.innerHTML = render ? render(p) : K.articleHTML(p);
        window.scrollTo(0, 0);
      } else if (/^#[\w-]+$/.test(location.hash)) {
        document.querySelector(location.hash)?.scrollIntoView();
      }
    };
    window.addEventListener("hashchange", go);
    go();
  };

  /* ---------- canvas helpers ---------- */
  K.rng = (seed = 1) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  K.reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  K.fit = (canvas) => {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const r = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.round(r.width * dpr));
    canvas.height = Math.max(1, Math.round(r.height * dpr));
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w: r.width, h: r.height, dpr };
  };
  // Runs step(dt, seconds) every frame while the canvas is on screen and the tab is visible.
  // dt comes from consecutive frame timestamps only: inside an iframe a frame's timestamp can lag
  // performance.now() by tens of milliseconds, which made dt negative and froze the gallery previews.
  K.animate = (canvas, step) => {
    let visible = true;
    let raf = 0;
    let last = 0;
    const frame = (now) => {
      raf = 0;
      if (!visible || document.hidden) { last = 0; return; }
      const dt = last ? Math.min(0.05, Math.max(0, (now - last) / 1000)) : 0;
      last = now;
      step(dt, now / 1000);
      if (!K.reduced) kick();
      else last = 0; // with reduced motion each frame is a one-off redraw, so it moves nothing
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) kick();
    }).observe(canvas);
    document.addEventListener("visibilitychange", kick);
    kick();
    return { kick };
  };

  /* ---------- round 3 helpers: the log voice, the tiny world, the portrait, the looped field ---------- */
  // Time since the PhD began (1 Sep 2025), written into el every second.
  K.runClock = (el) => {
    const start = new Date("2025-09-01T09:00:00");
    const pad = (v) => String(v).padStart(2, "0");
    const tick = () => {
      const now = new Date();
      let y = now.getFullYear() - start.getFullYear(), m = now.getMonth() - start.getMonth(), d = now.getDate() - start.getDate();
      if (d < 0) { m -= 1; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
      if (m < 0) { y -= 1; m += 12; }
      el.textContent = `${y}y ${m}m ${d}d ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    };
    tick();
    setInterval(tick, 1000);
  };
  // News as log lines: accepted papers and awards are EVAL, the rest INFO.
  K.logHTML = (limit = 8) =>
    S.news.slice(0, limit).map((n) => {
      const w = /accepted|award/i.test(n.html);
      return `<li><time>${n.date}</time><span class="lv${w ? " w" : ""}">${w ? "EVAL" : "INFO"}</span><span>${K.noEmoji(n.html)}</span></li>`;
    }).join("");
  // Papers per year as a tiny bar chart, with its label.
  K.sparkHTML = (color) => {
    const years = [...new Set(S.papers.map((p) => p.year))].sort();
    const counts = years.map((y) => S.papers.filter((p) => p.year === y).length), max = Math.max(...counts);
    const bars = counts.map((c, i) => `<rect x="${i * 11}" y="${18 - (18 * c) / max}" width="8" height="${(18 * c) / max}" rx="1.5" fill="${color}"><title>${years[i]}: ${c}</title></rect>`).join("");
    return `<svg width="${years.length * 11}" height="18" aria-hidden="true">${bars}</svg>papers per year, ${years[0]} to ${years.at(-1)}`;
  };
  // Balls in a box that bounce off the walls: the tiny world of the rollout designs.
  K.balls = (n, w, h, rng, lo = 40, hi = 95, rMin = 3, rMax = 6) =>
    Array.from({ length: n }, () => {
      const a = rng() * 6.283, sp = lo + rng() * (hi - lo), r = rMin + rng() * (rMax - rMin);
      return { x: r + rng() * (w - 2 * r), y: r + rng() * (h - 2 * r), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r };
    });
  K.advance = (s, dt, w, h) => {
    s.x += s.vx * dt; s.y += s.vy * dt;
    if (s.x < s.r) { s.x = 2 * s.r - s.x; s.vx = Math.abs(s.vx); }
    if (s.x > w - s.r) { s.x = 2 * (w - s.r) - s.x; s.vx = -Math.abs(s.vx); }
    if (s.y < s.r) { s.y = 2 * s.r - s.y; s.vy = Math.abs(s.vy); }
    if (s.y > h - s.r) { s.y = 2 * (h - s.r) - s.y; s.vy = -Math.abs(s.vy); }
  };
  K.gauss = (rng) => Math.sqrt(-2 * Math.log(1 - rng())) * Math.cos(2 * Math.PI * rng());
  // Floyd-Steinberg to one bit, in place. L holds grey levels (0 black, 1 white), n wide and m high.
  K.dither = (L, n, m) => {
    for (let y = 0; y < m; y++) for (let x = 0; x < n; x++) {
      const i = y * n + x, o = L[i] > 0.5 ? 1 : 0, e = L[i] - o;
      L[i] = o;
      if (x + 1 < n) L[i + 1] += (e * 7) / 16;
      if (y + 1 < m) { if (x) L[i + n - 1] += (e * 3) / 16; L[i + n] += (e * 5) / 16; if (x + 1 < n) L[i + n + 1] += e / 16; }
    }
    return L;
  };
  // Paints one-bit levels onto a canvas of the same size, in two colours given as [r, g, b].
  K.paintBits = (canvas, L, on, off) => {
    const g = canvas.getContext("2d"), img = g.createImageData(canvas.width, canvas.height), d = img.data;
    for (let i = 0; i < L.length; i++) {
      const c = L[i] > 0.5 ? on : off, j = i * 4;
      d[j] = c[0]; d[j + 1] = c[1]; d[j + 2] = c[2]; d[j + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  };
  // The portrait as n x n grey levels centred near 0 (the darkroom crop), handed to done().
  K.portrait = (n, done) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = c.height = n;
      const g = c.getContext("2d"), side = img.width * 0.62;
      g.drawImage(img, img.width * 0.18, img.height * 0.15, side, side, 0, 0, n, n);
      const p = g.getImageData(0, 0, n, n).data, x0 = new Float32Array(n * n);
      for (let i = 0; i < n * n; i++) x0[i] = ((p[i * 4] * 0.3 + p[i * 4 + 1] * 0.59 + p[i * 4 + 2] * 0.11) / 255 - 0.5) * 1.3 + 0.08;
      done(x0);
    };
    img.src = S.photo;
  };
  // Box blur of radius r on an n x n image, run twice so it looks soft. Returns a new array.
  K.blur = (src, n, r) => {
    if (r < 1) return Float32Array.from(src);
    let a = Float32Array.from(src), b = new Float32Array(src.length);
    for (let pass = 0; pass < 4; pass++) {
      const horiz = pass % 2 === 0;
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        let s = 0, c = 0;
        for (let k = -r; k <= r; k++) {
          const xx = horiz ? x + k : x, yy = horiz ? y : y + k;
          if (xx >= 0 && xx < n && yy >= 0 && yy < n) { s += a[yy * n + xx]; c++; }
        }
        b[y * n + x] = s / c;
      }
      [a, b] = [b, a];
    }
    return a;
  };
  // A text mask on a grid of cols x rows cells, cellW x cellH pixels each: 1 where the text covers a cell.
  K.textMask = (text, cols, rows, cellW, cellH, weight, family) => {
    const m = document.createElement("canvas");
    m.width = cols;
    m.height = rows;
    const g = m.getContext("2d"), k = cellW / cellH;
    g.setTransform(1, 0, 0, k, 0, 0);
    let size = (rows / k) * 0.92;
    g.font = `${weight} ${size}px ${family}`;
    const tw = g.measureText(text).width;
    if (tw > cols * 0.9) { size *= (cols * 0.9) / tw; g.font = `${weight} ${size}px ${family}`; }
    g.fillStyle = "#fff";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(text, cols / 2, rows / k / 2);
    const d = g.getImageData(0, 0, cols, rows).data, T = new Float32Array(cols * rows);
    for (let i = 0; i < T.length; i++) T[i] = d[i * 4 + 3] / 255;
    return T;
  };
  // The looped field from round 1: one shared update, applied again and again, pulls noise toward a target.
  K.LoopField = (T, cols, rows, rng) => {
    const f = { T, X: new Float32Array(T.length), loop: 0 };
    for (let i = 0; i < T.length; i++) f.X[i] = rng();
    f.next = () => {
      const X = f.X, B = new Float32Array(X.length);
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        let s = 0, n = 0;
        for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
          const rr = r + dr, cc = c + dc;
          if (rr >= 0 && rr < rows && cc >= 0 && cc < cols) { s += X[rr * cols + cc]; n++; }
        }
        B[r * cols + c] = s / n;
      }
      const Y = new Float32Array(X.length);
      for (let i = 0; i < X.length; i++) Y[i] = X[i] + 0.2 * (T[i] - X[i]) + 0.16 * (B[i] - X[i]);
      return Y;
    };
    f.update = () => { f.X = f.next(); f.loop += 1; };
    f.perturb = (a) => { for (let i = 0; i < f.X.length; i++) f.X[i] = f.X[i] * (1 - a) + rng() * a; f.loop = 0; };
    f.err = () => {
      let e = 0;
      for (let i = 0; i < f.X.length; i++) e += Math.abs(Math.max(0, Math.min(1, f.X[i])) - T[i]);
      return e / f.X.length;
    };
    return f;
  };

  /* ---------- round 4 helpers: the live part as a full-window background ---------- */
  // Standard wiring of a design's home page: bio, question, newest paper link, lists, routing and the tag.
  K.page = (n, name, o = {}) => {
    const $ = (id) => document.getElementById(id);
    $("bio").innerHTML = K.bioShortHTML();
    $("q").textContent = S.question;
    if ($("new")) $("new").href = S.papers[0].url;
    K.fill(o);
    K.route({ home: $("home"), post: $("post") });
    K.tag(n, name);
  };
  // The text column's left and right edge, in viewport pixels.
  K.column = () => {
    const p = document.querySelector(".page"), r = p.getBoundingClientRect(), s = getComputedStyle(p);
    return [r.left + parseFloat(s.paddingLeft), r.right - parseFloat(s.paddingRight)];
  };
  // Where the reader points: the mouse, or a finger until two seconds after it lifts. x is null otherwise.
  K.pointer = () => {
    const p = { x: null, y: null, at: -1e9 };
    const set = (x, y) => { p.x = x; p.y = y; p.at = performance.now(); };
    addEventListener("mousemove", (e) => set(e.clientX, e.clientY), { passive: true });
    for (const ev of ["touchstart", "touchmove"]) addEventListener(ev, (e) => set(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
    addEventListener("touchend", () => setTimeout(() => { if (performance.now() - p.at > 1900) p.x = p.y = null; }, 2000));
    document.addEventListener("mouseout", (e) => { if (!e.relatedTarget) p.x = p.y = null; });
    return p;
  };
  // Fits the background canvas now and whenever its size really changes, then calls fn(view).
  // The canvas is 100lvh tall, so a phone's address bar sliding in and out does not reset the picture.
  K.watchSize = (canvas, fn) => {
    let key = "";
    const check = () => {
      const r = canvas.getBoundingClientRect(), k = `${Math.round(r.width)}x${Math.round(r.height)}`;
      if (k !== key) { key = k; fn(K.fit(canvas)); }
    };
    addEventListener("resize", check);
    check();
  };

  /* ---------- prototype tag (hidden inside the gallery) ---------- */
  K.tag = (n, name) => {
    if (window.top !== window || !n) return; // no tag on the real site, which passes no design number
    const a = document.createElement("a");
    a.href = HOME;
    a.textContent = `Design ${n} · ${name} · all designs`;
    a.style.cssText =
      "position:fixed;right:12px;bottom:12px;z-index:99;font:12px/1.2 system-ui,sans-serif;padding:7px 10px;border-radius:8px;background:rgba(20,20,20,.82);color:#fff;text-decoration:none";
    document.body.appendChild(a);
  };
})();

/* Round 5 frame: Rollout's look with a header (photo, name, role, email, pages), light and dark themes,
   a paper list that scrolls inside its own box (five styles), and separate pages for writing and life.
   A design calls R5.page(options), then draws its own background with R5.colors() for the palette. */
(function () {
  const S = window.SITE, K = window.KIT, R = (window.R5 = {});
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const BASE = document.currentScript.src;

  /* ---------- theme ---------- */
  // The page's head sets data-theme before the first paint: the saved choice, else the system's.
  R.dark = () => root.dataset.theme === "dark";
  let themeBtn = null;
  const paintThemeButton = () => {
    // an icon of the theme a click switches to: a sun on the dark page, a moon on the light one
    themeBtn.innerHTML = R.dark()
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>';
    const label = R.dark() ? "Switch to the light theme" : "Switch to the dark theme";
    themeBtn.setAttribute("aria-label", label);
    themeBtn.title = label;
  };
  R.setTheme = (t) => {
    root.dataset.theme = t;
    try { localStorage.setItem("r5-theme", t); } catch (e) { console.warn("theme not saved:", e.message); } // storage can be off in private windows
    paintThemeButton();
    dispatchEvent(new Event("r5theme"));
  };
  const hex = (h) => {
    if (!/^#[0-9a-f]{6}$/i.test(h)) throw new Error(`palette colours must be #rrggbb, got "${h}"`);
    const n = parseInt(h.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  // The current theme's colours, for canvases. c.a(name, alpha) and c.mix(a, b, t) give CSS colour strings.
  R.colors = () => {
    const cs = getComputedStyle(root), c = {};
    for (const k of ["bg", "ink", "strong", "muted", "line", "accent"]) c[k] = cs.getPropertyValue(`--${k}`).trim();
    c.rgb = (k) => hex(c[k] ?? k);
    c.a = (k, a) => `rgba(${c.rgb(k).join(",")},${a})`;
    c.mix = (a, b, t) => { const x = c.rgb(a), y = c.rgb(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(",")})`; };
    return c;
  };

  /* ---------- the name, typed out as in Rollout ---------- */
  const FUTURES = [" works on memory in world models", " asks what a model should remember", " is visiting EPFL until December", " is writing about refreshable memory"];
  R.type = (el) => {
    if (K.reduced) { el.textContent = FUTURES[0]; return; }
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      for (let i = 0; ; i++) {
        const f = FUTURES[i % FUTURES.length];
        for (let j = 1; j <= f.length; j++) { el.textContent = f.slice(0, j); await wait(38); }
        await wait(2600);
        for (let j = f.length; j >= 0; j -= 2) { el.textContent = f.slice(0, j); await wait(14); }
      }
    })();
  };

  /* ---------- the photo ---------- */
  // Four ways to draw it: "dither" (1-bit Floyd-Steinberg, like ljvmiranda921's), "develop" (out of noise,
  // then dithered), "halftone" (dots) and "plain" (greyscale). A click or tap flips to the real photo, and it stays until the next one.
  const floyd = (G, n) => {
    const e = Float32Array.from(G), bits = new Uint8Array(n * n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const i = y * n + x, b = e[i] > 0.5 ? 1 : 0, err = e[i] - b;
      bits[i] = b;
      if (x + 1 < n) e[i + 1] += (err * 7) / 16;
      if (y + 1 < n) {
        if (x > 0) e[i + n - 1] += (err * 3) / 16;
        e[i + n] += (err * 5) / 16;
        if (x + 1 < n) e[i + n + 1] += err / 16;
      }
    }
    return bits;
  };
  R.photo = (box, mode, colour) => { // colour: start with the real photo, and a click shows the dots
    const bits = box.querySelector(".bits"), real = box.querySelector(".real"), src = new Image();
    box.classList.toggle("plain", mode === "plain");
    box.classList.toggle("dots", mode === "halftone");
    // a short note under the photo on hover: what the dots are, and that a click shows the real photo
    const NOTE = ["My photo with 1-bit dithering: every pixel is black or white, and the density of the dots makes the shades. Click for the real photo.", "My photo. Click to see it with 1-bit dithering, where every pixel is black or white."];
    const note = (mode === "dither" || mode === "develop") && document.createElement("span");
    if (note) { note.className = "me-note"; note.setAttribute("aria-hidden", "true"); box.appendChild(note); }
    const paintNote = () => note && (note.textContent = NOTE[box.classList.contains("show") ? 1 : 0]);
    if (colour) box.classList.add("show");
    paintNote();
    box.addEventListener("click", () => { box.classList.toggle("show"); paintNote(); });
    let size = 0;
    const crop = (g, n) => { const side = src.width * 0.62; g.drawImage(src, src.width * 0.18, src.height * 0.15, side, side, 0, 0, n, n); };
    const greys = (n) => {
      const c = document.createElement("canvas");
      c.width = c.height = n;
      const g = c.getContext("2d");
      crop(g, n);
      const d = g.getImageData(0, 0, n, n).data, out = new Float32Array(n * n);
      for (let i = 0; i < out.length; i++) {
        const v = (0.2126 * d[4 * i] + 0.7152 * d[4 * i + 1] + 0.0722 * d[4 * i + 2]) / 255;
        out[i] = Math.min(1, Math.max(0, (v - 0.5) * 1.35 + 0.52));
      }
      return out;
    };
    const dpr = () => Math.min(2, window.devicePixelRatio || 1);
    const paintReal = () => { real.width = real.height = Math.round(size * dpr()); crop(real.getContext("2d"), real.width); };
    // pure black and white in both themes, like a print: white where the dithered photo is light, black where it is dark
    const paintBits = (G) => {
      bits.width = bits.height = size;
      const g = bits.getContext("2d"), img = g.createImageData(size, size), px = new Uint32Array(img.data.buffer), B = floyd(G, size);
      for (let i = 0; i < B.length; i++) px[i] = B[i] ? 0xffffffff : 0xff000000; // ABGR in memory on little-endian machines
      g.putImageData(img, 0, 0);
    };
    const paintDots = () => {
      const k = dpr(), cell = 4, m = Math.floor(size / cell), G = greys(m), dark = R.dark();
      bits.width = bits.height = Math.round(size * k);
      const g = bits.getContext("2d");
      g.setTransform(k, 0, 0, k, 0, 0);
      g.fillStyle = R.colors().ink;
      g.beginPath();
      for (let y = 0; y < m; y++) for (let x = 0; x < m; x++) {
        const v = G[y * m + x], rad = cell * 0.64 * Math.sqrt(dark ? v : 1 - v), cx = x * cell + cell / 2, cy = y * cell + cell / 2;
        if (rad > 0.3) { g.moveTo(cx + rad, cy); g.arc(cx, cy, rad, 0, 6.283); }
      }
      g.fill();
    };
    const develop = () => {
      const G = greys(size), noise = Float32Array.from(G, () => Math.random()), t0 = performance.now();
      const frame = (now) => {
        const s = Math.min(1, (now - t0) / 1800), e = s * s * (3 - 2 * s);
        paintBits(G.map((v, i) => noise[i] + (v - noise[i]) * e));
        if (s < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    };
    const draw = (first) => {
      size = Math.round(box.clientWidth);
      paintReal();
      if (mode === "plain") return;
      if (mode === "halftone") paintDots();
      else if (mode === "develop" && first && !K.reduced) develop();
      else paintBits(greys(size));
    };
    src.onload = () => {
      draw(true);
      addEventListener("r5theme", () => draw(false));
      new ResizeObserver(() => { if (Math.round(box.clientWidth) !== size) draw(false); }).observe(box);
    };
    src.src = S.photo;
  };

  /* ---------- papers ---------- */
  const byYear = () => S.papers.map((p, i) => ({ p, i })).sort((a, b) => b.p.year - a.p.year || a.i - b.i).map((x) => x.p);
  const title = (p) => (p.url ? `<a class="paper-title" href="${p.url}">${K.esc(p.title)}</a>` : `<span class="paper-title">${K.esc(p.title)}</span>`);
  const extra = (p) => [p.soon && "coming soon", p.url && `<a href="${p.url}">paper</a>`, p.code && `<a href="${p.code}">code</a>`].filter(Boolean).join(" · ");
  const item = (p) =>
    `<li class="paper"><span class="paper-venue">${K.esc(p.venue)} ${p.year}</span>${title(p)}<div class="paper-authors">${K.authors(p, 6)}</div>${extra(p) ? `<div class="paper-extra">${extra(p)}</div>` : ""}</li>`;
  // The fade at the bottom of a box says "there is more". It goes away at the end.
  const fade = (sc) => {
    const check = () => sc.classList.toggle("at-end", sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 4);
    sc.addEventListener("scroll", check, { passive: true });
    check();
    return check;
  };
  R.papers = (box, style) => {
    const list = byYear(), n = list.length;
    if (style === "scroll") {
      box.innerHTML = `<div class="scroller" tabindex="0" aria-label="All papers, scrollable"><ul>${list.map(item).join("")}</ul></div><p class="hint">${n} papers, newest first. Scroll inside the box.</p>`;
      fade(box.querySelector(".scroller"));
    } else if (style === "strip") {
      box.innerHTML = `<div class="strip" tabindex="0" aria-label="All papers, scroll sideways"><ol>${list
        .map((p) => `<li class="card"><span class="paper-venue">${K.esc(p.venue)} ${p.year}</span>${title(p)}<div class="paper-authors">${K.authors(p, 3)}</div></li>`)
        .join("")}</ol></div><p class="hint"><button type="button" data-d="-1" aria-label="Scroll back">←</button><button type="button" data-d="1" aria-label="Scroll on">→</button>${n} papers, newest first</p>`;
      const strip = box.querySelector(".strip");
      box.querySelectorAll(".hint button").forEach((b) => (b.onclick = () => strip.scrollBy({ left: Number(b.dataset.d) * 488, behavior: "smooth" })));
    } else if (style === "years") {
      const years = [...new Set(list.map((p) => p.year))];
      box.innerHTML = `<div class="scroller years" tabindex="0" aria-label="All papers by year, scrollable">${years
        .map((y) => `<section><h3>${y}</h3><ul>${list.filter((p) => p.year === y).map(item).join("")}</ul></section>`)
        .join("")}</div><p class="hint">${n} papers from ${years.at(-1)} to ${years[0]}. Scroll inside the box.</p>`;
      fade(box.querySelector(".scroller"));
    } else if (style === "topics") {
      const tabs = [["all", "all"], ["memory", "memory"], ["world", "world models"], ["eval", "evaluation"], ["multi", "multilingual"]];
      const count = (k) => (k === "all" ? n : list.filter((p) => p.topic === k).length);
      box.innerHTML = `<div class="tabs" role="tablist">${tabs
        .map(([k, label]) => `<button type="button" role="tab" data-k="${k}" aria-selected="${k === "all"}">${label} ${count(k)}</button>`)
        .join("")}</div><div class="scroller" tabindex="0" aria-label="Papers, scrollable"><ul></ul></div>`;
      const ul = box.querySelector("ul"), sc = box.querySelector(".scroller"), check = fade(sc);
      const show = (k) => {
        ul.innerHTML = list.filter((p) => k === "all" || p.topic === k).map(item).join("");
        sc.scrollTop = 0;
        check();
        box.querySelectorAll(".tabs button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.k === k)));
      };
      box.querySelectorAll(".tabs button").forEach((b) => (b.onclick = () => show(b.dataset.k)));
      show("all");
    } else if (style === "compact") {
      box.innerHTML = `<div class="scroller compact" tabindex="0" aria-label="All papers, scrollable"><ul>${list
        .map((p) => `<li><details><summary><span class="yr">${p.year}</span><span class="t">${K.esc(p.title)}</span></summary><div class="info">${K.authors(p, 8)}<br>${K.esc(p.venue)} ${p.year}${p.url ? ` · <a href="${p.url}">paper</a>` : ""}${extra(p) ? ` · ${extra(p)}` : ""}</div></details></li>`)
        .join("")}</ul></div><p class="hint">${n} papers, newest first. Click a title for authors and links.</p>`;
      fade(box.querySelector(".scroller"));
    } else throw new Error(`unknown paper style ${style}`);
  };
  Object.assign(R, { byYear, paperItem: item, fade }); // for the tokens slider of round 6

  /* ---------- blog and life ---------- */
  // Ideas that are not written yet show only their title: the ManyWorlds summaries quote findings that are not public.
  const postRow = (p) =>
    p.blocks.length
      ? `<li><span class="when">${K.date(p.date).toLowerCase()}</span><div><a class="post-title" href="#/post/${p.slug}">${K.esc(p.title)}</a><p class="post-summary">${K.esc(p.summary)}</p><div class="post-meta"><span>${K.minutes(p)} min read</span>${p.tags.map((t) => `<span>#${t}</span>`).join("")}</div></div></li>`
      : `<li class="is-idea"><span class="when">soon</span><div><span class="post-title">${K.esc(p.title)}</span><div class="post-meta"><span>not written yet</span></div></div></li>`;
  const SHOTS = [["matterhorn", "Matterhorn"], ["night-sky", "Night sky"], ["kyoto-lantern", "Kyoto"], ["diving", "Diving"], ["arjuno", "Arjuno, East Java"], ["cherry-blossoms", "Cherry blossoms, Japan"]];
  const HOBBIES = [["photography", "mountains, night skies and streets"], ["diving", "scuba"], ["hiking", "Arjuno in East Java, 3,339 m"], ["tennis", ""], ["food", "wherever I travel"]];
  R.lifeHTML = () =>
    `<p class="lede">Outside research I take photos, dive, hike, play tennis, and look for good food wherever I travel. All photos here are mine.</p><div class="shots">${SHOTS
      .map(([f, cap]) => `<figure><img src="${new URL(`hobbies/${f}.jpg`, BASE).href}" alt="${cap}" loading="lazy"><figcaption>${cap}</figcaption></figure>`)
      .join("")}</div><dl class="hobbies">${HOBBIES.map(([k, v]) => `<dt>${k}</dt><dd>${v || "&nbsp;"}</dd>`).join("")}</dl>`;
  // like ljvmiranda921.github.io/research: what the research is about, in the words of the about page, then selected papers
  R.researchHTML = () => {
    const scholar = S.links.find((l) => l.label === "Scholar").href, sel = S.papers.filter((p) => p.selected);
    return `<h2 class="page-title"><b>~/</b>research</h2>${S.bio.slice(1, 3).map((b) => `<p>${b}</p>`).join("")}<h2 class="page-title sub"><b>~/</b>selected papers</h2><p class="lede">${sel.length} papers that reflect what I work on now. All ${S.papers.length} are on <a href="${scholar}">Google Scholar</a>.</p><ul class="sel">${sel.map(R.paperItem).join("")}</ul>`;
  };
  R.blogHTML = (withLife) => {
    const written = S.posts.filter((p) => p.blocks.length), ideas = S.posts.filter((p) => !p.blocks.length);
    const lede = `${written.length} post${written.length === 1 ? "" : "s"} so far, ${ideas.length} more on the way.`;
    return `<h2 class="page-title"><b>~/</b>blog</h2><p class="lede">${lede}</p><ul class="posts">${[...written, ...ideas].map(postRow).join("")}</ul>${
      withLife ? `<h2 class="page-title sub"><b>~/</b>life</h2>${R.lifeHTML()}` : ""
    }`;
  };

  /* ---------- pages: #/ about, #/blog, #/life, #/what, #/post/<slug> ---------- */
  R.route = () => {
    // the research page lives in <main id="work">, because the home page already has a section with id "research"
    const views = [["home", "home"], ["research", "work"], ["blog", "blog"], ["life", "life"], ["what", "what"], ["post", "post"]].map(([v, id]) => [v, $(id)]).filter(([, el]) => el);
    let first = true;
    const go = () => {
      const h = location.hash, m = h.match(/^#\/post\/([\w-]+)/);
      const post = m && S.posts.find((x) => x.slug === m[1] && x.blocks.length);
      const view = post ? "post" : h === "#/blog" ? "blog" : h === "#/research" && $("work") ? "research" : h === "#/life" && $("life") ? "life" : h === "#/what" && $("what") ? "what" : "home";
      for (const [v, el] of views) el.hidden = v !== view;
      document.body.dataset.view = view;
      const here = view === "post" ? "blog" : view;
      document.querySelectorAll(".pages a[data-view]").forEach((a) => (a.dataset.view === here ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
      if (post) $("post").innerHTML = K.articleHTML(post).replace('<a href="#/">← back home</a>', '<a href="#/blog">← back to the blog</a>');
      if (!first) window.scrollTo(0, 0);
      first = false;
    };
    addEventListener("hashchange", go);
    go();
  };

  /* ---------- wiring ---------- */
  // Glyphs from the icon fonts the current site already loads: Academicons (google-scholar) and Font Awesome brands.
  const ICONS = {
    Scholar: ["Google Scholar", 344, 384, "M324 43Q330 44 330 53V182Q330 185 328.5 187.5Q327 190 324.5 191.5Q322 193 319 193H315Q313 193 310.5 191.5Q308 190 306.5 187.5Q305 185 305 182V53Q305 43 311 43V26L254 72Q255 73 255 74Q256 75 256 75Q264 89 264 109Q264 124 258.5 136.5Q253 149 246 156.5Q239 164 231.5 170.5Q224 177 218.5 184Q213 191 213 198Q213 205 220 212.5Q227 220 237 228Q246 235 256 244Q266 252 272.5 266Q279 280 279 296Q279 318 268 335.5Q257 353 239 363.5Q221 374 201 379Q181 384 161 384Q148 384 135 382Q122 380 109 375Q96 370 86 362.5Q76 355 69.5 343.5Q63 332 63 317Q63 300 72.5 285.5Q82 271 98 261Q126 244 184 240Q171 223 171 208Q171 200 175 190Q168 191 161 191Q129 191 107.5 170.5Q86 150 86 118Q86 115 86 112H0L130 0H344L324 15ZM200 253Q196 252 190 252Q175 252 161 255Q147 258 133.5 263.5Q120 269 111.5 280.5Q103 292 103 308Q103 322 110.5 333.5Q118 345 130 351.5Q142 358 155 361Q169 365 182 365Q210 365 229.5 352.5Q249 340 249 314Q249 309 247.5 304Q246 299 244.5 295Q243 291 239 286Q235 282 232 279Q230 276 224 271Q218 266 216.5 265Q215 264 208 259Q201 254 200 253ZM224 131Q224 114 218 95Q212 76 198.5 61Q185 46 167 46Q147 46 136.5 60.5Q126 75 126 95Q126 113 131.5 131Q137 149 150.5 163.5Q164 178 182 178Q202 178 213 164.5Q224 151 224 131Z"],
    GitHub: ["GitHub", 496, 483, "M166 389Q165 393 161 393Q155 393 155 389Q156 386 160 386Q165 386 166 389ZM135 385Q134 388 139 390Q144 391 145 388Q146 384 141 383Q136 382 135 385ZM179 383Q174 384 174 388Q175 391 180 391Q185 389 185 386Q184 383 179 383ZM245 0Q138 2 70 70Q2 138 0 244Q1 329 47 393Q93 457 170 483Q188 484 187 471Q187 467 187 456Q187 433 187 410Q185 410 168 412Q150 413 130 408Q110 402 102 380Q102 378 94 364Q86 351 74 343Q72 342 66 335Q59 329 76 328Q77 327 90 332Q103 336 114 354Q132 381 153 381Q175 381 187 375Q191 351 203 341Q159 339 126 319Q93 300 91 230Q91 210 97 197Q102 184 114 172Q112 166 110 148Q108 130 117 104Q135 101 159 115Q184 128 186 131Q186 131 186 131Q216 122 249 122Q281 122 312 131Q312 130 325 122Q337 114 353 108Q369 101 381 104Q390 130 388 148Q386 166 383 172Q395 184 402 197Q409 210 409 230Q408 278 392 301Q375 323 349 331Q323 339 294 341Q310 352 311 387Q311 424 311 453Q311 466 311 471Q310 484 328 483Q404 457 450 393Q495 329 496 244Q495 174 462 119Q428 64 372 32Q315 1 245 0ZM97 345Q95 347 98 350Q101 353 103 351Q105 349 102 346Q100 343 97 345ZM86 337Q86 339 89 341Q92 342 93 340Q94 338 91 336Q88 335 86 337ZM119 372Q117 375 120 379Q124 382 127 380Q128 377 125 373Q121 370 119 372ZM107 358Q105 360 107 364Q110 367 113 366Q115 364 113 360Q110 356 107 358Z"],
    X: ["X", 460, 416, "M362 0H433H362H433L279 176L460 416H318L207 271L80 416H9L174 228L0 0H145L246 133L362 0ZM337 374H377H337H377L124 40H82L337 374Z"],
    AToM: ["AToM", 240, 240, "M131.94 29.28A91.5 91.5 0 0 1 157.95 203.26L145.09 175.05A60.5 60.5 0 0 0 127.9 60.02ZM135.1 210.25A91.5 91.5 0 0 1 31.83 144.45L61.7 136.17A60.5 60.5 0 0 0 129.98 179.67ZM28.5 120.79A91.5 91.5 0 0 1 55.87 54.74L77.6 76.85A60.5 60.5 0 0 0 59.5 120.53ZM74.95 40.36A91.5 91.5 0 0 1 108.06 29.28L112.1 60.02A60.5 60.5 0 0 0 90.21 67.34ZM120 89A31 31 0 1 1 120 151A31 31 0 1 1 120 89Z"], // the mark of atom-llm.github.io/assets/icon.svg in one colour: the dot and its four arcs
    Email: ["Email", 512, 384, "M16 0H496L256 176ZM0 40L256 232L512 40V384H0Z"], // drawn for this site: an envelope, its flap apart from its body
    LinkedIn: ["LinkedIn", 448, 448, "M416 0H32H416H32Q18 0 9 9Q0 19 0 32V416Q0 429 9 439Q18 448 32 448H416Q430 448 439 439Q448 429 448 416V32Q448 19 439 9Q430 0 416 0ZM135 384H69H135H69V170H136V384ZM102 141Q86 141 75 130Q64 119 64 103Q64 86 75 75Q86 64 102 64Q119 64 129 75Q140 86 141 103Q140 119 129 130Q119 141 102 141ZM384 384H318H384H318V280Q319 260 313 242Q308 225 283 223Q258 224 250 240Q243 256 244 278V384H177V170H241V199H242Q248 186 264 176Q280 165 305 165Q354 166 370 194Q386 223 384 267V384Z"],
  };
  // o: { n, name, photo: dither|develop|halftone|plain, colour: start with the real photo, papers: scroll|strip|years|topics|compact, life: page|inline }
  R.page = (o) => {
    $("role").textContent = S.role;
    const mail = $("mail"); // a design without this line shows the email as the first icon instead
    if (mail) { mail.href = `mailto:${S.email}`; mail.textContent = S.email; }
    if ($("cv")) $("cv").href = S.links.find((l) => l.label === "CV").href;
    if (o.life !== "page") document.querySelector('.pages a[data-view="life"]').remove();
    themeBtn = $("theme");
    paintThemeButton();
    themeBtn.onclick = () => R.setTheme(R.dark() ? "light" : "dark");
    R.photo($("me"), o.photo, o.colour);
    R.type($("ghost"));

    if (!S.news[0].html.includes(S.papers[0].title)) throw new Error("the newest news item should announce the newest paper");
    $("new").href = S.papers[0].url;
    $("newWhen").textContent = `${S.papers[0].venue.toLowerCase()}, ${K.date(S.news[0].date).toLowerCase()}`;
    $("bio").innerHTML = K.bioShortHTML();
    $("q").textContent = S.question;
    $("door").innerHTML = `<p>${K.noEmoji(S.bio[3])}</p>`;
    $("links").innerHTML = S.links
      .filter((l) => l.label !== "CV" && (l.label !== "Email" || !mail))
      .map((l) => {
        if (!ICONS[l.label]) throw new Error(`no icon for the ${l.label} link`);
        const [name, w, h, d] = ICONS[l.label];
        return `<a href="${l.href}" aria-label="${name}" title="${name}"><svg viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="${d}"/></svg></a>`;
      })
      .join("");
    // all the news, in a box that scrolls like the papers
    const newsList = $("newsList"), newsBox = document.createElement("div");
    newsBox.className = "scroller news-box";
    newsBox.tabIndex = 0;
    newsBox.setAttribute("aria-label", "All news, scrollable");
    newsList.replaceWith(newsBox);
    newsBox.append(newsList);
    K.renderNews(newsList, { limit: S.news.length, emoji: o.emoji });
    fade(newsBox);
    R.papers($("papers"), o.papers);
    const post = S.posts.find((p) => p.blocks.length);
    $("teaser").innerHTML = `latest: <a href="#/post/${post.slug}">${K.esc(post.title)}</a> <span class="when">${K.date(post.date).toLowerCase()}</span> · <a href="#/blog">all posts</a>`;

    $("blog").innerHTML = R.blogHTML(o.life === "inline");
    if ($("work")) $("work").innerHTML = R.researchHTML();
    if ($("talkBio")) $("talkBio").innerHTML = `<figure><img src="${new URL("me.jpg", BASE).href}" alt="Photo of Farid Adilazuarda" width="120" height="120"><a href="${new URL("me-full.jpg", BASE).href}" download="Farid_Adilazuarda.jpg">download photo</a></figure><p>${K.esc(S.bioTalk)}</p>`;
    if (o.life === "page") $("life").innerHTML = `<h2 class="page-title"><b>~/</b>life</h2>${R.lifeHTML()}`;
    else $("life").remove();
    R.route();
    K.tag(o.n, o.name);
  };
})();

/* Round 6: Atlas's page with three additions.
   1. A tokens slider, small, in the bottom corner. It sets one budget: the home page shows only the text that fits in it
      (about four characters a token), and the world model in the background keeps only that many observations.
   2. A "what?" page that explains the background, with live numbers from it and a button that hides the text.
   3. The background is a real neural network: a small world model that learns an unknown landscape in the
      browser from what an explorer sees. Nothing is recorded or faked.
   Load after r5.js. A design calls R6.page(options), then builds its background with R6.explore2d or R6.explore1d. */
(function () {
  const S = window.SITE, K = window.KIT, R = window.R5, X = (window.R6 = {});
  const $ = (id) => document.getElementById(id);
  const fmt = (n) => Math.round(n).toLocaleString("en-US");
  const pct = (v) => (Number.isFinite(v) ? `${Math.round(100 * v)}%` : "n/a");
  X.fmt = fmt;
  X.pct = pct;
  X.smooth = (v) => (v <= 0 ? 0 : v >= 1 ? 1 : v * v * (3 - 2 * v));

  /* ---------- the network: random Fourier features, two tanh layers, one output, trained with Adam ---------- */
  X.net = ({ dim, freqs = 32, hidden = 32, sigma, lr = 0.003, seed = 1 }) => {
    const rand = K.rng(seed), F2 = 2 * freqs, H = hidden;
    const B = Float32Array.from({ length: freqs * dim }, () => K.gauss(rand) * sigma * 2 * Math.PI);
    const n = H * F2 + H + H * H + H + H + 1;
    const P = new Float32Array(n), G = new Float32Array(n), M = new Float32Array(n), V = new Float32Array(n);
    let o = 0;
    const cut = (k) => { const r = [P.subarray(o, o + k), G.subarray(o, o + k)]; o += k; return r; };
    const [W1, gW1] = cut(H * F2), [b1, gb1] = cut(H), [W2, gW2] = cut(H * H), [b2, gb2] = cut(H), [W3, gW3] = cut(H), [b3, gb3] = cut(1);
    for (const [W, fan] of [[W1, F2], [W2, H], [W3, H]]) for (let i = 0; i < W.length; i++) W[i] = K.gauss(rand) / Math.sqrt(fan);
    const phi = new Float32Array(F2), a1 = new Float32Array(H), a2 = new Float32Array(H), d1 = new Float32Array(H), d2 = new Float32Array(H);
    // x is a flat array of inputs and `at` the index of this sample's first coordinate
    const forward = (x, at) => {
      for (let k = 0; k < freqs; k++) {
        let s = 0;
        for (let j = 0; j < dim; j++) s += B[k * dim + j] * x[at + j];
        phi[k] = Math.sin(s);
        phi[k + freqs] = Math.cos(s);
      }
      for (let i = 0; i < H; i++) { let s = b1[i]; for (let k = 0, r = i * F2; k < F2; k++) s += W1[r + k] * phi[k]; a1[i] = Math.tanh(s); }
      for (let i = 0; i < H; i++) { let s = b2[i]; for (let k = 0, r = i * H; k < H; k++) s += W2[r + k] * a1[k]; a2[i] = Math.tanh(s); }
      let y = b3[0];
      for (let k = 0; k < H; k++) y += W3[k] * a2[k];
      return y;
    };
    let steps = 0;
    // one Adam step on the m samples xs[pick[q]], ys[pick[q]]; returns their mean squared error before the step
    const train = (xs, ys, pick, m) => {
      G.fill(0);
      let loss = 0;
      for (let q = 0; q < m; q++) {
        const s = pick[q], e = forward(xs, s * dim) - ys[s], g = (2 * e) / m;
        loss += e * e;
        gb3[0] += g;
        for (let k = 0; k < H; k++) { gW3[k] += g * a2[k]; d2[k] = g * W3[k] * (1 - a2[k] * a2[k]); }
        for (let i = 0; i < H; i++) { const di = d2[i]; gb2[i] += di; for (let k = 0, r = i * H; k < H; k++) gW2[r + k] += di * a1[k]; }
        for (let k = 0; k < H; k++) { let s = 0; for (let i = 0; i < H; i++) s += W2[i * H + k] * d2[i]; d1[k] = s * (1 - a1[k] * a1[k]); }
        for (let i = 0; i < H; i++) { const di = d1[i]; gb1[i] += di; for (let k = 0, r = i * F2; k < F2; k++) gW1[r + k] += di * phi[k]; }
      }
      steps++;
      const c1 = 1 - 0.9 ** steps, c2 = 1 - 0.999 ** steps, a = (lr * Math.sqrt(c2)) / c1;
      for (let i = 0; i < n; i++) {
        const g = G[i];
        M[i] = 0.9 * M[i] + 0.1 * g;
        V[i] = 0.999 * V[i] + 0.001 * g * g;
        P[i] -= (a * M[i]) / (Math.sqrt(V[i]) + 1e-8);
      }
      return loss / m;
    };
    return { forward, train, weights: n, dim, freqs, hidden, lr, get steps() { return steps; } };
  };

  /* ---------- the memory: the last `cap` observations; when it is full, the oldest one goes ---------- */
  X.memory = (dim, max) => {
    const xs = new Float32Array(max * dim), ys = new Float32Array(max);
    let start = 0, size = 0, cap = max;
    return {
      xs, ys,
      get size() { return size; },
      get cap() { return cap; },
      at: (q) => (start + q) % max, // the slot of the q-th oldest memory
      add(x, y, v) { // y is ignored in one dimension
        if (size === cap) { start = (start + 1) % max; size--; }
        const p = (start + size) % max;
        xs[p * dim] = x;
        if (dim === 2) xs[p * dim + 1] = y;
        ys[p] = v;
        size++;
      },
      setCap(c) {
        cap = Math.max(1, Math.min(max, Math.round(c)));
        while (size > cap) { start = (start + 1) % max; size--; } // forgetting starts with the oldest
      },
    };
  };

  /* ---------- the unknown world: smooth value noise ---------- */
  const hash = (x, y, s) => {
    let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1442695041);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  };
  const noise = (x, y, s) => {
    const xi = Math.floor(x), yi = Math.floor(y), u = x - xi, v = y - yi, su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
    const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), d = hash(xi + 1, yi + 1, s);
    return a + (b - a) * su + (c - a) * sv + (a - b - c + d) * su * sv;
  };

  /* ---------- the simulation shared by both worlds ----------
     Every frame: the explorer moves and observes, the network trains for a fixed slice of time, and a slice of
     time goes to drawing a fresh map of its beliefs. A finished map comes with its coverage (1 where the memory
     holds observations nearby) and three errors against the true world, as a share of the world's height range:
     where it remembers now, on every place it has ever seen (this one grows when it forgets), and everywhere. */
  const U = 1000; // the network sees positions in units of 1000 px, the same on every screen
  const MAXMEM = 8192, BATCH = 16, TRAIN_MS = 0.6, WARM_MS = 5, WARM_S = 2, EVAL_MS = 0.35, PERIOD = 1.2, RATE = 30;
  X.config = { batch: BATCH, rate: RATE };
  const sim = (o) => {
    const { net, N, points, truth, ground, rng } = o;
    const mem = X.memory(net.dim, MAXMEM);
    mem.setCap(o.cap);
    const belief = new Float32Array(N), next = new Float32Array(N), cover = new Float32Array(N), seen = new Uint8Array(N);
    const pick = new Int32Array(BATCH);
    let lo = Infinity, hi = -Infinity;
    for (const v of truth) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
    const s = { net, mem, truth, belief, cover, ground, clock: 0, maps: 0, loss: NaN, errMem: NaN, errPast: NaN, errAll: NaN, onMap: () => {} };
    let cursor = 0, lastMap = WARM_S - PERIOD, nextLog = 2000; // the first map comes after the warm-up
    s.setCap = (c) => mem.setCap(c);
    s.tick = (dt) => {
      s.clock += dt;
      o.walk(dt);
      if (mem.size >= 2 * BATCH) {
        const t0 = performance.now(), ms = s.clock < WARM_S ? WARM_MS : TRAIN_MS;
        do {
          for (let q = 0; q < BATCH; q++) pick[q] = mem.at(Math.floor(rng() * mem.size));
          const l = net.train(mem.xs, mem.ys, pick, BATCH);
          s.loss = Number.isNaN(s.loss) ? l : 0.97 * s.loss + 0.03 * l;
        } while (performance.now() - t0 < ms);
        if (net.steps >= nextLog) {
          nextLog += 2000;
          console.log(`[background] step ${fmt(net.steps)} · loss ${s.loss.toFixed(4)} · memory ${fmt(mem.size)} of ${fmt(mem.cap)} tokens · error ${pct(s.errMem)} where it remembers, ${pct(s.errPast)} on all it has seen, ${pct(s.errAll)} on the whole world`);
        }
      }
      if (cursor > 0 || s.clock - lastMap >= PERIOD) {
        const t0 = performance.now();
        while (cursor < N && performance.now() - t0 < EVAL_MS) for (let q = 0; q < 24 && cursor < N; q++, cursor++) next[cursor] = net.forward(points, cursor * net.dim);
        if (cursor === N) {
          cursor = 0;
          lastMap = s.clock;
          belief.set(next);
          o.cover(mem, cover);
          let sm = 0, sp = 0, sa = 0, nm = 0, np = 0;
          for (let k = 0; k < N; k++) {
            const e2 = (belief[k] - truth[k]) ** 2;
            sa += e2;
            if (cover[k] >= 0.5) { seen[k] = 1; sm += e2; nm++; }
            if (seen[k]) { sp += e2; np++; }
          }
          const rel = (sum, n) => (n ? Math.sqrt(sum / n) / (hi - lo) : NaN);
          s.errMem = rel(sm, nm);
          s.errPast = rel(sp, np);
          s.errAll = rel(sa, N);
          s.maps++;
          s.onMap();
        }
      }
    };
    s.stats = () => ({ weights: net.weights, steps: net.steps, loss: s.loss, size: mem.size, cap: mem.cap, errMem: s.errMem, errPast: s.errPast, errAll: s.errAll });
    s.label = () => (s.maps ? `memory ${fmt(mem.size)} tokens · error ${pct(s.errMem)} where it remembers, ${pct(s.errPast)} on all it has seen` : `memory ${fmt(mem.size)} tokens · the network is warming up`);
    return s;
  };
  // spread counts to the neighbours within r cells, then squash to 0..1: one observation is a faint memory, two a full one
  const spread = (c, gw, gh, r) => {
    const t = new Float32Array(c.length);
    for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
      let sum = 0;
      for (let b = Math.max(0, j - r); b <= Math.min(gh - 1, j + r); b++) for (let a = Math.max(0, i - r); a <= Math.min(gw - 1, i + r); a++) sum += c[b * gw + a];
      t[j * gw + i] = Math.min(1, sum / 2);
    }
    c.set(t);
  };

  // A landscape the size of the window, seen from above. The explorer wanders and sees a disc around itself.
  X.explore2d = ({ w, h, cap, cell = 20, see = 70, speed = 32, seed = 7 }) => {
    const rng = K.rng(seed);
    const ground = (x, y) => 3 * (0.65 * noise(x / 330, y / 330, seed) + 0.35 * noise(x / 150 + 17.3, y / 150 + 5.1, seed) - 0.5);
    const gw = Math.ceil(w / cell) + 1, gh = Math.ceil(h / cell) + 1, N = gw * gh;
    const truth = new Float32Array(N), points = new Float32Array(2 * N);
    for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
      const k = j * gw + i;
      truth[k] = ground(i * cell, j * cell);
      points[2 * k] = (i * cell) / U;
      points[2 * k + 1] = (j * cell) / U;
    }
    const me = { x: w * 0.5, y: h * 0.62, th: rng() * 6.283, turn: 0, trail: [], acc: 0, obs: 0, see };
    let s = null;
    const walk = (dt) => {
      me.turn = Math.max(-0.8, Math.min(0.8, me.turn * (1 - 0.4 * dt) + (rng() - 0.5) * 2 * dt));
      const m = Math.min(70, 0.18 * Math.min(w, h));
      if (me.x < m || me.x > w - m || me.y < m || me.y > h - m) {
        const want = Math.atan2(h / 2 - me.y, w / 2 - me.x);
        me.th += Math.atan2(Math.sin(want - me.th), Math.cos(want - me.th)) * 1.4 * dt;
      }
      me.th += me.turn * dt;
      me.x += Math.cos(me.th) * speed * dt;
      me.y += Math.sin(me.th) * speed * dt;
      me.acc += dt;
      if (me.acc > 0.1) { me.acc = 0; me.trail.push(me.x, me.y); if (me.trail.length > 160) me.trail.splice(0, 2); }
      for (me.obs += dt * RATE; me.obs >= 1; me.obs--) {
        const r = see * Math.sqrt(rng()), a = rng() * 6.283, x = me.x + r * Math.cos(a), y = me.y + r * Math.sin(a);
        s.mem.add(x / U, y / U, ground(x, y));
      }
    };
    const cover = (mem, c) => {
      c.fill(0);
      for (let q = 0; q < mem.size; q++) {
        const p = mem.at(q), i = Math.round((mem.xs[2 * p] * U) / cell), j = Math.round((mem.xs[2 * p + 1] * U) / cell);
        if (i >= 0 && i < gw && j >= 0 && j < gh) c[j * gw + i]++;
      }
      spread(c, gw, gh, 1);
    };
    s = sim({ net: X.net({ dim: 2, sigma: 3.2, seed }), N, points, truth, ground, rng, walk, cover, cap });
    for (let t = 0; t < 60; t += 0.05) walk(0.05); // the explorer has been walking for a minute before you arrive
    return Object.assign(s, { me, gw, gh, cell, w, h });
  };

  // A long strip of land seen from the side, `span` px wide. The explorer walks along it, turns now and then, and sees `see` px each way.
  X.explore1d = ({ span, cap, step = 6, see = 90, speed = 30, seed = 3 }) => {
    const rng = K.rng(seed);
    const ground = (x) => 3 * (0.6 * noise(x / 520, 0, seed) + 0.4 * noise(x / 200 + 7.7, 0, seed) - 0.5);
    const N = Math.ceil(span / step) + 1;
    const truth = Float32Array.from({ length: N }, (_, k) => ground(k * step)), points = Float32Array.from({ length: N }, (_, k) => (k * step) / U);
    const me = { x: span * 0.5, dir: 1, turnIn: 25 + 35 * rng(), obs: 0, see };
    let s = null;
    const walk = (dt) => {
      me.x += me.dir * speed * dt;
      me.turnIn -= dt;
      if (me.x < 2 * see) me.dir = 1;
      else if (me.x > span - 2 * see) me.dir = -1;
      else if (me.turnIn <= 0) me.dir = -me.dir;
      if (me.turnIn <= 0) me.turnIn = 25 + 35 * rng();
      for (me.obs += dt * RATE; me.obs >= 1; me.obs--) {
        const x = me.x + (2 * rng() - 1) * see;
        s.mem.add(x / U, 0, ground(x));
      }
    };
    const cover = (mem, c) => {
      c.fill(0);
      for (let q = 0; q < mem.size; q++) {
        const k = Math.round((mem.xs[mem.at(q)] * U) / step);
        if (k >= 0 && k < N) c[k]++;
      }
      spread(c, N, 1, 3);
    };
    s = sim({ net: X.net({ dim: 1, sigma: 2.4, seed }), N, points, truth, ground, rng, walk, cover, cap });
    for (let t = 0; t < 60; t += 0.05) walk(0.05); // the explorer has been walking for a minute before you arrive
    return Object.assign(s, { me, step, span, N });
  };

  /* ---------- the tokens slider ----------
     The slider sets a budget B in tokens. Every section starts as one line. Then, in a fixed order, the page adds
     back what still fits in B: the bio, the invitation, the blog line, the news one item at a time and the papers
     one at a time. It stops at the first thing that does not fit, so a bigger budget always shows more. */
  const tokens = (el) => el.textContent.replace(/\s+/g, " ").trim().length / 4;
  const tokensOf = (html) => { const d = document.createElement("div"); d.innerHTML = html; return tokens(d); };
  const alt = (base, html, cls = base.className) => {
    const e = document.createElement(base.tagName);
    e.className = cls;
    e.innerHTML = html;
    e.hidden = true;
    base.after(e);
    return e;
  };
  const show = (forms, want, fade) => {
    if (!want.hidden) return;
    for (const e of forms) e.hidden = e !== want;
    if (!fade) return; // the first state shows at once; only a change made with the slider fades in
    want.classList.remove("swap");
    void want.offsetWidth; // restart the fade
    want.classList.add("swap");
  };
  function slider(o) {
    const scholar = S.links.find((l) => l.label === "Scholar").href, post = S.posts.find((p) => p.blocks.length), ideas = S.posts.filter((p) => !p.blocks.length).length;
    const papers = $("papers"), newsBox = document.querySelector("#news .news-box"), newsList = $("newsList"), bio = document.querySelector("#home .bio"), door = $("door"), teaser = $("teaser");
    const list = R.byYear(), paperHTML = list.map(R.paperItem), newsHTML = S.news.map((n) => K.newsHTML(n, { emoji: o.emoji }));
    const forms = {
      bio: [alt(bio, `<p>I work on what models should remember.</p>`), alt(bio, `<p>I'm a visiting researcher at EPFL until December 2026.</p><p class="q">${K.esc(S.question)}</p>`), bio],
      door: [alt(door, `<p>From an underrepresented group? I'm happy to talk: <a href="mailto:${S.email}">email me</a>.</p>`), door],
      teaser: [alt(teaser, `<a href="#/post/${post.slug}">${K.esc(post.title)}</a>, and ${ideas} more on the way.`), teaser],
      news: [alt(newsBox, `<p class="one">latest: RefMem is out, ${K.date(S.news[0].date).toLowerCase()}.</p>`, ""), newsBox],
      papers: [alt(papers, `<p class="one">${list.length} papers on memory, world models, evaluation and multilingual NLP, all on <a href="${scholar}">Google Scholar</a>.</p>`, ""), alt(papers, `<div class="scroller" tabindex="0" aria-label="Newest papers, scrollable"><ul></ul></div><p class="hint"></p>`, ""), papers],
    };
    const part = forms.papers[1], partList = part.querySelector("ul"), partHint = part.querySelector(".hint"), partCheck = R.fade(part.querySelector(".scroller")), newsCheck = R.fade(newsBox);
    const newsHint = document.createElement("p"); // under a partial news list: how much more a bigger budget shows
    newsHint.className = "hint";
    newsBox.after(newsHint);
    const cost = {
      fixed: ["#home .new", "#news h2", "#research h2", "#writing h2"].reduce((a, q) => a + tokens(document.querySelector(q)), 0),
      bio: forms.bio.map(tokens), door: forms.door.map(tokens), teaser: forms.teaser.map(tokens),
      newsOne: tokens(forms.news[0]), news: newsHTML.map(tokensOf),
      papersOne: tokens(forms.papers[0]), papers: paperHTML.map(tokensOf), papersAll: tokens(papers),
    };
    const sum = (a, k) => a.slice(0, k).reduce((x, y) => x + y, 0);
    // st: bio 0..2, door 0..1, teaser 0..1, news and papers = how many items (0 is the one line; all papers is the full box with tabs)
    const total = (st) => cost.fixed + cost.bio[st.bio] + cost.door[st.door] + cost.teaser[st.teaser]
      + (st.news ? sum(cost.news, st.news) : cost.newsOne)
      + (st.papers === list.length ? cost.papersAll : st.papers ? sum(cost.papers, st.papers) : cost.papersOne);
    const ups = [["bio", 1], ["door", 1], ["teaser", 1], ["bio", 2]];
    for (let k = 1; k <= Math.min(3, S.news.length); k++) ups.push(["news", k]);
    for (let k = 1; k <= 8; k++) ups.push(["papers", k]);
    for (let k = 4; k <= S.news.length; k++) ups.push(["news", k]);
    for (let k = 9; k <= list.length; k++) ups.push(["papers", k]);
    const none = { bio: 0, door: 0, teaser: 0, news: 0, papers: 0 }, full = { bio: 2, door: 1, teaser: 1, news: S.news.length, papers: list.length };
    const lo = Math.ceil(total(none)), hi = Math.ceil(total(full));
    const input = $("tokens"), out = $("tokensOut");
    let now = { ...full, news: -1, papers: -1 }, first = true;
    const apply = () => {
      const B = Math.round(Math.exp(Math.log(lo) + ((Math.log(hi) - Math.log(lo)) * Number(input.value)) / Number(input.max)));
      const st = { ...none };
      for (const [key, v] of ups) { const next = { ...st, [key]: v }; if (total(next) > B) break; Object.assign(st, next); }
      for (const key of ["bio", "door", "teaser"]) show(forms[key], forms[key][st[key]], !first);
      if (st.news !== now.news) {
        show(forms.news, forms.news[st.news ? 1 : 0], !first);
        if (st.news) { newsList.innerHTML = newsHTML.slice(0, st.news).join(""); newsCheck(); }
        newsHint.hidden = !st.news || st.news === S.news.length;
        newsHint.textContent = `The newest ${st.news} of ${S.news.length} news items. Slide the tokens up for more.`;
      }
      if (st.papers !== now.papers) {
        const k = st.papers, f = k === list.length ? 2 : k ? 1 : 0;
        show(forms.papers, forms.papers[f], !first);
        if (f === 1) { partList.innerHTML = paperHTML.slice(0, k).join(""); partHint.textContent = `${k === 1 ? "The newest" : `The newest ${k}`} of ${list.length} papers. Slide the tokens up for more.`; partCheck(); }
      }
      now = st;
      first = false;
      X.budget = B;
      X.pageTokens = total(st);
      out.value = fmt(B);
      dispatchEvent(new Event("r6budget"));
    };
    input.addEventListener("input", apply);
    apply();
  }

  /* ---------- the other pages under the same budget ----------
     The what? page, the blog and a post spend the same budget B. Headings, live numbers and buttons always stay. Then
     the other blocks come back in page order until the next one does not fit, and one line says how many are left. */
  const BLOCKS = "#work > :not(ul), #work ul.sel > li, .what > *, #blog > :not(ul, .shots), #blog ul.posts > li, #blog .shots > figure, #life > :not(.shots), #life .shots > figure, .post-head, .post-body > *, .post-foot";
  const ALWAYS = "h1, h2, .lede, .post-head, .post-foot, .live, .controls";
  function fitPages() {
    document.querySelectorAll(".more").forEach((e) => e.remove());
    for (const id of ["work", "what", "blog", "life", "post"]) {
      const el = $(id);
      if (!el || el.hidden) continue;
      const blocks = [...el.querySelectorAll(BLOCKS)];
      let used = blocks.filter((b) => b.matches(ALWAYS)).reduce((a, b) => a + tokens(b), 0), left = 0, cut = null;
      for (const b of blocks) {
        if (b.matches(ALWAYS)) continue;
        b.hidden = Boolean(cut) || used + tokens(b) > X.budget;
        if (b.hidden) { left++; cut ??= b; } else used += tokens(b);
      }
      if (!cut) continue;
      const more = document.createElement("p");
      more.className = "more";
      more.textContent = `${left} more ${left === 1 ? "part" : "parts"} at a bigger budget. Slide the tokens up to read ${left === 1 ? "it" : "them"}.`;
      cut.before(more);
    }
  }
  addEventListener("r6budget", fitPages);
  addEventListener("hashchange", () => setTimeout(fitPages));

  /* ---------- the what? page ---------- */
  let live = null;
  X.live = (stats) => (live = stats);
  function what(o) {
    const el = $("what");
    el.innerHTML = `<h2 class="page-title"><b>~/</b>what?</h2><div class="what">
      <p class="lede">what is going on in the background?</p>
      <p>${o.intro ?? "an explorer, the orange dot, walks through a world it has never seen. everything it sees goes into a memory. a small neural network trains on that memory right now, in your browser, and the background shows what the network believes the world looks like. it is a world model, just a very small one."}</p>
      <p>${o.view}</p>
      ${o.story ?? `<p>the memory has a budget, and the tokens slider in the bottom corner sets it. each page keeps only the text that fits, at about four characters a token. the network keeps only as many observations as the budget allows, one token each, and forgets the oldest first. slide it down and the map starts to forget. what falls out does not come back when you slide it up again.</p>
      <p class="live" id="live"></p>
      <p>nothing here is recorded or faked. the numbers above are live. the error compares the network's map with the true world, which the explorer never sees whole, as a share of ${o.range ?? "the world's height range"}. when the memory shrinks, the error on all it has seen goes up: that is the forgetting. open the browser console to watch it train.</p>
      <p>why? my research asks what a model should remember, and how it can keep that memory under a tight compute budget. this is a small picture of that question, for a model that has to explore.</p>`}
      <p class="small" id="spec"></p>
      <p class="small" id="credit"></p>
      <p class="controls"><button type="button" id="bare">hide the text</button><button type="button" id="truth" aria-pressed="false">show the true world</button></p>
    </div>`;
    const back = document.createElement("button");
    back.className = "back";
    back.type = "button";
    back.textContent = "bring the text back";
    back.hidden = true;
    document.body.append(back);
    const bare = (on) => { document.body.classList.toggle("bare", on); back.hidden = !on; };
    $("bare").onclick = () => bare(true);
    back.onclick = () => bare(false);
    addEventListener("hashchange", () => bare(false));
    X.truth = false;
    $("truth").onclick = () => {
      X.truth = !X.truth;
      $("truth").setAttribute("aria-pressed", String(X.truth));
      $("truth").textContent = X.truth ? "show what it believes" : "show the true world";
      dispatchEvent(new Event("r6truth"));
    };
    setInterval(() => {
      if (el.hidden || !live) return;
      const s = live();
      if (!s) return;
      $("live").innerHTML = (o.live ?? liveHTML)(s);
    }, 500);
  }
  const liveHTML = (s) => `network: <b>${fmt(s.weights)}</b> weights, <b>${fmt(s.steps)}</b> training steps so far, loss <b>${Number.isFinite(s.loss) ? s.loss.toFixed(4) : "n/a"}</b><br>memory: <b>${fmt(s.size)}</b> of <b>${fmt(s.cap)}</b> tokens<br>error: <b>${pct(s.errMem)}</b> where it remembers, <b>${pct(s.errPast)}</b> on all it has seen, <b>${pct(s.errAll)}</b> on the whole world<br>home page: <b>${fmt(X.pageTokens)}</b> tokens of text${Number.isFinite(s.busy) ? `<br>cost: about <b>${pct(s.busy)}</b> of one processor core, off the page's main thread` : ""}`;
  X.spec = (net, extra) => {
    $("spec").textContent = `the network: ${net.dim === 2 ? "x and y" : "x"}, then sines and cosines at ${net.freqs} random frequencies, two layers of ${net.hidden} tanh units, and one output, the height. ${fmt(net.weights)} weights, trained with Adam at learning rate ${net.lr} on batches of ${X.config.batch} memories. the explorer makes ${X.config.rate} observations a second. ${extra}`;
  };

  /* ---------- wiring ---------- */
  // o: { n, name, photo, papers, view: one paragraph on how this design draws the map,
  //      and optionally intro, range, story (the middle of the what? page, with a <p id="live">) and live (stats => html) }
  X.page = (o) => {
    R.page({ n: o.n, name: o.name, photo: o.photo, papers: o.papers, life: o.life ?? "inline", emoji: o.emoji, colour: o.colour });
    slider(o);
    what(o);
    setTimeout(fitPages);
  };
})();

/* Round 7 page side. Starts the background worker (r7-worker.js), hands it the two canvases, and passes on what
   it needs to know: the window size, the theme, the token budget, the memory rule and the truth switch on the
   what? page, and whether the tab is visible. It puts the worker's numbers in the label and on the what? page.
   Load after r6.js. A design calls R7.page({ n, name, photo, papers, design, intro, view, range }). */
(function () {
  const K = window.KIT, R = window.R5, X = window.R6, $ = (id) => document.getElementById(id), fmt = X.fmt, pct = X.pct;
  const BASE = document.currentScript.src; // the worker sits next to this file, wherever the page is
  const V = 26; // bump when a worker file changes, so the browser does not use an old copy
  const HIST = 240; // points in the error chart on the what? page, one each half second: two minutes
  const hist = [];

  /* the middle of the what? page: what the background is for */
  const story = (o) => `<p class="live" id="live"></p>
      <p>the background joins my two lines of research in one small model.</p>
      <p>the first is world models, and how to test them. a world model should predict what the world will show, and the fair test is to compare what it believes with what is really there. this network takes that test all the time. before each observation goes into the memory, it guesses what the explorer will find there, and a ring marks a guess that was far off. the errors above compare its whole map with the true world, which the explorer never sees whole, as a share of ${o.range}. the button at the bottom shows you that true world.</p>
      <p>the second is memory under a budget: what should a model keep, and what can it let go? the tokens slider in the bottom corner sets one budget for two things: the text of every page, at about four characters a token, and the network's memory, at one token for each observation. when the memory is full, the oldest observation goes first, but the important ones stay, as a permanent memory. an observation is important while it is the last one the memory holds of its spot, or while the network still gets it wrong. the memory is re-read all the time to decide this, much as RefMem reassesses every entry of its memory and keeps it or evicts it for good. the faint dots on the map are the important observations it keeps.</p>
      <p class="controls" id="rule"><span>when the memory is full:</span><button type="button" data-policy="permanent" aria-pressed="true">keep the important ones</button><button type="button" data-policy="oldest" aria-pressed="false">forget the oldest, always</button></p>
      <p>try the second rule at the minimum budget, and watch the chart. the network then trains only on the last moment of the walk, so what it learned before drifts away, and the error on all it has seen ends up higher than with the first rule: that is forgetting. what falls out does not come back when you switch back, or slide the budget up again.</p>
      <p>mars, the deep sea floor, a cave: places nobody has fully mapped, where a model would have to explore for a very long time and keep what matters. that is where i hope this goes, one day.</p>
      <p>nothing here is recorded or faked. the numbers are live. open the browser console to watch it train.</p>`;

  /* the live numbers, with a small chart of the error on all it has seen */
  const chart = () => {
    const v = hist.filter(Number.isFinite);
    if (v.length < 2) return "";
    const W = 240, H = 32, top = Math.max(0.05, ...v), dx = W / (HIST - 1);
    const pts = hist.map((e, i) => `${(W - (hist.length - 1 - i) * dx).toFixed(1)},${(H - (Number.isFinite(e) ? e / top : 0) * H).toFixed(1)}`).join(" ");
    return `<svg class="spark" viewBox="0 0 ${W} ${H}" role="img" aria-label="the error on all it has seen, over the last two minutes"><line x1="0" y1="${H}" x2="${W}" y2="${H}"/><polyline points="${pts}"/></svg>the error on all it has seen, the last two minutes, on a scale from 0 to ${pct(top)}<br>`;
  };
  const live = (s) => `network: <b>${fmt(s.weights)}</b> weights, <b>${fmt(s.steps)}</b> training steps so far, loss <b>${Number.isFinite(s.loss) ? s.loss.toPrecision(2) : "n/a"}</b><br>`
    + `memory: <b>${fmt(s.size)}</b> of <b>${fmt(s.cap)}</b> tokens${s.policy === "permanent" ? `, <b>${fmt(s.kept)}</b> of them important, so they stay` : ", the oldest goes first"}<br>`
    + `error: <b>${pct(s.errMem)}</b> where it remembers, <b>${pct(s.errPast)}</b> on all it has seen, <b>${pct(s.errAll)}</b> on the whole world<br>`
    + chart()
    + `home page: <b>${fmt(X.pageTokens)}</b> tokens of text${Number.isFinite(s.busy) ? `<br>cost: about <b>${pct(s.busy)}</b> of one processor core, off the page's main thread` : ""}`;

  const R7 = (window.R7 = {
    policy: "permanent", // when the memory is full: "permanent" (the oldest goes, but the important ones stay) or "oldest"
    setPolicy(p) { R7.policy = p; },
    page(o) {
      X.page({ ...o, story: story(o), live });
      R7.run(o.design);
      const rule = [...document.querySelectorAll("#rule button")];
      for (const b of rule) b.onclick = () => {
        R7.setPolicy(b.dataset.policy);
        for (const c of rule) c.setAttribute("aria-pressed", String(c === b));
      };
    },
    run(design) {
      const map = $("bg"), fg = $("fg"), label = $("label");
      if (!map.transferControlToOffscreen || !window.DecompressionStream) {
        console.warn("[background] this browser has no OffscreenCanvas or DecompressionStream, so the page stays plain");
        label.textContent = "the live background needs a newer browser";
        return;
      }
      const size = () => { const r = map.getBoundingClientRect(); return { w: r.width, h: r.height, dpr: Math.min(2, devicePixelRatio || 1) }; };
      const worker = new Worker(new URL(`r7-worker.js?v=${V}`, BASE));
      const a = map.transferControlToOffscreen(), b = fg.transferControlToOffscreen();
      let s0 = size(), key = `${Math.round(s0.w)}x${Math.round(s0.h)}x${s0.dpr}`, stats = null, timer = 0;
      worker.postMessage({ type: "init", design, v: V, map: a, fg: b, ...s0, theme: R.dark() ? "dark" : "light", cap: X.budget, policy: R7.policy, reduced: K.reduced }, [a, b]);
      const fail = (msg) => { console.error("[background]", msg); label.textContent = "the background stopped with an error, see the console"; };
      worker.onerror = (e) => fail(e.message);
      worker.onmessage = (e) => {
        const m = e.data;
        if (m.type === "ready") {
          $("spec").textContent = m.spec;
          if (m.credit) $("credit").textContent = `data: ${m.credit}`;
        } else if (m.type === "stats") {
          stats = R7.last = m; // R7.last: the latest numbers, for checking from the console
          hist.push(m.maps ? m.errPast : NaN);
          if (hist.length > HIST) hist.shift();
          label.textContent = m.maps ? m.status : `${m.status} · the network is warming up`;
        } else if (m.type === "error") fail(m.message);
      };
      X.live(() => stats);
      addEventListener("r6budget", () => worker.postMessage({ type: "cap", cap: X.budget }));
      addEventListener("r5theme", () => worker.postMessage({ type: "theme", theme: R.dark() ? "dark" : "light" }));
      addEventListener("r6truth", () => worker.postMessage({ type: "truth", on: X.truth }));
      R7.setPolicy = (p) => { R7.policy = p; worker.postMessage({ type: "policy", policy: p }); };
      addEventListener("resize", () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          const s = size(), k = `${Math.round(s.w)}x${Math.round(s.h)}x${s.dpr}`;
          if (k !== key) { key = k; worker.postMessage({ type: "size", ...s }); }
        }, 150);
      });
      document.addEventListener("visibilitychange", () => worker.postMessage({ type: document.hidden ? "pause" : "resume" }));
    },
  });
})();
