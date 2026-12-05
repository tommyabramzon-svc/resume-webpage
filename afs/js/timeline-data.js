/* ============================================================
   Solvec build log: CONTENT LIVES HERE
   ------------------------------------------------------------
   This file is the whole website. Everything else builds itself
   from it: the month headings, the filter chips and their counts,
   the stat numbers, the search.

   Right now it is empty on purpose. Tommy narrates each step; the
   entries get written in here as he does.
   ============================================================ */


/* ============================================================
   THE STEPS

   One entry = one step. Order in this file does not matter;
   they sort themselves by date, oldest first, so the timeline
   reads forwards from the founding to what is still ahead.

   Only five fields are required: date, status, track, title,
   summary. Everything below that is optional, and left out when
   there is nothing to say.

   {
     date:    "2026-04-09",     // YYYY-MM-DD. Approximate is fine.
     status:  "done",           // "done" · "planned"
     kind:    "error",          // OPTIONAL. Add this when the step
                                //   is something that went wrong.
                                //   Marks it on the timeline.
     track:   "platform",       // platform · research · data
                                //   product · ops · company
     title:   "Short headline",
     where:   "solvec-v3",      // OPTIONAL. Repo, folder, or place.

     summary: "A sentence or two, in your words, on what happened.",

     detail: [                  // OPTIONAL. The specifics.
       "A fact worth keeping.",
       "Another one."
     ],

     problem: "What went wrong, and how it showed up.",
     fix:     "What actually fixed it.",
     lesson:  "What it changed about how we work.",

     links: [                         // OPTIONAL.
       { label: "commit 8e1640f", url: "https://github.com/..." }
     ]
   },

   ============================================================ */

window.SOLVEC_TIMELINE = [

  {
    date:    "2026-04-01",
    status:  "done",
    track:   "company",
    title:   "Team formed",
    summary: "AFS was founded by Tommy Abramzon, David Palatnik and Lorenzo Menendez. Two traders and an engineer.",
    detail: [
      "Tommy Abramzon: Head of Business Development. Analysed and made the group's financial decisions. Economics & Business Administration at Northeastern, and funded across three proprietary trading firms trading Nasdaq, S&P 500 and Gold futures.",
      "David Palatnik: 5+ years trading futures, forex and crypto.",
      "Lorenzo Menendez: Data Science and Finance at Northeastern, and founder of the automation consultancy Impleia."
    ]
  },

  {
    date:    "2026-04-16",
    status:  "done",
    track:   "company",
    title:   "Project announced",
    summary: "We announced the project on LinkedIn: trading expertise meeting AI automation, documented in public step by step. Days later the first custom indicator turned the trading method into data a machine could read."
  },

  {
    date:    "2026-05-30",
    status:  "done",
    track:   "platform",
    title:   "First working bot and platform",
    summary: "The first version ran end to end: live market data in, decisions made, trades logged and watched in real time. Paper trading only.",
    detail: [
      "It already read options positioning, macro data and the economic calendar, and stood down around FOMC, CPI and jobs reports.",
      "The biggest gap it showed: we needed full order-by-order market data."
    ]
  },

  {
    date:    "2026-07-17",
    status:  "done",
    track:   "data",
    title:   "Live market data, our own feed",
    summary: "After pricing every option, we opened our own live CME order-by-order data feed at a low monthly cost, and wired options data (QuantData, MenthorQ) into the terminal.",
    detail: [
      "Order-by-order futures data is the hard part to get, so that is where the budget went. Options positioning could be bought.",
      "Spending calls like this went through Tommy as head of business development."
    ]
  },

  {
    date:    "2026-08-02",
    status:  "done",
    track:   "product",
    title:   "The trading terminal takes shape",
    summary: "We built our own trading terminal: one panel per tool, all reading the same live data. Depth ladder, Bookmap, footprint, volume and market profile, options and macro panels.",
    detail: [
      "Built to David's DeepCharts setup as the reference.",
      "Rule from day one: every tool had to work on real data, or say plainly why it couldn't."
    ]
  },

  {
    date:    "2026-08-04",
    status:  "done",
    track:   "data",
    title:   "Recording the market ourselves, 24/7",
    summary: "Our own order-by-order recording of NQ and ES moved onto a dedicated server running around the clock. By mid-August it had produced data no vendor sold us.",
    detail: [
      "8 to 16 GB per trading day.",
      "A minute not recorded could never be recovered, which shaped every rule about the recorder after this."
    ]
  },

  {
    date:    "2026-08-29",
    status:  "done",
    track:   "platform",
    title:   "A backtesting engine built to catch false results",
    summary: "The backtesting engine was expanded to test whether a result holds up, not only whether it made money: walk-forward tests, Monte Carlo reshuffles, and a Sharpe ratio discounted for how many ideas were tried."
  },

  {
    date:    "2026-09-06",
    status:  "done",
    track:   "data",
    title:   "Five years of NQ history, verified",
    summary: "David brought in five years of NQ order-book history (December 2020 to November 2025). We checked it against our own recordings before trusting it: 98–99% of minutes matched exactly.",
    detail: [
      "The terminal's profile history went back to 2020 the next day.",
      "The older half was kept sealed, never used, so it could serve as a clean test later."
    ]
  },

  {
    date:    "2026-09-17",
    status:  "done",
    track:   "research",
    title:   "Real trades feeding the algorithms",
    summary: "From September, Tommy and David consistently fed the manual trades they took into the AI, recorded and analysed frame by frame, to further analyse and sharpen their algorithms."
  },

  {
    date:    "2026-09-24",
    status:  "done",
    track:   "product",
    title:   "The terminal rebuilt to a professional standard",
    summary: "Over September and early October every app was reworked to look and behave like the platforms we trade on, and new ones were added.",
    detail: [
      "A TradingView-style price chart, DeepCharts-style profiles, a rebuilt Bookmap and a new dark layout.",
      "New apps: IV walls, Absorption, the 9:15 Daily Outlook, and backtest pages for David's and Tommy's algorithms.",
      "A full audit on 2 October found all 25 apps working on live data."
    ]
  },

  {
    date:    "2026-10-11",
    status:  "done",
    track:   "data",
    title:   "Years of market history on our own server",
    summary: "Lorenzo collected the missing years of history. By early November we owned NQ order-by-order data for every session since May 2017, ES back to 2010, and every options trade on QQQ, NDX, SPX and SPY back to 2020.",
    detail: [
      "That meant the algorithms could be tested across many years of market instead of one."
    ]
  },

  {
    date:    "2026-10-12",
    status:  "done",
    track:   "ops",
    title:   "The infrastructure behind AFS",
    summary: "Through September to November, Lorenzo built and ran the infrastructure the whole company worked on: the 24/7 recording, the historical data, the live terminal, and from 22 October a dedicated backtest server.",
    detail: [
      "The new server meant research could run during market hours. A full backtest went from about seven minutes to about twenty seconds."
    ]
  },

  {
    date:    "2026-10-18",
    status:  "done",
    track:   "research",
    title:   "Tommy's algorithm: from losing to profitable in backtests",
    summary: "Tommy's own trading method was turned into code: gamma regime, where price sits against value, and absorption as the trigger. The first version lost money; by 18 October it was profitable on both test periods.",
    detail: [
      "A real buy/sell split was built from our own order-by-order data, so the algorithm read order flow the way a trader reads it.",
      "The rule that got it there: keep a change only if it helped in both periods."
    ]
  },

  {
    date:    "2026-10-18",
    status:  "done",
    track:   "research",
    title:   "David's algorithm: teaching the AI his strategy",
    summary: "David's strategy was complex, so through October he gathered everything behind it and fed it to the AI, to give it a strong base before testing it on his backtest page."
  },

  {
    date:    "2026-10-19",
    status:  "done",
    kind:    "error",
    track:   "data",
    title:   "Gaps in the recording",
    summary: "Between October and November the recorder failed three times: 35 minutes lost at the open on 19 October, three days with no data from 24 to 27 October, and the terminal falling minutes behind at the open on 9 November.",
    problem: "Each time, the warnings were only written to a log. Nobody was alerted until someone noticed something wrong on screen. Tommy caught the three-day gap by comparing our chart with TradingView.",
    fix:     "The missing days were marked in every study, and the causes were written up for the founders who look after the recording.",
    lesson:  "A warning nobody sees is not an alert."
  },

  {
    date:    "2026-10-23",
    status:  "done",
    kind:    "error",
    track:   "research",
    title:   "Our backtests had been too kind",
    summary: "While checking one trade against the real tape, we found the backtest engine had been making every candle-based result look better than it was.",
    problem: "On the candle a trade was entered, the stop could never be hit, so some losing trades were counted as winners.",
    fix:     "We rebuilt the market second by second from our order-by-order data, and filled every order the way it would really have filled. That became the default.",
    lesson:  "How a backtest fills orders matters as much as the strategy."
  },

  {
    date:    "2026-10-29",
    status:  "done",
    kind:    "error",
    track:   "research",
    title:   "The one-time test on unseen months",
    summary: "Tommy's algorithm was frozen and run once on stretches of history it had never seen. The most recent one, August 2025 to March 2026, lost money.",
    problem: "NQ had started moving far more points per day, while the algorithm's stops and targets were fixed numbers of points.",
    fix:     "Rather than tune it to fit the failed months, the work moved to a simpler algorithm whose distances scaled with each day's expected volatility.",
    lesson:  "This was the test that mattered, and it was honest because it could only be run once."
  },

  {
    date:    "2026-11-04",
    status:  "done",
    track:   "research",
    title:   "Tommy's trading concepts, written down",
    summary: "Tommy wrote his trading concepts (gamma, bias, value, ledges, absorption, trade types, management) into one living document, so the AI worked from his definitions instead of guessing.",
    detail: [
      "A review page let him replay any trade the algorithm took and mark it take or skip.",
      "Concept cards held the code to the moments he pointed at on real charts."
    ]
  },

  {
    date:    "2026-11-05",
    status:  "done",
    track:   "platform",
    title:   "A research pipeline that remembers",
    summary: "Research kept starting from zero. After a talk with Lorenzo, Tommy set out to fix that, and we built a research library and method: the AI searched everything AFS already owned before starting anything new, checked its own quotes and numbers, and wrote back what it learned.",
    detail: [
      "It covered our findings, failed ideas, notes, about 1,500 video transcripts, papers and finance books.",
      "A trade analyser came with it, for finding what separates any algorithm's winners from its losers.",
      "On 16 November, at Tommy's push, all of it went to the shared GitHub repository for every founder to use."
    ]
  },

  {
    date:    "2026-11-09",
    status:  "done",
    track:   "research",
    title:   "What testing taught us",
    summary: "Several popular ideas were tested properly, and some did not hold up on their own. Ledges alone reversed price no more often than any other price, and order-book signals predicted seconds, not minutes.",
    detail: [
      "We also set a rule: no verdict on any gamma or options idea unless the data is fully right for it."
    ]
  },

  {
    date:    "2026-11-16",
    status:  "done",
    track:   "research",
    title:   "One algorithm each: Short Gamma and Long Gamma",
    summary: "Too many versions were making the work hard to follow, so Tommy chose to build on one algorithm and keep improving it: the Short Gamma Algo, while David focused on the Long Gamma Algo. Every change was logged before it ran, and a change that failed was undone.",
    detail: [
      "On 22 November Tommy's own corrections to how it read his method went in together, ready to test."
    ]
  },

  {
    date:    "2026-11-17",
    status:  "done",
    track:   "research",
    title:   "Tommy and David: gamma flip, regime detection, volatility and backtesting",
    summary: "Tommy and David built out the market context the algorithms traded in: David's gamma regime model running on our server for every day since 2015, an intraday gamma flip, regime detection candle by candle, and an expected-volatility model built on the Nasdaq volatility index (VXN).",
    detail: [
      "From 19 November the Short Gamma Algo used David's gamma flip at every entry, and its distances scaled with each day's expected volatility.",
      "Bringing David's regime model onto our own server, run from his code unchanged, was Tommy's call: one shared source of truth for the team.",
      "On 20 November Tommy moved his algorithm onto David's backtest page layout, so both founders tested their algorithms the same way."
    ]
  },

  {
    date:    "2026-10-01",
    status:  "planned",
    track:   "product",
    title:   "Terminal goal",
    summary: "Two objectives for the terminal: trade our own capital through it manually, and use it to inspect every part of the bot in full detail, toward a bot with a real, profitable edge."
  }

];
