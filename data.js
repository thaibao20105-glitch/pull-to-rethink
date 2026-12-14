// Algorithm Mirror: seven feed patterns inspired by the seven deadly sins.
// Includes both direct-scored questions (5 -> 5 pts) and reverse-scored questions (5 -> 1 pt).
const FEEDS = [
  {
    "type": "A",
    "items": [
      {
        "q": "After telling yourself you will watch only one video, what usually happens during your next scroll session?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "When a recommended meme or trend appears while you are doing homework, how likely are you to switch to it immediately?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "Which situation most often makes you open a short-video app: waiting for someone, avoiding a task, feeling bored, or having a planned reason?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "How often does the 'next video' autoplay keep you on the app past the time you intended to stop?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "If you close an app and have a spare minute, how often do you reopen it without deciding what you want to watch?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "Before opening a short-video app, how often do you decide in advance what you want to watch or how long you will stay?",
        "reverse": true,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 1
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 2
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 4
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 5
          }
        ]
      },
      {
        "q": "When a time limit or natural break comes up, how often do you close the app right away without scrolling 'just one more' video?",
        "reverse": true,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 1
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 2
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 4
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 5
          }
        ]
      }
    ]
  },
  {
    "type": "B",
    "items": [
      {
        "q": "When a romantic edit appears, how likely are you to watch it again or read the comments to see how others react?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "After watching a sad relationship story or breakup podcast, how often does its mood stay with you after you leave the app?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "What most often makes you follow a relationship-focused creator: their advice, their personal story, their appearance, or the drama?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "How often do you compare your own relationships or experiences with the couples and stories shown in your feed?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "When a creator describes an ideal relationship, how often do you treat their views as a guide for what a real relationship should be?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "When watching romantic edits or relationship advice online, how often do you remind yourself that posts show staged or selected moments rather than real life?",
        "reverse": true,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 1
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 2
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 4
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 5
          }
        ]
      },
      {
        "q": "When relationship drama or sad breakup clips start affecting your mood, how often do you scroll past or mute them to protect your peace of mind?",
        "reverse": true,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 1
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 2
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 4
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 5
          }
        ]
      }
    ]
  },
  {
    "type": "C",
    "items": [
      {
        "q": "When someone posts an award or achievement, how likely are you to open their profile to see what else they have accomplished?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "Before sharing your own achievement online, how often do you think about the photo, caption or wording that will make it look impressive?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "How much do likes, comments or views affect how satisfied you feel after posting something you are proud of?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "When you see someone showing expensive items or a luxury lifestyle, how often do you look up the brands or prices?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "How often do you choose what to post based on whether it will make you appear successful to other people?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "When you accomplish something you are proud of, how often do you feel genuinely satisfied even if you never post about it online?",
        "reverse": true,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 1
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 2
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 4
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 5
          }
        ]
      },
      {
        "q": "After sharing a post, how often do you go about your day without checking how many likes, views or reactions it receives?",
        "reverse": true,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 1
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 2
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 4
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 5
          }
        ]
      }
    ]
  },
  {
    "type": "D",
    "items": [
      {
        "q": "After watching a comeback or revenge-motivation video, how often do you feel pressure to prove someone wrong?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "When a creator makes a bold claim in a debate, how likely are you to open the comments and follow the argument?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "How often do aggressive motivational videos make ordinary progress feel too slow or not good enough?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "If a post criticises a group or opinion you care about, how likely are you to react before checking the full context?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "Which type of intense content are you most likely to replay: competition clips, arguments, revenge stories or 'prove them wrong' speeches?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "When a heated argument or provocative post appears in your feed, how often do you scroll past calmly without joining the conflict?",
        "reverse": true,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 1
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 2
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 4
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 5
          }
        ]
      },
      {
        "q": "Instead of relying on anger or 'prove them wrong' clips, how often do you stay motivated through steady, realistic daily habits?",
        "reverse": true,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 1
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 2
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 4
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 5
          }
        ]
      }
    ]
  },
  {
    "type": "E",
    "items": [
      {
        "q": "When a mukbang appears in your feed, what usually keeps you watching: the amount of food, the creator's reactions, the sounds or the conversation?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "How often do you save restaurant reviews or food recommendations with the intention of trying them later?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "When you watch a recipe video, how likely are you to pause, save it or try making the dish yourself?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "How often do unusual food combinations or eating challenges make you watch until the final result?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "After finding a food review that answers your question, how often do you continue watching similar reviews anyway?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "Once you find the recipe or food recommendation you were looking for, how often do you close the app instead of continuing to binge food videos?",
        "reverse": true,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 1
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 2
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 4
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 5
          }
        ]
      },
      {
        "q": "When extreme mukbangs or over-the-top eating challenges appear in your feed, how often do you skip them in favor of practical cooking or non-food interests?",
        "reverse": true,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 1
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 2
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 4
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 5
          }
        ]
      }
    ]
  },
  {
    "type": "F",
    "items": [
      {
        "q": "When you see a beauty or fashion post, how often do you inspect the details and compare them with your own style?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "After viewing someone's travel or luxury photos, how often do you feel your own weekend or daily life seems less exciting?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "When a classmate or creator shares an achievement, how often do you measure your own progress against theirs?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "How often do you revisit an account because you want to see whether that person has bought, achieved or experienced something new?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "When you see a highly edited photo, how often do you forget that it may not show the person's everyday life?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "When viewing polished beauty, travel or luxury posts, how often do you keep in mind that editing and filters hide everyday reality?",
        "reverse": true,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 1
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 2
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 4
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 5
          }
        ]
      },
      {
        "q": "After seeing other people's highlight reels online, how often do you still feel grounded and appreciative of your own life and pace?",
        "reverse": true,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 1
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 2
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 4
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 5
          }
        ]
      }
    ]
  },
  {
    "type": "G",
    "items": [
      {
        "q": "When a video promises a simple way to earn money, how often do you watch to find out whether the method sounds realistic?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "How often do you save business or investing videos because you hope to use the advice in the future?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "When a creator shows an expensive purchase, how likely are you to search for its price or find out how they paid for it?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "How often do stories about overnight business success make you overlook the time, risks or effort that may be involved?",
        "reverse": false,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 5
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 4
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 2
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 1
          }
        ]
      },
      {
        "q": "Before trusting a money-making tip online, how often do you check who created it and whether the claims are supported?",
        "reverse": true,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 1
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 2
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 4
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 5
          }
        ]
      },
      {
        "q": "When a video promises fast profits or overnight business success, how often do you stay skeptical and look for hidden risks instead of buying into the hype?",
        "reverse": true,
        "options": [
          {
            "text": "5 — Almost always / strongly describes me",
            "score": 1
          },
          {
            "text": "4 — Often / mostly describes me",
            "score": 2
          },
          {
            "text": "3 — Sometimes / partly describes me",
            "score": 3
          },
          {
            "text": "2 — Rarely / slightly describes me",
            "score": 4
          },
          {
            "text": "1 — Never / does not describe me",
            "score": 5
          }
        ]
      }
    ]
  }
];
const R = {
  "A": {
    "name": "The Doom-Scrollers",
    "sin": "Sloth",
    "emoji": "🌀",
    "description": "You are drawn to quick entertainment, random videos, memes and trends. You may open an app without a clear purpose and keep scrolling longer than planned.",
    "challengeIntro": "Build intentional stopping points and make room for offline activities.",
    "acts": [
      "Set a limit before opening the app",
      "Keep scrolling until the feed gets boring",
      "Turn off non-essential notifications",
      "Take one planned offline break",
      "Open the app whenever I feel bored",
      "Choose a specific reason before scrolling"
    ],
    "good": [
      0,
      2,
      3
    ]
  },
  "B": {
    "name": "The Love Seekers",
    "sin": "Lust",
    "emoji": "💗",
    "description": "You are drawn to romance, relationship stories, emotional podcasts and creators you find attractive. These posts can shape what you expect from relationships or how you feel.",
    "challengeIntro": "Keep entertainment separate from real-life expectations and choose content that supports your wellbeing.",
    "acts": [
      "Remember online stories are selected moments",
      "Assume every online romance shows real life",
      "Mute content that leaves me unsettled",
      "Balance my feed with other interests",
      "Keep watching upsetting stories repeatedly",
      "Set my expectations from creators"
    ],
    "good": [
      0,
      2,
      3
    ]
  },
  "C": {
    "name": "The Spotlight Chasers",
    "sin": "Pride",
    "emoji": "🏆",
    "description": "You enjoy achievements, awards, luxury lifestyles, money and personal success stories. You may also care about how success is presented and recognised online.",
    "challengeIntro": "Celebrate progress without making likes, status or other people’s approval the measure of your worth.",
    "acts": [
      "Celebrate progress without needing likes",
      "Measure success by followers and money",
      "Choose my own reason before posting",
      "Reduce content that creates status pressure",
      "Compare every achievement with creators",
      "Recognise effort, not just awards"
    ],
    "good": [
      0,
      2,
      5
    ]
  },
  "D": {
    "name": "The Motivation Hunters",
    "sin": "Wrath",
    "emoji": "🔥",
    "description": "You are drawn to intense motivation, comeback stories, revenge narratives, heated debates and competitive content. Strong emotions can make this content feel compelling.",
    "challengeIntro": "Choose motivation that helps you grow without keeping you stuck in anger, pressure or conflict.",
    "acts": [
      "Choose practical motivation",
      "Reply angrily to every debate",
      "Pause before reacting",
      "Mute repeated rage-bait",
      "Treat pressure as proof I must work harder",
      "Focus on steady personal progress"
    ],
    "good": [
      0,
      2,
      3
    ]
  },
  "E": {
    "name": "The Food Addicts",
    "sin": "Gluttony",
    "emoji": "🍜",
    "description": "You enjoy food-focused content such as mukbangs, food reviews, cooking videos and food challenges. Food content can be entertaining, creative and comforting.",
    "challengeIntro": "Enjoy food content mindfully and balance screen time with real-life experiences.",
    "acts": [
      "Choose a food video intentionally",
      "Keep scrolling through every food recommendation",
      "Explore cooking skills",
      "Mix my feed with other interests",
      "Treat every challenge as advice",
      "Stop when I have found what I wanted"
    ],
    "good": [
      0,
      2,
      3
    ]
  },
  "F": {
    "name": "The Comparers",
    "sin": "Envy",
    "emoji": "🪞",
    "description": "You are drawn to beauty, travel, luxury lifestyles and successful people. Sometimes these highlight reels can lead you to compare your everyday life with someone else’s edited moments.",
    "challengeIntro": "Curate a more realistic feed and practise noticing when comparison is affecting your mood.",
    "acts": [
      "Remember posts show selected moments",
      "Use luxury posts to judge my own life",
      "Mute content that creates pressure",
      "Follow a wider range of interests",
      "Compare my appearance with creators",
      "Value my own pace and experiences"
    ],
    "good": [
      0,
      2,
      3
    ]
  },
  "G": {
    "name": "The Wealth Hunters",
    "sin": "Greed",
    "emoji": "💰",
    "description": "You are interested in investing, business success, money-making ideas, expensive shopping and financial content. It can be useful to stay curious while checking claims carefully.",
    "challengeIntro": "Build financial-media literacy: question unrealistic promises and verify advice before acting on it.",
    "acts": [
      "Check evidence behind money claims",
      "Trust guaranteed-profit promises",
      "Look for risks and limitations",
      "Compare more than one reliable source",
      "Rush because a video says act now",
      "Treat online advice as a starting point, not a guarantee"
    ],
    "good": [
      0,
      2,
      3
    ]
  }
};
const CHALLENGES = {
  "A": [
    {
      "t": "Set a stopping point",
      "a": "Before opening a feed, choose a time or number of videos. Stop when you reach it.",
      "qs": [
        [
          "What stopping point did you choose?",
          [
            "10 minutes",
            "5 videos",
            "One planned task"
          ]
        ]
      ]
    },
    {
      "t": "Make your phone less tempting",
      "a": "Move your most-used social app off the home screen and turn off non-essential notifications.",
      "qs": [
        [
          "What did you change?",
          [
            "Moved an app",
            "Turned off notifications",
            "Both"
          ]
        ]
      ]
    },
    {
      "t": "Replace one scroll session",
      "a": "Use one usual scrolling break for an offline activity you enjoy.",
      "qs": [
        [
          "What did you do instead?",
          [
            "Walk or stretch",
            "Read, draw or make something",
            "Talk or spend time with someone"
          ]
        ]
      ]
    },
    {
      "t": "Curate your feed",
      "a": "Use Not Interested or mute on one recommendation you do not want more of.",
      "qs": [
        [
          "What kind of post did you reduce?",
          [
            "Random short videos",
            "Repeated trends or memes",
            "Other unwanted content"
          ]
        ]
      ]
    },
    {
      "t": "Create a no-scroll moment",
      "a": "Choose one daily moment to keep screen-free, such as a meal or the first few minutes after waking.",
      "qs": [
        [
          "Which moment did you choose?",
          [
            "During a meal",
            "After waking",
            "Before sleeping"
          ]
        ]
      ]
    },
    {
      "t": "Watch with a purpose",
      "a": "Before opening an app, name what you came to do. Close it when that purpose is complete.",
      "qs": [
        [
          "What was your purpose?",
          [
            "Message someone",
            "Learn or search for something",
            "Watch one chosen creator"
          ]
        ]
      ]
    },
    {
      "t": "Review your week",
      "a": "Notice which change helped you feel more in control and choose one habit to continue.",
      "qs": [
        [
          "What will you keep doing?",
          [
            "Set a stopping point",
            "Keep a screen-free moment",
            "Open apps with a purpose"
          ]
        ]
      ]
    }
  ],
  "B": [
    {
      "t": "Notice the feeling",
      "a": "When relationship or romantic content appears, pause and name the feeling it brings up without judging yourself.",
      "qs": [
        [
          "What did you notice?",
          [
            "Curiosity",
            "Happiness or comfort",
            "Sadness or pressure"
          ]
        ]
      ]
    },
    {
      "t": "Separate posts from real life",
      "a": "Write down one way online relationship stories may be edited or incomplete.",
      "qs": [
        [
          "What reminder will you keep?",
          [
            "Posts show selected moments",
            "Creators are sharing a story, not the whole truth",
            "My expectations can be my own"
          ]
        ]
      ]
    },
    {
      "t": "Curate emotional content",
      "a": "Mute or select Not Interested on one account or topic that leaves you feeling unsettled.",
      "qs": [
        [
          "What did you adjust?",
          [
            "Relationship drama",
            "Sad or upsetting podcasts",
            "An account or topic"
          ]
        ]
      ]
    },
    {
      "t": "Balance your feed",
      "a": "Follow or watch something about a hobby, skill or subject unrelated to romance.",
      "qs": [
        [
          "What did you explore?",
          [
            "A hobby",
            "A learning topic",
            "A creative interest"
          ]
        ]
      ]
    },
    {
      "t": "Take an emotional pause",
      "a": "After an emotional video, take a short break before choosing what to watch next.",
      "qs": [
        [
          "Did the pause help?",
          [
            "Yes",
            "A little",
            "Not really"
          ]
        ]
      ]
    },
    {
      "t": "Check your expectations",
      "a": "Think of one healthy quality in real-life relationships that cannot be measured by views or edits.",
      "qs": [
        [
          "Which quality matters to you?",
          [
            "Respect",
            "Trust",
            "Honest communication"
          ]
        ]
      ]
    },
    {
      "t": "Choose what supports you",
      "a": "Make one personal rule for the relationship content you want in your feed.",
      "qs": [
        [
          "What is your rule?",
          [
            "Avoid content that pressures me",
            "Keep a balanced mix",
            "Unfollow or mute upsetting topics"
          ]
        ]
      ]
    }
  ],
  "C": [
    {
      "t": "Celebrate privately",
      "a": "Write down one thing you are proud of without posting it or checking for reactions.",
      "qs": [
        [
          "What did you practise?",
          [
            "Recognising my effort",
            "Celebrating a small win",
            "Enjoying progress privately"
          ]
        ]
      ]
    },
    {
      "t": "Question the highlight reel",
      "a": "Choose one success or luxury post and remind yourself it shows only a selected part of someone’s life.",
      "qs": [
        [
          "What did you remind yourself?",
          [
            "I do not see the full story",
            "Everyone has a different timeline",
            "Online status is not the whole person"
          ]
        ]
      ]
    },
    {
      "t": "Share for yourself",
      "a": "If you post something, choose a reason that matters to you rather than chasing likes.",
      "qs": [
        [
          "What reason feels right?",
          [
            "Keep a memory",
            "Share something useful",
            "Express my creativity"
          ]
        ]
      ]
    },
    {
      "t": "Reduce status pressure",
      "a": "Mute one account or topic that makes you feel pressured to prove your success.",
      "qs": [
        [
          "What did you adjust?",
          [
            "Luxury content",
            "Achievement comparisons",
            "Money or status posts"
          ]
        ]
      ]
    },
    {
      "t": "Redefine success",
      "a": "Choose one personal measure of progress that is not money, awards or popularity.",
      "qs": [
        [
          "What will you value?",
          [
            "Learning",
            "Effort and consistency",
            "Helping others"
          ]
        ]
      ]
    },
    {
      "t": "Give genuine recognition",
      "a": "Send someone a sincere message celebrating their effort without comparing it to yours.",
      "qs": [
        [
          "What did you focus on?",
          [
            "Their effort",
            "Their improvement",
            "Their kindness"
          ]
        ]
      ]
    },
    {
      "t": "Set a healthier sharing rule",
      "a": "Make one rule for posting achievements or checking reactions.",
      "qs": [
        [
          "Which rule will you try?",
          [
            "Post only when I want to",
            "Avoid checking likes repeatedly",
            "Keep some wins private"
          ]
        ]
      ]
    }
  ],
  "D": [
    {
      "t": "Choose useful motivation",
      "a": "Find one motivational post that gives practical, realistic advice rather than anger or pressure.",
      "qs": [
        [
          "What made it useful?",
          [
            "Clear steps",
            "Realistic encouragement",
            "A lesson from experience"
          ]
        ]
      ]
    },
    {
      "t": "Pause before reacting",
      "a": "When a heated debate appears, wait before commenting or sharing.",
      "qs": [
        [
          "What did you do?",
          [
            "Checked the source",
            "Read without replying",
            "Moved on"
          ]
        ]
      ]
    },
    {
      "t": "Turn intensity into action",
      "a": "Choose one small goal and take a calm, practical step toward it.",
      "qs": [
        [
          "What kind of goal?",
          [
            "School or learning",
            "A personal skill",
            "A helpful habit"
          ]
        ]
      ]
    },
    {
      "t": "Unfollow conflict loops",
      "a": "Mute or select Not Interested on content that repeatedly leaves you angry or tense.",
      "qs": [
        [
          "What did you reduce?",
          [
            "Revenge stories",
            "Aggressive motivation",
            "Heated arguments"
          ]
        ]
      ]
    },
    {
      "t": "Redefine competition",
      "a": "Compare your progress with your own previous effort, not another person’s highlight reel.",
      "qs": [
        [
          "What did you notice?",
          [
            "A skill improving",
            "A task completed",
            "A habit becoming easier"
          ]
        ]
      ]
    },
    {
      "t": "Respond without escalating",
      "a": "Practise a calm response to disagreement: ask for evidence, state your view respectfully or leave the thread.",
      "qs": [
        [
          "Which response would you choose?",
          [
            "Ask a respectful question",
            "Share a calm point",
            "Leave the conversation"
          ]
        ]
      ]
    },
    {
      "t": "Build a sustainable motivation rule",
      "a": "Choose a rule that keeps motivation helpful rather than stressful.",
      "qs": [
        [
          "What will you keep?",
          [
            "Focus on steady progress",
            "Avoid rage-bait debates",
            "Take breaks from intense content"
          ]
        ]
      ]
    }
  ],
  "E": [
    {
      "t": "Watch with intention",
      "a": "Choose one food video you genuinely want to watch instead of endlessly browsing recommendations.",
      "qs": [
        [
          "What did you choose?",
          [
            "A recipe",
            "A food review",
            "A cooking tutorial"
          ]
        ]
      ]
    },
    {
      "t": "Explore the process",
      "a": "Watch a cooking or food-preparation video and notice the skill behind it.",
      "qs": [
        [
          "What did you learn about?",
          [
            "A cooking technique",
            "Ingredients",
            "Food culture"
          ]
        ]
      ]
    },
    {
      "t": "Clean up recommendations",
      "a": "Select Not Interested on food content that feels repetitive or no longer interests you.",
      "qs": [
        [
          "What did you adjust?",
          [
            "Repeated mukbangs",
            "Food challenges",
            "Unwanted recommendations"
          ]
        ]
      ]
    },
    {
      "t": "Try an offline food activity",
      "a": "If possible, help prepare a simple meal or learn about a dish with someone.",
      "qs": [
        [
          "What did you do?",
          [
            "Helped prepare food",
            "Learned a recipe",
            "Talked about a dish"
          ]
        ]
      ]
    },
    {
      "t": "Question food challenges",
      "a": "Think about whether a food challenge is made for entertainment and whether it promotes sensible choices.",
      "qs": [
        [
          "What did you consider?",
          [
            "The creator’s safety",
            "Whether it is staged",
            "Whether it is useful"
          ]
        ]
      ]
    },
    {
      "t": "Diversify your feed",
      "a": "Watch something from a different interest area, such as music, science, art or sport.",
      "qs": [
        [
          "What did you explore?",
          [
            "Music or art",
            "Science or learning",
            "Sport or nature"
          ]
        ]
      ]
    },
    {
      "t": "Make your own viewing rule",
      "a": "Choose a simple rule for enjoying food content without getting stuck scrolling.",
      "qs": [
        [
          "What will you try?",
          [
            "Choose videos in advance",
            "Stop after one topic",
            "Mix food content with other interests"
          ]
        ]
      ]
    }
  ],
  "F": [
    {
      "t": "Spot the highlight reel",
      "a": "Choose one polished lifestyle post and remind yourself it is a selected moment, not a full life.",
      "qs": [
        [
          "What reminder helped?",
          [
            "I see only one moment",
            "Editing and planning shape posts",
            "My life has its own pace"
          ]
        ]
      ]
    },
    {
      "t": "Curate beauty content",
      "a": "Mute or select Not Interested on appearance-focused content that makes you feel pressured.",
      "qs": [
        [
          "What did you adjust?",
          [
            "Beauty comparisons",
            "Unrealistic standards",
            "An account or topic"
          ]
        ]
      ]
    },
    {
      "t": "Notice comparison triggers",
      "a": "Pay attention to which topics make you compare your life with others, without criticising yourself.",
      "qs": [
        [
          "What tends to trigger comparison?",
          [
            "Appearance or beauty",
            "Travel or luxury",
            "Achievements or lifestyle"
          ]
        ]
      ]
    },
    {
      "t": "Broaden your feed",
      "a": "Explore creators who share learning, creativity, everyday experiences or different perspectives.",
      "qs": [
        [
          "What did you add?",
          [
            "Learning content",
            "Creative content",
            "Everyday-life perspectives"
          ]
        ]
      ]
    },
    {
      "t": "Practise gratitude for your own life",
      "a": "Write down one experience or ability you value in your own life.",
      "qs": [
        [
          "What did you recognise?",
          [
            "A personal strength",
            "A meaningful experience",
            "Something I am learning"
          ]
        ]
      ]
    },
    {
      "t": "Engage without comparing",
      "a": "Support someone’s post with a kind comment without using it as a measure of your own progress.",
      "qs": [
        [
          "What did you focus on?",
          [
            "Their creativity",
            "Their effort",
            "Their experience"
          ]
        ]
      ]
    },
    {
      "t": "Set a comparison boundary",
      "a": "Choose one boundary for browsing accounts or topics that trigger unhelpful comparisons.",
      "qs": [
        [
          "Which boundary will you try?",
          [
            "Limit time on those posts",
            "Mute selected accounts",
            "Take a break when comparison starts"
          ]
        ]
      ]
    }
  ],
  "G": [
    {
      "t": "Check the claim",
      "a": "Choose one money-making or investment post and identify what evidence it provides. Do not act on financial promises from a video alone.",
      "qs": [
        [
          "What did you check?",
          [
            "Who created it",
            "Evidence or sources",
            "Whether risks are explained"
          ]
        ]
      ]
    },
    {
      "t": "Spot unrealistic promises",
      "a": "Look for warning signs such as guaranteed returns, urgency or claims of easy money.",
      "qs": [
        [
          "Which warning sign did you learn?",
          [
            "Guaranteed results",
            "Pressure to act quickly",
            "No clear risks"
          ]
        ]
      ]
    },
    {
      "t": "Learn a basic concept",
      "a": "Choose one reliable educational resource to learn a basic money or business concept.",
      "qs": [
        [
          "What did you explore?",
          [
            "Budgeting",
            "Saving",
            "How a business works"
          ]
        ]
      ]
    },
    {
      "t": "Question luxury marketing",
      "a": "Notice how shopping hauls or luxury posts use branding, editing or sponsorship to influence viewers.",
      "qs": [
        [
          "What did you notice?",
          [
            "Sponsored promotion",
            "Brand presentation",
            "Pressure to buy"
          ]
        ]
      ]
    },
    {
      "t": "Pause before wanting to buy",
      "a": "When an expensive product appears, wait and consider whether it is useful or simply appealing in the video.",
      "qs": [
        [
          "What question did you ask?",
          [
            "Do I need it?",
            "Is the claim reliable?",
            "Is there a less costly option?"
          ]
        ]
      ]
    },
    {
      "t": "Compare sources, not lifestyles",
      "a": "Check a financial claim against more than one reliable educational source instead of relying on a creator alone.",
      "qs": [
        [
          "What did you compare?",
          [
            "More than one source",
            "The creator’s qualifications",
            "Risks and limitations"
          ]
        ]
      ]
    },
    {
      "t": "Write your money-content rule",
      "a": "Choose a rule for handling financial advice and money-making content online.",
      "qs": [
        [
          "Which rule will you keep?",
          [
            "Verify before believing",
            "Never rush because of a video",
            "Treat promises of easy money carefully"
          ]
        ]
      ]
    }
  ]
};
// Each type receives 3 randomly selected questions (2 standard + 1 reverse-scored) for a balanced 21-question quiz.
function makeQuizSet() {
  const shuffle = arr => [...arr].sort(() => Math.random() - 0.5);
  const selected = FEEDS.flatMap(group => {
    const direct = shuffle(group.items.filter(item => !item.reverse));
    const reversed = shuffle(group.items.filter(item => item.reverse));
    const picked = [
      ...direct.slice(0, 2),
      ...reversed.slice(0, 1)
    ];
    return picked.map(item => ({ ...item, type: group.type }));
  });
  return shuffle(selected);
}
