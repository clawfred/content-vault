import type { ContentItem, Category } from '@/types/library'
import type { AIExpansion, InspirationEmbed } from '@/types/content-intake'
import type {
  LinkedAccount,
  CorpusStats,
  StyleFingerprint,
  CorpusItem,
  FavoriteCreator,
  RecurringThemes,
} from '@/types/style-profile'

// ── Library ──

export const categories: Category[] = ['AI', 'Crypto', 'Building', 'Career', 'Marketing', 'Mindset']
export const tags: string[] = [
  'short-form',
  'long-form',
  'demo-style',
  'tutorial',
  'story',
  'hot-take',
  'thread',
]

export const contentItems: ContentItem[] = [
  {
    id: 'ci_01',
    title: 'Debugging Base Contracts Live',
    type: 'idea',
    status: 'backlog',
    category: 'Building',
    tags: ['short-form', 'demo-style'],
    creator: null,
    coreMessage:
      'Show the real debugging process for smart contracts on Base — raw, unedited, with mistakes included.',
    hooks: [
      {
        id: 'h_01',
        text: "I spent 3 hours debugging a contract that had one wrong semicolon. Here's the whole thing in 60 seconds.",
        style: 'pain-point',
      },
      {
        id: 'h_02',
        text: "Most devs won't show you their debugging process. I'm about to show you mine.",
        style: 'transparency',
      },
      {
        id: 'h_03',
        text: 'This Base contract had a bug that cost me an entire Saturday. Watch me find it.',
        style: 'story',
      },
    ],
    styleNotes: [],
    transcript:
      "Voice note: So I had this idea — what if I just screen record the next time I'm debugging a contract on Base? Like, the whole messy process. Not a tutorial where I pretend I know everything, but the actual thing. Me googling stuff, reading docs, getting frustrated, finding the fix. I think people would love that because nobody shows the real process.",
    howThisApplies: null,
    createdAt: '2026-02-18T09:15:00Z',
  },
  {
    id: 'ci_02',
    title: 'You Should Be Using the Latest AI Tooling',
    type: 'inspiration',
    status: 'in_progress',
    category: 'AI',
    tags: ['short-form', 'hot-take'],
    creator: 'Baxate Carter',
    coreMessage:
      "Developers who don't adopt new AI tools immediately are falling behind faster than they realize.",
    hooks: [
      {
        id: 'h_04',
        text: "Everyone's using last year's AI. You're already behind.",
        style: 'provocative',
      },
      {
        id: 'h_05',
        text: 'The gap between AI-native devs and everyone else is getting scary.',
        style: 'fear',
      },
      {
        id: 'h_06',
        text: "I switched my entire workflow to Claude Code last month. Here's what happened.",
        style: 'personal-result',
      },
    ],
    styleNotes: [
      {
        id: 'sn_01',
        observation: 'Opens with a bold, slightly confrontational statement — no warm-up',
      },
      { id: 'sn_02', observation: 'Quick cuts every 2-3 seconds, keeps energy high' },
      { id: 'sn_03', observation: 'Shows screen recordings of actual tool usage, not slides' },
      {
        id: 'sn_04',
        observation: "Ends with a direct call-to-action: 'Try it today, not next week'",
      },
    ],
    transcript:
      "You should be using the latest AI tooling. I'm not talking about ChatGPT — everyone's using that. I'm talking about the stuff that came out this week. Cursor, Claude Code, Windsurf. If you're still writing code the way you were six months ago, you're already behind. And the gap is only getting wider. Here's what I mean — I used to spend forty minutes on a feature. Now it takes me eight. That's not an exaggeration. That's a 5x improvement. And the people who aren't using these tools? They're competing against people who are. Stop waiting. Try it today.",
    howThisApplies:
      "Kerem is already using Claude Code at Coinbase — could film a 'day in my life' showing the actual workflow. The confrontational hook style would work well for Kerem's audience of developers who are curious but haven't switched yet.",
    createdAt: '2026-02-15T14:30:00Z',
  },
  {
    id: 'ci_03',
    title: 'How I Ship Side Projects While Working Full-Time',
    type: 'archive',
    status: 'done',
    category: 'Career',
    tags: ['long-form', 'story'],
    creator: null,
    coreMessage:
      'A realistic framework for building side projects with limited time — no hustle-porn, just practical scheduling.',
    hooks: [
      {
        id: 'h_07',
        text: "I work full-time at Coinbase and ship side projects every month. Here's my system.",
        style: 'credibility',
      },
      {
        id: 'h_08',
        text: "5 hours a week. That's all I have for side projects. Here's how I make it count.",
        style: 'constraint',
      },
    ],
    styleNotes: [
      { id: 'sn_05', observation: 'Kerem uses a calm, conversational tone — no hype energy' },
      {
        id: 'sn_06',
        observation: "Lists are numbered and specific: 'Step 1, Step 2' — gives structure",
      },
      { id: 'sn_07', observation: 'Personal anecdotes woven between tactical advice' },
      { id: 'sn_08', observation: 'Closes with encouragement, not a hard sell' },
    ],
    transcript:
      "So I get asked this a lot — how do you ship side projects when you have a full-time job? And the honest answer is, it's not that complicated. I work at Coinbase during the day. I have about five hours a week for side stuff. That's it. No late nights, no weekends grinding. Here's what I do. First, I pick projects that are small enough to ship in two to three weeks. Clawbet, Onchainsite, Speaking Coach — none of these took months. Second, I use AI for everything. Claude Code, Cursor — these tools cut my dev time in half. Third, I batch my work. Tuesday and Thursday nights, two hours each. Saturday morning, one hour. That's my schedule. I don't deviate. The key is consistency, not volume. Five focused hours beats twenty scattered ones every time.",
    howThisApplies: null,
    createdAt: '2026-02-10T11:00:00Z',
  },
  {
    id: 'ci_04',
    title: "The Builder's Guide to Crypto Twitter",
    type: 'idea',
    status: 'backlog',
    category: 'Crypto',
    tags: ['long-form', 'tutorial'],
    creator: null,
    coreMessage:
      'How to build an authentic audience on Crypto Twitter as a developer — focus on shipping, not shilling.',
    hooks: [
      {
        id: 'h_09',
        text: "I grew to 5K followers on Crypto Twitter without shilling a single token. Here's the playbook.",
        style: 'anti-pattern',
      },
      {
        id: 'h_10',
        text: "Crypto Twitter rewards builders, not talkers. Here's proof.",
        style: 'thesis',
      },
      {
        id: 'h_11',
        text: 'Every dev should be on Crypto Twitter. But most are doing it wrong.',
        style: 'correction',
      },
    ],
    styleNotes: [],
    transcript:
      "Voice note: I want to do a long-form video about building on Crypto Twitter. Like, the actual strategy. Not the 'post 10 tweets a day' advice. Real stuff — what threads get engagement, how to share your builds without being annoying, when to reply vs quote tweet. I've been doing this for a while now and I feel like I have a good system. Could break it into sections: profile setup, content calendar, engagement strategy, and measuring results.",
    howThisApplies: null,
    createdAt: '2026-02-17T16:45:00Z',
  },
  {
    id: 'ci_05',
    title: 'Why Every Developer Needs a Personal Brand',
    type: 'inspiration',
    status: 'confirmed',
    category: 'Marketing',
    tags: ['long-form', 'story'],
    creator: 'Greg Isenberg',
    coreMessage:
      "Personal branding isn't vanity — it's career insurance and deal flow for developers.",
    hooks: [
      {
        id: 'h_12',
        text: "Your GitHub profile is not a personal brand. Here's what is.",
        style: 'misconception',
      },
      {
        id: 'h_13',
        text: "The developers getting the best opportunities aren't the best coders. They're the best known.",
        style: 'uncomfortable-truth',
      },
    ],
    styleNotes: [
      {
        id: 'sn_09',
        observation: 'Greg uses a podcast/conversation format — feels like talking to a friend',
      },
      {
        id: 'sn_10',
        observation: "Lots of rhetorical questions: 'But here's the thing — why wouldn't you?'",
      },
      {
        id: 'sn_11',
        observation: 'References specific dollar amounts and deal sizes for credibility',
      },
    ],
    transcript:
      "Here's what I tell every developer I mentor. You need a personal brand. And I know what you're thinking — that's cringe, that's for influencers, I just want to code. But here's the thing. The developers who are getting the best job offers, the best consulting gigs, the best co-founder opportunities — they're not the best coders. They're the most visible ones. Your GitHub profile with three hundred stars is great. But it's not a brand. A brand is when someone in your industry thinks about a topic and your name comes up. That's what opens doors. And the beautiful thing is, as a developer, you have an unfair advantage. You can actually build things. Most content creators just talk. You can show.",
    howThisApplies:
      "Kerem is already building in public with Clawbet, Onchainsite, and Speaking Coach. Could reframe Greg's advice specifically for crypto/AI developers — 'Why Every Onchain Dev Needs a Personal Brand' — and use his own journey as the case study.",
    createdAt: '2026-02-12T08:20:00Z',
  },
  {
    id: 'ci_06',
    title: 'Building Onchain Apps with AI Agents',
    type: 'idea',
    status: 'in_progress',
    category: 'AI',
    tags: ['short-form', 'demo-style'],
    creator: null,
    coreMessage:
      'Demonstrate how AI agents can interact with smart contracts — a practical demo, not theory.',
    hooks: [
      {
        id: 'h_14',
        text: 'I built an AI agent that deploys smart contracts. Watch it work.',
        style: "show-don't-tell",
      },
      {
        id: 'h_15',
        text: "AI + crypto isn't hype anymore. I'll prove it in 60 seconds.",
        style: 'proof',
      },
    ],
    styleNotes: [],
    transcript:
      "Voice note: Okay so I've been playing with this idea of connecting an AI agent to Base through the Coinbase Developer Platform. Like, what if I could just tell Claude 'deploy a token contract with these parameters' and it actually does it? I think I can build a quick demo and film it. Short-form, maybe 30-45 seconds. Just the terminal, the agent running, the contract going live. Boom. No explanation needed, just show it working.",
    howThisApplies: null,
    createdAt: '2026-02-20T10:30:00Z',
  },
  {
    id: 'ci_07',
    title: 'The 5-Minute Morning Routine for Developers',
    type: 'inspiration',
    status: 'backlog',
    category: 'Mindset',
    tags: ['short-form'],
    creator: 'RasMic',
    coreMessage:
      "A minimal morning routine that's actually sustainable for developers who hate morning routines.",
    hooks: [
      {
        id: 'h_16',
        text: 'I hate morning routines. So I built one that takes 5 minutes.',
        style: 'relatable',
      },
      {
        id: 'h_17',
        text: "Every productivity guru tells you to wake up at 5am. That's terrible advice for developers.",
        style: 'contrarian',
      },
    ],
    styleNotes: [
      {
        id: 'sn_12',
        observation: 'RasMic talks directly to camera, no B-roll — feels raw and authentic',
      },
      {
        id: 'sn_13',
        observation: "Uses self-deprecating humor: 'I tried the 5am thing. I lasted two days.'",
      },
      { id: 'sn_14', observation: 'Lists exactly three steps — never more, keeps it digestible' },
    ],
    transcript:
      "Okay hear me out. Every morning routine video tells you to wake up at 5am, meditate for 30 minutes, journal, cold plunge, whatever. That's not realistic if you're a developer who was debugging until midnight. So here's my 5-minute version. Step one — open your notes app, write down the ONE thing you're building today. Not three things. One thing. Step two — open your calendar, block two hours for that thing. Step three — put your phone in another room. That's it. Five minutes. No cold plunge required.",
    howThisApplies:
      "Kerem could adapt this for the 'side project developer' angle — a 5-minute morning routine specifically for people who build after their day job. Replace 'what you're building today' with 'what you're shipping this week on your side project.'",
    createdAt: '2026-02-08T19:00:00Z',
  },
  {
    id: 'ci_08',
    title: 'Clawbet Launch Day Livestream',
    type: 'archive',
    status: 'done',
    category: 'Building',
    tags: ['long-form'],
    creator: null,
    coreMessage:
      'Raw launch day footage showing the highs and lows of shipping a side project publicly.',
    hooks: [
      {
        id: 'h_18',
        text: "I launched Clawbet today. It almost broke. Here's everything that happened.",
        style: 'vulnerability',
      },
    ],
    styleNotes: [
      {
        id: 'sn_15',
        observation: 'Unscripted, stream-of-consciousness narration during real events',
      },
      {
        id: 'sn_16',
        observation: 'Shows real metrics on screen — user count, errors, Slack alerts',
      },
      {
        id: 'sn_17',
        observation: 'Emotional range: excitement at first user, panic at first bug, relief at fix',
      },
    ],
    transcript:
      "Alright it's launch day for Clawbet. I'm going to document everything. It's 8am, I just pushed the final build to production. Tweeted it out. Now we wait. Okay first user just signed up — that's actually wild. Oh wait, there's an error in the console. Hold on. Okay it's a CORS issue, classic. Let me fix that real quick... Alright we're back. Four users now. This is actually working. I built this entire thing in two weekends using Claude Code. Two weekends. A year ago this would have taken me two months.",
    howThisApplies: null,
    createdAt: '2026-01-25T08:00:00Z',
  },
]

// ── Content Intake ──

export const sampleAIExpansion: AIExpansion = {
  hooks: [
    {
      text: 'I built an AI agent that deploys smart contracts. Watch it work.',
      style: "show-don't-tell",
    },
    { text: "AI + crypto isn't hype anymore. I'll prove it in 60 seconds.", style: 'proof' },
    {
      text: 'What if you could deploy a contract just by asking Claude? I made it happen.',
      style: 'curiosity',
    },
  ],
  outline:
    '1. Cold open: terminal on screen, type the prompt\n2. Show the agent processing the request (2-3 sec)\n3. Contract deploys live on Base — show the transaction hash\n4. Cut to the contract on Basescan — it\'s real\n5. End card: "Built with Claude Code + CDP"',
  formatRecommendation: 'short-form',
  categoryRecommendation: 'AI',
}

export const sampleInspirationEmbed: InspirationEmbed = {
  url: 'https://www.instagram.com/reel/ABC123example/',
  creator: 'Baxate Carter',
  title: 'You Should Be Using the Latest AI Tooling',
  thumbnailUrl: 'https://picsum.photos/seed/baxate/640/360',
  platform: 'instagram',
  contentType: 'video',
}

export const sampleTweetEmbed: InspirationEmbed = {
  url: 'https://x.com/naval/status/1234567890',
  creator: 'Naval',
  title: 'Tweet',
  platform: 'twitter',
  contentType: 'tweet',
  textContent:
    'How to get rich (without getting lucky):\n\nSeek wealth, not money or status. Wealth is having assets that earn while you sleep. Money is how we transfer time and wealth. Status is your place in the social hierarchy.',
}

// ── Style Profile ──

export const linkedAccounts: LinkedAccount[] = [
  {
    id: 'acc-1',
    platform: 'youtube',
    profileUrl: 'https://youtube.com/@kerembuilds',
    displayName: 'kerembuilds',
    contentFormats: ['long-form', 'short-form'],
    totalTranscribed: 70,
    lastSyncAt: '2026-02-21T17:00:00Z',
    syncStatus: 'active',
    autoCaptureEnabled: true,
  },
  {
    id: 'acc-2',
    platform: 'instagram',
    profileUrl: 'https://instagram.com/kerembuilds',
    displayName: 'kerembuilds',
    contentFormats: ['short-form'],
    totalTranscribed: 0,
    lastSyncAt: '2026-02-21T17:00:00Z',
    syncStatus: 'active',
    autoCaptureEnabled: true,
    note: 'Cross-posts from YouTube Shorts — skipped to avoid duplicates',
  },
  {
    id: 'acc-3',
    platform: 'twitter',
    profileUrl: 'https://x.com/keremgurel',
    displayName: 'keremgurel',
    contentFormats: ['tweet', 'article'],
    totalTranscribed: 22,
    lastSyncAt: '2026-02-21T16:45:00Z',
    syncStatus: 'active',
    autoCaptureEnabled: true,
  },
]

export const corpusStats: CorpusStats = {
  total: 82,
  byFormat: { 'short-form': 47, 'long-form': 23, tweet: 12, article: 0 },
  lastSyncAt: '2026-02-21T17:00:00Z',
  syncHealth: 'all_active',
}

export const styleFingerprints: StyleFingerprint[] = [
  {
    format: 'long-form',
    itemsAnalyzed: 23,
    lastUpdatedAt: '2026-02-21T17:00:00Z',
    openingPatterns: [
      { pattern: 'Problem statement', percentage: 80 },
      { pattern: 'Personal story', percentage: 15 },
      { pattern: 'Demo-first', percentage: 5 },
    ],
    averageLength: '8-12 minutes',
    structure: 'Problem \u2192 Walkthrough \u2192 Demo \u2192 Recap',
    topPhrases: ["So here's what I did", 'Let me show you', 'The key thing is'],
    tone: 'Direct, humble builder energy',
    notes: [
      'Heavy screen recording (80% of runtime)',
      'Admits mistakes openly',
      'Rarely uses b-roll or flashy edits',
      'Ends with takeaway, not CTA',
    ],
  },
  {
    format: 'short-form',
    itemsAnalyzed: 47,
    lastUpdatedAt: '2026-02-21T17:00:00Z',
    openingPatterns: [
      { pattern: 'Contrarian statement', percentage: 60 },
      { pattern: "Show-don't-tell hook", percentage: 25 },
      { pattern: 'Question to viewer', percentage: 15 },
    ],
    averageLength: '45-90 seconds',
    structure: 'Hook \u2192 Quick setup \u2192 Demo \u2192 Punchline',
    topPhrases: ["Most people don't know this", 'Watch what happens', 'Built this in 10 minutes'],
    tone: 'Punchy, confident, no fluff',
    notes: [
      'Almost always screen recordings',
      'Face cam in first 3 seconds only',
      'Fast cuts, no pauses',
      'Text overlays for key points',
    ],
  },
  {
    format: 'tweet',
    itemsAnalyzed: 12,
    lastUpdatedAt: '2026-02-21T16:45:00Z',
    openingPatterns: [
      { pattern: 'Bold claim', percentage: 50 },
      { pattern: 'Building in public update', percentage: 30 },
      { pattern: 'Hot take / opinion', percentage: 20 },
    ],
    averageLength: '1-3 tweets',
    structure: 'Claim \u2192 Evidence/demo \u2192 Takeaway',
    topPhrases: ['Just shipped', "Here's what I learned", 'Unpopular opinion:'],
    tone: 'Casual, direct, first-person',
    notes: [
      'Threads for longer ideas, single tweets for quick takes',
      'Often links to video content',
      'Emoji usage: minimal, functional (not decorative)',
    ],
  },
  {
    format: 'article',
    itemsAnalyzed: 0,
    lastUpdatedAt: null,
    openingPatterns: [],
    averageLength: null,
    structure: null,
    topPhrases: [],
    tone: null,
    notes: [],
  },
]

export const corpusItems: CorpusItem[] = [
  {
    id: 'ci-1',
    title: 'Debugging Base Contracts with Claude Code',
    format: 'short-form',
    platform: 'youtube',
    sourceType: 'auto',
    publishedAt: '2026-02-19T14:00:00Z',
    transcribedAt: '2026-02-19T15:12:00Z',
    duration: '1:23',
    transcript:
      "Most people debug smart contracts the hard way. They read through Solidity line by line, console log everything, and pray. Here's what I do instead. I just tell Claude — hey, this contract is reverting on the mint function, here's the error. And it reads the whole thing, finds the issue, and gives me the fix. Watch. Error was in the access control modifier. Fixed in 10 seconds. Stop debugging manually.",
    styleNotes: {
      hookType: 'Contrarian',
      hookText: 'Most people debug smart contracts the hard way.',
      structure: '30s setup, 40s demo, 13s wrap',
      tone: 'Direct, punchy',
      notablePatterns: ['Screen recording only', 'No face cam', 'Fast cuts'],
    },
  },
  {
    id: 'ci-2',
    title: 'You Should Be Using AI Agents for Onchain',
    format: 'short-form',
    platform: 'youtube',
    sourceType: 'auto',
    publishedAt: '2026-02-17T10:00:00Z',
    transcribedAt: '2026-02-17T11:30:00Z',
    duration: '0:58',
    transcript:
      "If you're still manually deploying contracts, you're doing it wrong. I connected Claude to the Coinbase Developer Platform and now I just tell it what to deploy. Token contract? Done. NFT collection? Done. It reads the docs, writes the Solidity, deploys to Base, and gives me the transaction hash. All in under a minute. This is the future of building onchain.",
    styleNotes: {
      hookType: 'Contrarian',
      hookText: "If you're still manually deploying contracts, you're doing it wrong.",
      structure: 'Hook \u2192 claim \u2192 demo \u2192 closer',
      tone: 'Confident, builder energy',
      notablePatterns: ['Terminal screen recording', 'No editing', 'Single take feel'],
    },
  },
  {
    id: 'ci-3',
    title: 'Building My Content Pipeline with AI',
    format: 'long-form',
    platform: 'youtube',
    sourceType: 'auto',
    publishedAt: '2026-02-10T12:00:00Z',
    transcribedAt: '2026-02-10T13:45:00Z',
    duration: '11:24',
    transcript:
      "So I've been trying to solve this problem for a while now — how do I consistently produce content without burning out? And I think I finally cracked it. Let me show you the system I built...",
    styleNotes: {
      hookType: 'Problem statement',
      hookText: "So I've been trying to solve this problem for a while now",
      structure:
        'Problem \u2192 System overview \u2192 Screen walkthrough \u2192 Results \u2192 Takeaway',
      tone: 'Conversational, humble, builder',
      notablePatterns: [
        'Face cam intro, then screen recording',
        'Admits trial and error',
        '12 minute runtime',
      ],
    },
  },
  {
    id: 'ci-4',
    title: 'Onchainsite Launch',
    format: 'short-form',
    platform: 'instagram',
    sourceType: 'manual',
    publishedAt: '2025-08-15T09:00:00Z',
    transcribedAt: '2026-01-20T18:00:00Z',
    duration: '1:45',
    transcript:
      "6 months ago I had an idea. What if you could build an entire website that lives onchain? Not just a token, not just an NFT — an actual website. So I built it. It's called Onchainsite. You write your HTML, deploy it to Base, and it's there forever. No hosting, no servers, no monthly bills. Here's a demo...",
    styleNotes: {
      hookType: 'Personal story',
      hookText: '6 months ago I had an idea.',
      structure: 'Origin story \u2192 Problem \u2192 Solution reveal \u2192 Demo',
      tone: 'Excited, genuine, proud of the work',
      notablePatterns: [
        'Narrative arc',
        'Great hook structure \u2014 user manually uploaded for this reason',
      ],
    },
  },
  {
    id: 'ci-5',
    title: 'Just shipped: AI agent that deploys smart contracts',
    format: 'tweet',
    platform: 'twitter',
    sourceType: 'auto',
    publishedAt: '2026-02-18T20:30:00Z',
    transcribedAt: '2026-02-18T20:30:00Z',
    duration: null,
    transcript:
      'Just shipped: an AI agent that deploys smart contracts to Base.\n\nYou tell Claude what you want. It writes the Solidity, deploys it, and gives you the tx hash.\n\nNo templates. No boilerplate. Just describe it in English.\n\nDemo thread below \ud83d\udc47',
    styleNotes: {
      hookType: 'Bold claim',
      hookText: 'Just shipped: an AI agent that deploys smart contracts to Base.',
      structure: 'Announcement \u2192 How it works \u2192 CTA',
      tone: 'Casual, direct, building in public',
      notablePatterns: ['Thread format', 'Minimal emoji', 'Links to video'],
    },
  },
  {
    id: 'ci-6',
    title: 'The best content strategy is shipping',
    format: 'tweet',
    platform: 'twitter',
    sourceType: 'auto',
    publishedAt: '2026-02-15T14:00:00Z',
    transcribedAt: '2026-02-15T14:00:00Z',
    duration: null,
    transcript:
      'Unpopular opinion: the best content strategy is shipping.\n\nStop planning your content calendar. Stop optimizing thumbnails. Stop A/B testing hooks.\n\nJust build something cool and talk about it. The content writes itself.',
    styleNotes: {
      hookType: 'Hot take',
      hookText: 'Unpopular opinion: the best content strategy is shipping.',
      structure: 'Take \u2192 Contrarian list \u2192 Punchline',
      tone: 'Opinionated, confident',
      notablePatterns: ['No thread, single tweet', 'Contrarian framing', 'Builder ethos'],
    },
  },
]

export const favoriteCreators: FavoriteCreator[] = [
  {
    id: 'fc-1',
    name: 'Baxate Carter',
    platform: 'instagram',
    inspirationCount: 8,
    topPatterns: [
      'Contrarian hooks (calls out common mistakes)',
      'Direct, punchy delivery',
      '60-90 sec format',
    ],
    recentInspiration: { title: 'Personal Brand as Leverage', savedAt: '2026-02-18T10:00:00Z' },
  },
  {
    id: 'fc-2',
    name: 'Greg Isenberg',
    platform: 'youtube',
    inspirationCount: 5,
    topPatterns: [
      'Long-form conversation format',
      'Business idea breakdowns',
      'Calm, analytical delivery',
    ],
    recentInspiration: {
      title: 'Why Every Developer Needs a Personal Brand in 2026',
      savedAt: '2026-02-12T15:00:00Z',
    },
  },
  {
    id: 'fc-3',
    name: 'RasMic',
    platform: 'youtube',
    inspirationCount: 3,
    topPatterns: [
      'Tutorial-first approach',
      'Friendly, approachable tone',
      'Step-by-step screen recordings',
    ],
    recentInspiration: {
      title: 'Building a SaaS with AI in One Weekend',
      savedAt: '2026-02-05T08:00:00Z',
    },
  },
]

export const recurringThemes: RecurringThemes = {
  created: [
    { topic: 'AI tooling', percentage: 45 },
    { topic: 'Crypto / onchain', percentage: 30 },
    { topic: 'Building in public', percentage: 15 },
    { topic: 'Career / engineering', percentage: 10 },
  ],
  savedInspirations: [
    { topic: 'Content strategy', percentage: 40 },
    { topic: 'AI agents', percentage: 35 },
    { topic: 'Building in public', percentage: 25 },
  ],
  overlap: ['AI agents + building in public', 'Onchain tooling'],
}
