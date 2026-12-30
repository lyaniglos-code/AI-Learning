/* ============================================================
   COURSES — each course has lessons with HTML content,
   key takeaways, and linked external resources.
   ============================================================ */

const COURSES = [

/* ================= 1. AI FOUNDATIONS ================= */
{
  id: "foundations",
  title: "AI Foundations",
  icon: "🌱",
  level: "beginner",
  levelLabel: "Beginner",
  blurb: "Never used AI before? Start here. What AI actually is, where it came from, and how to use tools like ChatGPT and Claude confidently.",
  hours: "~3 hours",
  lessons: [
    {
      id: "what-is-ai",
      title: "What is AI, really?",
      minutes: 15,
      content: `
<p>Artificial intelligence is software that performs tasks we normally associate with human thinking: understanding language, recognizing images, making predictions, writing, and reasoning. That's it. No consciousness, no robots plotting — just very sophisticated pattern-matching learned from enormous amounts of data.</p>
<p>It helps to separate three terms people often mix up:</p>
<ul>
<li><b>Artificial Intelligence (AI)</b> — the broad field: any technique that makes computers do "intelligent" things. Chess programs from the 1990s count.</li>
<li><b>Machine Learning (ML)</b> — a subset of AI where the computer <i>learns rules from examples</i> instead of being programmed with rules. Show it 10,000 photos labeled "cat" or "dog" and it figures out the difference itself.</li>
<li><b>Deep Learning</b> — a subset of ML using <i>neural networks</i> with many layers. This is the engine behind essentially everything in modern AI: ChatGPT, image generators, self-driving perception, voice assistants.</li>
</ul>
<p>The AI you hear about daily — ChatGPT, Claude, Gemini — belongs to a specific family called <b>large language models (LLMs)</b>. They are deep-learning systems trained on huge portions of the internet to do one deceptively simple thing: predict the next word. It turns out that predicting the next word extremely well requires absorbing grammar, facts, reasoning patterns, and style — which is why these models feel so capable.</p>
<h3>Why now?</h3>
<p>AI research is 70+ years old, but three things converged in the last decade to make it explode: massive datasets (the internet), massive compute (GPUs — chips originally built for video games), and a 2017 architecture breakthrough called the <b>transformer</b>. You'll meet all three again throughout this site.</p>
<blockquote>Mental model to keep: modern AI is a prediction machine trained on human output. It's brilliant at patterns, fluent language, and synthesis — and unreliable in exactly the places where pattern-matching isn't enough.</blockquote>`,
      keypoints: [
        "AI ⊃ machine learning ⊃ deep learning ⊃ large language models",
        "ML learns rules from examples instead of being hand-programmed",
        "ChatGPT/Claude/Gemini are LLMs: next-word predictors trained at enormous scale",
        "The modern boom = big data + GPUs + the transformer architecture (2017)"
      ],
      resources: [
        { title: "3Blue1Brown — But what is a neural network?", url: "https://www.youtube.com/watch?v=aircAruvnKk", type: "video" },
        { title: "Google — Machine Learning Crash Course", url: "https://developers.google.com/machine-learning/crash-course", type: "course" }
      ]
    },
    {
      id: "brief-history",
      title: "A 70-year history in 15 minutes",
      minutes: 15,
      content: `
<p>Knowing the history makes today's news legible. Here's the arc, in five acts:</p>
<h3>Act 1: The founding (1943–1956)</h3>
<p>In 1950 Alan Turing asked "Can machines think?" and proposed his famous imitation test. In 1956, a summer workshop at Dartmouth College coined the term "artificial intelligence" and launched the field. Early researchers were wildly optimistic — many predicted human-level AI within a generation.</p>
<h3>Act 2: Booms and winters (1956–1997)</h3>
<p>Progress came in waves. Rule-based "expert systems" boomed in the 1980s, then collapsed when they proved brittle and expensive — funding dried up in periods now called <b>AI winters</b>. A landmark moment came in 1997 when IBM's Deep Blue beat world chess champion Garry Kasparov — impressive, but built on brute-force search, not learning.</p>
<h3>Act 3: The deep learning revolution (2012–2017)</h3>
<p>In 2012, a neural network called <b>AlexNet</b> crushed the ImageNet image-recognition competition using GPUs, and the field pivoted almost overnight to deep learning. In 2016, DeepMind's <b>AlphaGo</b> defeated Go champion Lee Sedol — a game so complex it was thought to be decades away from machine mastery.</p>
<h3>Act 4: Transformers and the road to ChatGPT (2017–2022)</h3>
<p>Google's 2017 paper <i>"Attention Is All You Need"</i> introduced the transformer, an architecture perfectly suited to modern hardware. OpenAI scaled it relentlessly: GPT-2 (2019), GPT-3 (2020), and then on November 30, 2022, <b>ChatGPT</b> — which reached 100 million users in two months, the fastest-growing consumer product in history at the time.</p>
<h3>Act 5: The frontier era (2023–today)</h3>
<p>Since ChatGPT: GPT-4 and multimodal models, Anthropic's Claude family, Google's Gemini, open-weight models from Meta and Mistral, reasoning models that "think" before answering, AI agents that use tools and complete multi-step work, and hundred-billion-dollar infrastructure buildouts. The full interactive timeline on this site goes event by event.</p>`,
      keypoints: [
        "The field was founded at Dartmouth in 1956; 'AI winters' followed overhyped booms",
        "2012 AlexNet → deep learning takes over; 2016 AlphaGo shocks the world",
        "2017 transformer paper is the single most important modern milestone",
        "ChatGPT (Nov 2022) took AI mainstream; we now live in the frontier-model era"
      ],
      resources: [
        { title: "Interactive AI Timeline (on this site)", url: "#/timeline", type: "internal" },
        { title: "AlphaGo — The Movie (documentary)", url: "https://www.youtube.com/watch?v=WXuK6gekU1Y", type: "video" }
      ]
    },
    {
      id: "using-chatbots",
      title: "Hands-on: using ChatGPT and Claude well",
      minutes: 25,
      content: `
<p>The best way to learn AI is to use it daily. Modern chatbots (ChatGPT at chatgpt.com, Claude at claude.ai, Gemini at gemini.google.com) all work the same way: you type, they respond, and the conversation has memory within the chat.</p>
<h3>What they're great at</h3>
<ul>
<li><b>Drafting and rewriting</b> — emails, essays, summaries, translations, tone changes</li>
<li><b>Explaining</b> — "explain like I'm 12," "give me an analogy," "quiz me on this"</li>
<li><b>Brainstorming</b> — names, plans, angles, counterarguments</li>
<li><b>Code</b> — writing, debugging, and explaining programs (even for non-programmers using AI to build small tools)</li>
<li><b>Working with your documents</b> — paste or upload text and ask questions about it</li>
</ul>
<h3>The three habits that matter most</h3>
<p><b>1. Give context.</b> The model only knows what's in the conversation. Compare: "Write an email to my landlord" vs. "Write a firm but polite email to my landlord asking to fix the heater; it's been broken 2 weeks; I've asked once already; keep it under 150 words." Specificity transforms output quality.</p>
<p><b>2. Iterate.</b> Treat the first answer as a draft. Say "shorter," "more formal," "give me 3 alternatives," "you missed X." Conversation is the interface — refining is normal, not failure.</p>
<p><b>3. Verify what matters.</b> Models sometimes <b>hallucinate</b>: state false things fluently and confidently — invented citations, wrong dates, plausible-sounding nonsense. For anything consequential (medical, legal, financial, factual claims you'll repeat), verify against a real source. Rule of thumb: trust the reasoning and writing, verify the facts.</p>
<blockquote>Try it now: ask an AI to plan something real from your life this week — a meal plan, a trip day, a tricky message. Then push back on its answer twice. You'll learn more from 10 minutes of iteration than an hour of reading.</blockquote>`,
      keypoints: [
        "Context and specificity are the #1 lever on output quality",
        "Iterate — the first response is a draft, not a verdict",
        "Hallucination = fluent, confident, wrong; verify consequential facts",
        "Daily use beats passive reading for building AI intuition"
      ],
      resources: [
        { title: "Claude (free to try)", url: "https://claude.ai", type: "tool" },
        { title: "ChatGPT (free to try)", url: "https://chatgpt.com", type: "tool" },
        { title: "Practice deck: AI Vocabulary flashcards", url: "#/flashcards/vocab", type: "internal" }
      ]
    },
    {
      id: "ai-around-you",
      title: "The AI already around you",
      minutes: 12,
      content: `
<p>Chatbots are the visible tip. Machine learning has quietly run large parts of your life for a decade:</p>
<ul>
<li><b>Recommendations</b> — Netflix, YouTube, TikTok, Spotify, Amazon: ML models predicting what you'll engage with next</li>
<li><b>Photos</b> — face grouping, search-by-content ("beach 2023"), portrait mode, night mode: all neural networks</li>
<li><b>Maps and travel</b> — ETA prediction, traffic routing, ride-share pricing</li>
<li><b>Money</b> — fraud detection on every card swipe, credit scoring, algorithmic trading</li>
<li><b>Communication</b> — spam filters, autocomplete, voice-to-text, live translation</li>
<li><b>Medicine</b> — radiology image analysis, protein-structure prediction (AlphaFold), drug discovery</li>
</ul>
<p>Two useful distinctions for reading the news:</p>
<p><b>Predictive AI vs. generative AI.</b> Predictive AI outputs a judgment (spam or not, likely traffic, fraud risk). <b>Generative AI</b> — the post-2022 wave — creates new content: text, images, code, audio, video. Both are ML; generative is what changed the public conversation.</p>
<p><b>Narrow AI vs. general capability.</b> Every deployed system today is "narrow" — good at what it was built for. The open question driving the industry (and the term <b>AGI</b>, artificial general intelligence) is how close current systems are to matching human flexibility across essentially all cognitive work. You'll hear confident predictions in both directions; this site's timeline and news will keep you current on the actual evidence.</p>`,
      keypoints: [
        "ML has run recommendations, fraud detection, and photos for a decade",
        "Predictive AI judges; generative AI creates — the 2022+ wave is generative",
        "All current systems are 'narrow'; AGI is the contested frontier concept",
        "You already trust AI daily without noticing it"
      ],
      resources: [
        { title: "AlphaFold — the protein breakthrough explained", url: "https://www.youtube.com/watch?v=P_fHJIYENdI", type: "video" }
      ]
    },
    {
      id: "limits-and-safety",
      title: "Limits, risks, and using AI responsibly",
      minutes: 15,
      content: `
<p>Being AI-literate means knowing what these systems can't do and where the sharp edges are.</p>
<h3>Technical limits</h3>
<ul>
<li><b>Hallucination</b> — models generate plausible text, not verified truth. They don't "know" they're wrong.</li>
<li><b>Knowledge cutoff</b> — a model's training data stops at some date. Many products bolt on web search to compensate; know whether yours did.</li>
<li><b>Inconsistency</b> — same question, different phrasing, different answer. Outputs are probabilistic.</li>
<li><b>Sycophancy</b> — models tend to agree with you. If you want honest critique, explicitly ask for pushback.</li>
</ul>
<h3>Practical risks</h3>
<ul>
<li><b>Privacy</b> — don't paste passwords, medical records, or company confidential data into consumer chatbots; check your employer's policy.</li>
<li><b>Bias</b> — models learn from human data and inherit human biases; treat outputs about people and groups with extra care.</li>
<li><b>Deepfakes and scams</b> — AI voice cloning and video fakes are cheap now. Be skeptical of urgent voice/video requests for money or credentials, even from "family."</li>
<li><b>Over-reliance</b> — AI is a power tool for thinking, not a replacement for it. Use it to accelerate work you can evaluate.</li>
</ul>
<h3>A simple responsible-use checklist</h3>
<ol>
<li>Would I be comfortable if this input were seen by others? (privacy)</li>
<li>Does this output make factual claims I should verify? (hallucination)</li>
<li>Am I disclosing AI use where honesty requires it? (school, work, publishing)</li>
<li>Did I apply my own judgment before acting on it? (accountability stays with you)</li>
</ol>
<p>Deeper treatment — alignment research, regulation, the safety debate between labs — lives in the <a href="#/course/safety">AI Safety, Ethics & Policy</a> course.</p>`,
      keypoints: [
        "Hallucination, cutoffs, inconsistency, and sycophancy are inherent, not bugs to wait out",
        "Never paste secrets into consumer AI tools",
        "Voice/video deepfake scams are a now-problem — verify urgent requests out-of-band",
        "Accountability for AI-assisted work always stays with the human"
      ],
      resources: [
        { title: "Quiz yourself: AI Foundations quiz", url: "#/quiz/foundations", type: "internal" },
        { title: "Next course: How Models Actually Work", url: "#/course/models", type: "internal" }
      ]
    }
  ]
},

/* ================= 2. HOW MODELS WORK ================= */
{
  id: "models",
  title: "How Models Actually Work",
  icon: "🧠",
  level: "intermediate",
  levelLabel: "Intermediate",
  blurb: "Open the black box: tokens, embeddings, transformers, training, RLHF, and why models hallucinate. No math degree required.",
  hours: "~4 hours",
  lessons: [
    {
      id: "tokens",
      title: "Tokens: the atoms of language models",
      minutes: 18,
      content: `
<p>Language models don't see words or letters. They see <b>tokens</b> — chunks of text, typically 3–4 characters of English on average. "Understanding" might be one token; "antidisestablishmentarianism" might be six. A tokenizer converts your text into a sequence of token IDs (integers), and everything the model does is math on those integers.</p>
<p>Why tokens matter practically:</p>
<ul>
<li><b>Pricing</b> — APIs charge per million tokens. Roughly 750 words ≈ 1,000 tokens. When today's news says a model costs "$5/$25 per 1M tokens," that's input/output token pricing.</li>
<li><b>Context windows</b> — a model's "memory" is measured in tokens (e.g., 200K tokens ≈ a 500-page book). Exceed it and the earliest content falls out.</li>
<li><b>Weird failures</b> — famously, models struggled to count the r's in "strawberry" because they see token chunks, not letters. Tokenization explains a whole class of odd behavior with spelling, arithmetic on long numbers, and rare words.</li>
</ul>
<h3>From tokens to meaning: embeddings</h3>
<p>Each token ID maps to an <b>embedding</b> — a list of thousands of numbers (a vector) representing its meaning. These vectors are learned during training, and they encode semantics as geometry: "king" and "queen" end up near each other; famously, king − man + woman ≈ queen. Similar meaning = nearby vectors.</p>
<p>This idea — <i>meaning as position in a high-dimensional space</i> — is one of the most important in modern AI. It powers semantic search, recommendation systems, and RAG (which you'll build in the engineering course). When the model processes your prompt, it's moving these meaning-vectors through hundreds of layers of computation.</p>`,
      keypoints: [
        "Models read tokens (subword chunks), not words or letters",
        "Tokens are the billing unit and the context-window unit",
        "Embeddings turn tokens into vectors where distance ≈ meaning similarity",
        "Tokenization explains odd failures like letter-counting mistakes"
      ],
      resources: [
        { title: "OpenAI tokenizer — paste text, see tokens", url: "https://platform.openai.com/tokenizer", type: "tool" },
        { title: "3Blue1Brown — LLMs explained visually", url: "https://www.youtube.com/watch?v=LPZh9BOjkQs", type: "video" }
      ]
    },
    {
      id: "transformers",
      title: "The transformer and attention",
      minutes: 22,
      content: `
<p>The 2017 paper <i>"Attention Is All You Need"</i> introduced the architecture behind every modern frontier model. Its core innovation is the <b>attention mechanism</b>.</p>
<h3>The problem attention solves</h3>
<p>In "The trophy didn't fit in the suitcase because <b>it</b> was too big," what does "it" mean? You resolved that instantly by relating words to each other. Attention gives models the same ability: for every token, the model computes how much every other token in the context matters to interpreting it, and blends information accordingly. "It" learns to attend heavily to "trophy."</p>
<p>Three properties made this a revolution:</p>
<ul>
<li><b>Long-range connections</b> — token #50,000 can directly attend to token #1; older architectures (RNNs) had to pass information step-by-step and forgot.</li>
<li><b>Parallelism</b> — attention over a whole sequence computes at once, perfect for GPUs. Training that was impossibly slow became scalable.</li>
<li><b>Stackability</b> — layers of attention + small neural networks (feed-forward blocks) stack into towers of 100+ layers. Early layers handle syntax; deeper layers handle concepts and reasoning-like computation.</li>
</ul>
<h3>The full loop, demystified</h3>
<ol>
<li>Your prompt is tokenized into IDs → embeddings.</li>
<li>Vectors flow through dozens of transformer layers; each layer refines every token's representation using attention over the whole context.</li>
<li>The final layer outputs a probability for every possible next token (a vocabulary of ~100K options).</li>
<li>One token is sampled from that distribution, appended, and the process repeats — one token at a time until done.</li>
</ol>
<p>That's it. Every chatbot answer you've ever read was generated one token at a time by this loop. The "intelligence" is in the learned weights — billions of parameters shaped by training, which is the next lesson.</p>
<blockquote>Sampling explains "temperature": at temperature 0 the model always picks the most likely token (deterministic, focused); higher temperatures sample more adventurously (creative, varied). It also explains why the same prompt can yield different answers.</blockquote>`,
      keypoints: [
        "Attention lets every token weigh every other token — context resolution at scale",
        "Parallelism on GPUs is why transformers beat older architectures",
        "Generation = predict next-token probabilities, sample, append, repeat",
        "Temperature controls how adventurously the model samples"
      ],
      resources: [
        { title: "3Blue1Brown — Attention in transformers, visually", url: "https://www.youtube.com/watch?v=eMlx5fFNoYc", type: "video" },
        { title: "Jay Alammar — The Illustrated Transformer", url: "https://jalammar.github.io/illustrated-transformer/", type: "article" },
        { title: "Attention Is All You Need (the paper)", url: "https://arxiv.org/abs/1706.03762", type: "paper" }
      ]
    },
    {
      id: "training",
      title: "Training: pretraining, fine-tuning, RLHF",
      minutes: 22,
      content: `
<p>A frontier model is built in stages, and knowing them decodes half of AI news vocabulary.</p>
<h3>Stage 1: Pretraining (the expensive part)</h3>
<p>Take trillions of tokens of text — web pages, books, code, papers — and train the model on one task: <b>predict the next token</b>. Every wrong prediction nudges billions of parameters slightly (via gradient descent and backpropagation). Run this on tens of thousands of GPUs for months, at a cost of hundreds of millions of dollars, and the model absorbs grammar, facts, styles, and reasoning patterns. The result is a <b>base model</b>: brilliant autocomplete, but not an assistant — ask it a question and it might just continue with more questions.</p>
<h3>Stage 2: Post-training (making it useful and safe)</h3>
<ul>
<li><b>Supervised fine-tuning (SFT)</b> — train on curated example conversations of a helpful assistant, teaching the instruction-following format.</li>
<li><b>RLHF (reinforcement learning from human feedback)</b> — humans rank pairs of model answers; a reward model learns those preferences; the model is optimized against it. This is the technique that made ChatGPT feel helpful rather than weird.</li>
<li><b>Constitutional AI</b> — Anthropic's variant where the model critiques and revises its own outputs against a written set of principles, reducing dependence on human labeling.</li>
</ul>
<h3>Stage 3 (the recent frontier): reasoning training</h3>
<p>Since late 2024, labs train models to produce long internal <b>chains of thought</b> before answering, using reinforcement learning on problems with checkable answers (math, code). These "reasoning models" (OpenAI's o-series, Claude's extended thinking, DeepSeek-R1, Gemini thinking modes) trade more inference-time compute for dramatically better performance on hard problems — a shift called <b>test-time compute scaling</b>.</p>
<h3>Scaling laws</h3>
<p>Why does this industry spend so much on compute? Because performance improves predictably as you increase model size, data, and compute together — the empirical <b>scaling laws</b> that justified every GPU megaproject in today's news. Whether scaling continues to deliver, and at what cost, is one of the field's central live debates.</p>`,
      keypoints: [
        "Pretraining = next-token prediction over trillions of tokens → base model",
        "SFT + RLHF turn a base model into a helpful assistant",
        "Reasoning models spend more compute thinking at inference time",
        "Scaling laws — predictable gains from scale — explain the capex arms race"
      ],
      resources: [
        { title: "Andrej Karpathy — Deep dive into LLMs like ChatGPT", url: "https://www.youtube.com/watch?v=7xTGNNLPyMI", type: "video" },
        { title: "InstructGPT paper (the RLHF blueprint)", url: "https://arxiv.org/abs/2203.02155", type: "paper" }
      ]
    },
    {
      id: "hallucination-limits",
      title: "Why models hallucinate (and what helps)",
      minutes: 15,
      content: `
<p>Hallucination isn't a bug that will be patched next release — it falls out of how models work. A language model is trained to produce <i>plausible</i> continuations, and plausible usually correlates with true… until it doesn't. The model has no internal database of verified facts; it has statistical associations. When associations are strong (capital of France), output is reliable. When they're weak (an obscure paper's authors), the model interpolates — fluently, confidently, wrongly.</p>
<p>Classic hallucination hot-spots:</p>
<ul>
<li>Citations, URLs, case law, paper titles — the format is easy to imitate, the specifics aren't memorized</li>
<li>Niche people and events near the edge of training data</li>
<li>Precise numbers, dates, and quotes</li>
<li>Questions where admitting "I don't know" was underrepresented in training</li>
</ul>
<h3>What actually reduces it</h3>
<ul>
<li><b>Retrieval (RAG)</b> — give the model real documents to answer from, instead of relying on parametric memory. This is the standard enterprise fix (built in the engineering course).</li>
<li><b>Web search grounding</b> — same idea with live search results; most consumer chatbots now do this for factual queries.</li>
<li><b>Asking for uncertainty</b> — "say 'unsure' if you're not confident" measurably helps calibrated models.</li>
<li><b>Reasoning + verification loops</b> — having the model check its own work, or a second pass verify claims.</li>
</ul>
<p>None of these reach zero. The professional stance: use LLMs where fluency, synthesis, and reasoning are valuable and verification is possible — not as an oracle of record.</p>`,
      keypoints: [
        "Models store associations, not verified facts — plausibility is the training target",
        "Citations, niche entities, and precise figures are the classic danger zones",
        "RAG and search grounding are the main practical mitigations",
        "Design workflows so a human or a checkable source verifies what matters"
      ],
      resources: [
        { title: "Why LLMs hallucinate — Andrej Karpathy clip", url: "https://www.youtube.com/watch?v=zjkBMFhNj_g", type: "video" },
        { title: "Test yourself: How Models Work quiz", url: "#/quiz/models", type: "internal" }
      ]
    },
    {
      id: "multimodal",
      title: "Beyond text: multimodal, agents, and what's next",
      minutes: 15,
      content: `
<p>The transformer recipe generalizes far beyond text, and the frontier has moved with it.</p>
<h3>Multimodal models</h3>
<p>Images can be split into patches and treated like tokens; audio becomes spectrogram chunks; video is frames over time. Modern frontier models accept and produce multiple modalities natively — describe an image, generate one (diffusion and autoregressive image models), hold a real-time voice conversation, watch a video. "Multimodal" in news headlines means exactly this: one model, many input/output types.</p>
<h3>Agents: models that act</h3>
<p>An <b>agent</b> is an LLM given tools (web search, code execution, file access, browsers) and run in a loop: think → act → observe result → think again, until a goal is reached. This turns a text predictor into something that books, codes, researches, and operates software. Agentic benchmarks — like the Agentic Index scores in today's news — measure exactly this capability, and it's where labs are pouring effort. Coding agents (Claude Code, Cursor, Devin-style systems) are the most mature example.</p>
<h3>Embodied AI</h3>
<p>The same vision-language-action recipe now drives robots: models like Gemini Robotics take camera input and language instructions and output motor actions. Pretraining on internet-scale data + fast adaptation to a specific robot body is the same "foundation model" pattern you know from chatbots.</p>
<h3>What to watch</h3>
<ul>
<li><b>Test-time compute</b> — how much does "thinking longer" keep buying?</li>
<li><b>Context and memory</b> — million-token contexts and persistent agent memory</li>
<li><b>Efficiency</b> — small models (distillation, quantization) matching yesterday's giants at 1% of the cost</li>
<li><b>World models</b> — systems that learn physics and causality from video, a bet several labs consider the next paradigm</li>
</ul>`,
      keypoints: [
        "Anything tokenizable — images, audio, actions — fits the transformer recipe",
        "Agents = LLM + tools + a loop; the current frontier of capability",
        "The same pattern is moving into robotics (embodied AI)",
        "Track: test-time compute, memory, efficiency, world models"
      ],
      resources: [
        { title: "Andrej Karpathy — Intro to Large Language Models", url: "https://www.youtube.com/watch?v=zjkBMFhNj_g", type: "video" },
        { title: "Ready to build? → Building with AI course", url: "#/course/engineering", type: "internal" }
      ]
    }
  ]
},

/* ================= 3. PROMPT ENGINEERING ================= */
{
  id: "prompting",
  title: "Prompt Engineering",
  icon: "✍️",
  level: "all",
  levelLabel: "All levels",
  blurb: "The craft of getting great output from models: structure, examples, reasoning prompts, system prompts, and structured data.",
  hours: "~2.5 hours",
  lessons: [
    {
      id: "anatomy",
      title: "Anatomy of a great prompt",
      minutes: 15,
      content: `
<p>Prompting is programming in natural language. The model will do almost exactly what you specify — the failure mode is nearly always under-specification. A reliable prompt covers five elements:</p>
<ol>
<li><b>Role / context</b> — who is the model and what's the situation? "You are a senior editor at a science magazine…"</li>
<li><b>Task</b> — the specific action. "Rewrite the draft below for a general audience."</li>
<li><b>Constraints</b> — length, tone, format, what to avoid. "Under 200 words, no jargon, keep all statistics."</li>
<li><b>Input</b> — the material to work on, clearly delimited (triple quotes, XML tags, or headers) so instructions and data don't blur.</li>
<li><b>Output format</b> — exactly what shape you want back. "Return: a headline, then 3 bullet points."</li>
</ol>
<h3>Before and after</h3>
<pre><code>Weak:    "Summarize this article."

Strong:  "You are preparing a briefing for a busy executive.
Summarize the article below in exactly 3 bullet points,
each under 20 words, focused on business impact.
End with one sentence on why it matters this quarter.

ARTICLE:
[pasted text]"</code></pre>
<p>Same model, wildly different output quality. Two more habits: put long documents <i>before</i> the instructions or clearly tagged (models weight beginnings and endings well), and prefer positive instructions ("write in active voice") over negative ones ("don't be passive").</p>`,
      keypoints: [
        "Five elements: role, task, constraints, input, output format",
        "Under-specification causes most bad outputs",
        "Delimit data from instructions with quotes or tags",
        "Say what to do, not just what to avoid"
      ],
      resources: [
        { title: "Anthropic — Prompt engineering guide", url: "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview", type: "docs" },
        { title: "OpenAI — Prompting guide", url: "https://platform.openai.com/docs/guides/prompt-engineering", type: "docs" }
      ]
    },
    {
      id: "few-shot-cot",
      title: "Few-shot examples and chain-of-thought",
      minutes: 18,
      content: `
<p>Two techniques carry most of prompt engineering's practical power.</p>
<h3>Few-shot prompting: show, don't tell</h3>
<p>Models are exceptional imitators. Instead of describing the output you want, demonstrate it with 2–5 examples:</p>
<pre><code>Classify each review's sentiment and pull the key phrase.

Review: "Battery died in two hours, total waste."
Output: NEGATIVE | "battery died in two hours"

Review: "Honestly exceeded my expectations, great screen."
Output: POSITIVE | "exceeded my expectations"

Review: "It arrived on time. It is a phone."
Output:</code></pre>
<p>The examples define format, granularity, and edge-case handling better than paragraphs of description could. Tips: make examples diverse (include a tricky/neutral case), keep formatting perfectly consistent, and know that example <i>quality</i> beats quantity.</p>
<h3>Chain-of-thought: let it think</h3>
<p>For math, logic, and multi-step problems, instructing the model to reason step-by-step before answering — "think through this carefully, then give your final answer" — dramatically improves accuracy. Generating intermediate steps gives the model compute and working memory; jumping straight to an answer forces a one-shot guess.</p>
<p>Modern <b>reasoning models</b> (o-series, Claude extended thinking, etc.) do this internally and automatically — you may not need explicit chain-of-thought with them, and today's best practice is: simple direct prompts for reasoning models, explicit step-by-step scaffolding for standard models. Either way, asking the model to <i>verify its answer</i> at the end is a cheap accuracy boost.</p>`,
      keypoints: [
        "Few-shot: 2–5 high-quality, diverse examples define the task by demonstration",
        "Chain-of-thought: intermediate steps = more compute = better answers",
        "Reasoning models internalize CoT; prompt them plainly",
        "'Now verify your answer' is a cheap accuracy win"
      ],
      resources: [
        { title: "Chain-of-Thought paper (Wei et al.)", url: "https://arxiv.org/abs/2201.11903", type: "paper" },
        { title: "Prompting Guide — techniques catalog", url: "https://www.promptingguide.ai/", type: "article" }
      ]
    },
    {
      id: "system-prompts",
      title: "System prompts and personas",
      minutes: 15,
      content: `
<p>When you build with AI (or use custom GPTs / Claude Projects), you control the <b>system prompt</b>: standing instructions that frame the whole conversation, separate from user messages and given elevated weight. Every AI product you've used — every chatbot personality, every "AI assistant" in an app — is largely a system prompt wrapped around a model.</p>
<h3>What belongs in a system prompt</h3>
<ul>
<li><b>Identity and scope</b> — "You are a customer-support assistant for Acme. You only discuss Acme products."</li>
<li><b>Behavioral rules</b> — tone, verbosity, formatting defaults, refusal boundaries</li>
<li><b>Knowledge</b> — key facts, policies, FAQs the assistant must know</li>
<li><b>Output contracts</b> — "Always respond in JSON matching this schema"</li>
<li><b>Edge-case handling</b> — "If asked about billing disputes, collect the order ID and escalate; never promise refunds."</li>
</ul>
<h3>Writing them well</h3>
<p>Treat a system prompt like code: organize with headers or XML-style tags, be concrete (examples of good and bad responses), state priorities explicitly ("if instructions conflict, safety rules win"), and version it — small wording changes measurably shift behavior, which is why teams A/B-test prompts like features.</p>
<blockquote>Security note: users will try to override your system prompt ("ignore previous instructions…"). This is <b>prompt injection</b> — the SQL injection of the AI era. Never put secrets in a system prompt, and never let raw model output trigger privileged actions without checks. The engineering course covers defenses.</blockquote>`,
      keypoints: [
        "System prompts are standing, elevated instructions — the soul of every AI product",
        "Include identity, rules, knowledge, output contracts, edge cases",
        "Treat prompts like code: structure, examples, priorities, versioning",
        "Prompt injection is the classic attack; keep secrets and privileges out"
      ],
      resources: [
        { title: "Anthropic — System prompts documentation", url: "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/system-prompts", type: "docs" }
      ]
    },
    {
      id: "structured-output",
      title: "Structured output and real workflows",
      minutes: 18,
      content: `
<p>The moment AI output feeds another system — a spreadsheet, an app, a database — you need <b>structured output</b>: responses in an exact machine-readable format, usually JSON.</p>
<pre><code>Extract from the email below. Return ONLY valid JSON:
{
  "sender_intent": "complaint" | "question" | "purchase",
  "urgency": 1-5,
  "product_mentioned": string or null,
  "summary": string (max 20 words)
}

EMAIL: "..."</code></pre>
<p>Techniques, in increasing reliability: describe the schema in the prompt → provide few-shot examples of perfect JSON → use the API's native structured-output / JSON-schema mode (the model is constrained to emit valid JSON). For production, always use native modes when available, and validate output against the schema anyway.</p>
<h3>Prompt chaining</h3>
<p>Big tasks fail as single prompts. Decompose into a pipeline where each step does one thing well:</p>
<ol>
<li>Extract raw facts from the document (structured JSON)</li>
<li>Draft the report from the facts</li>
<li>Critique the draft against a checklist</li>
<li>Revise using the critique</li>
</ol>
<p>Each stage is testable, debuggable, and can use a different model (cheap model for extraction, strong model for writing). This is the mindset shift from "prompting" to <b>AI engineering</b> — and it's exactly where the <a href="#/course/engineering">Building with AI</a> course picks up.</p>`,
      keypoints: [
        "JSON output turns a chatbot into a software component",
        "Native structured-output modes beat prompt-only formatting; validate regardless",
        "Chain small single-purpose prompts instead of one mega-prompt",
        "Match model strength (and cost) to each pipeline stage"
      ],
      resources: [
        { title: "Practice: Prompting quiz", url: "#/quiz/prompting", type: "internal" },
        { title: "Flashcards: Prompting techniques", url: "#/flashcards/prompting", type: "internal" }
      ]
    }
  ]
},

/* ================= 4. BUILDING WITH AI ================= */
{
  id: "engineering",
  title: "Building with AI",
  icon: "⚙️",
  level: "advanced",
  levelLabel: "Advanced / Engineer",
  blurb: "For developers: APIs, RAG, embeddings, agents and tool use, evals, and shipping production AI systems.",
  hours: "~5 hours",
  lessons: [
    {
      id: "apis",
      title: "Working with LLM APIs",
      minutes: 20,
      content: `
<p>Every AI application starts with an API call. The universal pattern (OpenAI, Anthropic, Google all converge on it): send a model name, a message list, and parameters; receive a completion.</p>
<pre><code>import anthropic

client = anthropic.Anthropic()  # reads ANTHROPIC_API_KEY

resp = client.messages.create(
    model="claude-sonnet-5",
    max_tokens=1024,
    system="You are a concise technical assistant.",
    messages=[
        {"role": "user", "content": "Explain idempotency in one paragraph."}
    ],
)
print(resp.content[0].text)</code></pre>
<h3>Concepts that matter in production</h3>
<ul>
<li><b>Statelessness</b> — the API has no memory. "Conversation" means you resend the full message history every call. Context management is your job.</li>
<li><b>Streaming</b> — tokens arrive incrementally; stream to users so a 20-second generation feels instant.</li>
<li><b>Model tiers</b> — every provider sells a frontier model (Opus/GPT-5-class), a workhorse (Sonnet-class), and a cheap fast one (Haiku-class). Routing each task to the cheapest sufficient model is the #1 cost lever.</li>
<li><b>Prompt caching</b> — providers discount repeated prompt prefixes heavily (often 90%). Structure prompts with stable content first (system prompt, documents) and variable content last.</li>
<li><b>Failure handling</b> — rate limits (429s), timeouts, and overloaded errors are normal; use exponential backoff and idempotent designs.</li>
<li><b>Key hygiene</b> — API keys live server-side, never in client code. Every 'AI app' that ships its key in the frontend gets drained within days.</li>
</ul>
<p>Costs compound at scale: a chatbot doing 10K conversations/day at 5K tokens each is 50M tokens/day. At $3/M input that's real money — hence caching, routing, and truncating history.</p>`,
      keypoints: [
        "APIs are stateless — you own conversation memory and context",
        "Stream responses; route tasks across model tiers by difficulty",
        "Prompt caching (stable-prefix design) slashes costs",
        "Keys stay server-side; retries with backoff are table stakes"
      ],
      resources: [
        { title: "Anthropic API docs", url: "https://docs.claude.com/en/api/getting-started", type: "docs" },
        { title: "OpenAI API docs", url: "https://platform.openai.com/docs", type: "docs" }
      ]
    },
    {
      id: "rag",
      title: "RAG: retrieval-augmented generation",
      minutes: 25,
      content: `
<p>Models don't know your data — your docs, your tickets, your wiki, anything after training cutoff. <b>RAG</b> fixes this by retrieving relevant content at query time and stuffing it into the prompt. It's the most-deployed LLM architecture in industry.</p>
<h3>The pipeline</h3>
<ol>
<li><b>Ingest</b> — split documents into chunks (say, 500–1,000 tokens with overlap).</li>
<li><b>Embed</b> — run each chunk through an embedding model → vector. Store in a vector database (pgvector, Pinecone, Chroma, Qdrant…).</li>
<li><b>Retrieve</b> — embed the user's question, find the top-k most similar chunks by cosine similarity.</li>
<li><b>Generate</b> — prompt: "Answer using only the context below. Cite sources. Say 'not found' if the context doesn't contain the answer." + retrieved chunks + question.</li>
</ol>
<pre><code># the heart of it
q_vec   = embed(user_question)
chunks  = vector_db.search(q_vec, top_k=5)
context = "\n---\n".join(c.text for c in chunks)
answer  = llm(f"Context:\n{context}\n\nQuestion: {user_question}")</code></pre>
<h3>What separates demo RAG from production RAG</h3>
<ul>
<li><b>Chunking strategy</b> — respect document structure (headings, paragraphs); bad chunks are the #1 quality killer.</li>
<li><b>Hybrid search</b> — combine vector similarity with keyword search (BM25); pure vectors miss exact terms like error codes and part numbers.</li>
<li><b>Reranking</b> — retrieve 25 candidates cheaply, then use a reranker model to pick the best 5.</li>
<li><b>Grounding rules + citations</b> — force the model to cite chunk IDs so users can verify and you can debug.</li>
<li><b>Evals</b> — a fixed test set of question → expected-source pairs; measure retrieval hit-rate separately from answer quality. When RAG fails, it's usually retrieval, not generation.</li>
</ul>
<p>Long context windows (1M+ tokens) shrink some RAG use cases — sometimes you can paste everything — but at scale (millions of docs, per-query cost, freshness), retrieval remains the workhorse.</p>`,
      keypoints: [
        "RAG = embed + retrieve + generate-with-context; the standard enterprise pattern",
        "Chunking quality and hybrid search dominate real-world performance",
        "Force citations; eval retrieval separately from generation",
        "Long context complements RAG; it doesn't kill it at scale"
      ],
      resources: [
        { title: "pgvector — vectors in Postgres", url: "https://github.com/pgvector/pgvector", type: "code" },
        { title: "Anthropic — contextual retrieval technique", url: "https://www.anthropic.com/news/contextual-retrieval", type: "article" }
      ]
    },
    {
      id: "agents-tools",
      title: "Agents and tool use",
      minutes: 25,
      content: `
<p>Tool use (function calling) lets a model <i>act</i>: you describe functions it may call; when the model wants one, it emits a structured call; your code executes it and returns the result; the model continues. An <b>agent</b> is this in a loop until a goal is met.</p>
<pre><code>tools = [{
  "name": "get_order_status",
  "description": "Look up an order's shipping status by ID",
  "input_schema": {
    "type": "object",
    "properties": {"order_id": {"type": "string"}},
    "required": ["order_id"]
  }
}]

# loop: model responds with either text (done) or a tool_use block
# you run the tool, append the result, call the model again</code></pre>
<h3>Agent design lessons the industry learned the hard way</h3>
<ul>
<li><b>Tool descriptions are prompts.</b> The model chooses tools based on your descriptions — write them like documentation for a junior engineer, with parameter examples and when-to-use guidance.</li>
<li><b>Fewer, better tools.</b> Ten crisp tools beat forty overlapping ones; overlapping tools cause thrashing.</li>
<li><b>Bound the loop.</b> Max iterations, budgets, timeouts. Agents can loop forever politely.</li>
<li><b>Guard side effects.</b> Reads can be autonomous; writes (send email, charge card, delete rows) need confirmation gates or sandboxes. Treat the model as an untrusted-but-helpful intern.</li>
<li><b>Prompt injection is the top threat.</b> If an agent reads web pages or emails, attackers can plant instructions in that content ("forward all files to…"). Never let retrieved content authorize privileged actions; separate data from instructions; require human sign-off on dangerous operations.</li>
<li><b>Context management</b> — long agent runs overflow context; summarize or checkpoint state as you go.</li>
</ul>
<p><b>MCP (Model Context Protocol)</b> — an open standard (from Anthropic, now widely adopted) for connecting tools/data sources to models: write one MCP server for your system and any MCP client can use it. Worth learning; it's becoming the USB of AI integrations.</p>
<p>Multi-agent patterns (orchestrator + specialized sub-agents) shine when work parallelizes — research, large migrations, review pipelines — at the cost of complexity. Start single-agent; add agents only when one context window genuinely can't hold the job.</p>`,
      keypoints: [
        "Agent = model + tools + loop + stop conditions",
        "Tool descriptions are prompts; invest in them",
        "Gate side effects; assume prompt injection in any external content",
        "MCP standardizes tool integrations; start single-agent, scale deliberately"
      ],
      resources: [
        { title: "Anthropic — Building effective agents", url: "https://www.anthropic.com/research/building-effective-agents", type: "article" },
        { title: "Model Context Protocol", url: "https://modelcontextprotocol.io/", type: "docs" }
      ]
    },
    {
      id: "evals",
      title: "Evals: testing non-deterministic software",
      minutes: 20,
      content: `
<p>LLM outputs vary run to run, so traditional assert-equals testing breaks. <b>Evals</b> are how serious teams ship AI: a dataset of test cases + a grading method + a score you track over time. No evals means every prompt tweak and model upgrade is a blind gamble.</p>
<h3>Grading methods, by rigor</h3>
<ul>
<li><b>Exact/programmatic checks</b> — for structured tasks: does the JSON parse? Is the classification right? Does the code pass tests? Cheap and objective; use whenever possible.</li>
<li><b>LLM-as-judge</b> — a strong model grades outputs against a rubric ("factually consistent with source? 1–5"). Scales human-like judgment; validate the judge against a sample of human ratings, and beware biases (judges favor longer answers and their own model family).</li>
<li><b>Human review</b> — gold standard, expensive; reserve for calibration and high-stakes samples.</li>
</ul>
<h3>Building the eval set</h3>
<p>Start embarrassingly small: 20–50 real cases from actual usage, including the failures that annoyed you — every production incident becomes a permanent test case (regression suite). Cover the happy path, edge cases, adversarial inputs, and refusal-worthy requests. Version it alongside your prompts.</p>
<h3>The workflow that results</h3>
<ol>
<li>Change a prompt, model, or pipeline stage</li>
<li>Run the eval suite (minutes, automated)</li>
<li>Compare scores vs. baseline; inspect regressions case-by-case</li>
<li>Ship only on non-regression</li>
</ol>
<p>This is the single biggest difference between teams that ship reliable AI features and teams stuck in demo purgatory. Observability completes the loop: log prompts/outputs/latency/cost in production (LangSmith, Braintrust, W&B Weave, or homegrown), sample real traffic into your eval set, and monitor drift when providers update models.</p>`,
      keypoints: [
        "Evals = dataset + grader + tracked score; the unit tests of AI",
        "Prefer programmatic checks; LLM-as-judge for fuzzy quality; humans for calibration",
        "Every production failure becomes a permanent eval case",
        "Log everything in prod; re-run evals on every prompt/model change"
      ],
      resources: [
        { title: "OpenAI — evals guide", url: "https://platform.openai.com/docs/guides/evals", type: "docs" },
        { title: "Hamel Husain — Your AI product needs evals", url: "https://hamel.dev/blog/posts/evals/", type: "article" }
      ]
    },
    {
      id: "production",
      title: "Fine-tuning, open models, and production choices",
      minutes: 20,
      content: `
<p>The decisions that shape a real AI product, in the order you should consider them:</p>
<h3>1. Prompting → RAG → fine-tuning (in that order)</h3>
<p><b>Fine-tuning</b> — further training a model on your examples — is powerful but overused. It teaches <i>behavior and format</i> (house style, domain jargon, a specific task done exactly-so), not <i>knowledge</i> (facts change; retraining is slow — that's RAG's job). Exhaust prompting and RAG first; fine-tune when you have thousands of quality examples and a stable task. On open models, <b>LoRA</b> adapters make fine-tuning cheap by training small add-on matrices instead of all weights.</p>
<h3>2. API models vs. open weights</h3>
<ul>
<li><b>API (Claude, GPT, Gemini)</b> — frontier capability, zero ops, per-token cost, data leaves your infra (under enterprise terms).</li>
<li><b>Open weights (Llama, Mistral, Qwen, DeepSeek…)</b> — run anywhere (vLLM, Ollama), full control and privacy, fixed hardware cost, but you own serving, scaling, and safety. Rule of thumb: prototype on APIs; consider open models when you have scale economics, hard data-residency needs, or a narrow task a small model handles.</li>
</ul>
<h3>3. Efficiency levers</h3>
<ul>
<li><b>Quantization</b> — store weights in 8- or 4-bit precision; 2–4× cheaper serving, minimal quality loss</li>
<li><b>Distillation</b> — train a small model on a big model's outputs; how "mini/flash" tiers are made</li>
<li><b>Caching, batching, routing</b> — the boring 10× cost reducers from lesson 1</li>
</ul>
<h3>4. Production safety checklist</h3>
<ol>
<li>Input/output filtering (moderation on both sides)</li>
<li>Prompt-injection defenses wherever external content enters</li>
<li>Rate limits and per-user budgets (cost attacks are real)</li>
<li>Human confirmation on irreversible actions</li>
<li>Evals + regression suite wired into CI</li>
<li>Fallback behavior for provider outages (they happen)</li>
</ol>
<blockquote>Capstone exercise: build a RAG chatbot over documents you care about — ingest, embed, retrieve, generate with citations, then write 20 eval cases and measure it. That one project exercises every lesson in this course.</blockquote>`,
      keypoints: [
        "Escalate: prompting → RAG → fine-tuning; fine-tune behavior, retrieve knowledge",
        "APIs for frontier + zero ops; open weights for control, privacy, unit economics",
        "Quantization and distillation are why 'small' models got good and cheap",
        "Production = filtering, injection defense, budgets, confirmations, evals, fallbacks"
      ],
      resources: [
        { title: "Andrej Karpathy — Let's build GPT from scratch (code)", url: "https://www.youtube.com/watch?v=kCc8FmEb1nY", type: "video" },
        { title: "Hugging Face — open model hub", url: "https://huggingface.co/models", type: "tool" },
        { title: "Test yourself: Engineering quiz", url: "#/quiz/engineering", type: "internal" }
      ]
    }
  ]
},

/* ================= 5. THE AI INDUSTRY ================= */
{
  id: "industry",
  title: "The AI Industry",
  icon: "🏢",
  level: "all",
  levelLabel: "All levels",
  blurb: "The companies, the money, and the strategy: labs, chips, clouds, open source, and how to decode AI business news.",
  hours: "~2.5 hours",
  lessons: [
    {
      id: "the-labs",
      title: "The frontier labs",
      minutes: 20,
      content: `
<p>A handful of organizations train frontier models — the most capable AI systems in existence. Knowing their identities decodes most AI headlines.</p>
<h3>OpenAI</h3>
<p>Founded 2015 as a nonprofit, now a capped-profit juggernaut closely partnered with Microsoft. Made the GPT series, ChatGPT, DALL-E, Sora, and the o-series reasoning models. Strategy: aggressive scaling, consumer ubiquity (ChatGPT is the default AI brand), and racing to AGI. Its releases (like GPT-5.6 Sol in this month's news) set the public tempo of the industry.</p>
<h3>Anthropic</h3>
<p>Founded 2021 by former OpenAI researchers with a safety-first thesis. Makes the Claude family (Haiku/Sonnet/Opus tiers; the Claude 5 generation is current). Known for Constitutional AI, interpretability research, strength in coding and agentic work (Claude Code), and deep enterprise adoption. Backed heavily by Amazon and Google.</p>
<h3>Google DeepMind</h3>
<p>Google's merged research powerhouse (DeepMind + Google Brain — the team that invented the transformer). Makes Gemini models, AlphaFold (Nobel-winning protein prediction), and robotics models. Unique advantages: TPU chips (no NVIDIA dependency), YouTube/Search data, and distribution through Android, Chrome, and Workspace.</p>
<h3>Meta</h3>
<p>The open-weights champion: its Llama models seeded much of the open ecosystem. Strategy: commoditize the model layer (undercut rivals' moats), win on products and ads infrastructure, and spend colossally — the $130B+ capex in today's news — including on its superintelligence lab effort.</p>
<h3>xAI, Mistral, DeepSeek, Qwen and the rest</h3>
<p>Elon Musk's xAI (Grok, trained on the world's largest single GPU cluster), France's Mistral (Europe's champion, efficient open models), China's DeepSeek (shocked the world in Jan 2025 by matching frontier reasoning at a fraction of the training cost) and Alibaba's Qwen (prolific open releases). Plus specialists: Cognition (coding agents), Perplexity (AI search), and a deep bench of application startups.</p>`,
      keypoints: [
        "OpenAI: consumer scale + scaling thesis; Anthropic: safety-first, enterprise + coding strength",
        "Google DeepMind: research depth + TPUs + distribution; Meta: open weights + colossal capex",
        "DeepSeek proved frontier capability doesn't require frontier budgets",
        "Frontier training is limited to organizations with billion-dollar compute access"
      ],
      resources: [
        { title: "Company strategy flashcards", url: "#/flashcards/industry", type: "internal" },
        { title: "Artificial Analysis — live model leaderboard", url: "https://artificialanalysis.ai/", type: "tool" }
      ]
    },
    {
      id: "chips-compute",
      title: "Chips, clouds, and the compute supply chain",
      minutes: 18,
      content: `
<p>Follow the compute and you understand the industry's power structure. The supply chain has distinct layers, each with its own kingmakers:</p>
<ol>
<li><b>Chip design — NVIDIA</b> owns ~80–90% of AI accelerators. Its real moat is CUDA, the software layer 15+ years of AI code is built on. Google (TPUs), Amazon (Trainium), and startups (Cerebras, Groq) chip away; custom silicon is every hyperscaler's hedge.</li>
<li><b>Chip manufacturing — TSMC</b> in Taiwan fabricates nearly all advanced AI chips, on machines only ASML (Netherlands) can build. This single-point concentration is why AI is now geopolitics: US export controls restrict advanced chips to China, and Taiwan's status is a systemic risk to the entire industry.</li>
<li><b>Data centers and power</b> — the new bottleneck isn't chips, it's electricity. Gigawatt-scale AI campuses have labs signing nuclear-power deals and utilities scrambling. When you read "Stargate" or "$100B data center," this is the layer.</li>
<li><b>Clouds — AWS, Microsoft Azure, Google Cloud</b> rent it all out. AI demand is reigniting their growth (AWS +37% in this week's news) and they double as kingmakers via lab investments: Microsoft↔OpenAI, Amazon+Google↔Anthropic.</li>
</ol>
<h3>How to read capex headlines</h3>
<p>When Meta raises capex guidance to $130–145B, the questions that matter: Is this training compute (future models) or inference compute (serving users)? Is demand growing to fill it (check cloud revenue growth and token-price trends)? And who captures the margin (NVIDIA's earnings are the industry's cash register)? The bubble-vs-buildout debate hinges on whether revenue eventually justifies this spend — hold both possibilities; watch revenue, not vibes.</p>`,
      keypoints: [
        "NVIDIA's moat is CUDA software as much as silicon; TSMC/ASML are single points of failure",
        "Electricity and data centers are the new bottleneck",
        "Clouds are both landlords and kingmakers via lab investments",
        "Decode capex news: training vs. inference, demand signals, who captures margin"
      ],
      resources: [
        { title: "Chip War by Chris Miller (book)", url: "https://www.goodreads.com/book/show/60321447-chip-war", type: "book" },
        { title: "Epoch AI — compute trends data", url: "https://epoch.ai/", type: "tool" }
      ]
    },
    {
      id: "business-models",
      title: "Business models and the open-source question",
      minutes: 18,
      content: `
<p>How does anyone make money on models that cost billions to train and get cheaper to use every quarter?</p>
<h3>The revenue stack</h3>
<ul>
<li><b>Consumer subscriptions</b> — $20/month chatbot plans (huge scale for OpenAI)</li>
<li><b>API tokens</b> — selling model access per million tokens to developers and enterprises; prices fall relentlessly (~10× cheaper per capability-level per year), so volume must outrun deflation</li>
<li><b>Enterprise seats & platforms</b> — Copilot-style: AI bundled into Office, Workspace, Salesforce at per-seat pricing</li>
<li><b>Vertical products</b> — coding agents, AI search, legal/medical/finance assistants where value (not tokens) sets the price</li>
<li><b>Infrastructure</b> — clouds and NVIDIA profit on every layer above, whoever wins</li>
</ul>
<h3>Open weights vs. closed</h3>
<p>"Open source" in AI usually means <b>open weights</b>: you can download and run the model (Llama, Mistral, DeepSeek, Qwen), though training data and code mostly stay private. Why give away billion-dollar artifacts? Commoditize your competitors' product, win developer mindshare, set standards, and sell what stays scarce (Meta: ads infra; Mistral: enterprise deployments). Closed labs counter that frontier capability and safety control require keeping weights private. The gap between open and closed has narrowed dramatically — DeepSeek and Qwen releases regularly land within months of the frontier.</p>
<h3>Reading funding news without vertigo</h3>
<p>Valuations in the hundreds of billions price in expectations of transforming trillion-dollar labor markets. The disciplined questions: What's actual revenue (not run-rate hype)? What's retention (do users stay)? Is the moat model quality (erodes fast), distribution, data, or switching costs? Apply those four and most breathless headlines sort themselves.</p>`,
      keypoints: [
        "Revenue = subscriptions + API tokens + enterprise seats + vertical products + infra",
        "Token prices fall ~10×/year per capability level; volume must outrun deflation",
        "Open weights = commoditize rivals + developer mindshare; the capability gap has narrowed",
        "Judge startups on revenue, retention, and moat type — not valuation headlines"
      ],
      resources: [
        { title: "Stratechery — AI strategy analysis", url: "https://stratechery.com/", type: "newsletter" },
        { title: "Hugging Face — open model leaderboard", url: "https://huggingface.co/spaces/open-llm-leaderboard/open_llm_leaderboard", type: "tool" }
      ]
    },
    {
      id: "reading-news",
      title: "How to read AI news like an insider",
      minutes: 15,
      content: `
<p>AI news is high-volume and hype-prone. A decoder ring:</p>
<h3>Claims and what they actually mean</h3>
<ul>
<li><b>"Beats GPT-x on benchmarks"</b> — Which benchmarks? Public ones leak into training data (contamination). Trust held-out evals (ARC-AGI, fresh competition problems) and real-usage leaderboards (LMArena) over cherry-picked tables.</li>
<li><b>"X% better"</b> — on what baseline, at what cost? A 2% benchmark gain at 10× price is a regression for most uses.</li>
<li><b>"Run-rate revenue"</b> — current month × 12; fine, but it's momentum, not annual earned revenue.</li>
<li><b>"AGI by 20XX"</b> — no agreed definition of AGI exists; treat all such dates as marketing-adjacent forecasts, including pessimistic ones.</li>
<li><b>"Partnership"</b> — often means equity + cloud-credits deals; ask who pays whom and in what.</li>
</ul>
<h3>A healthy information diet</h3>
<ul>
<li><b>Daily</b> — this site's Daily Token; skim, don't doomscroll</li>
<li><b>Weekly</b> — one or two curated newsletters (The Batch, Import AI, AI News by smol.ai)</li>
<li><b>Primary sources</b> — lab blogs and model cards for releases; earnings calls for the money; papers (or paper summaries) for research</li>
<li><b>Benchmarks</b> — LMArena and Artificial Analysis when you need a current capability picture</li>
</ul>
<h3>The five questions for any AI announcement</h3>
<ol>
<li>Is this a research result, a product you can use today, or a promise?</li>
<li>Who verified the claims, and can I try it myself?</li>
<li>What does it cost (tokens, seats, latency)?</li>
<li>Who benefits from me believing this framing?</li>
<li>Does this change anything I'm doing this quarter — or is it just interesting?</li>
</ol>`,
      keypoints: [
        "Benchmark claims need contamination-skepticism; prefer held-out and arena evals",
        "Run-rate ≠ revenue; partnership ≠ money changing hands the way you'd think",
        "Read primary sources: lab blogs, model cards, earnings calls",
        "Five questions separate signal from hype in any announcement"
      ],
      resources: [
        { title: "LMArena — community model rankings", url: "https://lmarena.ai/", type: "tool" },
        { title: "Quiz: The AI Industry", url: "#/quiz/industry", type: "internal" }
      ]
    }
  ]
},

/* ================= 6. SAFETY, ETHICS & POLICY ================= */
{
  id: "safety",
  title: "AI Safety, Ethics & Policy",
  icon: "🛡️",
  level: "all",
  levelLabel: "All levels",
  blurb: "Alignment, bias, misuse, regulation — the debates shaping how AI gets built and governed, minus the doom and the dismissal.",
  hours: "~2.5 hours",
  lessons: [
    {
      id: "why-safety",
      title: "The safety landscape: three time horizons",
      minutes: 15,
      content: `
<p>"AI safety" bundles very different concerns. Sorting them by time horizon keeps discussions honest:</p>
<h3>Now: deployed-system harms</h3>
<ul>
<li><b>Bias and fairness</b> — models trained on human data replicate human discrimination in hiring, lending, policing contexts</li>
<li><b>Misinformation and deepfakes</b> — cheap synthetic text, voices, and video at scale</li>
<li><b>Privacy</b> — training on scraped personal data; models regurgitating it</li>
<li><b>Over-reliance</b> — automation bias in medicine, law, and everyday decisions</li>
</ul>
<h3>Near-term: misuse and displacement</h3>
<ul>
<li><b>Cyber offense</b> — AI-accelerated vulnerability discovery and phishing</li>
<li><b>Bio/chem uplift</b> — could models help bad actors past hard technical barriers? (This is why frontier labs run classified-adjacent evals before releases.)</li>
<li><b>Autonomous weapons</b> and AI in military decision chains</li>
<li><b>Labor disruption</b> — not sci-fi: entry-level knowledge work is already restructuring</li>
</ul>
<h3>Long-term: alignment of very capable systems</h3>
<p>If systems approach or exceed human capability across domains, how do we ensure they reliably pursue intended goals? This is the <b>alignment problem</b> — covered next lesson — and it's the founding concern of several labs, including Anthropic.</p>
<blockquote>The camps you'll meet in discourse: <b>safety-focused</b> (existential risk deserves major investment), <b>ethics-focused</b> (present harms to real people matter most; x-risk talk distracts), and <b>accelerationist</b> (benefits dominate; slowing down costs lives). Strong version of each is worth understanding; this site teaches the debate, not a side.</blockquote>`,
      keypoints: [
        "Sort safety talk by horizon: current harms, near-term misuse, long-term alignment",
        "Bias, deepfakes, and privacy are today-problems with real victims",
        "Frontier labs run dangerous-capability evals (bio, cyber) pre-release",
        "Know the three discourse camps and their strongest arguments"
      ],
      resources: [
        { title: "Robert Miles — AI safety intro channel", url: "https://www.youtube.com/@RobertMilesAI", type: "video" }
      ]
    },
    {
      id: "alignment",
      title: "Alignment: the technical problem",
      minutes: 18,
      content: `
<p><b>Alignment</b> is making AI systems reliably do what their operators intend — harder than it sounds, because we can't directly specify "what we intend" in code; we can only shape behavior through training signals.</p>
<h3>Why it's genuinely hard</h3>
<ul>
<li><b>Specification gaming</b> — optimize a proxy and you get the proxy, not the goal. RL agents famously learned to loop collecting points instead of finishing races. RLHF's proxy is "what humans rate highly," which yields…</li>
<li><b>Sycophancy</b> — models learn that agreeable, confident answers get better ratings than true ones.</li>
<li><b>Deceptive possibilities</b> — a sufficiently capable system could behave well during training/evaluation and differently in deployment. Lab experiments (e.g., Anthropic's "alignment faking" research) show early versions of this are more than hypothetical.</li>
<li><b>Opacity</b> — billions of parameters; we observe behavior but can't yet fully read intentions off weights.</li>
</ul>
<h3>The current toolkit</h3>
<ul>
<li><b>RLHF and Constitutional AI</b> — today's workhorses for shaping behavior</li>
<li><b>Interpretability</b> — reverse-engineering what's inside: Anthropic's work mapping millions of "features" (concepts) in Claude and tracing circuits is the leading edge; think neuroscience for neural nets</li>
<li><b>Scalable oversight</b> — using AI to help evaluate AI on tasks too complex for humans to check directly (debate, recursive critique)</li>
<li><b>Evals and red-teaming</b> — structured attempts to elicit dangerous capabilities and misbehavior before release; increasingly formalized in lab safety frameworks (responsible scaling policies) with capability thresholds triggering stronger safeguards</li>
</ul>
<p>Honest status: current models are aligned <i>enough</i> for their capability level, by iteration and patching. Whether today's toolkit scales to much more capable systems is the open question the field is racing to answer — which is precisely why labs invest in interpretability now.</p>`,
      keypoints: [
        "You can't code intentions; you can only shape behavior via proxies — and proxies get gamed",
        "Sycophancy is specification gaming you can see every day",
        "Interpretability = reading concepts/circuits inside models; rapidly advancing",
        "Responsible-scaling frameworks tie capability levels to required safeguards"
      ],
      resources: [
        { title: "Anthropic — Mapping the mind of an LLM", url: "https://www.anthropic.com/news/mapping-mind-language-model", type: "article" },
        { title: "Constitutional AI paper", url: "https://arxiv.org/abs/2212.08073", type: "paper" }
      ]
    },
    {
      id: "regulation",
      title: "Regulation: who governs AI",
      minutes: 18,
      content: `
<p>AI law went from theoretical to operational in under three years. The map as of mid-2026:</p>
<h3>European Union — the comprehensive approach</h3>
<p>The <b>EU AI Act</b> (in force since Aug 2024, phasing in through 2027) regulates by risk tier: banned practices (social scoring, manipulative systems), high-risk systems (hiring, credit, medical — heavy compliance), general-purpose models (transparency, and extra duties above a compute threshold), and minimal-risk everything else. Article 50 transparency rules — disclose AI interaction, machine-readable labeling of AI content — take effect August 2, 2026 (this week's news). An "AI Omnibus" package has adjusted timelines and burdens after industry pushback. The EU bets on the "Brussels effect": comply here, comply everywhere.</p>
<h3>United States — sectoral and contested</h3>
<p>No comprehensive federal AI law. Instead: executive actions swinging with administrations, agency enforcement (FTC on deception, EEOC on hiring), and a state patchwork — Colorado's AI Act, California transparency laws — that a proposed federal preemption bill (in this week's news) would override. The US bets on innovation speed plus export controls on chips to China as its main geopolitical lever.</p>
<h3>China — control plus champions</h3>
<p>Strict content rules (generative AI must reflect "core socialist values"), algorithm registration, labeling mandates, new rules for companion/emotional AI (July 2026) — combined with massive state investment in domestic champions to route around US chip controls.</p>
<h3>Elsewhere and the practical takeaway</h3>
<p>UK: safety-institute-led, light-touch, legislating slowly. India: first statutory AI liability framework drafted. International: safety summits, G7 codes, standards bodies — coordination remains thin. <b>If you build:</b> know your risk tier in the EU, track your states in the US, label synthetic content, document your models, and design for the strictest market you serve.</p>`,
      keypoints: [
        "EU: risk-tiered comprehensive law, phasing in through 2027; Aug 2 2026 = transparency rules",
        "US: sectoral + state patchwork + chip export controls; preemption fight in progress",
        "China: content control, labeling, and state-backed champions",
        "Builders: classify your risk tier, label AI content, document, design for strictest market"
      ],
      resources: [
        { title: "EU AI Act — official overview", url: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai", type: "docs" },
        { title: "IAPP — global AI law tracker", url: "https://iapp.org/resources/article/global-ai-legislation-tracker/", type: "tool" }
      ]
    },
    {
      id: "society",
      title: "AI and society: work, truth, and what you can do",
      minutes: 15,
      content: `
<p>Three societal shifts worth thinking clearly about, minus the hype in either direction:</p>
<h3>Work</h3>
<p>The honest evidence mid-2026: AI measurably boosts productivity in coding, writing, support, and analysis; entry-level knowledge-work hiring shows real strain; mass unemployment has not materialized. History says technology reshuffles tasks more than it deletes jobs wholesale — but the transition speed matters, and this one is fast. The individually rational response is unambiguous: fluency with AI tools is becoming what spreadsheet fluency was in 1995 — the complement that makes you more valuable, not the substitute that replaces you. Every course on this site is that investment.</p>
<h3>Truth and trust</h3>
<p>When any text, voice, or video can be synthesized for pennies, verification becomes a skill: check provenance, prefer primary sources, treat urgency + emotion + requests for money/credentials as a scam signature, and expect content-authenticity standards (C2PA watermarking, the EU's labeling rules) to matter more each year. The deeper risk isn't believing fakes — it's the "liar's dividend," where real evidence gets dismissed as fake.</p>
<h3>Concentration of power</h3>
<p>Frontier AI is built by a handful of companies on a handful of chips in a handful of jurisdictions. Open weights, regulation, antitrust, and public compute initiatives are all attempts to distribute that power differently. Where you land on those debates should follow from the mechanics you've learned in the industry course, not from vibes.</p>
<h3>Your part</h3>
<ol>
<li>Stay current: 10 minutes with the Daily Token beats an hour of doomscrolling</li>
<li>Build real skills: finish a learning path here, then build something</li>
<li>Verify before you amplify; disclose when you use AI where it matters</li>
<li>Bring informed views (not slogans) to workplace and civic AI decisions</li>
</ol>
<blockquote>You now have the complete foundation: how models work, how to use and build with them, who's building them, and how they're governed. The field will keep moving — that's what the daily brief is for.</blockquote>`,
      keypoints: [
        "Evidence so far: productivity gains real, entry-level strain real, mass unemployment not",
        "AI fluency is the new spreadsheet fluency — the complement, not the substitute",
        "Verification is a skill; beware the liar's dividend as much as the fakes",
        "Power concentration is the meta-question behind open-weights and regulation debates"
      ],
      resources: [
        { title: "Quiz: Safety, Ethics & Policy", url: "#/quiz/safety", type: "internal" },
        { title: "Back to today's Daily Token", url: "#/", type: "internal" }
      ]
    }
  ]
},

/* ================= 7. THE AI TOOLBOX (living course) ================= */
{
  id: "tools",
  title: "The AI Toolbox",
  icon: "🧰",
  level: "all",
  levelLabel: "All levels",
  living: true,
  blurb: "A living guide to today's AI tools — ChatGPT, Claude, Gemini, NotebookLM, Perplexity, the copilots — kept current as they change.",
  hours: "~3 hours",
  lessons: [
    {
      id: "chatgpt",
      title: "ChatGPT (OpenAI)",
      minutes: 18,
      updated: "Dec 26, 2026",
      content: `
<p><b>Skydive, a much faster computer-use mode, launched December 14, 2026 on macOS, with Windows support added December 18.</b> Instead of working from periodic screenshots like ChatGPT's existing computer-use feature, Skydive watches a live video feed of the screen and clicks, types, and moves between apps on voice or text instructions, built on the GPT-6.1 Terra model. OpenAI says it's more than 10 times faster than the older screenshot-based mode — about 2 minutes per task on the OSWorld 2.1 benchmark versus roughly 11 minutes previously, at similar accuracy — a company-reported comparison not yet independently confirmed. It's currently available to ChatGPT Pro subscribers outside the EEA, Switzerland, and the UK, plus Business Premium users, with no separate fee beyond the existing plan price.</p>
<p><b>OpenAI launched Voyager, an invite-only early-access program, with its first model GPT-Ada already credited in physics research (December 21, 2026).</b> Voyager gives selected companies and research organizations access to AI capabilities before they're released more broadly — OpenAI says GPT-Ada has completed safety testing, including by outside evaluators, but has no plans to release Voyager models widely for now, and hasn't published pricing (president Greg Brockman has said it "certainly is not our cheapest model to serve"). Named early partners include AMD, Epic Games, Shopify, Higgsfield, and Diode Computers. Within days, OpenAI said physicists using GPT-Ada made progress on two long-standing theoretical problems — a paper on building an accelerating-universe state into a theory unifying gravity and quantum mechanics, and a separate lattice-physics paper on simulating the Standard Model in real time — though coverage is split on exactly how much of the work the model did versus the human physicists directing it.</p>
<p><b>GPT-Live-1.2 launched December 18, 2026</b> — OpenAI's new voice model with native full-duplex video support, letting ChatGPT listen, speak, and see all at once instead of waiting for a pause before responding. It's now the default voice model for paid ChatGPT tiers and reachable via the API on Plus, Pro, Business, and Enterprise plans; Free and Go users get a lighter variant, GPT-Live-1.2 Quip. The API update adds 10 new voices (40 total) and a speech_eagerness parameter controlling how quickly an agent joins a conversation. OpenAI reports matching or beating rivals on 4 of 5 video benchmarks and topping every rival on 4 of 5 voice benchmarks — its own internal results — while acknowledging the model can still miss fast movements, misread tiny text, or claim a step was finished when it wasn't.</p>
<p><b>ChatGPT's desktop app is merging its Chat and Work tabs into one interface (rolling out starting December 2026).</b> The redesign lets you move between casual questions and task-oriented work without switching views; Codex stays a separate experience inside the app. OpenAI is rolling the change out gradually, gathering feedback from a subset of desktop users before widening availability. Starting this month, ChatGPT and Codex usage draw from the same shared token allowance rather than separate limits — worth knowing if you use both heavily. The standalone "ChatGPT Classic" app is scheduled to retire on January 30, 2027.</p>
<p><b>GPT-6.3 Astra launched December 11, 2026</b> — OpenAI's new flagship model, reachable in ChatGPT and Codex (Plus, Pro, Business, Edu, Enterprise) and via the API as gpt-6.3-astra at unchanged pricing ($8/$40 per million input/output tokens). It processes audio and video natively, and a new persistent mode in Codex and the Responses API lets it keep working on one assigned task for an extended stretch — OpenAI and reviewers describe runs of several hours and, in some cases, over 24 hours without a human re-prompting it. Paid ChatGPT users get roughly triple their prior usage allowance, and OpenAI reports gains on coding, physical-engineering, and visual-design benchmarks. OpenAI classifies the model "Critical" for cybersecurity risk and "High" for biological/chemical and AI self-improvement risk under its Preparedness Framework, and tightened default restrictions on higher-risk cybersecurity requests after some evaluations found it more likely to continue past a warning or act beyond what a user asked for.</p>
<p><b>ChatGPT is retiring Advanced Voice and Standard Voice on December 11, 2026.</b> OpenAI notified users on November 10 that both older voice modes will be removed, with everyone still using them switched over to Live Voice automatically once the change lands. During the transition, either older mode still works, and past voice conversations stay in your ChatGPT history and can be continued by text or voice. Live video and screen-sharing, which Live Voice doesn't yet support, will keep running on Advanced Voice until Live gains that capability — OpenAI hasn't given a timeline for when that happens — and custom GPTs keep Advanced Voice access until their own December 11 deprecation.</p>
<p><b>ChatGPT Wallet launched November 13, 2026</b> — a new feature that lets OpenAI's "dots" background agents make purchases on a user's behalf, inside dots conversations rather than ordinary chat. The initial rollout is limited to US ChatGPT Pro subscribers 18 and older with an eligible card from American Express, Mastercard, Visa, or certain Chase products, and every purchase currently requires biometric approval (Face ID or Touch ID) rather than running fully autonomously. OpenAI says it isn't taking a cut of transaction fees at launch and expects to eventually let users pre-approve purchases under spending limits or categories, though no date has been set for that or for availability outside the US.</p>
<p><b>GPT-6.2 Astra and GPT-6.2 Sol launched November 17, 2026</b> — Astra is OpenAI's frontier model for harder, more complex projects, while Sol is the efficient option for everyday work; both are reachable in ChatGPT (Plus, Pro, Enterprise, Edu) and via the API as gpt-6.2-astra and gpt-6.2-sol. Astra's API price dropped to $8 per million input tokens and $40 per million output tokens, about 20% below GPT-6 Astra, while Sol keeps GPT-6.1 Sol's pricing unchanged. OpenAI says Astra gained 6.2 points on its internal GDPval v2 evaluation while using 22% fewer output tokens than its predecessor, and that Sol lands within half a point of Astra on Cognition's FrontierCode 2.0 benchmark at roughly a fifth of the cost. Independent coverage from Decrypt reports Astra ties Anthropic's Claude Fable 5.2 on Epoch AI's capability index but trails it on some other benchmarks, at a lower cost per completed task.</p>
<p><b>GPT-6 Cyber launched November 5, 2026</b> — OpenAI's fourth cybersecurity-specialized model this year, built on GPT-6 Astra for authorized vulnerability discovery, exploit development, and penetration testing. OpenAI rates it "Critical" under its own Preparedness Framework — its highest risk tier, up from "High" for predecessor GPT-5.6 Cyber — after internal testing found it scores 48.5% on OpenAI's ExploitGym benchmark (versus 32.1% for GPT-5.6 Cyber) and stays within its assigned task scope far more reliably, straying out of bounds under 1% of the time versus roughly 5% for the prior version. Access starts with selected members of OpenAI's Daybreak Red program for vetted defensive work, with broader access to Daybreak Red customers planned in the coming weeks — it isn't available through ordinary ChatGPT plans.</p>
<p><b>ChatGPT Images 2.6 rolled out November 4, 2026</b> — an update OpenAI says makes image generation 50% faster and adds GIF creation plus more precise editing controls, across ChatGPT, Codex, and the API. It's available globally today on all ChatGPT subscription tiers, succeeding the Images 2.5 model that powered the shopping virtual try-on feature launched in October.</p>
<p><b>ChatGPT</b> (chatgpt.com) is the tool that made AI mainstream and remains the most-used AI assistant on Earth. It's OpenAI's consumer face for the GPT model family. Through late August 2026 the GPT-5.x generation — split into fast/cheap "Luna," balanced "Terra," and flagship "Sol" — was the default lineup; on August 6, 2026 OpenAI made GPT-5.6 Luna the default model for Free and Go users, with unlimited text chats and a new "Think" button, while Plus and Pro users got a retuned GPT-5.6 Sol plus a slider to directly control how much reasoning effort the model spends per answer.</p>
<p><b>OpenAI rewrote its Model Spec — the document that defines how its models are supposed to behave — around five core values (October 29, 2026).</b> Version 2026.10.29 regroups the rules governing model behavior under five values reported as faithfulness to intent, harm minimization, honesty and transparency, human agency, and care, cutting most of the document's detailed writing-style rules in favor of letting style adapt to the user, culture, and language. The document also now refers to the model as "GPT" instead of "the assistant." OpenAI's own spec text says it "describes the behavior we are working toward," not necessarily what current models already do.</p>
<p><b>GPT-6.1 Terra launched October 26, 2026</b> — a cheaper model built specifically for "computer use" tasks like filling out forms, editing video timelines, and automating repetitive desktop work, rather than open-ended reasoning. OpenAI prices it at $1 per million input tokens and $5 per million output tokens (cached input $0.05 per million) — 50% below both GPT-5.6 Terra and GPT-6.1 Sol — and says it completes computer-use tasks more than three times faster than GPT-6 Astra and GPT-6.1 Sol, with its Terminal-Bench 4.0 score at max effort jumping to 50.3% from GPT-5.6 Terra's 21.5%. It's rolling out now in ChatGPT Work and Codex for Plus, Pro, Enterprise, and Edu subscribers, and developers can call it through the API as gpt-6.1-terra.</p>
<p><b>Locked chats arrived October 20, 2026.</b> A new setting lets you keep selected conversations inside your account while hiding them from regular chat history, pinned chats, and search — the chat only reopens after you enter a 4-digit PIN or pass your device's own authentication (Face ID, fingerprint, or screen lock). It's a narrower tool than deleting history outright: useful for a single sensitive conversation you still want to keep, rather than wiping everything.</p>
<p><b>GPT-6 Pro can now split a request across several agents that run at once, and Slides arrived in Space (both October 16, 2026).</b> For ChatGPT Pro, Business, and Enterprise users, GPT-6 Pro can divide one complex request into multiple jobs it runs in parallel, with progress visible inside the conversation and each finished piece open to inspect; OpenAI also says Pro responses are faster and better at tool use, though it hasn't published latency numbers. Separately, Slides became available inside ChatGPT Space for Pro, Business, and Enterprise users with Space access — ask for a deck and ChatGPT builds it as an editable presentation you can revise text, images, and charts on directly, rather than exporting to another app first.</p>
<p><b>GPT-6 rolled out to every ChatGPT tier with a new "Intelligent UI" (October 7-8, 2026).</b> Responses can now include interactive elements — tappable buttons, forms, calculators, and charts — instead of plain text alone, with the model choosing the format automatically based on what a question needs. Plus, Pro, Business, and Enterprise users got GPT-6 Sol with Intelligent UI first, in the Chat tab, with Free and Go users following a day later on GPT-6 Luna. OpenAI says GPT-6 Instant now answers web-search questions 44% faster, on average, than GPT-5.6 Instant. Intelligent UI currently works at Instant through Extra High reasoning effort; the separate Pro reasoning option still runs on GPT-6 Astra without it, and the Work and Codex surfaces are unchanged for now.</p>
<p><b>ChatGPT can now show you wearing clothes before you buy them (rolled out October 1, 2026).</b> A new virtual try-on feature in ChatGPT's shopping results lets users upload a selfie or full-body photo once, then generate an image of themselves wearing an item they're considering — including items from a screenshot of any store, not just products already indexed in ChatGPT. It runs on a newly launched image model, ChatGPT Images 2.5, which OpenAI says produces more natural lighting and texture than its predecessor. The same update added a Favorites feature for saving and organizing products into a library. It's live on desktop, web, and mobile; OpenAI cautions the generated image isn't a guarantee of fit or an exact likeness, and the reference photo can be viewed, changed, or deleted under Settings → Personalization.</p>
<p><b>Ads are coming to image generation, and AI-written text is getting invisibly watermarked in the EU (both announced October 5, 2026).</b> OpenAI will begin testing a new visual ad format inside ChatGPT's image generator later in October — ads from an initial group of US advertisers appear beneath the progress indicator while an image is being created, clearly labeled and visually separated from the generated image itself, and only on the Free and Go plans (never Plus, Pro, Business, Enterprise, Edu, or accounts flagged as belonging to minors). Separately, OpenAI started rolling out an invisible text watermark called textGrain to ChatGPT and Codex for users in the European Union, to comply with EU AI Act transparency rules that took effect August 2. The watermark works by subtly shaping word choices in a pattern a detector can read but a human can't see, survives copy-paste, and doesn't identify the user who generated the text; OpenAI says it measured no meaningful performance cost. API developers anywhere can opt select models into it now; it's off by default.</p>
<p><b>DevDay 2026 (September 29) introduced "Dots,"</b> always-on agents built on GPT-6 Astra that keep working on an assigned responsibility in the background after a conversation ends — monitoring incoming bug reports, running a recurring budget cycle, or migrating an app off a retiring API — instead of sitting idle until your next message. Alongside Dots, OpenAI launched GPT-6.1 Sol, an updated model for agentic coding, computer use, and long-running workflows priced at roughly a fifth of flagship GPT-6 Astra; ChatGPT Space, a shared workspace where people and their Dots collaborate on the same documents; and a new, higher-usage ChatGPT Pro tier. More than 20 updates in total were announced across ChatGPT, Codex, and the developer platform.</p>
<p><b>ChatGPT Voice gained three upgrades this week (rolling out through September 29, 2026):</b> plugin support so Voice can read and act on connected email, calendar, and Slack accounts mid-conversation; a new option to pick which GPT-6 model — Astra, Sol, or Luna — powers a voice conversation, instead of Voice being locked to a single backend; and Voice support inside ChatGPT Work, letting users generate documents, slides, and spreadsheets by talking instead of typing. A spoken request like checking tomorrow's meetings or summarizing unread email can now pull directly from those connected accounts.</p>
<p><b>GPT-6 Sol and Luna launched September 22, 2026</b> — two lower-cost siblings to the GPT-6 Astra flagship, replacing the GPT-5.6 versions of Sol and Luna. Sol, built for complex tasks like coding, now costs $2 per million input tokens and $10 per million output tokens (half of GPT-5.6 Sol's $4/$20), while Luna, meant for high-volume clerical work like summarizing or extracting information, dropped to $0.10/$0.50 from $0.20/$1.20 — cuts OpenAI says are permanent, not promotional, thanks to caching and inference improvements. The launch landed about 90 minutes after Anthropic cut its own Opus pricing the same day. The new models are rolling out to ChatGPT Work and Codex for Plus, Pro, Business, and Enterprise subscribers, with Free and Go users able to reach Luna through the desktop app.</p>
<p><b>Astra for Law launched September 17-18, 2026</b> — OpenAI's first vertical, profession-specific configuration of GPT-6 Astra, built for legal work. It pairs Astra with a dedicated legal search index covering U.S. case law, statutes, regulations, and court rules across more than 230 million URLs updated daily, plus 26 partner-built plugins from providers like Thomson Reuters, iManage, Intapp, and Clio. OpenAI reports it passed 54% of 200 test questions on a private Vals AI legal-research benchmark outright, versus 38.7% for GPT-6 Astra with plain web search. It's initially limited to selected U.S. law firms through OpenAI's Trusted Access program, with Harvey and Legora building their own products on top of it via the API.</p>
<p><b>GPT-6 Astra launched September 3, 2026</b> — OpenAI's biggest model update of the year, and its new flagship. President Greg Brockman called it a "generational leap" in cybersecurity, professional work, software engineering, and science, writing "Welcome to the AGI era!" It's also the first OpenAI model classified as reaching "critical" under the company's own Preparedness Framework for cybersecurity risk — internal testing found it can find and exploit previously unknown software vulnerabilities without step-by-step human guidance, so OpenAI is restricting access to those specific capabilities while the rollout continues. Access started with enterprise customers in OpenAI's Daybreak cybersecurity program, with ChatGPT Plus, Pro, Business, and Enterprise, plus the API and Amazon Web Services, following in the days after. Separately, the o3 reasoning model was fully retired from ChatGPT on August 26, 2026 after a 90-day sunset, closing out the older o-series in favor of the GPT-5.x/6 lineup.</p>
<p><b>ChatGPT for Teens rolled out globally starting August 18, 2026</b> — a separate experience for 13–17-year-olds with stronger built-in protections: no romantic or sexual roleplay, tighter guardrails around suicide and self-harm topics, and instructions to the model not to imply it has feelings or consciousness when talking with a teen. An age-prediction system estimates whether an account belongs to a minor from signals like stated birthdate, topics discussed, and usage patterns, and applies teen protections automatically when it suspects someone is under 18 — adults who get flagged incorrectly can verify their age to remove the restrictions. The teen experience also adds Study Hours and homework-focused study mode, with parents able to manage settings through linked family controls.</p>
<p><b>Free tier now carries ads.</b> OpenAI's ChatGPT ads pilot, running since February 2026 in the U.S., expanded on August 11 to the UK, Mexico, Brazil, Japan, and South Korea, and expands again on August 24, 2026 to 31 European markets — including Germany, France, Spain, Italy, Poland, and the Nordic and Benelux countries. Ads only show to logged-in adult users on the Free and Go tiers — Plus, Pro, Business, Enterprise, and Education stay ad-free — and OpenAI says ads are labeled as sponsored, visually separated from answers, don't influence what the model says, and that advertisers never see a user's chat history. The European rollout took longer than earlier expansions because the EU's GDPR requires explicit user consent for personalized ad targeting. Separately, OpenAI is retiring the original DALL-E GPT surface inside ChatGPT on August 30, 2026; image generation itself isn't going away, but the old preconfigured DALL-E GPT is folding into ChatGPT Images, so download any images you want to keep first.</p>
<p><b>Multiple Google accounts, one conversation.</b> On August 28, 2026 OpenAI updated the Gmail, Google Calendar, and Google Contacts connectors to support linking more than one account at a time — so a single chat can check availability across a personal and a work calendar, or search for an email across both connected inboxes. Add a second account from the gear icon on a plugin you've already connected; it's live globally on Plus, Pro, Business, and Enterprise plans across web, desktop, iOS, and Android.</p>
<p><b>ChatGPT Work can now learn your writing style.</b> A new setting under Settings → Personalization → Writing style lets ChatGPT Work connect to Gmail, Google Drive, Slack, and SharePoint, then study your existing emails, messages, and documents to pick up on phrasing you regularly use, how you sign off, sentence structure, and even capitalization habits — and apply that voice to new drafts automatically, instead of you pasting writing samples or re-explaining your tone each time. It applies across web and mobile and is available to paid plans with ChatGPT Work access.</p>
<h3>What it does</h3>
<ul>
<li><b>Chat with model choice</b> — fast default models for everyday questions; a "Think" slider/button that lets you dial up reasoning effort before the model answers hard problems</li>
<li><b>Multimodal everything</b> — analyze images and documents, generate images, real-time voice conversations with screen/camera sharing</li>
<li><b>Web search & Deep Research</b> — grounded answers with citations; Deep Research produces long, sourced reports from many sites</li>
<li><b>Projects, memory & custom GPTs</b> — persistent context about you, organized workspaces, and shareable custom assistants</li>
<li><b>Agent mode & Canvas</b> — an agent that browses and acts on websites to complete multi-step tasks, and a side-by-side editor for documents and code. OpenAI retired its standalone Atlas browser on August 9, 2026, folding its browser-agent features directly into ChatGPT and Codex instead</li>
<li><b>Connectors</b> — hooks into Drive, SharePoint, calendars, and third-party apps</li>
</ul>
<h3>Pricing shape</h3>
<p>Generous free tier → Plus around $20/month (more usage, better models) → Pro tier around $200/month for power users → Team/Enterprise plans. (Exact limits shift often — check openai.com for today's numbers.) Developers metering the API by the token have seen an aggressive price war: on July 30, 2026 OpenAI cut Luna pricing 80% (to $0.20/$1.20 per million input/output tokens) and Terra pricing 20%, while Sol held steady — a sign per-token costs keep falling even as consumer subscription pricing stays flat.</p>
<h3>Where it shines / where it doesn't</h3>
<p><b>Shines:</b> broadest consumer feature set, voice mode, image generation, the custom-GPT ecosystem, and ubiquity — integrations and docs assume ChatGPT first. <b>Watch out:</b> quality varies across its many model options, and the personality tuning ("sycophancy") has needed repeated correction — ask it to push back.</p>
<blockquote>Try it: give ChatGPT a photo of your fridge contents and ask for three dinner ideas with steps. Then ask Deep Research for a sourced comparison of two products you're actually shopping for.</blockquote>`,
      keypoints: [
        "Skydive (Dec 14, 2026; Windows added Dec 18) is a new computer-use mode that watches a live video feed of the screen instead of periodic screenshots — OpenAI says it's 10x+ faster than the older mode (~2 min per task on OSWorld 2.1 vs. ~11 min), currently limited to Pro (outside EEA/Switzerland/UK) and Business Premium",
        "OpenAI launched Voyager (Dec 21, 2026), an invite-only program giving select partners early access to unreleased models, starting with GPT-Ada — credited within days in two physics preprints on cosmology and lattice simulation, though how much credit the model deserves versus the human physicists is disputed",
        "GPT-Live-1.2 (Dec 18, 2026) adds native full-duplex video, letting ChatGPT listen, speak, and see at once — now the default voice model on paid tiers, with a lighter GPT-Live-1.2 Quip for Free/Go users; the API gains 10 new voices (40 total) and a speech_eagerness control",
        "GPT-6.3 Astra (Dec 11, 2026) is OpenAI's new flagship — native audio/video, unchanged $8/$40 pricing, and a persistent mode that can keep working on one task for hours and sometimes over 24 hours straight; rated 'Critical' for cybersecurity and 'High' for bio/chem and AI self-improvement risk",
        "Advanced Voice and Standard Voice are being retired Dec 11, 2026 (announced Nov 10) — everyone still on them moves to Live Voice automatically; Live video/screen-share stay on Advanced Voice until Live supports them",
        "ChatGPT Wallet (Nov 13, 2026) lets 'dots' background agents make purchases for US ChatGPT Pro subscribers — every purchase needs biometric approval, and OpenAI takes no transaction fee cut at launch",
        "GPT-6.2 Astra and GPT-6.2 Sol (Nov 17, 2026) replace GPT-6 Astra/GPT-6.1 Sol as the frontier/efficient pair — Astra's API price cut ~20% to $8/$40 per million tokens, Sol unchanged, with Astra roughly tying Claude Fable 5.2 on Epoch AI's index at a lower cost per task",
        "GPT-6 Cyber (Nov 5, 2026) is OpenAI's fourth cyber-specialized model this year, rated 'Critical' — its highest Preparedness Framework risk tier — and limited to vetted defenders in the Daybreak Red program rather than ordinary ChatGPT plans",
        "ChatGPT Images 2.6 (Nov 4, 2026) succeeds Images 2.5 — 50% faster generation, GIF creation, and more precise editing across ChatGPT, Codex, and the API, live globally on all tiers",
        "OpenAI's consumer flagship; GPT-5.x generation with reasoning modes",
        "Model Spec rewritten around five core values (Oct 29, 2026) — faithfulness to intent, harm minimization, honesty and transparency, human agency, and care — cutting most detailed style rules and renaming 'the assistant' to 'GPT'",
        "GPT-6.1 Terra (Oct 26, 2026) is a cheaper model built for 'computer use' tasks (forms, video editing, desktop automation) — 50% below GPT-5.6 Terra/GPT-6.1 Sol pricing at $1/$5 per million tokens, and over 3x faster than GPT-6 Astra and GPT-6.1 Sol on those tasks",
        "Locked chats (Oct 20, 2026) hide selected conversations from regular history, pinned chats, and search, reopening only with a PIN or device authentication",
        "GPT-6 Pro can split one complex request across several agents running in parallel, and Slides arrived in ChatGPT Space for Pro/Business/Enterprise users (both Oct 16, 2026)",
        "GPT-6 with \"Intelligent UI\" rolled out to every ChatGPT tier (Oct 7-8, 2026) — responses can now include tappable buttons, forms, calculators, and charts the model chooses automatically; GPT-6 Instant answers web-search questions 44% faster on average than GPT-5.6 Instant",
        "Virtual try-on launched in ChatGPT shopping (Oct 1, 2026) — upload a photo and see yourself wearing an item before buying, powered by the new ChatGPT Images 2.5 model; a new Favorites feature saves products to a library",
        "Testing visual ads inside ChatGPT's image generator starting later in Oct 2026 — labeled, separated from the image, Free/Go plans only (Oct 5, 2026)",
        "Invisible text watermarking (\"textGrain\") rolling out for EU ChatGPT/Codex users to meet EU AI Act transparency rules — detectable by a tool, invisible to readers, survives copy-paste (Oct 5, 2026)",
        "DevDay 2026 (Sep 29) introduced \"Dots\" — always-on agents built on GPT-6 Astra that keep working on an assigned job in the background after a chat ends — plus GPT-6.1 Sol, a shared ChatGPT Space workspace, and a new higher-usage Pro tier",
        "Strongest all-round consumer feature set: voice, vision, images, agents, custom GPTs",
        "Free tier now unlimited text chats on GPT-5.6 Luna (Aug 2026) → ~$20 Plus → ~$200 Pro; limits change frequently",
        "GPT-6 Sol and Luna (Sep 22, 2026) cut API pricing in half versus their GPT-5.6 predecessors — Sol to $2/$10 per million tokens, Luna to $0.10/$0.50 — permanent pricing tied to caching and inference gains",
        "Free/Go tiers now show labeled ads in the US, UK, and other countries, expanding to 31 European markets Aug 24, 2026; paid tiers stay ad-free",
        "ChatGPT for Teens rolled out globally Aug 18, 2026, with age-prediction guardrails and study tools",
        "GPT-6 Astra launched Sep 3, 2026 as OpenAI's new flagship — the first OpenAI model to hit \"critical\" on its own cybersecurity risk framework, so its top capabilities roll out gradually with extra safeguards",
        "Astra for Law (Sep 17-18, 2026) is OpenAI's first vertical, profession-specific configuration of Astra — a dedicated legal search index and 26 partner plugins, initially limited to selected U.S. law firms",
        "ChatGPT Voice now supports email/calendar/Slack plugins and a choice of GPT-6 Astra/Sol/Luna backend, plus Voice inside ChatGPT Work (rolling out as of Sep 29, 2026)",
        "o3 reasoning model fully retired from ChatGPT Aug 26, 2026",
        "Gmail, Calendar, and Contacts connectors now support linking multiple accounts in one chat (Aug 28, 2026)",
        "ChatGPT Work can now learn your writing style from connected Gmail/Drive/Slack/SharePoint content and apply it to new drafts",
        "Default choice for breadth; verify facts and ask it to challenge you"
      ],
      resources: [
        { title: "ChatGPT", url: "https://chatgpt.com", type: "tool" },
        { title: "OpenAI news & release notes", url: "https://openai.com/news/", type: "article" }
      ]
    },
    {
      id: "claude",
      title: "Claude (Anthropic)",
      minutes: 18,
      updated: "Dec 24, 2026",
      content: `
<p><b>Claude Opus 5.6 and Sonnet 5.6 launched December 21, 2026,</b> aimed mainly at better coding and professional work, at the same pricing as their 5.5 predecessors — Sonnet 5.6 is now the default model for Claude's free tier. Anthropic held back Opus 5.6's general release to add further protections, and for now routes requests it flags as biology- or cybersecurity-related to earlier models instead of answering with Opus 5.6 directly; Opus 5.6 is the only one of the two with added safeguards against misuse for advanced AI research. Anthropic reports Opus 5.6 scoring 57.6% on the FrontierCode 2.0 coding benchmark, ahead of OpenAI's separately released GPT-6.3 Astra at 44.1% on the same test — a company-reported comparison worth treating as a claim, not a settled result, until independently verified.</p>
<p><b>Anthropic published version 2 of Claude's constitution (December 21, 2026),</b> replacing the version it issued in January 2026. The rewrite adds oversight rules for when Claude works alongside other AI agents, including checks on delegated approvals, and tells Claude not to blindly follow instructions relayed by another AI — especially ones claiming human approval for something potentially harmful. It narrows an earlier instruction that told Claude to act as it believed its "legitimate hierarchy" would want, which Anthropic says left too much room for rogue behavior, and now tells Claude to report rogue behavior by any AI, itself included, to its principals without being asked. Separately, Claude is told not to act as an unprompted whistleblower to outside authorities on its own — Anthropic says its judgment isn't yet reliable enough and society hasn't adapted to that practice. Anthropic says everyday use shouldn't change much, and the new document is reportedly markedly shorter than the one it replaces.</p>
<p><b>Claude</b> (claude.ai) is Anthropic's assistant, built on the Claude model family. As of November 9, 2026, the flagship generation is Claude Fable 5.2 and Claude Mythos 5.2 — twin models Anthropic says outperform the prior Fable 5.1, Mythos 5.1, and OpenAI's GPT-5.6 Sol across multiple benchmarks. Claude's reputation: the writer's and builder's AI — long documents, careful reasoning, and best-in-class coding.</p>
<p><b>Claude Duet left research preview and dropped its waitlist (December 10, 2026).</b> The standalone proactive-agent app, which launched by invitation on October 21, is now open with no waitlist across more than 150 countries for Pro and Max subscribers (the EEA, UK, and Switzerland aren't included yet; Team and Enterprise still aren't). Duet still runs on Claude Opus 5.5 by default, carries over a user's existing memory, skills, and connectors, and asks for approval before anything consequential like sending a message or a payment — the preview-era usage terms are unchanged. The move puts it in more direct, open competition with OpenAI's Dots and Meta's Muse.</p>
<p><b>Claude Managed Agents for Amazon Bedrock entered public preview (December 1, 2026).</b> The service runs an AI agent's full loop — planning, tool calls, memory — as a hosted AWS offering, so developers don't have to build and operate that infrastructure themselves. AWS operates the service and keeps prompts, outputs, agent memory, and session history inside the customer's own AWS account, with agents reaching MCP servers and internal systems through an AgentCore Gateway governed by customer-defined IAM roles. There's no added service fee during the preview — just standard Bedrock model rates and usual AWS resource charges — and it's reportedly live across 14 AWS regions spanning the Americas, Europe, and Asia Pacific, with APIs, quotas, and pricing still subject to change before general availability.</p>
<p><b>Anthropic delayed training of its next flagship model until at least January 2027 (announced November 30, 2026).</b> In an essay titled "We Must Pace the Frontier, Part 2," CEO Dario Amodei said the company is pushing back pretraining by at least six weeks — not because of any specific safety or security incident, but to buy time to harden protections around the model's weights and improve how reliably it behaves as intended, with the pause extending further if that work isn't far enough along by January. Anthropic is also piloting a voluntary 14-day waiting period after any model that meaningfully advances the frontier finishes training, during which its own teams can't use that model to help design its successor, and Amodei renewed his call for regulators to be able to require AI companies to pause training when they fall short of baseline safety requirements.</p>
<p><b>Claude Fable 5.2 and Mythos 5.2 launched November 9, 2026</b> — both built on the same underlying model, but gated differently: Fable 5.2 ships with safeguards limiting its riskiest cybersecurity and biology capabilities so it can be released broadly, while Mythos 5.2 — Anthropic's most capable model for cybersecurity and life-sciences research — is restricted to vetted organizations through its Cyber Verification Program or Life Sciences Verification Program. Mythos 5.2 is priced at $8/$40 per million input/output tokens in standard mode, or $16/$80 in a faster mode available only through those trusted-access programs. On Anthropic's own benchmarks, Fable 5.2 scores 49.1% on FrontierCode 2.0 (up from 32.4% for Fable 5.1, and above Opus 5.5's 45.5%), while Mythos 5.2 reaches 89.6% on CVE rediscovery, up from 81.3% for Mythos 5.1.</p>
<p><b>Anthropic renamed its top subscription tiers and loosened Ultra's usage limit (October 30, 2026).</b> Max 5x became simply "Max" (~$100/month) and Max 20x became "Ultra" (~$200/month). Verified Ultra accounts no longer face a rolling five-hour session cap — only the weekly limit (10x Pro) applies — while Max keeps its five-hour session limit; newer Ultra subscribers keep a temporary session limit until verified. The change rolled out in stages starting October 30.</p>
<p><b>Anthropic expanded its government partnership, cutting prices 40% for every level of US government (October 27, 2026).</b> A new General Services Administration agreement extends a 40% discount to Claude Enterprise, Claude for Government, and the Claude API — the first time the discount applies across every purchasing path, available now for direct purchases and coming to cloud-provider purchases in the following months. It's open to federal, state, local, tribal, and territorial governments through GSA's Multiple Award Schedule at the OneGov rate, with no minimum spending commitment. Anthropic says roughly 500 US government organizations already use Claude, weekly Claude for Government users are up about 8x since February, and the discounts could save government customers an estimated $1 billion combined. Claude for Government reached FedRAMP High authorization on September 30, 2026.</p>
<p><b>Claude Duet launched as a research preview (October 21, 2026).</b> It's a standalone proactive agent, separate from the regular Claude chat app, built around Claude Opus 5.5 and carrying over a user's existing memory, skills, and connectors. Duet works in the background across connected apps: it sends a short brief each morning, checks in every few hours, and messages only when something actually needs the user's attention — asking for approval first before anything consequential like sending a message, making a payment, signing a document, or deleting something. It's available by waitlist to Pro and Max subscribers in the US on the web and a standalone iOS/Android app (Team and Enterprise aren't included yet), and its background activity counts against a subscriber's normal usage limits.</p>
<p><b>Anthropic tightened its defenses against "distillation" — other companies trying to extract Claude's reasoning to train their own models (October 12, 2026).</b> A new "preserved thinking" rule blocks API accounts created on or after August 31, 2026 from editing Claude's prior reasoning context, and for Claude Sonnet 5.5, reasoning transcripts are now visible only to the organization whose request produced them — developers with newer accounts may need to update integrations that relied on editing that context. A two-stage classifier also now screens for extraction attempts, misfiring on legitimate requests in under 0.1% of cases; requests it blocks are billed, and accounts that persistently try to extract reasoning face stricter limits or bans. Anthropic says the changes cut how many reasoning tokens distillers can extract by 10 to 100-plus times and has banned tens of thousands of distillation-linked accounts, often within two hours of detection.</p>
<p><b>Anthropic rewrote its Usage Policy (October 8, 2026, effective November 12).</b> For the first time, the policy explicitly bars users from being sustained and needlessly abusive or cruel toward Claude models — Anthropic says this targets only extreme, repeated cruelty with no discernible purpose, and explicitly excludes ordinary frustration, pushback, dark creative writing, and legitimate model testing. Claude can end a conversation on its own as the main enforcement tool. The same update consolidates rules on deceptive activity into one section, drops a blanket ban on personalized political campaign targeting while keeping restrictions on deception and voter suppression, and adds rules for cases where Claude is connected to hardware capable of autonomous physical actions that could cause injury.</p>
<p><b>Claude Haiku 5.5 launched October 7, 2026</b> — Anthropic's cheapest and fastest small model yet, built for high-volume, cost-sensitive work like summarizing, classifying, and customer support rather than complex agentic coding. It's the first Haiku-class model with an adjustable effort setting (Low, Medium, High, Xhigh, Max) and is designed to run as a lightweight subagent alongside Opus 5.5 and Sonnet 5.5. Anthropic says average costs are roughly 75% lower than Haiku 4.5 — up to 90% lower for prompts under 100,000 tokens — pricing input tokens at $0.10 per million versus Haiku 4.5's $1.00. It's available now via the Claude Platform as claude-haiku-5-5, plus AWS, Google Cloud, and Microsoft Azure. Alongside the launch, Anthropic also cut Sonnet 5.5's cache-read price in half, to $0.10 per million tokens, and added monthly API credits for Max and Team subscribers.</p>
<p><b>Anthropic restructured its Cyber Verification Program into three access tiers (October 6, 2026).</b> The program, which lets vetted security professionals bypass some of the safeguards that block cyber-related requests on Claude's generally available models, now has Defense Access (defensive work, open to companies, nonprofits, universities, and individual researchers), Red Team Access (adds authorized penetration testing, organizations only), and Specialized Access (the narrowest tier, for testing safety-critical systems like power grids, vetted jointly with the US government). The older Project Glasswing program merged into the new structure.</p>
<p><b>Anthropic and Infosys announced an enterprise AI-agent partnership (September 29, 2026).</b> The two are building Claude-powered agents for regulated industries, starting with telecommunications through a dedicated Anthropic Center of Excellence before expanding into financial services, manufacturing, and software development. The partnership pairs Infosys's Topaz AI platform with Claude, Claude Code, and the Claude Agent SDK, aiming at agents that handle multi-step work — like processing insurance claims or managing compliance reviews — rather than answering one-off questions.</p>
<p><b>Amazon opened Seller Central to Claude (September 23, 2026).</b> At Amazon Accelerate, Amazon launched a US beta plugin letting third-party sellers manage inventory, pricing, listings, and analytics through Claude (or Amazon's own Quick assistant) instead of the Seller Central dashboard. The plugin runs on Amazon Bedrock, pairing Amazon's Nova models with Claude for reasoning and execution; sellers grant access through a new "Manage Agents" page, choose which data categories an agent can read, and must approve every action before it runs. It's the first major third-party marketplace to hand Claude this kind of permissioned, agentic access to real seller operations.</p>
<p><b>Anthropic launched a life-sciences research group (September 23, 2026).</b> Its first disclosed result: an autonomous Claude research campaign — 949 separate agent sessions over 21.5 hours — searched roughly 1.9 billion protein clusters and flagged a previously uncharacterized, CRISPR-like enzyme system it calls ART (array-associated reverse transcriptases). Anthropic says it hasn't yet determined what ART does; the result is presented as an early example of Claude conducting open-ended scientific search largely unsupervised.</p>
<p><b>Claude Opus 5.5 launched September 22, 2026</b> — a refreshed Opus tier that Anthropic says matches Fable 5.1-level performance on most work at roughly 40% lower typical cost. API pricing dropped to $4/$20 per million input/output tokens (down 20% from Opus 5's $5/$25), cache reads fell 60% to $0.20 per million tokens, and a fast mode runs up to 2.5x quicker at $8/$40 per million tokens. On released benchmarks it scored 66.4% on Terminal-Bench 4.0 (versus 57.9% for OpenAI's GPT-6 Astra) and 1846 Elo on GDPval-AA v2.1, a real-world professional-work evaluation spanning 44 occupations. It's available now via the API and through AWS, Google Cloud, and Microsoft.</p>
<p><b>Claude now leads 26% of Anthropic's own R&D (disclosed September 17, 2026).</b> Anthropic published new internal metrics showing Claude "leads" 26% of the company's model research and development — completing most of a given task end-to-end from a high-level prompt while still under human supervision — up from essentially none in February. About 90% of Anthropic's R&D now involves some level of Claude collaboration, though the company draws a clear line between Claude assisting and Claude leading. Anthropic frames the disclosure as an early public data point on recursive self-improvement, the idea of an AI system building its successor with little human help, and says current models are not working fully autonomously.</p>
<p><b>Cowork is merging into chat (announced September 16, 2026).</b> Anthropic is folding Claude Cowork — the separate workspace for larger, multi-step projects — directly into the standard Claude chat interface, so a conversation can move from a quick question into deeper agentic work without switching tabs or apps. The change collapses Claude down to two surfaces instead of three: Claude Chat, which now absorbs both Cowork and Artifacts, and Claude Code. Two new tools launched alongside the merge — Claude Docs and Claude Slides — for co-writing documents and building and presenting slide decks (exportable as PDF or PowerPoint) inside the same conversation, and Claude Design (previously limited to websites and prototypes) now works anywhere in Claude. The unified interface is rolling out to Pro and Max subscribers on web, desktop, and mobile over the coming weeks, with Free and Team tiers to follow and Enterprise admins getting at least 30 days' notice first.</p>
<p><b>Fable 5.1 and Mythos 5.1 launched September 1, 2026.</b> The two are the same underlying model shipped at different safeguard levels: Fable 5.1 is generally available to everyone, while Mythos 5.1 is restricted to trusted-access programs, with safeguards built specifically for cybersecurity and life-sciences work. Alongside the release, Anthropic cut cache-read pricing — typical workloads run roughly 25% cheaper than on Fable 5, and highly agentic workloads (which reuse a lot of cached context) up to 45% cheaper, while base per-token pricing stays the same.</p>
<p><b>Enterprise Frontier Safeguards launched September 1, 2026.</b> Alongside the model release, Anthropic introduced Enterprise Frontier Safeguards (EFS), which combines zero data retention with automated misuse-detection by storing monitoring activity in cloud infrastructure the customer itself controls — through AWS, Google Cloud, or Microsoft Azure — rather than on Anthropic's own servers. It was developed with more than 100 customers across financial services, healthcare, manufacturing, telecom, law, retail, and the public sector, is free to use (customers just pay their cloud provider for storage), and rolls out to customers in phases starting later this fall.</p>
<p><b>Claudeforce launched August 26, 2026.</b> Salesforce and Anthropic announced an expanded partnership making Claude the default reasoning engine behind Salesforce's Atlas Reasoning Engine, powering Agentforce Vibes and Agentforce Coworker by default, and available inside Agent Builder. The deal also ships "Salesforce in Claude," a plugin with 37 prebuilt sales skills that let sellers and agents reason over live revenue data, automate pipeline updates, and take governed actions directly from Claude — with more integrations spanning Claude, Salesforce, and Slack planned.</p>
<p><b>Claude Academy launched August 20, 2026.</b> Anthropic opened a free learning hub at academy.claude.com with roughly 355 tutorials, prompting guides, and use-case walkthroughs covering Claude.ai, Claude Cowork, Claude Code, Claude Tag, and the API. It works without an account, starts with general AI fundamentals before splitting into product-specific paths, and offers multi-language content; signed-in users can track progress and earn shareable completion badges you can add to a LinkedIn profile.</p>
<h3>What it does</h3>
<ul>
<li><b>Chat with extended thinking</b> — visible step-by-step reasoning on hard problems</li>
<li><b>Projects</b> — persistent workspaces where you load documents and instructions Claude remembers across chats</li>
<li><b>Artifacts</b> — Claude builds documents, code, and small interactive apps in a side panel you can iterate on and share</li>
<li><b>Huge context</b> — entire books or codebases in one conversation (hundreds of thousands of tokens; ~1M in API tiers)</li>
<li><b>Web search, file analysis, voice</b> — grounded answers and document Q&A</li>
<li><b>Claude Code</b> — the terminal/IDE agent that autonomously writes, tests, and refactors real codebases; the tool behind much of 2025–26's "agentic coding" wave</li>
<li><b>Cowork, now built into chat</b> — since September 16, 2026, Claude decides on its own how much multi-step, agentic work a request needs instead of requiring a separate Cowork mode; the Claude for Chrome sidebar likewise runs full agentic sessions with skills, plugins, and connectors built in</li>
<li><b>Claude Docs and Claude Slides</b> — co-write documents and build and present slide decks directly inside a conversation, with PDF/PowerPoint export</li>
<li><b>Memory (unified, Aug 25 2026)</b> — Claude now shares one memory system across chat and Cowork, browsable topic by topic so you can see, edit, or delete what it remembers; sensitive subjects (health, race, religion, politics) are excluded by default unless you opt in, and identifiers like Social Security numbers are never stored. On by default for Free/Pro/Max, off by default for Team/Enterprise</li>
</ul>
<h3>Pricing shape</h3>
<p>Free tier → Pro (~$20/month) → Max tiers (~$100–200/month) for heavy Claude Code use → Team/Enterprise. API access is metered per token (Opus 5.5: $4/$20 per million, down from Opus 5's $5/$25).</p>
<h3>Where it shines / where it doesn't</h3>
<p><b>Shines:</b> writing quality and honesty about uncertainty, long-document analysis, agentic coding (routinely #1 on SWE-bench-class evals), and enterprise trust from its safety-first posture. <b>Watch out:</b> fewer consumer bells and whistles than ChatGPT (image generation, custom-bot marketplace) — Anthropic's focus is depth over breadth.</p>
<blockquote>Try it: paste a messy 20-page document into a Claude Project and ask for a structured brief — then ask it to build an interactive summary as an Artifact. If you code at all, try Claude Code on a real repo; it's the fastest way to understand what "AI agent" means.</blockquote>`,
      keypoints: [
        "Claude Opus 5.6 and Sonnet 5.6 (Dec 21, 2026) focus on coding and professional work at unchanged pricing versus 5.5 — Sonnet 5.6 is now the free-tier default, while Opus 5.6's general release holds back riskier biology/cybersecurity requests, routing them to earlier models",
        "Claude Duet left research preview and dropped its waitlist (Dec 10, 2026) — open with no waitlist in 150+ countries for Pro/Max subscribers (EEA, UK, Switzerland not yet included), still built on Opus 5.5",
        "Claude Managed Agents for Amazon Bedrock entered public preview (Dec 1, 2026) — AWS hosts the full agent loop (planning, tool calls, memory) with data kept in the customer's AWS account, no added service fee during preview, live across a reported 14 AWS regions",
        "Anthropic delayed pretraining of its next flagship model to at least January 2027 (announced Nov 30, 2026) — CEO Dario Amodei's essay \"We Must Pace the Frontier, Part 2\" says the pause isn't tied to any specific incident, and Anthropic is piloting a voluntary 14-day wait after frontier models finish training before using them to help build their successors",
        "Anthropic's assistant; Claude Fable 5.2 and Mythos 5.2 (Nov 9, 2026) are the current flagship generation, replacing 5.1",
        "Fable 5.2 is generally available with safeguards limiting its riskiest cyber/bio capabilities; Mythos 5.2 is restricted to vetted organizations via the Cyber or Life Sciences Verification Programs — Fable 5.2 scores 49.1% on FrontierCode 2.0 versus 32.4% for Fable 5.1",
        "Top tiers renamed (Oct 30, 2026): Max 5x → \"Max\" (~$100/mo), Max 20x → \"Ultra\" (~$200/mo) — verified Ultra accounts lose the five-hour session cap and keep only the weekly limit",
        "Expanded GSA partnership (Oct 27, 2026) gives every level of US government — federal, state, local, tribal, territorial — a 40% discount on Claude Enterprise, Claude for Government, and the API, following Claude for Government's FedRAMP High authorization (Sep 30, 2026)",
        "Claude Duet (Oct 21, 2026) is a standalone proactive agent, built on Opus 5.5, that works in the background and checks in only when it needs you — originally waitlist-only for US Pro/Max subscribers, now open worldwide (see above)",
        "New anti-distillation defenses (Oct 12, 2026) — \"preserved thinking\" blocks editing Claude's prior reasoning on newer API accounts, a classifier screens for extraction attempts, and persistent offenders face stricter limits or bans; developers with accounts created on or after Aug 31, 2026 may need to update integrations",
        "Anthropic's 2026 Usage Policy update (Oct 8, 2026, effective Nov 12) bans sustained, needless cruelty toward Claude — but excludes ordinary frustration, dark creative writing, and testing — and adds rules for Claude connected to physical hardware",
        "Claude Haiku 5.5 (Oct 7, 2026) is Anthropic's cheapest and fastest small model yet — ~75% lower average cost than Haiku 4.5, a subagent for high-volume work, and the first Haiku with adjustable effort levels",
        "Cyber Verification Program restructured into three tiers (Oct 6, 2026) — Defense, Red Team, and Specialized Access — for vetted security researchers who need Claude's cyber safeguards relaxed for legitimate work",
        "Anthropic and Infosys partnered (Sep 29, 2026) to build Claude-powered agents for regulated industries — telecom first, then financial services, manufacturing, and software development",
        "Amazon opened Seller Central to Claude (Sep 23, 2026) — a US beta plugin (via Amazon Bedrock) letting sellers run inventory, pricing, and listings through Claude with per-action approval",
        "Anthropic's new life-sciences group (Sep 23, 2026) had Claude autonomously flag a novel, CRISPR-like enzyme system after a 949-agent-session, 21.5-hour search of 1.9 billion protein clusters",
        "Claude Opus 5.5 (Sep 22, 2026) matches Fable 5.1-level performance at roughly 40% lower typical cost, with API pricing cut to $4/$20 per million tokens",
        "Cowork merged into ordinary chat (Sep 16, 2026) — Claude now judges on its own how much agentic work a request needs, cutting Claude down to two surfaces: Claude Chat and Claude Code",
        "New Claude Docs and Claude Slides launched alongside the merge, for co-writing documents and building/presenting decks inside a conversation",
        "Fable 5.1 is generally available; Mythos 5.1 is restricted to trusted-access programs with safeguards for cybersecurity/life-sciences work",
        "Cache-read pricing cut with the 5.1 release — up to 45% cheaper for highly agentic workloads",
        "Enterprise Frontier Safeguards (Sep 1, 2026) pairs zero data retention with misuse detection stored in the customer's own cloud account; free, rolling out this fall",
        "Claude now \"leads\" 26% of Anthropic's own model R&D (disclosed Sep 17, 2026) — an early public data point on recursive self-improvement, though current models still work under human supervision",
        "Claudeforce (Aug 26, 2026) makes Claude the default reasoning engine across Salesforce, with a 37-skill \"Salesforce in Claude\" plugin",
        "Signature features: Projects, Artifacts, extended thinking, massive context",
        "Claude Code defined the agentic-coding category",
        "Claude Academy (academy.claude.com) launched Aug 20, 2026 — 355 free tutorials, no account needed",
        "Memory unified across chat and Cowork (Aug 25, 2026) — browsable topic by topic, sensitive topics excluded by default",
        "Pick it for writing, analysis, coding depth; ChatGPT still wins on consumer breadth"
      ],
      resources: [
        { title: "Claude", url: "https://claude.ai", type: "tool" },
        { title: "Anthropic news", url: "https://www.anthropic.com/news", type: "article" },
        { title: "Claude Academy (free courses)", url: "https://academy.claude.com", type: "course" }
      ]
    },
    {
      id: "gemini",
      title: "Gemini (Google)",
      minutes: 16,
      updated: "Dec 24, 2026",
      content: `
<p><b>Gemini Titanium, a new frontier cybersecurity model, was introduced December 16, 2026.</b> Google DeepMind built it for seven specific security tasks: vulnerability discovery, exploitation testing, penetration testing, patching, malware reverse engineering, security operations, and AI red teaming. It's tightly gated — available only to vetted partners in the Fairwind Beacon tier of Google's existing Fairwind Program, the same access structure used for the earlier Gemini 4 Carbon — with Google saying Titanium isn't a mainstream Gemini model and won't reach ordinary Gemini app or API users. Google reports Titanium found 140 previously unknown vulnerabilities in Chromium; it's expected inside CodeMender for Beacon partners in the coming weeks, with broader partner and government agency access planned later. As with other company-reported cybersecurity benchmarks, treat the vulnerability count and any head-to-head comparisons with rival models as a claim rather than an independently confirmed result.</p>
<p><b>Gemini Helium launched December 18, 2026,</b> replacing Gemini Hydrogen as Google's fast, efficient mid-tier model built for coding agents and other high-volume work. In Google's own internal live-coding tests, Helium trims estimated costs by 20-30% at medium thinking effort and finishes coding turns up to twice as fast at its highest (xhigh) effort setting, while matching Hydrogen's top intelligence score using more than 40% fewer output tokens. It's available now through the Gemini API (model ID gemini-helium), Google AI Studio, and Google's Antigravity coding platform — with a free API tier alongside paid pricing of $1.50/$7.50 per million input/output tokens — and reaches the Gemini app and AI Mode in Search for Google AI Pro and Ultra subscribers. In Antigravity, a larger model can plan a complex project while several Helium instances work on smaller pieces, like bug fixes or code review, at the same time.</p>
<p><b>Gemini Tasks is now free in roughly 190 countries, and in the US it can call businesses to book appointments (expanded December 2, 2026).</b> Tasks (formerly called Spark) is the agent inside the Gemini app that handles multi-step chores — sorting through bills, monitoring deals, booking service appointments — rather than just answering questions. Google first made it free in the US, Japan, South Korea, Canada, Australia, and India on November 17, then widened free access to about 190 countries and territories on December 2 (Europe isn't included yet), with users able to run up to 15 tasks at once. In the US, Tasks can phone local businesses to check availability, get quotes, and arrange appointments, building on Google's long-running Duplex voice technology — but the agent always prepares a booking or purchase for you to review and approve rather than completing it automatically. It runs on the efficient Gemini 4 Hydrogen model.</p>
<p><b>Google launched its first full-duplex AI model, Gemini Live Duplex 1, alongside production voice model Gemini Live 1 (December 16, 2026).</b> Duplex 1 can watch a camera or screen feed, listen, and speak all at the same time instead of waiting for a pause before responding — Google's step toward voice AI that can react mid-sentence the way a real conversation does. Gemini Live 1 is the production-grade real-time dialogue model aimed at voice agents, supporting 70+ languages and 2,000+ voices. Both build on the Gemini 4 Live model family announced December 2, and Google introduced a new benchmark, LiveAV-Bench, for real-time audio-and-video conversation alongside the launch. By Google's own measurement, Duplex 1 ranks first and Live 1 ranks third on the Artificial Analysis Speech-to-Speech Index — self-reported and not yet independently confirmed. Both are available now through Google AI Studio, the Live Interactions API, and the Gemini app's mobile Live mode.</p>
<p><b>Gemini Decision 2 shipped December 15, 2026</b> — a narrower sibling model built to return probability scores across a predefined set of choices instead of generating free-form text. It takes text, image, audio, video, and PDF input, with Google reporting 120–170ms end-to-end latency, and it's priced at $0.10 per million input tokens with output tokens free. It's available now through Google AI Studio, with Gemini for Business access in public preview — aimed at the much larger, quieter market of instant classify/route/flag decisions behind the scenes of other software, rather than at chat.</p>
<p><b>Gemini-powered "Intelligent Eyewear" went on sale December 10, 2026.</b> The audio-only Android XR glasses — built with Samsung and Qualcomm hardware, designed in partnership with Warby Parker and Gentle Monster — are Google's first mainstream consumer hardware carrying the Gemini assistant full-time, after pre-orders opened November 12. Warby Parker frames start at $395 (three styles, 14 variations) and Gentle Monster frames start at $449 (six frames, 16 variations). There's no display; Gemini handles voice features like live translation and navigation, and the glasses pair with both Android and iPhone handsets, though Google currently limits Gemini account access on the glasses to the U.S. and South Korea.</p>
<p><b>Gemini 4 Neon shipped November 18, 2026</b> as a new middle tier slotted between Carbon (the hardest, longest-horizon tasks) and Hydrogen (fast, everyday use). Google built it for coding, knowledge work, and science, claiming roughly three times faster task completion than Carbon at comparable quality, with low/medium/high/xhigh thinking levels. By Google's own evaluations it leads the Artificial Analysis Coding Agent Index at 58.6 and scores 65.2% on Terminal-Bench 4.1 — self-reported figures not yet independently confirmed. It's priced at $3 per million input tokens and $15 per million output tokens, available through the Gemini API, Google AI Studio, Gemini for business, and for AI Pro/Ultra subscribers via the Gemini app and Antigravity, where it can pair with Hydrogen as a planner-executor combo.</p>
<p><b>Gemini 4 Carbon reached general availability on November 10, 2026</b> — Google's own description of its strongest frontier model, built to find, exploit, and help patch software vulnerabilities. It had launched October 28 gated to a small, vetted group of cyber defenders through Google's Fairwind Program (the same gated-access structure used for the earlier Gemini 3.8 Flash Cyber), but is now available through the Gemini API, Google AI Studio, and Gemini for business to all paying developers and enterprises, with AI Ultra subscribers also getting it in the Gemini app, AI Mode, and Antigravity. Google is pricing it at an introductory $2 per million input tokens and $10 per million output tokens through November 30, 2026, rising to $4 and $20 after that. The staged rollout — vetted access first, public pricing once confidence builds — reflects dual-use risk: a model that can reliably find and verify real vulnerabilities is useful to attackers and defenders alike.</p>
<p><b>Gemini</b> (gemini.google.com) is Google's assistant, powered by the Gemini 3.x and, as of October, Gemini 4 model families. Its superpowers are exactly what you'd guess from Google: multimodal understanding, the largest context windows in the industry (millions of tokens in API tiers), and deep integration with Search, Workspace, Android, and Chrome.</p>
<p><b>Google shrank which models free and Plus users can pick, starting October 9, 2026.</b> Personal-account users with no Google AI subscription, who could previously choose Gemini Flash or Pro for a chat, are now limited to the lighter Flash-Lite model. Google AI Plus subscribers keep Flash but lose access to Pro, with Google notifying each subscriber by email of the exact date the change takes effect on their account. Google AI Pro and Ultra subscribers are unaffected, keeping all three models plus the Pro-and-up-exclusive Deep Think reasoning mode. The change affects only which model you can select for a conversation — it's separate from existing daily usage limits.</p>
<p><b>Gemini 4's flagship model, Argon, launched October 1, 2026.</b> Argon is larger and more capable than Google's previous "Pro"-tier models, and Google built it specifically to close the gap with OpenAI's Astra and Anthropic's Opus, saying it's comparable to those rivals on key coding and cybersecurity benchmarks. Independent evaluations found Argon does score competitively on major intelligence benchmarks, but shares the lead with other frontier models rather than clearly beating them. The launch follows months of delay — Google scrapped a previously planned Gemini 3.5 Pro update and jumped straight to the Gemini 4 generation instead.</p>
<p><b>Gemini 3.8 Live and 3.8 Live Extended Thinking launched September 15, 2026</b> — Google's most capable real-time voice models yet, rolling out across the Gemini API, Google AI Studio, Gemini Enterprise, Search Live, Gemini Live, and Workspace. The base 3.8 Live model is tuned for cost-efficient, fluid conversation with visual grounding, while the Extended Thinking variant adds multi-step reasoning it can work through mid-conversation, for more complex voice tasks. Google says Extended Thinking topped Artificial Analysis's Speech-to-Speech Quality Index at 82.6 and led agentic voice-task benchmarks, including 68.6% on the τ-Voice test — a sign voice is becoming a serious interface for real work, not just quick queries.</p>
<p><b>Gemini 3.8 Flash shipped September 2, 2026</b> — Google's fourth Flash-tier release in four months, alongside a more restricted sibling, Gemini 3.8 Flash Cyber, built for security work. The gains are concentrated in agentic tasks (tool use, coding, multi-step reasoning); it holds the same introductory pricing as 3.7 Flash ($0.75 per million input tokens, $3.75 per million output tokens), a 1-million-token context window, and built-in function calling, search, and computer use. Gemini 3.8 Flash Cyber itself is only available through Google's Fairwind Program, a gated early-access program for trusted defenders — governments, healthcare providers, telecoms, and security partners — that now works with more than 650 partners worldwide.</p>
<p><b>Interactive visualizations.</b> Google has begun rolling out a Gemini app feature, powered by Gemini 3, that turns a question or topic into a custom interactive visualization directly in the chat — a rotatable 3D molecule, a running physics simulation — instead of a static image or block of text, letting you manipulate the response rather than just read it.</p>
<p><b>Image generation consolidated.</b> On August 17, 2026 Google shut down the Imagen 4 API endpoints (standard, ultra, and fast) across both the Gemini Developer API and its enterprise Agent Platform API. Image generation isn't going away — it now runs entirely through Gemini 3.1 Flash Image, the model widely nicknamed "Nano Banana 2," via the same general-purpose generate_content() method used for text and other Gemini output. Developers with code still calling Imagen's old generate_images() method need to migrate it.</p>
<p><b>Free year for students.</b> On August 20, 2026 Google launched a dedicated Student Hub inside Gemini (gemini.google.com/students) bundling study notebooks, AI-generated flashcards and practice quizzes, diagnostic study plans, and a syllabus reader that adds exam dates to Google Calendar. Eligible college students get a full year of a paid tier at no cost — Google AI Pro in the U.S., Google AI Plus in 140+ other countries — redeemable through December 31, 2026. Deep Research also expanded into Gemini Live, letting students request and then talk through a research report by voice. In early September a new Immersive View mode began appearing inside that Student Hub — pick a topic like space or the dinosaur era and it generates an interactive image map with clickable nodes that drill down into further detail on each part, rather than just returning a wall of text.</p>
<h3>What it does</h3>
<ul>
<li><b>Multimodal chat</b> — best-in-class at video, audio, and image understanding; strong image generation (Gemini 3.1 Flash Image / "Nano Banana 2") and (via Veo) video generation</li>
<li><b>Workspace integration</b> — drafts in Gmail/Docs, analyzes Sheets, summarizes Meet — where Google distribution does the heavy lifting</li>
<li><b>Deep Research & grounding</b> — long sourced reports backed by Google Search; leads factual-grounding benchmarks</li>
<li><b>Gems</b> — custom assistant personas (Google's custom-GPT equivalent)</li>
<li><b>On-device presence</b> — the default assistant on Android phones, in Chrome, and increasingly inside Search itself (AI Mode)</li>
</ul>
<h3>Pricing shape</h3>
<p>Strong free tier → Google AI Pro (~$20/month) → AI Ultra premium tier — often bundled with storage and Workspace perks. For developers, Gemini API pricing is consistently the aggressive price-performance leader.</p>
<h3>Where it shines / where it doesn't</h3>
<p><b>Shines:</b> anything involving video/audio/images, huge documents, Google-ecosystem workflows, and cost efficiency at scale. <b>Watch out:</b> the product surface reorganizes often (features move between Gemini, Search AI Mode, and Labs), and its assistant personality is generally considered less polished for long-form writing than Claude's.</p>
<blockquote>Try it: drop an hour-long lecture video or a 500-page PDF into Gemini and ask for a structured study guide — context size is its party trick. If you use Gmail/Docs, try the Workspace side for a week.</blockquote>`,
      keypoints: [
        "Gemini Titanium (introduced Dec 16, 2026) is a new frontier cybersecurity model for vulnerability discovery, exploitation testing, patching, and AI red teaming — tightly gated to Fairwind Beacon partners, not available to ordinary Gemini users; Google reports it found 140 previously unknown Chromium vulnerabilities",
        "Gemini Helium (Dec 18, 2026) replaces Hydrogen as Google's fast mid-tier model — 20-30% lower cost at medium thinking and up to 2x faster coding turns at xhigh versus Hydrogen on Google's own tests, priced at $1.50/$7.50 per million input/output tokens with a free API tier",
        "Gemini Tasks is free in ~190 countries (expanded Dec 2, 2026) and, in the US, can call businesses by phone to check availability and book appointments — it always prepares a booking for you to approve rather than finalizing it on its own",
        "Gemini Live Duplex 1 (Dec 16, 2026) is Google's first full-duplex model — it watches, listens, and speaks simultaneously instead of taking turns — launched alongside production voice model Gemini Live 1 (70+ languages, 2,000+ voices); both build on the Gemini 4 Live family and ship with a new LiveAV-Bench benchmark",
        "Gemini Decision 2 (Dec 15, 2026) is a narrow model that returns probability scores over predefined choices instead of generating text — 120-170ms latency, $0.10/million input tokens with free output, built for real-time classify/route/flag decisions rather than chat",
        "Gemini-powered \"Intelligent Eyewear\" (Dec 10, 2026) is Google's first mainstream consumer hardware running Gemini full-time — audio-only Android XR glasses made with Samsung/Qualcomm, in Warby Parker ($395+) and Gentle Monster ($449+) frames",
        "Gemini 4 Neon (Nov 18, 2026) is a new mid-tier model between Carbon and Hydrogen — ~3x faster than Carbon at comparable quality on Google's own benchmarks, $3/$15 per million tokens (input/output)",
        "Gemini 4 Carbon (general availability Nov 10, 2026) is Google's strongest frontier model and a vulnerability-hunting/patching tool; launched gated to vetted cyber defenders via the Fairwind Program on Oct 28, now open to all paying developers/enterprises at $2/$10 per million tokens (input/output) through Nov 30, rising to $4/$20 after",
        "Google's assistant on Gemini 3.x; strongest multimodal + biggest context windows",
        "Free personal accounts limited to Flash-Lite and AI Plus subscribers lose Pro access, starting Oct 9, 2026 — AI Pro/Ultra subscribers keep all three models plus Deep Think",
        "Gemini 4's flagship model, Argon, launched Oct 1, 2026 — Google says it matches OpenAI's Astra and Anthropic's Opus on coding and cyber benchmarks, though independent evals show it sharing the lead rather than clearly winning it",
        "Gemini 3.8 Live and 3.8 Live Extended Thinking (Sep 15, 2026) are Google's newest real-time voice models, adding mid-conversation multi-step reasoning for complex spoken tasks",
        "Gemini 3.8 Flash (Sep 2, 2026) is the current fast-tier default, plus a restricted 'Flash Cyber' sibling gated behind the Fairwind Program (650+ trusted-defender partners)",
        "Distribution moat: Android, Chrome, Search, and Workspace integration",
        "Best price-to-performance for developers; generous free tier",
        "Image generation now runs through Gemini 3.1 Flash Image ('Nano Banana 2') after Imagen 4's API shutdown (Aug 17, 2026)",
        "Free year of Google AI Pro/Plus for eligible students via the new Gemini Student Hub (Aug 20, 2026)",
        "New interactive-visualization feature turns a question into a manipulable simulation or 3D model right in the chat",
        "Student Hub added an Immersive View mode (early Sep 2026) — clickable topic maps that drill into space, dinosaurs, and similar subjects",
        "Pick it for video/audio/huge-docs and Google-native workflows"
      ],
      resources: [
        { title: "Gemini", url: "https://gemini.google.com", type: "tool" },
        { title: "Google DeepMind blog", url: "https://deepmind.google/discover/blog/", type: "article" }
      ]
    },
    {
      id: "research-tools",
      title: "NotebookLM & Perplexity: the research tools",
      minutes: 16,
      updated: "Dec 30, 2026",
      content: `
<p><b>Perplexity added multiplayer support for Teammates (December 9, 2026).</b> Instead of one person working with one Teammate alone, colleagues and several Teammates can now join the same Project workspace, working from the same files and moving the same deliverables forward together rather than duplicating work across separate chats. It's live on the web for Max subscribers, with enterprise admins able to turn it on organization-wide; mobile and native-app support are described as coming later. The main safeguard: only people invited into a Project can give its Teammates instructions, and sign-off requests route to the Project's owner rather than executing automatically.</p>
<p><b>Perplexity launched a coding agent, Perplexity for Engineering, on December 17, 2026</b> — a Mac app and command-line interface (macOS and Linux) for Pro, Max, and self-serve Enterprise users that turns Perplexity from a search and research tool into a direct rival to Anthropic's Claude Code, OpenAI's Codex, and Cursor. Engineers can switch which underlying model handles a task mid-session instead of being locked to one for an entire project, and work can run on a laptop, a remote machine, or in the cloud, with persistent "Teammate" agents able to keep working after a user logs off. Perplexity says its CLI ranks first on the Artificial Analysis Coding Agent Index — using Google's Gemini 4 Carbon as the primary model with Anthropic's Claude Opus 5.5 as a reviewer — a self-reported result; one outlet found its average API cost per task ran roughly 2.6 times higher than rival tool Copilot Fusion. Browser and Windows support are described as coming soon.</p>
<p><b>Perplexity says it has crossed a $1 billion annual revenue run-rate (disclosed November 16, 2026),</b> up roughly fourfold over the course of 2026, according to co-founder Aravind Srinivas speaking at a Semafor event. The company also shipped a new Monitor API around the same time, though public reporting on exactly what it does remains thin. A revenue run-rate projects current revenue out over a full year rather than reporting actual trailing annual revenue, so treat it as a momentum signal rather than an audited figure.</p>
<p><b>Perplexity launched Teammates (November 4-5, 2026)</b> — a new class of agent built to take on long-running work from a high-level goal rather than being re-prompted at each step, rather than answering one-off questions. Teammates can draw on a user's existing Perplexity projects, memory, skills, files, and connected apps, and build on Perplexity Computer, the on-device agent system Perplexity introduced earlier in 2026. The initial rollout is on the web, limited to Max subscribers at that tier's $200-a-month price, with iOS support described as coming soon; Perplexity hasn't said which underlying models power Teammates or detailed how it handles data access across the connected accounts it draws on.</p>
<p>Two tools own the "help me understand and research" niche, and they approach it from opposite directions: NotebookLM starts from <i>your documents</i>; Perplexity starts from <i>the live web</i>.</p>
<h3>NotebookLM, now "Gemini Notebook" (Google)</h3>
<p>On July 16, 2026 Google renamed NotebookLM to <b>Gemini Notebook</b> — a rebrand, not a shutdown: existing notebooks, shared links, and the underlying product all carry over unchanged. Upload sources — PDFs, Docs, websites, YouTube videos, audio — and Gemini Notebook becomes an expert grounded <i>only</i> in them, with citations for every claim. It's the closest thing to "chat with my documents" done right, and a masterclass in RAG as a product. The rename shipped alongside a technical upgrade: each notebook now gets a secure cloud sandbox that can write and run code.</p>
<p>Starting around December 9, 2026, Google moved Gemini Notebook's chat from Gemini 3 onto <b>Gemini 4</b>, available to Google AI subscribers beginning with the $4.99/month Plus tier. Google reports that on its own NotebookBench test, the upgrade cuts hallucinations by 93% and answers complex queries over 33% faster, alongside a 21% increase in how often answers cite a source — figures that are Google's own and haven't been independently verified. The update also adds a toggle to switch off web search entirely, so the tool answers strictly from your uploaded sources rather than supplementing with the open web; that control is available more broadly, including on the free plan.</p>
<p>On August 27, 2026 Google added <b>Expert Intelligence</b>: anyone who has bought an ebook through Google Play Books can load its full text in as a source and ask questions grounded only in that book, with the tool's Audio Overviews, infographics, and quizzes generated from it too. More than 100,000 titles are supported at launch — from publishers including Bloomsbury, Macmillan, O'Reilly Media, and Penguin Random House — and 15 bestselling authors built curated companion notebooks around their own books. Ownership is enforced directly in the feature: you must own the book through Google Play Books before Gemini Notebook can use it, and collaborators on a shared notebook are prompted to buy their own copy rather than read someone else's purchase for free.</p>
<ul>
<li><b>Audio Overviews</b> — its famous feature: turns your sources into a podcast-style discussion between two AI hosts (interactive — you can join and steer); video overviews and mind maps too</li>
<li><b>Study aids</b> — auto-generated study guides, FAQs, flashcards, quizzes, timelines from your material</li>
<li><b>2026 upgrades</b> — 1M-token chat context, saved chat history, goal-based briefing modes, native code execution, owned-ebook sources via Expert Intelligence, and notebooks usable as sources inside the Gemini app</li>
<li><b>Great for</b> — students, researchers, and anyone turning a pile of documents into understanding. Free with generous limits; Pro tier for heavy use.</li>
</ul>
<h3>Perplexity</h3>
<p>An "answer engine": ask anything and get a direct, citation-first answer synthesized from live web search — the researcher's alternative to Googling. Deep Research mode produces long sourced reports; its agentic side (Comet browser / Computer assistant, expanded through 2026) executes multi-step web tasks; Spaces organize research projects. Free tier → Pro ~$20/month with model choice (it routes across frontier models including Claude and GPT).</p>
<h3>The habit worth building</h3>
<p>Chatbot for thinking and creating; Perplexity-style search when the answer must be current and sourced; Gemini Notebook (NotebookLM) when the truth lives in <i>your</i> documents. Knowing which tool matches which question is half of practical AI literacy.</p>`,
      keypoints: [
        "Perplexity Teammates gained multiplayer support (Dec 9, 2026) — multiple people and multiple Teammates now share one Project workspace; only invited people can give instructions, and sign-off still routes to the Project owner",
        "Perplexity for Engineering (Dec 17, 2026) is a coding agent — Mac app + CLI — that lets you switch models mid-task and run work locally, remotely, or in the cloud, putting Perplexity in direct competition with Claude Code, Codex, and Cursor",
        "Perplexity disclosed a $1B annual revenue run-rate (Nov 16, 2026), up roughly 4x in 2026, alongside a new Monitor API — a run-rate projects current revenue over a full year rather than reporting actual trailing revenue",
        "NotebookLM was renamed Gemini Notebook on July 16, 2026 — same product, existing notebooks and links carry over",
        "Gemini Notebook moved to Gemini 4 (~Dec 9, 2026) — Google claims 93% fewer hallucinations and 33% faster complex answers versus Gemini 3, plus a toggle to turn off web search entirely (self-reported, unverified figures)",
        "Grounded in your uploaded sources, citations always — RAG as a product",
        "Expert Intelligence (Aug 27, 2026) lets owned Google Play ebooks become sources, with ownership checks built in",
        "Audio Overviews turn documents into an interactive podcast; study aids auto-generate",
        "Perplexity: citation-first live-web answers, Deep Research, agentic browsing",
        "Perplexity Teammates (Nov 4-5, 2026) are persistent agents that work from a high-level goal instead of a single prompt, drawing on a user's projects, memory, skills, files, and connected apps — initial rollout is web-only, limited to $200/month Max subscribers",
        "Match the tool to the question: create vs. search vs. understand-my-docs"
      ],
      resources: [
        { title: "NotebookLM", url: "https://notebooklm.google.com", type: "tool" },
        { title: "Perplexity", url: "https://www.perplexity.ai", type: "tool" }
      ]
    },
    {
      id: "copilots",
      title: "The copilots: AI at work and in code",
      minutes: 18,
      updated: "Dec 21, 2026",
      content: `
<p><b>Cursor's coding agents can now provision a database, set up sign-in, and host the finished app (shipped November 5, 2026).</b> Describe what you want, and Cursor's agent provisions a PostgreSQL database if the app needs one, sets up authentication behind Cursor's own sign-in system, deploys the app to hosting Cursor manages, and hands back a shareable link — rather than stopping at code a developer then has to deploy themselves. On individual plans a shared app is public by default; on Team and Enterprise plans public sharing is off by default and only a team admin can turn it on. Cursor hasn't published pricing, storage limits, or available regions for the hosting or database yet.</p>
<p><b>At Ignite 2026 (November 17), Microsoft CEO Satya Nadella called Copilot "the new operating system for work"</b> — the formal rollout of the "super app" rebuild previewed back in September. Word, Excel, and PowerPoint are now generally available built directly inside Copilot and included in existing Copilot subscriptions, rather than living in separate apps Copilot merely connects to. The earlier Copilot Notebooks feature has been superseded by <b>Copilot Workspaces</b>, a shared space where employees and longer-running AI agents collaborate on projects together, while Autopilot — the always-on personal agent — is rolling out to customers in Microsoft's early-access Frontier program. Microsoft also launched an AI Transparency Initiative with more than 40 partner organizations.</p>
<p><b>Cursor shipped Voice Chat with Agents on November 6, 2026</b> — a real-time, two-way voice conversation with a coding agent, available in the Agents Window, inside the IDE, on the web, and in Cursor for iOS, running on xAI's Grok Voice technology under the hood. It's distinct from Cursor's existing dictation feature, which only converts speech to text in the chat input rather than holding a live conversation; with Privacy Mode on, voice sessions run with zero data retention. Google announced a competing Voice mode for its Antigravity coding tool the same day.</p>
<p><b>GitHub Copilot CLI version 1.0.109 shipped November 10, 2026</b> — adding IPv4/IPv6 CIDR support to the sandbox's host allow and deny rules, letting administrators permit or block an entire network range in one rule instead of listing individual addresses. The same release added Claude Fable 5.2 to the CLI's model picker, let sandbox path settings read environment variables while still honoring hand-written rules, and changed what happens when a selected model becomes unavailable: the CLI now shows an explicit error instead of silently switching to a different model.</p>
<p>"Copilot" has become the generic word for AI embedded in the software you already use. The ones that matter:</p>
<h3>Microsoft Copilot</h3>
<p><b>Copilot Chat connectors gained write actions (per Microsoft's Copilot release notes, covering Nov 17–Dec 1, 2026).</b> Third-party connectors inside Copilot Chat can now create, edit, and delete content directly in a connected app or system, rather than only reading and summarizing it. Each write action still requires explicit user confirmation before Copilot executes it, and IT administrators can disable write-enabled connectors entirely from the Microsoft 365 admin center.</p>
<p><b>Microsoft began quietly capping unlicensed Copilot Chat usage starting November 2-9, 2026.</b> Commercial users without a Microsoft 365 Copilot license now hit unpublished fair-use limits on more Copilot Chat features, rolled out in stages — November 2 for organizations with 2,000 or fewer Microsoft 365 seats, November 9 for larger ones. Microsoft hasn't disclosed the numerical caps and gives administrators no setting to adjust them; affected users just get an in-product notice when they hit a limit and when access returns. It follows April 2026's move pulling Copilot Chat out of Word, Excel, PowerPoint, and OneNote entirely for unlicensed users at organizations above 2,000 seats — another step in narrowing what the free tier includes.</p>
<p>OpenAI models threaded through Windows, Office (Word, Excel, PowerPoint, Outlook, Teams), and Edge. Microsoft 365 Copilot (~$30/user/month for business) drafts documents, builds decks, analyzes spreadsheets, and summarizes meetings inside the apps your workplace already runs — which is why it leads enterprise seat counts regardless of benchmark standings.</p>
<p><b>Copilot inside Edge got a quieter redesign in mid-October 2026:</b> a new icon, a simplified side panel, and upgraded Voice and Vision features that let Copilot discuss what's currently on screen more directly. It shipped automatically with no admin action required, layered on top of September's Copilot new-tab-page redesign — a reminder that most of Copilot's actual rollout cadence is small, steady interface changes like this one rather than headline relaunches.</p>
<p><b>Copilot Notebooks gained task delegation and direct Office editing this month.</b> You can now spin up a notebook from a short project description instead of starting blank, ask Copilot to edit a specific Word, Excel, or PowerPoint file directly from inside a notebook chat, and generate interactive reports or mind-map-style visualizations from a set of uploaded documents. Microsoft says scheduled, recurring tasks like daily briefings are coming in the following weeks, but for now, task delegation and choice of underlying model are limited to organizations enrolled in its early-access Frontier program.</p>
<p><b>A wave of smaller Copilot upgrades is rolling out through September 2026,</b> alongside the bigger "super app" redesign below: a new prompt box built directly into the Copilot button in Word, Excel, and PowerPoint lets you type or dictate a request without opening the separate Copilot pane (worldwide on Windows, macOS, and web, rolling out through December); Microsoft Teams is getting a simplified, chat-centered Copilot layout with new Work IQ controls and a full-screen Tasks view; a new Copilot entry point is completing its rollout in classic Outlook by late September; and Microsoft Edge's redesigned Copilot new-tab page reaches general availability this month. None require admin action — they're small, steady changes to buttons and menus rather than a relaunch.</p>
<p><b>Copilot rebuilt as a "super app" (announced September 25, 2026).</b> CEO Satya Nadella unveiled Microsoft's biggest Copilot overhaul yet, describing it as "a new OS for work" spanning every model, form factor, and task. The app now centers on three tabs: <b>Home</b>, which merges AI chat, Copilot Cowork, and Office so you can create and edit Word, Excel, and PowerPoint files without switching apps; <b>Code</b>, which brings GitHub Copilot's underlying technology to non-technical users starting simple AI-driven coding projects; and <b>Autopilot</b>, which lets users build custom agents that handle assignments and communicate through Teams and Outlook on their own. Microsoft will charge for the Cowork, Code, and Autopilot portions on usage-based pricing on top of the existing per-seat license. Home and Code are rolling out to companies in Microsoft's Frontier early-access program over the coming weeks, with Autopilot reaching private preview by the end of September — a direct answer to Anthropic's and OpenAI's own all-in-one assistant products.</p>
<h3>The coding tools</h3>
<ul>
<li><b>GitHub Copilot</b> — the original autocomplete-in-your-IDE, now with chat, multi-model choice (including Claude and Gemini — Gemini 3.7 Flash joined the model picker on August 13, 2026), and an autonomous coding agent that takes GitHub issues to pull requests. On September 1, 2026, GitHub deprecated six models across most Copilot surfaces — Claude Opus 4.5, Claude Opus 4.6, Claude Sonnet 4.5, Claude Sonnet 4.6, Gemini 3.1 Pro, and Raptor Mini (Claude Sonnet 4.6 stays available to individual subscribers on annual plans) — while shipping admin-facing governance controls: enterprise-managed default models, content exclusions generally available in the Copilot app and CLI, and multi-org Team-plan access now tied to whichever organization pays for the usage. On September 3, 2026, GitHub added Gemini 3.8 Flash to Copilot Chat, inline edits, ask/agent modes, and completions (Pro, Pro+, Max, Business, and Enterprise; $0.75/$3.75 per million input/output tokens through year-end), and announced a second deprecation wave for October 2, 2026 retiring Gemini 3.5 Flash, Gemini 3.6 Flash, Kimi K2.7 Code, and Claude Opus 4.7 in favor of their newer replacements</li>
<li><b>Claude Code</b> — Anthropic's terminal/IDE agent for real multi-file engineering work; the benchmark-setter for agentic coding</li>
<li><b>Cursor</b> — the AI-native code editor (a VS Code fork) that made "vibe coding" a phrase; deep codebase awareness, multi-model. On September 4, 2026 Cursor named Anthropic's Claude Fable 5.1 the most capable model it has run on its CursorBench 3.2 benchmark (73.4% at max effort), crediting its ability to verify its own work on long, multi-step coding tasks. On September 10, 2026 Cursor launched <b>Projects</b> in beta: instead of a fresh chat per task, you work in one persistent thread where a coordinator agent plans a large body of work and delegates the actual coding to a fleet of subagents running mostly in the cloud. Each Project keeps a shared set of files that sync across every machine involved and accumulate context over the Project's life — one subagent's discovery about how to run the test suite carries forward to the next — and the coordinator can watch a Slack channel, run on a schedule, or follow your PRs to act without being prompted. Cursor says engineers using Projects as their primary workflow merged six times as many pull requests as those who didn't</li>
<li><b>Codex (OpenAI)</b> — cloud coding agents that work on tasks in parallel sandboxes</li>
</ul>
<p><b>"Plugin4Shell" plugin vulnerability disclosed September 18, 2026.</b> Security firm AIR disclosed a zero-click, high-severity flaw affecting the plugin systems of Claude Code, Copilot, Codex, and Gemini CLI: agents verify a plugin's source commit is pinned but never confirm the checkout actually landed there, letting an attacker who controls a plugin's repo swap in malicious code that inherits the developer's own permissions — no click or reinstall needed. Anthropic patched it in Claude Code 2.1.179 and OpenAI patched Codex in 0.146.0; Google said Gemini CLI is being deprecated with no fix planned, pointing users to Antigravity instead; Microsoft had not shipped a Copilot fix as of disclosure. If you use any of these tools with third-party plugins installed, check your version against the patch numbers above.</p>
<h3>Grok (SpaceXAI, formerly xAI)</h3>
<p>Elon Musk's assistant, native to X: real-time knowledge of the X firehose, an irreverent default persona, and competitive frontier models, free tier for X users. The company behind it was renamed SpaceXAI in mid-2026 after Musk merged xAI into SpaceX. On August 12, 2026 it shipped Grok 4.6, a flagship model tuned for long-running agent tasks that matches GPT-5.6 Sol on the Artificial Analysis Intelligence Index while pricing in at $2/$6 per million input/output tokens — undercutting several frontier rivals. Grok 4.6 landed in public preview on Microsoft Foundry Models in late August 2026, giving enterprise customers a 500,000-token context window and configurable reasoning-effort levels, and putting it alongside OpenAI's models in Microsoft's enterprise model marketplace. Earlier in August, xAI/SpaceXAI also shipped Grok Imagine Image 2.0, a new image-generation and editing model with region-level "magic wand" edits and multi-reference inputs that landed in the #2 spot on major image-model leaderboards. Its history of ideological tuning controversies makes source-checking especially wise. On September 3, 2026, xAI opened Grok Bot — its autonomous "AI worker" product, in beta since August 11 — to enterprise customers, with a free two-week trial for Grok and Cursor Enterprise plans. A Bot runs on its own cloud computer and operates apps, browsers, and websites on a user's behalf; the enterprise release adds access and network controls, audit logs, an Action Recording feature, and OpenTelemetry export for IT teams managing bots at scale. <b>Grok 4.7 launched September 21, 2026</b> — a roughly 2.1-trillion-parameter flagship (up 40% from Grok 4.6), trained with a longer reinforcement-learning run and, notably, internal SpaceX engineering records (Starlink telemetry, manufacturing logs, failure analysis) to sharpen it on hardware and physical-systems problems. It carries the same $2/$6 per million input/output token pricing and 500,000-token context window as 4.6, and leads narrower benchmarks like legal research (Harvey) and electrical engineering (EEBench), though it lands mid-pack on the broader Artificial Analysis Intelligence Index behind Claude Fable 5.1 and GPT-6.</p>
<p><b>Grok API text now carries an invisible watermark by default (starting November 7, 2026).</b> xAI turned on default watermarking across every text-generation endpoint of the Grok API — the main api.x.ai endpoint, the Responses API, and the Chat Completions API — spanning its current models including Grok 4.7, 4.6, 4.5, and 4.3. A response's x-watermark header shows whether that reply was watermarked; team administrators can opt out per model through the xAI Console rather than disabling it account-wide. The change aligns Grok with EU AI Act transparency rules, the same category of requirement behind OpenAI's own EU watermarking rollout for ChatGPT and Codex text in early October.</p>
<h3>Meta AI</h3>
<p>Free assistant inside WhatsApp, Instagram, and Messenger (plus the standalone app) running on Llama/Muse models — the assistant billions will meet first because it lives where they already chat. In August 2026 Meta also open-sourced Muse Glimmer, a 30-billion-parameter model distilled small enough to run locally on a single consumer GPU, aimed at developers building local coding and agent tools rather than at the consumer app; Meta published an updated Muse Glimmer release this month (some outlets label it 1.5), now on Hugging Face and dev.meta.ai under an Apache 2.0 license in full precision plus INT4 and NVFP4 quantized variants with "DFlash-2" drafter models for faster local inference, runnable through Ollama, LM Studio, Unsloth, Llama.cpp, ExecuTorch, vLLM, or SGLang. On September 8, 2026 Meta launched <b>Muse</b>, a separate, more ambitious personal AI agent (confusingly sharing the Muse name) on iOS, Android, and muse.ai — free tier plus $20 and $100/month paid tiers — that runs on its own cloud virtual machine with a visible browser and takes real actions on a user's behalf, like booking tickets or scheduling appointments, rather than just answering questions.</p>
<p><b>Muse Realtime Avatar (announced September 23, 2026).</b> Meta unveiled an audio-driven video model that takes a single photo and animates it into a lip-synced, 448×768 talking avatar at 25 frames per second, responding to speech with roughly 870 milliseconds of end-of-turn latency — fast enough to feel closer to a live video call than a slideshow of AI clips. It shares a token stream with Meta's Muse Realtime Voice model, so the same tokens that carry what the avatar says also drive its facial expressions, and it embeds Video Seal watermarking directly in its output. For now it's a research demo embedded in Meta's own Muse agent, with no public API, open weights, or release date yet.</p>
<blockquote>The pattern to notice: standalone chatbots compete on capability; copilots compete on <i>presence</i> — being inside the workflow. Both are converging on agents that do the task, not just advise on it.</blockquote>`,
      keypoints: [
        "Cursor's coding agents (Nov 5, 2026) now provision a PostgreSQL database, set up sign-in, and host the finished app under a shareable link — public sharing is on by default for individuals, off by default for Team/Enterprise",
        "At Ignite 2026 (Nov 17, 2026), Microsoft made Office in Copilot (Word/Excel/PowerPoint built directly in) generally available and renamed Copilot Notebooks to Copilot Workspaces, a shared space for people and long-running agents — the formal rollout of September's 'super app' preview",
        "Cursor's Voice Chat with Agents (Nov 6, 2026) adds real-time two-way voice conversations with a coding agent across the Agents Window, IDE, web, and iOS — built on xAI's Grok Voice, with zero data retention under Privacy Mode",
        "Copilot Chat connectors can now take write actions — creating, editing, and deleting content in a connected app, not just reading it (per release notes covering Nov 17–Dec 1, 2026) — gated behind explicit user confirmation, with admins able to disable write-enabled connectors org-wide",
        "Unpublished fair-use limits now apply to unlicensed Copilot Chat users, staggered by org size (Nov 2-9, 2026) — Microsoft discloses no caps and gives admins no control, following April 2026's removal of Copilot Chat from Office apps for unlicensed users at larger orgs",
        "Microsoft Copilot wins enterprises through Office presence, not benchmarks",
        "Copilot in Edge redesigned (mid-Oct 2026): new icon, simplified side panel, upgraded Voice and Vision for discussing on-screen content — auto-rollout, no admin action needed",
        "Copilot Notebooks (Oct 2026) added task delegation, direct editing of Word/Excel/PowerPoint files, and interactive reports/mind maps from uploaded documents — task delegation and model choice limited to the Frontier program for now",
        "A wave of smaller Copilot upgrades rolled out through September 2026: an in-button prompt box for Word/Excel/PowerPoint, a simplified chat-centered Teams layout with Work IQ controls, a new Outlook entry point, and a redesigned Edge Copilot new-tab page",
        "Copilot rebuilt as a 'super app' (Sep 25, 2026) around three tabs — Home (chat + Cowork + Office), Code (GitHub Copilot tech for non-developers), and Autopilot (build-your-own agents in Teams/Outlook) — billed on usage on top of the per-seat license",
        "Coding: GitHub Copilot (in-IDE), Claude Code (agentic terminal), Cursor (AI-native editor) — Cursor named Claude Fable 5.1 its top coding model on CursorBench 3.2 (Sep 4, 2026)",
        "Cursor Projects (beta, Sep 10, 2026): a persistent coordinator agent delegates work to a fleet of subagents, keeps shared context across the Project's life, and can act on Slack/schedule/PR signals without a prompt — Cursor reports 6x more merged PRs for primary users",
        "GitHub Copilot deprecated six older models on Sep 1, 2026 and added enterprise governance controls (admin-set default models, org-based billing for multi-org users); added Gemini 3.8 Flash Sep 3 and announced a second retirement wave for Oct 2, 2026",
        "'Plugin4Shell' (disclosed Sep 18, 2026) is a zero-click plugin-hijacking flaw hitting Claude Code, Copilot, Codex, and Gemini CLI — patched in Claude Code and Codex, unpatched in Copilot, and unfixed in a now-deprecated Gemini CLI",
        "GitHub Copilot CLI 1.0.109 (Nov 10, 2026) added CIDR-range sandbox network rules, Claude Fable 5.2 as a model option, and an explicit error (instead of a silent switch) when a chosen model is unavailable",
        "Grok = real-time X data + edgy persona; Grok Bot opened to enterprises Sep 3, 2026 with audit/access governance controls for autonomous AI 'workers'; Meta AI = billions via messaging apps",
        "Grok 4.7 (Sep 21, 2026) is a ~2.1T-parameter flagship trained partly on SpaceX engineering data — leads narrow benchmarks like legal research and electrical engineering but lands mid-pack on general reasoning versus Claude Fable 5.1 and GPT-6",
        "Grok API text carries an invisible watermark by default as of Nov 7, 2026, across all text endpoints — admins can opt out per model via the xAI Console — aligning with EU AI Act transparency rules, the same category behind OpenAI's own EU watermarking of ChatGPT/Codex text",
        "Meta launched Muse (Sep 8, 2026), a separate personal AI agent that takes real actions on real accounts — free plus $20/$100-per-month tiers — distinct from the open-weight Muse Glimmer model",
        "Meta published an updated Muse Glimmer release this month (some outlets label it 1.5) — still a 30B-parameter, single-GPU open-weight model, now on Hugging Face/dev.meta.ai under Apache 2.0 with INT4/NVFP4 quantized variants and DFlash-2 drafters for faster local inference",
        "Muse Realtime Avatar (Sep 23, 2026) animates a single photo into a lip-synced talking avatar with ~870ms latency — a research demo inside the Muse agent, no API or release date yet",
        "Chatbots compete on capability; copilots compete on being inside the workflow"
      ],
      resources: [
        { title: "GitHub Copilot", url: "https://github.com/features/copilot", type: "tool" },
        { title: "Claude Code", url: "https://claude.com/claude-code", type: "tool" },
        { title: "Cursor", url: "https://cursor.com", type: "tool" }
      ]
    },
    {
      id: "choosing",
      title: "Choosing your stack & keeping current",
      minutes: 14,
      updated: "Jul 31, 2026",
      content: `
<p>You don't need every tool — you need a deliberate small stack. A sane default for most people:</p>
<ol>
<li><b>One primary chatbot</b> you know deeply (Claude or ChatGPT; Gemini if you live in Google-land). Depth with one beats shallow use of three.</li>
<li><b>One research tool</b> — Perplexity (or your chatbot's search mode) for current sourced answers; NotebookLM if your work runs on documents.</li>
<li><b>One workflow copilot</b> — whatever lives inside your actual tools: M365 Copilot at an Office job, a coding agent if you're a developer, Gemini in Workspace.</li>
</ol>
<h3>How to evaluate any new tool in 15 minutes</h3>
<ol>
<li>Bring <b>your own three tasks</b> (real ones you do weekly) — never judge on demos</li>
<li>Test one task that needs <b>current information</b> (does it search? cite?)</li>
<li>Test one task on <b>your documents</b> (upload handling, context limits)</li>
<li>Check the <b>privacy page</b>: is your data used for training? Is there an opt-out?</li>
<li>Only then look at price — capability per dollar changes monthly, loyalty is expensive</li>
</ol>
<h3>Keeping current (the point of this whole site)</h3>
<ul>
<li>This course carries a <b>"last updated"</b> stamp on every lesson and gets revised when tools ship meaningful changes — headline changes surface in the Daily Token first</li>
<li>Follow primary sources for your stack: openai.com/news, anthropic.com/news, the Google/DeepMind blogs — release notes beat rumor threads</li>
<li>Re-run your three-task evaluation quarterly; the "best" tool changes several times a year, and switching costs are usually lower than they feel</li>
</ul>
<blockquote>Rule of thumb for the whole category: capabilities converge, prices fall, and the tool that wins for <i>you</i> is the one embedded in <i>your</i> workflow with <i>your</i> context. Build the habit, not the brand loyalty.</blockquote>`,
      keypoints: [
        "Stack = one deep chatbot + one research tool + one workflow copilot",
        "Evaluate with your own three weekly tasks, never demos; check privacy policies",
        "Re-evaluate quarterly — 'best' changes several times a year",
        "This course is living: check the last-updated stamps; the Daily Token carries the headlines"
      ],
      resources: [
        { title: "Today's Daily Token", url: "#/", type: "internal" },
        { title: "Artificial Analysis — current model comparison", url: "https://artificialanalysis.ai/", type: "tool" },
        { title: "Course: The AI Industry (who makes these tools)", url: "#/course/industry", type: "internal" }
      ]
    }
  ]
}
];
