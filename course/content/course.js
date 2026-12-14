/* ==========================================================
   CONTENT: Connected, Not Communicating
   Source: "Copy of Revised ENT Storyboard" and design/04-story-bible.md.
   Edit the words here; the engine (js/engine.js) handles layout.

   WORD LIMITS (mobile first; keep to these when editing)
   - Story moment: 40 words      - Rule: 15 words
   - Lists: 3 items, ~12 words   - Choices: 12 words, no extra line
   - Consequence: 50 words       - Feedback: 1–2 sentences, naming why the choice was tempting
   - Moses hint: 1 sentence

   [Bracketed text] = clinic fill-ins, highlighted on screen.
   The full storyboard detail belongs in the job aid and facilitator guide.
   ========================================================== */
window.COURSE = {
  title: "Connected, Not Communicating",

  /* The one message. It opens and closes the course. */
  message: {
    line: "Connected isn't communicating.",
    sub: "If Sharai can't follow it, stop. Then fix it, get help and restart."
  },

  /* The four moves. They're also the four badges. */
  steps: [
    { name: "Stop", line: "Pause anything Sharai can't follow." },
    { name: "Check", line: "Name the barrier. Check both screens." },
    { name: "Call", line: "Use the escalation path, not a workaround." },
    { name: "Restart", line: "Restart what was missed. Write it down." }
  ],

  /* Reviewer feedback. Set the address to show a Feedback button on every
     screen; the email's subject names the screen. Leave empty to hide it. */
  feedback: { email: "rdlc88@gmail.com" },

  /* Asked before Learn it and again at the end. The change is the number
     a clinic sees in its report. */
  confidence: {
    question: "If the video interpreter failed in the middle of a visit, how confident are you that you'd know exactly what to do?"
  },

  moses: {
    default: "Take your time. Going back or asking me never costs you anything.",
    footer: "In the clinic, I'm who you call when communication breaks down. Here, I'm who you call when you're stuck."
  },

  acts: [
    /* ---------------- Cover ---------------- */
    {
      name: "Start", hidden: true,
      chapters: [{
        name: "Cover",
        screens: [{
          id: "cover", type: "cover", title: "Welcome",
          eyebrow: "For clinical staff who use video interpreting",
          headline: "Connected, Not Communicating",
          lede: "The video interpreter fails mid-visit. What do you do?",
          meta: [
            { icon: "clock", text: "About 15 minutes" },
            { icon: "badge-check", text: "4 decisions" },
            { icon: "captions", text: "Captioned ASL" }
          ],
          video: {
            label: "Sharai signs hello", poster: "cover-sharai.jpg",
            alt: "Video placeholder: Sharai signs hello in ASL. Captions on.",
            transcript: "Hi, I'm Sharai. Come with me to my ENT appointment.",
            draft: true
          },
          designer: { go: "designer", label: "Made by a Deaf designer", sub: "Watch a 20-second hello in ASL" },
          footnote: "Made for your phone. Progress saves on this device.",
          draftNote: "Review draft: ASL videos and some pictures are placeholders."
        },
        {
          id: "designer", type: "asl", altOnly: true, title: "Meet the designer",
          prev: "cover", next: "intro", nextLabel: "Start the course",
          eyebrow: "Who made this",
          headline: "Made by a Deaf designer",
          body: [
            "I'm Rosy. I'm Deaf, and I've been the patient in this story more times than I can count.",
            "This course shows what I wish every clinic knew."
          ],
          video: {
            label: "Rosy signs hello", poster: "designer-rosy.jpg",
            alt: "Video placeholder: the designer, Rosy, introduces herself in ASL. Captions on.",
            transcript: "Hi, I'm Rosy. I'm Deaf, and I designed this course. Everything in it comes from real visits. Thank you for taking it.",
            draft: true
          },
          moses: "Everything here comes from real visits."
        }]
      }]
    },

    /* ---------------- Act 1: Feel it ---------------- */
    {
      name: "Feel it",
      chapters: [
        {
          name: "Sharai's week",
          screens: [
            {
              id: "intro", type: "intro", title: "You're Sharai",
              image: { file: "scene-sharai-ear.jpg", alt: "Sharai at her kitchen counter, pressing a hand behind her ear, wincing." },
              eyebrow: "Feel it",
              headline: "For the next few minutes, you're Sharai.",
              body: ["You're Deaf and use ASL. You've had ear pressure for weeks. Time to see the ENT."],
              list: ["Just notice how it feels. There's nothing to get right."],
              startLabel: "Step into Sharai's week",
              textVersion: "story-text",
              textLabel: "Read it as a story instead",
              moses: "You're not being tested here. Notice what Sharai has to do on her own."
            },
            {
              id: "tuesday-call", type: "vrsCall", title: "Tuesday",
              image: { file: "scene-tuesday-call.jpg", alt: "Sharai at her kitchen table, watching the relay interpreter on her phone, propped on books. Orchids and an iced coffee nearby." },
              time: "Tuesday · 2:30 p.m.", where: "Home",
              phoneAlt: "Sharai's phone, propped on books, shows a relay interpreter signing.",
              phoneCaption: "Interpreter signing",
              headline: "You call the ENT.",
              body: ["You sign into your video relay app. The interpreter voices your words to the clinic."],
              stepLabel: "Continue the call",
              lines: [
                { who: "You sign", you: true, text: "I need an appointment. I'm Deaf. Please book an ASL interpreter.", draft: true },
                { who: "The clinic, through the interpreter", text: "\"We'll take care of it.\"" },
                { who: "Call ended", text: "Thursday, 8:50 a.m." }
              ],
              after: ["Now you wait for a confirmation."],
              moses: "This is VRS, how Deaf people make phone calls. It's not the VRI you set up in the exam room."
            },
            {
              id: "tuesday-wait", type: "phoneWait", title: "Waiting",
              image: { file: "scene-waiting-phone.jpg", alt: "Evening. Sharai on her couch, looking at her phone, tired." },
              chip: "Waiting",
              headline: "Did they book the interpreter?",
              body: ["They said they'd take care of it."],
              checkLabel: "Check your phone",
              checks: [
                { day: "Tuesday", time: "2:34", result: "" },
                { day: "Tuesday", time: "4:15", result: "No text." },
                { day: "Tuesday", time: "9:40", result: "" },
                { day: "Wednesday", time: "9:02", result: "No email." },
                { day: "Wednesday", time: "5:40", result: "Nothing." },
                { day: "Thursday", time: "7:30", result: "Still nothing. You go anyway." }
              ],
              after: ["Is an interpreter coming? You don't know."],
              moses: "One text saying \"Interpreter booked\" would have ended two days of wondering."
            },
            {
              id: "thursday-desk", type: "frontDesk", title: "Front desk",
              image: { file: "scene-front-desk.jpg", alt: "Sharai signs hello at the front desk. Behind the glass, Hannah looks over her shoulder for help." },
              time: "Thursday · 8:50 a.m.", where: "Front desk",
              glassAlt: "Behind the glass, Hannah glances over her shoulder for help.",
              glassText: "Hannah, behind the glass, looks for help.",
              speech: "<span class=\"gone\">▒▒▒ ▒▒▒▒ ▒▒▒▒▒ ▒▒ ▒▒▒▒ ... ▒▒▒▒▒▒?</span>",
              headline: "You sign hello.",
              body: ["She freezes and looks for help. Then she says something you can't hear."],
              moses: "Sharai can tell right away whether staff have worked with Deaf patients."
            },
            {
              id: "thursday-notepad", type: "notepad", title: "The notepad",
              image: { file: "scene-notepad.jpg", alt: "Sharai writes her name on a notepad at the counter. Behind the glass, Hannah turns back to her computer." },
              time: "Thursday · 8:51 a.m.", where: "Front desk",
              prompt: "Name:",
              placeholder: "Write your name",
              slideLabel: "Slide it back",
              emptyError: "Write a name first.",
              headline: "A notepad slides across.",
              body: ["You write your name."],
              after: ["She glances at it, then away.", "No one says if an interpreter is coming."],
              moses: "Writing works for a name. It tells Sharai nothing about her interpreter."
            },
            {
              id: "thursday-waiting", type: "waiting", title: "Waiting room",
              image: { file: "scene-waiting-room.jpg", alt: "Sharai sits alone in the waiting room, pen in hand, watching the front desk. Hannah looks down at her desk." },
              where: "Waiting room",
              headline: "You sit, pen still in hand.",
              body: ["You watch the desk."],
              watchLabel: "Keep watching",
              ticks: [
                { time: "8:52", text: "" },
                { time: "8:58", text: "Someone calls a name. Was it yours?" },
                { time: "9:03", text: "No one has looked at you." }
              ],
              after: ["You're still holding the pen."],
              moses: "From the waiting room, silence looks the same whether help is coming or not."
            }
          ]
        },
        {
          name: "The point",
          screens: [
            {
              id: "story-text", type: "storyText", altOnly: true, title: "Sharai's week (text)",
              prev: "intro", next: "reflect",
              eyebrow: "Feel it · Text version",
              headline: "Sharai's week",
              parts: [
                { time: "Tuesday · 2:30 p.m.", text: [
                  "Sharai calls the ENT through a video relay app. The relay interpreter voices her request: an appointment and an ASL interpreter.",
                  "\"We'll take care of it.\" No text or email follows."
                ] },
                { time: "Thursday · 8:50 a.m.", text: [
                  "Sharai signs hello at the front desk. The woman behind the glass freezes, then says something Sharai can't hear.",
                  "A notepad slides across. Sharai writes her name. No one says if an interpreter is coming.",
                  "She sits, pen in hand, watching the desk."
                ] }
              ]
            },
            {
              id: "reflect", type: "asl", title: "In Sharai's words",
              eyebrow: "Feel it · In Sharai's words",
              headline: "\"I did everything right.\"",
              body: [],
              video: {
                label: "Sharai signs how that felt", poster: "sharai-thinking.jpg",
                alt: "Video placeholder: Sharai signs how the morning felt. Captions on.",
                transcript: "I called early. I asked for an interpreter. I did everything right, and I still didn't know if anyone was coming.",
                draft: true
              },
              moses: "Everything in this course is about the clinic taking this job back from Sharai."
            },
            {
              id: "the-point", type: "promise", title: "The point",
              eyebrow: "Feel it · The point",
              objective: "When the video interpreter isn't working, you'll stop, fix or escalate, and restart before any clinical or consent talk goes on.",
              mosesIntro: "our accessibility lead. Stuck? Tap the question mark.",
              nextLabel: "Next",
              moses: "That's the whole course in four words: Stop, Check, Call, Restart."
            },
            {
              id: "confidence-before", type: "confidence", key: "before", title: "Before you start",
              eyebrow: "Feel it · Before you learn",
              headline: "One honest question",
              note: "There's no right answer. You'll see the same question at the end.",
              nextLabel: "Learn the four moves",
              moses: "Most people pick 2 or 3 here. That's why this course exists."
            }
          ]
        }
      ]
    },

    /* ---------------- Act 2: Learn it ----------------
       Thursday, Sharai's first visit. "The tech" is a staff member,
       not the learner. Interpreters: #72340, then #85121.
       Each move: a story moment, then the rule with a quick check. */
    {
      name: "Learn it",
      chapters: [
        {
          name: "Spot it",
          screens: [
            {
              id: "name-called", type: "scene", title: "Spot it: her name is called",
              bridge: "Same Thursday. Now watch from the clinic's side.",
              eyebrow: "Learn it · Spot it",
              time: "Thursday · 9:04 a.m.", where: "Waiting room",
              headline: "\"Sharai?\"",
              image: { file: ["scene-name-called.jpg", "scene-recognize-door.png"], alt: "A masked tech calls a name from the waiting room door. Hannah points to Sharai." },
              body: ["A masked tech calls her name. Hannah points. In the hallway, he asks about her symptoms over his shoulder. Sharai nods."],
              check: {
                question: "Did she understand him?",
                choices: [
                  { label: "Yes. She nodded.", feedback: "A nod can mean \"I see you're talking.\" He was masked and turned away." },
                  { label: "No way to tell yet.", best: true, feedback: "Right. Greetings work. Real questions are where it breaks down." }
                ]
              },
              nextLabel: "Learn the first move",
              moses: "Greetings usually work. It's the real questions that get lost."
            }
          ]
        },
        {
          name: "Stop",
          screens: [
            {
              id: "stop-moment", type: "scene", title: "Stop: the moment",
              eyebrow: "Learn it · Stop (1 of 4)",
              time: "9:06 a.m.", where: "Exam Room 5",
              headline: "\"Almost ready.\"",
              vri: { interp: "72340", cam: "thursday", state: "connecting", waited: "3 minutes", alt: "The VRI tablet has shown Connecting for three minutes." },
              image: { file: "vri-thursday-connecting.jpg", screen: true, alt: "Exam Room 5. Sharai holds the intake form, frowning at the blank VRI tablet. The masked tech points at the form." },
              body: ["Still connecting after three minutes. The tech hands her the intake form anyway. She writes: \"Interpreter?\""],
              check: {
                question: "What should the tech do?",
                choices: [
                  { label: "Start with yes-or-no questions.", feedback: "Those need communication too. A nod can mean \"I don't understand.\"" },
                  { label: "Show the status card. Hold intake.", best: true, feedback: "She knows what's happening, and nothing goes on without access." }
                ]
              },
              nextLabel: "See what works",
              moses: "Who's doing the clinic's job here?"
            },
            {
              id: "stop-rule", type: "rule", title: "Stop: the rule",
              eyebrow: "Learn it · Stop (1 of 4)",
              headline: "Stop anything Sharai can't follow.",
              list: { title: "Signs it isn't working", items: [
                "Only nods or a \"yes\"",
                "The screen is frozen, lagging or down",
                "Either one says they can't see"
              ] },
              say: [
                { to: "Tell the provider", text: "\"The interpreter isn't working. We're pausing until it is.\"" }
              ],
              showCard: true,
              moses: "Stopping isn't a personal opinion. It's the procedure."
            },
            {
              id: "stop-signs", type: "signs", title: "Stop: three signs",
              eyebrow: "Learn it · Stop (1 of 4)",
              headline: "Three signs for when the screen fails",
              body: ["Watch, then copy. Use them with the status card."],
              signs: [
                { gloss: "WAIT", use: "Hold on." },
                { gloss: "INTERPRETER", use: "It's the interpreter." },
                { gloss: "FIXING", use: "I'm fixing it." }
              ],
              note: "Signs inform. They don't replace an interpreter.",
              moses: "Sharai will notice you tried. It changes the whole visit."
            }
          ]
        },
        {
          name: "Check",
          screens: [
            {
              id: "check-moment", type: "scene", title: "Check: the moment",
              eyebrow: "Learn it · Check (2 of 4)",
              time: "9:10 a.m.",
              headline: "\"She's slow to answer.\"",
              vri: { interp: "72340", cam: "thursday", state: "lagging", alt: "The VRI tablet shows a weak-signal warning." },
              image: { file: "vri-thursday-72340.jpg", screen: true, alt: "Sharai faces the VRI tablet, where interpreter #72340 listens. Dr. Jimenez stands beside it, puzzled." },
              body: ["Replies arrive seconds late. Dr. Jimenez blames Sharai. The interpreter says the delay is on her end."],
              check: {
                question: "What should the tech say?",
                choices: [
                  { label: "\"Let's give her more time.\"", feedback: "Kind, but it still blames Sharai. The video is lagging." },
                  { label: "\"The video's delayed. I'll check it.\"", best: true, feedback: "That names the real barrier: the equipment." }
                ]
              },
              nextLabel: "See what works",
              moses: "Someone already said what the problem was. Who?"
            },
            {
              id: "check-rule", type: "rule", title: "Check: the rule",
              eyebrow: "Learn it · Check (2 of 4)",
              headline: "Name the barrier. Check both screens.",
              list: { title: "Check", items: [
                "Can each of them see the other clearly?",
                "Glare, connection, camera angle"
              ] },
              say: [
                { to: "Say what you see", text: "\"The video is delayed.\" Not \"She's slow.\"" }
              ],
              moses: "Don't ask Sharai to fix the setup. That's our job."
            }
          ]
        },
        {
          name: "Call",
          screens: [
            {
              id: "call-moment", type: "scene", title: "Call: the moment",
              eyebrow: "Learn it · Call (3 of 4)",
              time: "9:14 a.m.",
              headline: "\"Let's just use writing.\"",
              vri: { interp: "72340", cam: "thursday", state: "lagging", alt: "The lagging VRI tablet sits ignored on the cart." },
              image: { file: "scene-thursday-writing.jpg", alt: "Dr. Jimenez writes on a notepad. Sharai holds a pen, tired. The tech hesitates by the wall phone. The tablet sits ignored." },
              body: ["A restart fails. Dr. Jimenez switches to a notepad. Ten minutes pass before anyone calls Moses."],
              check: {
                question: "What should the tech do?",
                choices: [
                  { label: "Video-call an interpreter on his phone.", feedback: "It fixes the connection, but risks her privacy, with no approved interpreter." },
                  { label: "Call support and Moses. Tell the doctor why.", best: true, feedback: "That follows the procedure, and says it plainly." }
                ]
              },
              nextLabel: "See what works",
              moses: "Notice how long it took for anyone to call me."
            },
            {
              id: "call-rule", type: "rule", title: "Call: the rule",
              eyebrow: "Learn it · Call (3 of 4)",
              headline: "If a quick fix fails, call. Don't improvise.",
              list: { title: "Your path", items: [
                "Call [VRI support], then [your accessibility lead]",
                "Approved backups only: [backup tablet], [live interpreter]",
                "No personal phones. No family interpreting.",
                "Ask Sharai: wait, reschedule or a live interpreter?"
              ] },
              say: [
                { to: "Tell the provider", text: "\"I can't go on without a working interpreter. It's our procedure.\"" }
              ],
              note: "Writing is for scheduling, not care or consent.",
              moses: "Calling me early is never overreacting."
            }
          ]
        },
        {
          name: "Restart",
          screens: [
            {
              id: "restart-moment", type: "scene", title: "Restart: the moment",
              eyebrow: "Learn it · Restart (4 of 4)",
              time: "9:28 a.m.",
              headline: "\"Any questions?\"",
              vri: { interp: "85121", cam: "thursday", state: "backup", alt: "The backup tablet. A new interpreter starts signing mid-conversation." },
              image: { file: "vri-thursday-backup.jpg", screen: true, alt: "Moses sets the backup tablet in its sage-green case on the cart. Interpreter #85121 appears. Dr. Jimenez checks his watch." },
              body: ["A new interpreter joins mid-explanation. No one starts over. Sharai catches half."],
              check: {
                question: "What should the tech do?",
                choices: [
                  { label: "Let it go. The screen works now.", feedback: "A working screen doesn't bring back what she missed." },
                  { label: "Ask Dr. Jimenez to start over.", best: true, feedback: "The gap gets named, and the provider fills it." }
                ]
              },
              nextLabel: "See what works",
              moses: "The screen works now. Did communication come back with it?"
            },
            {
              id: "restart-rule", type: "rule", title: "Restart: the rule",
              eyebrow: "Learn it · Restart (4 of 4)",
              headline: "Restart what was missed. Then write it down.",
              list: { title: "Before you go on", items: [
                "New interpreter? The provider starts over.",
                "Sharai explains it back in her own words.",
                "Chart what failed, when, and the fix."
              ] },
              say: [
                { to: "Tell the provider", text: "\"The interpreter changed. Can we start over?\"" }
              ],
              note: "Clinical information comes from the provider, not you.",
              check: {
                question: "Which chart note helps the next team?",
                choices: [
                  { label: "\"Pt deaf. VRI issues.\"", feedback: "True, but no one can act on it." },
                  { label: "\"VRI lag 9:10. Moses 9:24. Backup 9:28. Pt missed risks.\"", best: true, feedback: "Facts the next team can act on." }
                ]
              },
              moses: "Good notes are how the clinic remembers."
            }
          ]
        },
        {
          name: "Summary",
          screens: [{
            id: "learn-summary", type: "summary", title: "The four moves",
            eyebrow: "Learn it · Summary",
            card: {
              title: "Don't go on when…",
              items: [
                "Either one can't see or follow.",
                "The connection is frozen or down.",
                "The only sign is a nod or \"yes.\"",
                "Something was missed."
              ],
              footer: "VRI support: [phone] · Accessibility lead: [name] · Backup: [location]"
            },
            nextLabel: "Go to the return visit",
            moses: "Print the card and keep it on the VRI cart."
          }]
        }
      ]
    },

    /* ---------------- Act 3: Prove it ----------------
       Two weeks later. The learner is the tech.
       Interpreters: #64578, then #31082 on the backup tablet. */
    {
      name: "Prove it",
      chapters: [
        {
          name: "The return visit",
          screens: [
            {
              id: "return", type: "scene", title: "Now you're the tech",
              eyebrow: "Prove it · The return visit",
              time: "Two weeks later · 9:07 a.m.", where: "Exam Room 5",
              headline: "Now you're the tech.",
              vri: { interp: "64578", state: "connected", alt: "The VRI tablet. Interpreter #64578 signs hello." },
              image: { file: ["pov-return-doorway.jpg", "pov-return-doorway.png"], alt: "Dr. Jimenez leans in the doorway. Sharai sits in the exam chair." },
              body: ["Sharai is back. Her chart says \"Consent not completed,\" but not why. Dr. Jimenez: \"Intake first.\""],
              after: ["Four decisions. Earn a badge for each. Retry anytime."],
              nextLabel: "Begin",
              moses: "Everything from Thursday applies. I'm here if you're stuck."
            }
          ]
        },
        {
          name: "Decision 1: Stop",
          screens: [{
            id: "d1-freeze", type: "decision", title: "The Freeze", badge: "Stop",
            eyebrow: "Prove it · Decision 1 of 4",
            time: "9:09 a.m.",
            headline: "The picture freezes.",
            vri: { interp: "64578", state: "frozen", caption: "…blood thin… blood thin…", alt: "The interpreter is frozen mid-sign. The audio loops: blood thin." },
            image: { file: "vri-return-64578.jpg", screen: true, alt: "From beside Sharai: the VRI tablet with interpreter #64578. Sharai turns to look at you." },
            setup: ["Mid-question about blood thinners. Sharai looks at you. Dr. Jimenez knocks: \"Ready?\""],
            effective: {
              label: "Pause, show Sharai the card and tell the doctor.",
              statusCard: true,
              consequence: ["Sharai nods. Dr. Jimenez sighs: \"We don't have time.\" You call support anyway."],
              feedback: "A frustrated doctor is easier to fix than missed information.",
              sharai: "She knows what's happening."
            },
            ineffective: [{
              label: "Reconnect right away so intake doesn't stall.",
              mood: "unsure",
              sharai: "Watching you tap, with no idea why.",
              consequence: ["Black screen. Dr. Jimenez walks in and starts talking, with no interpreter. \"Why didn't you tell me?\""],
              lesson: "Reconnecting was fine. Not stopping first let the visit go on without her."
            }],
            moses: "If Sharai can't follow it, what happens to it?"
          }]
        },
        {
          name: "Decision 2: Check",
          screens: [
            {
              id: "n2-glare", type: "notice", title: "What do you notice?",
              eyebrow: "Prove it · Decision 2 of 4",
              time: "9:11 a.m.",
              headline: "It's back. Is it working?",
              body: ["You moved the cart to the window. Sharai nods, shading her eyes."],
              ask: "Find 2 things that are wrong.",
              image: { file: "vri-return-glare.jpg", screen: true, alt: "The cart beside a bright window. Glare washes across the tablet screen. Sharai shields her eyes." },
              vri: { interp: "64578", state: "glare", chinUp: true, alt: "Glare crosses the interpreter's face. Sharai's window shows only her face." },
              items: [
                { id: "glare", area: "glare", label: "Sunlight on the interpreter", note: "Glare. Sharai can't see her clearly." },
                { id: "framing", area: "self", label: "Sharai's window: face only", note: "The interpreter can't see her hands." },
                { id: "hand", icon: "hand", label: "Sharai shading her eyes", note: "She's telling you something." },
                { id: "nod", icon: "message-square-x", label: "Her nod", note: "A nod isn't proof." },
                { id: "clock", icon: "clock", label: "The wall clock", note: "Not a barrier here.", decoy: true }
              ],
              moses: "Check both screens: what Sharai sees, and what the interpreter sees."
            },
            {
              id: "d2-glare", type: "decision", title: "The Glare", badge: "Check",
              eyebrow: "Prove it · Decision 2 of 4",
              time: "9:11 a.m.",
              headline: "Glare on one end. Half a picture on the other.",
              vri: { interp: "64578", state: "glare", chinUp: true, alt: "Glare on the interpreter. Sharai's camera cuts off her hands." },
              image: { file: "vri-return-glare.jpg", screen: true, alt: "The cart beside a bright window. Glare washes across the tablet screen. Sharai shields her eyes." },
              setup: [],
              effective: {
                label: "Fix the glare and camera, then ask them both.",
                image: { file: "vri-return-64578.jpg", screen: true, alt: "Blinds closed. The interpreter is clear on the tablet again." },
                vriAfter: { state: "connected", chinUp: false, alt: "The tablet, clear now. Sharai's window shows her hands." },
                consequence: ["Blinds closed, camera moved. The interpreter: \"I can see her hands now.\""],
                feedback: "Fix what you see, then confirm with the people using it.",
                sharai: "She can see, and be seen."
              },
              ineffective: [
                {
                  label: "Move Sharai's chair out of the glare.",
                  mood: "unsure",
                  sharai: "Squeezed in by the sink.",
                  consequence: ["No more sun in her eyes, but the camera still cuts off her hands. The interpreter asks her to repeat herself."],
                  lesson: "Fast, but it missed the framing. Move the equipment, not Sharai."
                },
                {
                  label: "Make the interpreter bigger and go on.",
                  sharai: "Still squinting.",
                  consequence: ["The glare stays. The interpreter still can't see Sharai's hands."],
                  lesson: "A quick fix for one screen. Check both."
                }
              ],
              moses: "Can Sharai see the interpreter? Can the interpreter see Sharai's hands?"
            },
            {
              id: "d2-keep", type: "decision", title: "Now what?",
              eyebrow: "Prove it Â· Decision 2 of 4",
              time: "9:13 a.m.",
              headline: "Both can see. Now what?",
              image: { file: "vri-return-64578.jpg", screen: true, alt: "The VRI tablet, clear now. The interpreter and Sharai can see each other." },
              vri: { interp: "64578", state: "connected", alt: "The tablet is clear. Sharai's window shows her hands." },
              setup: ["The interpreter confirms she can see Sharai's hands. Sharai signs that she can see the interpreter clearly."],
              effective: {
                label: "Go on with intake.",
                consequence: ["Intake picks up where it stopped. Sharai answers the blood-thinner question in full."],
                feedback: "Stop when communication isn't working. When both confirm it is, keep going.",
                sharai: "Ready to go on."
              },
              ineffective: [{
                label: "Pause and run the checks again, to be safe.",
                mood: "unsure",
                sharai: "Waiting, again.",
                consequence: ["Dr. Jimenez checks the clock. Sharai already told you she can see. The visit slips another five minutes."],
                lesson: "Careful feels safe, but both of them confirmed it works. Trust the check and go on."
              }],
              moses: "What did Sharai and the interpreter just tell you?"
            }
          ]
        },
        {
          name: "Decision 3: Call",
          screens: [
            {
              id: "n3-drop", type: "notice", title: "What do you notice?",
              eyebrow: "Prove it · Decision 3 of 4",
              time: "9:22 a.m.",
              headline: "\"…a small risk of—\"",
              body: ["Two reconnects fail. Sharai nods. Dr. Jimenez: \"We've got most of it. Let's sign.\""],
              ask: "Find 2 things that are wrong.",
              image: { file: "vri-return-drop.jpg", screen: true, alt: "The tablet screen is dark. Dr. Jimenez holds out a consent form and pen to Sharai." },
              vri: { interp: "64578", state: "lost", alt: "Reconnecting spinner and a red Connection lost banner." },
              items: [
                { id: "banner", area: "banner", label: "Connection lost, twice", note: "Quick fixes failed. Time to call." },
                { id: "risk", icon: "message-square-x", label: "\"…a small risk of—\"", note: "She never got the risks." },
                { id: "nod", icon: "eye", label: "Sharai's nod", note: "The screen was down. Not understanding." },
                { id: "most", icon: "pen-line", label: "\"Most of it\"", note: "Not informed consent." },
                { id: "clock", icon: "clock", label: "The wall clock", note: "Not a barrier here.", decoy: true }
              ],
              moses: "Two reconnects failed. What comes next in our procedure?"
            },
            {
              id: "d3-drop", type: "decision", title: "The Drop", badge: "Call",
              eyebrow: "Prove it · Decision 3 of 4",
              time: "9:22 a.m.",
              headline: "He holds out the pen.",
              vri: { interp: "64578", state: "lost", alt: "The tablet still says Connection lost." },
              image: { file: "vri-return-drop.jpg", screen: true, alt: "The tablet screen is dark. Dr. Jimenez holds out a consent form and pen to Sharai." },
              setup: [],
              effective: {
                label: "Pause consent, and call support and Moses.",
                statusCard: true,
                consequence: ["\"We need to pause consent. It's our procedure, and it protects both of you.\" You ask Sharai: wait for a backup, or reschedule? She chooses to wait. Moses brings the backup tablet."],
                feedback: "When quick fixes fail, call. Then let Sharai choose what happens next.",
                sharai: "Someone asked her."
              },
              ineffective: [
                {
                  label: "Ask the doctor to write out the risks.",
                  mood: "unsure",
                  sharai: "Rare? How rare?",
                  consequence: ["He writes: \"Bleeding. Rare. Call us.\" Sharai's questions go unanswered."],
                  lesson: "Writing works for quick notes. Consent needs a real conversation."
                },
                {
                  label: "Leave it to Dr. Jimenez. Consent is his call.",
                  sharai: "Signing what she doesn't understand.",
                  consequence: ["She signs. No one tells her the risks she missed."],
                  lesson: "Consent is his job. Speaking up when she can't follow is yours."
                }
              ],
              moses: "Who's on our escalation list?"
            }
          ]
        },
        {
          name: "Decision 4: Restart",
          screens: [{
            id: "d4-restart", type: "decision", title: "The Restart", badge: "Restart",
            eyebrow: "Prove it · Decision 4 of 4",
            time: "9:38 a.m.",
            headline: "\"We're back. Let's go.\"",
            vri: { interp: "31082", state: "backup", alt: "The backup tablet. Interpreter #31082, clear and steady." },
            image: { file: "vri-return-backup.jpg", screen: true, alt: "The backup tablet in its sage-green case shows interpreter #31082. Moses steps back. Dr. Jimenez holds the consent form." },
            setup: ["The new interpreter is clear. But she missed the start."],
            effective: {
              label: "Confirm they can see each other, then ask him to restart.",
              consequence: ["He starts over. Sharai explains it back in her own words, then signs. Dr. Jimenez: \"Good catch.\" You chart it."],
              feedback: "A working screen isn't enough. Restart what was missed.",
              sharai: "She finally has the whole picture."
            },
            ineffective: [
              {
                label: "Ask the new interpreter to sum up what was missed.",
                mood: "unsure",
                sharai: "Waiting for a summary no one can give.",
                consequence: ["\"I joined partway through. I can't sum up what I didn't hear.\""],
                lesson: "Asking the expert feels smart, but she wasn't there. The provider restarts."
              },
              {
                label: "Ask Sharai, \"Do you understand?\"",
                sharai: "Nodding, unsure.",
                consequence: ["She nods. Then, as the scope comes out, she signals stop."],
                lesson: "Quick, and it sounds like a check. But a nod can't show what she missed."
              }
            ],
            moses: "What did the new interpreter miss, and who should fill that gap?"
          }]
        },
        {
          name: "The end",
          screens: [
            {
              id: "closing", type: "scene", title: "Sharai's text",
              image: { file: "scene-closing.jpg", alt: "Evening at home. Sharai on her couch reads a text and smiles with relief." },
              eyebrow: "Prove it · After the visit",
              headline: "A different kind of text",
              phoneDay: "Two days later",
              phoneText: "Your next appointment is confirmed. Interpreter booked. Backup device on site.",
              body: ["Sharai reads it twice."],
              takeaway: "Connected isn't communicating. If they can't follow it, stop.",
              moses: "Compare this with the silence after her Tuesday call."
            },
            {
              id: "prove-results", type: "results", title: "Your results",
              eyebrow: "Prove it · Done",
              headline: "Your return visit",
              body: [],
              note: "Managers see first-try results in their report.",
              nextTitle: "Next: Keep it",
              nextText: "Make your own clinic's VRI card, then get your certificate.",
              nextLabel: "Keep it",
              replay: "return",
              moses: "Retrying isn't failing. It's practice."
            }
          ]
        }
      ]
    },
    /* ---------------- Act 4: Keep it ---------------- */
    {
      name: "Keep it",
      chapters: [
        {
          name: "Wrap-up",
          screens: [
            {
              id: "confidence-after", type: "confidence", key: "after", title: "One more time",
              eyebrow: "Keep it · One more time",
              headline: "Same question, now",
              note: "Pick the number that's true for you today.",
              moses: "Honest answers help your clinic see what's working."
            },
            {
              id: "your-clinic", type: "clinicCard", title: "Your clinic's card",
              eyebrow: "Keep it · Your clinic",
              headline: "Make your clinic's VRI card",
              body: ["Fill in what you know. Blank means: find out this week."],
              fields: [
                { id: "support", label: "VRI support", placeholder: "Phone or extension" },
                { id: "lead", label: "Accessibility lead", placeholder: "Name and extension" },
                { id: "backup", label: "Backup tablet", placeholder: "Where it's kept" },
                { id: "live", label: "Live interpreter", placeholder: "How to request one" }
              ],
              privacy: "This stays on this device. Print it or save it as a PDF for the VRI cart or your badge.",
              nextLabel: "Get your certificate",
              moses: "If you didn't know where the backup tablet is, you just found the first thing to ask about."
            },
            {
              id: "certificate", type: "certificate", title: "Certificate",
              eyebrow: "Keep it · Done",
              headline: "You finished.",
              nameLabel: "Your name, as it should appear",
              studio: "Selah Instruction",
              note: "In this preview, your certificate stays on this device. In the full course, completion is sent to your clinic's learning system.",
              moses: "Thank you. Sharai's next visit is better because of what you just practiced."
            }
          ]
        }
      ]
    }
  ]
};
