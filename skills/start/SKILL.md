---
name: start
description: "Use when the athlete is new or asks to get started or set everything up (\"Get me started.\", \"Set me up.\", \"Help me op weg.\"), to run their weekly check-in (\"weekly\", \"weekrapport\"), to run or set up their daily training status (\"status\"), or asks for their readiness: check the setup and show what is left on the website, then lead the athlete through it one step at a time: link Garmin, build the first schedule with them in a short talk (the goal and the week, the make-up of a week, the phases), do the first read and set up a daily training status and a weekly check-in with a weekly report that changes the coming week by the athlete's rules."
---

# Get started

From nothing to a running routine, in one chat: the setup, the Garmin key, a first schedule, a
first read of where the athlete stands, a daily training status every morning (the daily
check-in) and a weekly check-in that gives the weekly report and changes the coming week by the
athlete's own rules. This skill is the workflow: it sets the order, says when to wait for the
athlete, and nothing else. The work of each step is another skill's. Each step has a text of its own: with this skill's folder, the file in its steps folder; without it, get_guide gives the same text
by the step's name. When you reach a step, read its text in full and follow it exactly; where a
step's text says "this skill", it means this one.

Lead the athlete through it one step at a time. When a step starts, say in one line which step
it is, what it gives them and what it needs from them. The first schedule (step 3) is a talk:
wait for the athlete's answer wherever its text asks one, and write no workout before the talk
is done. The other steps need no go: do them on the default the opening message stated, and say
that it can be changed. What stops one step (no recorded trainings, a setting only the athlete
can change) does not stop the next: say in one line what was left out and how it is done later,
and go on.

This skill is the athlete's own, with one exception: the weekly check-in can be run by a coach
for an athlete they coach. A coach runs nothing else of it for an athlete, and in that one run
follows only "A coach's run" of the weekly step, where every call carries athlete.

Asked only to run the weekly check-in ("Run my weekly check-in.", "weekly", "weekrapport", or the prompt of a
run at a set time): call get_guide with step "weekly", also when this skill's folder holds that
file (the call is how the schedule sees the run), follow it and nothing else of this skill. A
coach running it for an athlete passes athlete to that call too; without it the run is the
coach's own. Asked
for the daily training status ("status", "Run my daily check-in.", "What is my readiness?", or
the prompt of a run at a set time with step "daily"): follow the daily step (steps/daily.md, or
get_guide with step "daily") and nothing else. Asked for one step alone ("Start my first read.",
"Finish my first read.", "Write my first schedule.", "Set up my daily training status.", "Set up my
weekly report and update.", also as "daily check-in" and "weekly check-in" or in the athlete's
language): that step alone (first-read, schedule, step 5 or step 6 here).

## Before step 0: the connector and the setup

Ask for nothing that belongs on the website: no key, no password, no payment. Name no price, and
give no address but the connector's and those the tools give. Name a step as its card does:
sign_up by sign_up_label when there is one.

1. No schedule tools among yours (no get_setup and no get_briefing): the schedule connector,
   Pacado, is not connected in this chat. Tell the athlete in a few lines, for the
   assistant you are, where a connector (a remote MCP server) is added by its address and switched
   on for a chat, and give the address: https://mcp.pacado.run/mcp
   In Claude: Customize, then Connectors, then Add custom connector. In Claude Code: /mcp. In
   ChatGPT: the apps or plugins page. In Mistral: Connectors, Add Connector, Custom MCP Connector.
   In Grok: grok.com/connectors, New Connector, Custom. Elsewhere: the settings page for
   connectors, apps, tools or MCP. Signing in there makes the account. Wait until the athlete says
   it is added, then go on. When your tools are still the same after that, say that a new chat is
   needed and that the same first message there goes on from here.
2. Call get_setup.
3. schedule is not_open: its card shows the athlete the steps and what is left. Say in two lines
   that this one part is done on the website, at continue_at when it is there, else line as it is,
   and that they say "done" here after it. In the same message put the first part of
   the schedule talk, as step 1 says (nothing is held yet, so there is nothing to say back: ask
   all of it; the schedule step's text is there at any state), so that the athlete answers it
   along with "done". Then
   wait. When the athlete is back, call get_setup again and go by that answer; what was answered
   here is not asked again.
4. schedule is ended: say line, and stop.
5. schedule is open: go on at step 0. When next is watch, connect, key or sign_up, name that step
   once, in one line, as something the athlete does on the website, at continue_at when it is
   there; it is not one of this skill's steps, and the work starts all the same. The steps
   first_read, schedule, daily_status and weekly are this skill's own work.

## 0. Where the athlete is

Call get_briefing. It says what is there already:

- recorded.held is 0, or estimates.history_complete is false: the first read is not done.
- No week from this one on holds a scheduled workout: the first schedule is not written.
- get_setup's daily_status and weekly say in run.state where each stands. Set up the daily
  training status (step 5) and the weekly check-in (step 6) when it is not_set or missed. When the
  athlete says it runs already, or you see it among your runs at set times, make no second one,
  and record its time as that step says.
- notes.count.active is above 0: the memory holds notes about the athlete already. Read them
  with the rules, and ask nothing they answer.
  A body or life note is the athlete's own word about themselves: take it as given, make no
  diagnosis of it and add no cause they did not give.

Tell the athlete in two lines what is done and what is left; say nothing of the website's setup
here. Do not do a finished step again unless the athlete asks.

## 1. The opening message

get_setup's garmin_sync says how Garmin trainings come in. When garmin_sync.available and no key
is linked (server_reads false), and the athlete does not train without Garmin, call
link_garmin_key first. When garmin_sync.relink, say in one line that linking the key again lets
the server fetch their trainings, sleep, HRV and resting heart rate by itself, and call
link_garmin_key; do not wait for it. Then
send one message. Wait for the answer only where the message asks something: the schedule talk
below, or a first key to link. Where the schedule is written already and neither applies, send
it and go on at once.

- The way ahead, one line a step, only the steps that are left: the first schedule, built
  together in a short talk; the first read; the daily training status; the weekly check-in.
- Where the schedule is not written yet, the talk's first part: "The goal and the week" of "A
  first schedule" in the schedule step (steps/schedule.md, or get_guide with step "schedule").
  Read that text before you send this message. What is held already is said back and
  confirmed, not asked anew and not taken as settled.
- The Garmin key, when link_garmin_key was called: its taps, as "Link the Garmin key" in the
  first-read step names them. It needs no computer; a phone does.
- If they like, along with the answer: races and all-out efforts of the last year and body
  weight. Neither is needed to go on.
- The daily training status as it will be set up, stated, not asked: every morning at 06:00 their
  time, their readiness for the day and what it means for that day's workout. They can change the
  time in one sentence, now or later.
- The weekly check-in, stated the same way: Sunday at 19:00 their time, first the weekly report,
  then the coming week changed by the rule "a workout may move to another day of the same week;
  anything else is asked first". They can change the day, the time and the rule in one sentence,
  now or later.

Do not ask where their trainings are recorded unless no Garmin key is linked and they name no
source, and never ask what computer they have. Store what they said as the steps say: the usual
week with set_profile, each rule, also those for the weekly check-in, as a note with save_notes
(the schedule step, "The memory"). An athlete who answers a part: go on with that part, and do
not ask the same thing twice.

## 2. The trainings

Follow "Bring the trainings in", step 2 of the first-read step (steps/first-read.md, or
get_guide with step "first-read"). With the server reading (garmin_sync.server_reads, failing_since null), this is
only the linked key: go on at once, they come in while you write. No recorded trainings anywhere,
or the athlete does not want them read: skip this and step 4, and say that the schedule then rests
on what they told you.

## 3. The first schedule

Follow "A first schedule" of the schedule step (steps/schedule.md, or get_guide with step
"schedule"). Its first part went out with the opening message: go on from the athlete's answer
at its second part, the make-up of a week, then the build, each a message of its own that waits
for an answer. Do not wait for the year to come in: build from what the athlete said and
whatever is held, and say that the first read may change it. Write it with the race, the phases
and a reason for every call, and show it: get_schedule with show: "overview". Tell the athlete in
three lines what it rests on, that they change it by saying what is wrong with it, and that every
change can be undone for 30 days. Once it is written, do not wait for a yes: go on.

## 4. The first read

Follow the first-read step from its step 2 on: its questions are asked. It says to set nothing up
and to read no schedule: that holds until its read is given. Give the read in full. Then say what
in the schedule the read changes, and change it; a call that answers confirm_needed is a question.

Where the server is still bringing in the year (first_fill not null, failing_since null), say so plainly: the read
rests on what is in, from which day, and the rest comes over some days. Do not wait for it. When
you can run a prompt at set times, make one run, once, seven days from now, with exactly this as
its prompt:

"Finish my first read: call the get_guide tool of Pacado with step "first-read" and
follow it. Nobody is here to answer, so ask nothing. This is look 1 of at most 4: when first_fill
is still not null and its listed is false at the end, make one more run like this, once, seven days from now, with the
number one higher; after look 4 make no more."

When you cannot, give the sentence "Finish my first read." to say in a week.

Where the trainings come by the one line on the athlete's computer, give the line, do steps 5 and
6 while it runs, and give the read when they say it has ended.

## 5. The daily training status

Set it up as "Setting it up" of the daily step says (steps/daily.md, or get_guide with step
"daily"). No yes is needed: step 1 stated it. When the athlete says it runs already, or you can
see one among your runs at set times, make no second one. When you can run a prompt at set times
(a scheduled task, an automation), make one run, every day, at 06:00 their time (or the time they
named), with exactly this as its prompt:

"Run my daily check-in: call the get_guide tool of Pacado with step "daily" and follow
it. Nobody is here to answer, so ask nothing."

Record it, so the setup card can show it: call set_profile with only runs, daily the time
("06:00"). Then say in two lines when it runs and how the athlete stops it. When you cannot run
anything at set times, say in one line: say "status" each morning, and record daily "on_request".
When they change the time, change the run and record the new time; when they stop it, record null.

## 6. The weekly check-in

Store the check-in's rules now as rule notes (save_notes), those not stored in step 1: the
athlete's words, or the rule of step 1 when they said nothing against it. No yes is needed. Do not
call get_guide with step "weekly" while setting it up: the schedule counts that call as a run.
When the athlete says a weekly check-in runs already, or you can see one among your runs at set
times, make no second one. When you can run a prompt at set times, make one run, every week, at
their day and time (Sunday at 19:00 when they named none), with exactly this as its prompt:

"Run my weekly check-in: call the get_guide tool of Pacado with step "weekly" and
follow it for my schedule. Nobody is here to answer, so ask nothing."

That one run gives the weekly report and then updates the week. Then say in three lines what you
scheduled, when it runs, where its lines will show and how the athlete stops it. When you cannot
run anything at set times, say in one line: say "weekly" once a week. Record it as step 5 does:
set_profile with only runs, weekly {"day": "sun", "time": "19:00"} with their day and time, or
"on_request" when you cannot run at set times; a new time when they change it, null when they
stop it.

Offer a review every four weeks in one line (the same prompt with step "review"). Only where
garmin_sync.server_reads is false, offer a check-in each evening too, which carries the day's
trainings in (step "check-in"); where the server reads, they arrive by themselves. Set up only
what the athlete says yes to.

In a scheduled run nobody answers. Ask nothing; record only what the recorded trainings show;
change only what the athlete's rules allow; leave what is not clear as it is and name it, so the
athlete settles it in a chat. Never mark a workout missed and never fill in how it felt.

Where the lines of a scheduled run end up depends on where you run. When you are an assistant
that tells the athlete itself when a run is done, the lines reach them there: end the run with
them, and take what the athlete answers there as a chat. When you have no way to reach the
athlete, say that the lines of each run wait in its chat.

## 7. The end

Tell the athlete in a few lines what is set up, what runs when, and what starts each part by
hand: "status" (the daily training status), "weekly" or "weekrapport" (the weekly report and the update), "What
is my readiness?" (call show_readiness), "How was my run?", "How did the last weeks go?",
"Change my schedule." Each has its steps in get_guide. Say in one line that what is worth
remembering is kept as notes, and that "What do you know about me?" draws them.

Asked what you know or remember about them, call show_notes, which draws the memory map; do not
list the notes in text first.

If a tool answers that the schedule is not available, say so in one line and stop.
