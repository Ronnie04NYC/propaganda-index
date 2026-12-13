import { Question } from './types';
export const APP_URL = "https://propaganda-index.vercel.app";
export const EDITION = "Foundations 2026-12-13";
export const QUESTIONS: (Question & {category:string; explanation:string})[] = [
  {
    "id": 100,
    "category": "Source verification",
    "text": "A breaking-news screenshot has no link. What is the strongest next step?",
    "options": [
      {
        "text": "Locate the original publication and corroborate it",
        "score": 0
      },
      {
        "text": "Trust the screenshot if widely shared",
        "score": 10
      },
      {
        "text": "Reject it because screenshots can be altered",
        "score": 10
      },
      {
        "text": "Ask a favorite commentator",
        "score": 10
      }
    ],
    "explanation": "Provenance and independent corroboration matter more than popularity."
  },
  {
    "id": 101,
    "category": "Source verification",
    "text": "Three outlets repeat a claim from one anonymous source. How many independent confirmations are established?",
    "options": [
      {
        "text": "Three",
        "score": 10
      },
      {
        "text": "Two",
        "score": 10
      },
      {
        "text": "One for each headline",
        "score": 10
      },
      {
        "text": "None beyond the original source",
        "score": 0
      }
    ],
    "explanation": "Repetition of one source does not establish independent confirmation."
  },
  {
    "id": 102,
    "category": "Source verification",
    "text": "An official statement conflicts with a witness account. What should you do?",
    "options": [
      {
        "text": "Always trust witnesses",
        "score": 10
      },
      {
        "text": "Average the two accounts",
        "score": 10
      },
      {
        "text": "Compare records, timelines and corroboration",
        "score": 0
      },
      {
        "text": "Always trust officials",
        "score": 10
      }
    ],
    "explanation": "Evidence quality, not institutional status, determines confidence."
  },
  {
    "id": 103,
    "category": "Confirmation bias",
    "text": "A claim supports your preferred policy. What standard should apply?",
    "options": [
      {
        "text": "No verification if shared by allies",
        "score": 10
      },
      {
        "text": "The same evidence standard as for opposing claims",
        "score": 0
      },
      {
        "text": "A lower standard because it fits prior knowledge",
        "score": 10
      },
      {
        "text": "A higher standard only for opponents",
        "score": 10
      }
    ],
    "explanation": "Consistent standards reduce motivated reasoning."
  },
  {
    "id": 104,
    "category": "Confirmation bias",
    "text": "A trusted commentator makes an unsupported claim. What follows?",
    "options": [
      {
        "text": "Withhold judgment on that claim",
        "score": 0
      },
      {
        "text": "Accept it based on their track record",
        "score": 10
      },
      {
        "text": "Reject everything they ever said",
        "score": 10
      },
      {
        "text": "Wait for their opponents to decide",
        "score": 10
      }
    ],
    "explanation": "Trust is not a substitute for claim-specific evidence."
  },
  {
    "id": 105,
    "category": "Confirmation bias",
    "text": "Which search strategy best tests a belief?",
    "options": [
      {
        "text": "Search only for confirmation",
        "score": 10
      },
      {
        "text": "Read only opposing headlines",
        "score": 10
      },
      {
        "text": "Count likes on competing posts",
        "score": 10
      },
      {
        "text": "Seek credible evidence both supporting and challenging it",
        "score": 0
      }
    ],
    "explanation": "Testing alternatives reduces selective evidence gathering."
  },
  {
    "id": 106,
    "category": "Emotional manipulation",
    "text": "A headline makes you furious before you read the article. What is most useful?",
    "options": [
      {
        "text": "Assume the headline is false",
        "score": 10
      },
      {
        "text": "Judge by the author's politics",
        "score": 10
      },
      {
        "text": "Read the evidence before sharing",
        "score": 0
      },
      {
        "text": "Share immediately",
        "score": 10
      }
    ],
    "explanation": "Emotional reaction does not establish truth or falsity."
  },
  {
    "id": 107,
    "category": "Emotional manipulation",
    "text": "A post calls critics traitors but provides no evidence. What is established?",
    "options": [
      {
        "text": "The opposite claim is true",
        "score": 10
      },
      {
        "text": "It uses an accusation without substantiation",
        "score": 0
      },
      {
        "text": "The critics are traitors",
        "score": 10
      },
      {
        "text": "The author is necessarily lying",
        "score": 10
      }
    ],
    "explanation": "Loaded language is not evidence of the accusation."
  },
  {
    "id": 108,
    "category": "Emotional manipulation",
    "text": "A campaign uses a moving personal story to support a broad claim. What else is needed?",
    "options": [
      {
        "text": "Representative evidence for the broad claim",
        "score": 0
      },
      {
        "text": "More emotional stories only",
        "score": 10
      },
      {
        "text": "A celebrity endorsement",
        "score": 10
      },
      {
        "text": "Nothing if the story is genuine",
        "score": 10
      }
    ],
    "explanation": "A genuine anecdote may not represent a population."
  },
  {
    "id": 109,
    "category": "Ideological flexibility",
    "text": "Strong new evidence contradicts your prior view. What is appropriate?",
    "options": [
      {
        "text": "Never change your position",
        "score": 10
      },
      {
        "text": "Reverse every related belief",
        "score": 10
      },
      {
        "text": "Ignore it until allies agree",
        "score": 10
      },
      {
        "text": "Revise confidence in proportion to evidence",
        "score": 0
      }
    ],
    "explanation": "Belief revision should track evidence strength."
  },
  {
    "id": 110,
    "category": "Ideological flexibility",
    "text": "Two policy goals conflict. What is a useful response?",
    "options": [
      {
        "text": "Choose whichever is popular",
        "score": 10
      },
      {
        "text": "Deny that tradeoffs exist",
        "score": 10
      },
      {
        "text": "Evaluate tradeoffs and evidence separately",
        "score": 0
      },
      {
        "text": "Assume one side is evil",
        "score": 10
      }
    ],
    "explanation": "Policy disagreements can involve legitimate competing values."
  },
  {
    "id": 111,
    "category": "Ideological flexibility",
    "text": "An opposing politician makes a verifiable accurate statement. How should it be judged?",
    "options": [
      {
        "text": "Treat accuracy as unknowable",
        "score": 10
      },
      {
        "text": "Accept the supported statement without endorsing the politician",
        "score": 0
      },
      {
        "text": "Reject it because of party affiliation",
        "score": 10
      },
      {
        "text": "Endorse all their policies",
        "score": 10
      }
    ],
    "explanation": "Claim accuracy is separate from political allegiance."
  },
  {
    "id": 112,
    "category": "Contextual awareness",
    "text": "A statistic rises from 1 to 2 cases. A headline says it doubled. What is missing?",
    "options": [
      {
        "text": "Absolute counts and relevant denominator",
        "score": 0
      },
      {
        "text": "Nothing because doubling is false",
        "score": 10
      },
      {
        "text": "The reporter's voting history",
        "score": 10
      },
      {
        "text": "Only the percentage",
        "score": 10
      }
    ],
    "explanation": "Relative and absolute changes provide different context."
  },
  {
    "id": 113,
    "category": "Contextual awareness",
    "text": "A ten-second clip appears to contradict a speech. What should you inspect?",
    "options": [
      {
        "text": "Only the clip's comments",
        "score": 10
      },
      {
        "text": "The speaker's popularity",
        "score": 10
      },
      {
        "text": "The clip's view count",
        "score": 10
      },
      {
        "text": "The full recording and surrounding remarks",
        "score": 0
      }
    ],
    "explanation": "Context can change the interpretation of an excerpt."
  },
  {
    "id": 114,
    "category": "Contextual awareness",
    "text": "Two charts use different time windows. What should you compare?",
    "options": [
      {
        "text": "Which has more colors",
        "score": 10
      },
      {
        "text": "Which comes from your preferred outlet",
        "score": 10
      },
      {
        "text": "Comparable periods, definitions and scales",
        "score": 0
      },
      {
        "text": "Which chart looks more dramatic",
        "score": 10
      }
    ],
    "explanation": "Comparable measurements are essential."
  },
  {
    "id": 115,
    "category": "Algorithmic awareness",
    "text": "Your feed shows many posts supporting one position. What does that establish?",
    "options": [
      {
        "text": "The platform fabricated every post",
        "score": 10
      },
      {
        "text": "Your feed contains those posts, not population consensus",
        "score": 0
      },
      {
        "text": "Most people agree",
        "score": 10
      },
      {
        "text": "The position is true",
        "score": 10
      }
    ],
    "explanation": "Personalized feeds are not representative samples."
  },
  {
    "id": 116,
    "category": "Algorithmic awareness",
    "text": "A topic trends suddenly. What can you infer?",
    "options": [
      {
        "text": "It attracted attention under the platform's ranking system",
        "score": 0
      },
      {
        "text": "It is necessarily the most important issue",
        "score": 10
      },
      {
        "text": "It is definitely coordinated propaganda",
        "score": 10
      },
      {
        "text": "It is factually accurate",
        "score": 10
      }
    ],
    "explanation": "Trending status measures attention, not truth or intent."
  },
  {
    "id": 117,
    "category": "Algorithmic awareness",
    "text": "A recommendation system repeatedly shows similar videos. What helps diversify evidence?",
    "options": [
      {
        "text": "Watch more recommended videos only",
        "score": 10
      },
      {
        "text": "Trust the ranking as quality assurance",
        "score": 10
      },
      {
        "text": "Assume every recommendation is malicious",
        "score": 10
      },
      {
        "text": "Deliberately seek independent sources and primary records",
        "score": 0
      }
    ],
    "explanation": "Intentional source selection can counter narrow exposure."
  },
  {
    "id": 118,
    "category": "Synthetic media literacy",
    "text": "A realistic video has unknown provenance. What is strongest?",
    "options": [
      {
        "text": "Trust one AI detector absolutely",
        "score": 10
      },
      {
        "text": "Dismiss every realistic video",
        "score": 10
      },
      {
        "text": "Find the original recording and corroboration",
        "score": 0
      },
      {
        "text": "Trust visual realism",
        "score": 10
      }
    ],
    "explanation": "Authenticity requires evidence beyond appearance."
  },
  {
    "id": 119,
    "category": "Synthetic media literacy",
    "text": "An AI detector reports 80% confidence. What follows?",
    "options": [
      {
        "text": "The creator intended deception",
        "score": 10
      },
      {
        "text": "Treat it as one imperfect signal",
        "score": 0
      },
      {
        "text": "The media is certainly fake",
        "score": 10
      },
      {
        "text": "Exactly 80% of pixels are fake",
        "score": 10
      }
    ],
    "explanation": "Detector scores are not definitive proof."
  },
  {
    "id": 120,
    "category": "Synthetic media literacy",
    "text": "An authentic photo is captioned as a different event. What is the issue?",
    "options": [
      {
        "text": "Misleading context even if the image is genuine",
        "score": 0
      },
      {
        "text": "No issue because the photo is real",
        "score": 10
      },
      {
        "text": "It must be AI-generated",
        "score": 10
      },
      {
        "text": "Only image resolution matters",
        "score": 10
      }
    ],
    "explanation": "Authenticity and accurate contextual attribution differ."
  },
  {
    "id": 121,
    "category": "Intellectual humility",
    "text": "Evidence is insufficient to decide between two claims. What is justified?",
    "options": [
      {
        "text": "Choose the more exciting claim",
        "score": 10
      },
      {
        "text": "Choose the more familiar claim",
        "score": 10
      },
      {
        "text": "Declare both equally true",
        "score": 10
      },
      {
        "text": "Suspend judgment and identify missing evidence",
        "score": 0
      }
    ],
    "explanation": "Uncertainty is appropriate when evidence is insufficient."
  },
  {
    "id": 122,
    "category": "Intellectual humility",
    "text": "You shared a claim later shown false. What is constructive?",
    "options": [
      {
        "text": "Defend it because intent was good",
        "score": 10
      },
      {
        "text": "Blame everyone who believed it",
        "score": 10
      },
      {
        "text": "Correct it visibly and explain the change",
        "score": 0
      },
      {
        "text": "Delete silently and deny sharing",
        "score": 10
      }
    ],
    "explanation": "Visible corrections help repair misinformation."
  },
  {
    "id": 123,
    "category": "Intellectual humility",
    "text": "A study has a small sample and uncertain results. What is warranted?",
    "options": [
      {
        "text": "Certainty if the result fits your views",
        "score": 10
      },
      {
        "text": "Tentative conclusions proportional to the evidence",
        "score": 0
      },
      {
        "text": "Universal conclusions",
        "score": 10
      },
      {
        "text": "Dismiss all research",
        "score": 10
      }
    ],
    "explanation": "Limitations should calibrate confidence."
  }
];
export const MAX_SCORE = QUESTIONS.length * 10;

export const WEEKLY_EDITIONS = [{id:"2026-12-07",label:"December 7–13, 2026",questions:[
  {
    "id": 200,
    "category": "Weekly case studies",
    "text": "A circulating TIME cover purports to announce its 2026 person of the year. Which check is most direct?",
    "options": [
      {
        "text": "Search TIME's official publication archive",
        "score": 0
      },
      {
        "text": "Count reposts",
        "score": 10
      },
      {
        "text": "Inspect the typography alone",
        "score": 10
      },
      {
        "text": "Ask whether the choice seems plausible",
        "score": 10
      }
    ],
    "explanation": "Lead Stories reported a fabricated cover on December 10. The publisher's own archive is a direct check.",
    "source": "https://leadstories.com/hoax-alert/2026/12/"
  },
  {
    "id": 201,
    "category": "Weekly case studies",
    "text": "Clips purport to show NYPD officers arresting ICE agents. What is the strongest verification method?",
    "options": [
      {
        "text": "Trust uniforms",
        "score": 10
      },
      {
        "text": "Trust the caption",
        "score": 10
      },
      {
        "text": "Reject all police footage",
        "score": 10
      },
      {
        "text": "Trace the earliest upload and seek independent footage or records",
        "score": 0
      }
    ],
    "explanation": "Lead Stories reported synthetic clips on December 9. Provenance and corroboration matter.",
    "source": "https://leadstories.com/hoax-alert/2026/12/"
  },
  {
    "id": 202,
    "category": "Weekly case studies",
    "text": "A report attributed to Task & Purpose appears on a lookalike website. What should you check?",
    "options": [
      {
        "text": "The number of shares",
        "score": 10
      },
      {
        "text": "Whether the story fits your politics",
        "score": 10
      },
      {
        "text": "The authentic publisher domain and archive",
        "score": 0
      },
      {
        "text": "The logo alone",
        "score": 10
      }
    ],
    "explanation": "A December 9 fact check identified a clone website.",
    "source": "https://leadstories.com/hoax-alert/2026/12/"
  },
  {
    "id": 203,
    "category": "Weekly case studies",
    "text": "A sensational quotation attributed to John Fetterman originates on a satire page. What is warranted?",
    "options": [
      {
        "text": "Treat reposts as confirmation",
        "score": 10
      },
      {
        "text": "Do not treat satire as a verified quotation",
        "score": 0
      },
      {
        "text": "Accept it if funny",
        "score": 10
      },
      {
        "text": "Assume every quotation is fake",
        "score": 10
      }
    ],
    "explanation": "Lead Stories identified the claim as satire on December 10.",
    "source": "https://leadstories.com/hoax-alert/2026/12/"
  },
  {
    "id": 204,
    "category": "Weekly case studies",
    "text": "A video of a student damaging a teacher's phone is described as spontaneous. What would establish that context?",
    "options": [
      {
        "text": "Original creator information and evidence of whether it was staged",
        "score": 0
      },
      {
        "text": "The acting looks convincing",
        "score": 10
      },
      {
        "text": "The comments agree",
        "score": 10
      },
      {
        "text": "The clip is short",
        "score": 10
      }
    ],
    "explanation": "A December 8 fact check identified a staged skit.",
    "source": "https://leadstories.com/hoax-alert/2026/12/"
  },
  {
    "id": 205,
    "category": "Weekly case studies",
    "text": "A viral video attributed to a German parliamentarian has been altered. What comparison is most useful?",
    "options": [
      {
        "text": "Compare political reactions",
        "score": 10
      },
      {
        "text": "Count views",
        "score": 10
      },
      {
        "text": "Check only the resolution",
        "score": 10
      },
      {
        "text": "Compare the clip against the original recording",
        "score": 0
      }
    ],
    "explanation": "Lead Stories reported altered footage on December 11.",
    "source": "https://leadstories.com/hoax-alert/2026/12/"
  },
  {
    "id": 206,
    "category": "Weekly case studies",
    "text": "A screenshot attributes a post to Jensen Huang. What evidence best verifies authorship?",
    "options": [
      {
        "text": "The author's wealth",
        "score": 10
      },
      {
        "text": "The number of likes",
        "score": 10
      },
      {
        "text": "The original account and its posting history",
        "score": 0
      },
      {
        "text": "The screenshot layout",
        "score": 10
      }
    ],
    "explanation": "A December 10 fact check challenged the attribution using account history.",
    "source": "https://leadstories.com/hoax-alert/2026/12/"
  },
  {
    "id": 207,
    "category": "Weekly case studies",
    "text": "A video attributed to Marco Rubio comes from a parody account. What should you conclude?",
    "options": [
      {
        "text": "The statement is true if widely shared",
        "score": 10
      },
      {
        "text": "The account is not sufficient evidence of an authentic statement",
        "score": 0
      },
      {
        "text": "The statement is official",
        "score": 10
      },
      {
        "text": "All parody is malicious",
        "score": 10
      }
    ],
    "explanation": "Lead Stories identified a parody source on December 10.",
    "source": "https://leadstories.com/hoax-alert/2026/12/"
  }
]}];
