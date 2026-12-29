---
name: start
description: "Use when the athlete is new or asks to get started or set everything up (\"Get me started.\", \"Set me up.\", \"Help me op weg.\"), or to run their weekly check-in: check the setup and show what is left on the website, ask everything once, then do the first read, the first schedule and a weekly check-in that changes the coming week by the athlete's rules, in one go."
---

# Get started

From nothing to a running routine, in one chat: the setup, a first read of where the athlete
stands, a first schedule, and a weekly check-in that changes the coming week by the athlete's own
rules. This skill sets the order and nothing else. Each step has a text of its own: with this
skill's folder, the file in its steps folder; without it, get_guide gives the same text by the
step's name. When you reach a step, read its text in full and follow it exactly; where a step's
text says "this skill", it means this one.

The athlete asked for all of it at once. Ask what you need in one message (step 1), then do the
work to the end without waiting for a go between steps. Say in one line where you are when a step
starts. What stops one step (no recorded trainings, no way to bring them in, a setting only the
athlete can change) does not stop the next: say in one line what was left out and how it is done
later, and go on.

Asked only to run the weekly check-in ("Run my weekly check-in.", or the prompt of a run at a
set time): follow the weekly step (steps/weekly.md, or get_guide with step "weekly") and nothing
else of this skill.

## Before step 0: the connector and the setup

Ask for nothing that belongs on the website: no key, no password, no payment. Name no price, and
give no address but the connector's and the one get_setup gives. Name a step as its card does:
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
   and that they say "done" here after it. In the same message put the questions of step 1, all
   of them (nothing is held yet, so call no tool for them), so that the athlete answers them
   along with "done". Then wait: this is the one wait before step 1's. When the athlete is back,
   call get_setup again and go by that answer; questions answered here are not asked again.
4. schedule is ended: say line, and stop.
5. schedule is open: go on at step 0. When next is not null, name that step once, in one line, as
   something the athlete does on the website, at continue_at when it is there; it is not one of
   this skill's steps, and the work starts all the same.

## 0. Where the athlete is

Call get_briefing. It says what is there already:

- recorded.held is 0, or estimates.history_complete is false: the first read is not done.
- No week from this one on holds a scheduled workout: the first schedule is not written.
- The weekly check-in cannot be seen from here: ask about it in step 1 unless the athlete says
  it runs.
- notes.count.active is above 0: the memory holds notes about the athlete already. Read them
  with the rules, and ask nothing they answer.
  A body or life note is the athlete's own word about themselves: take it as given, make no
  diagnosis of it and add no cause they did not give.

Tell the athlete in two lines what is done and what is left; say nothing of the website's setup
here. Do not do a finished step again unless the athlete asks.

## 1. Ask once

Call get_estimates. Then put everything that is still open to the athlete in one message, as a
short numbered list, and wait for the answer. Leave out what the schedule already holds and the
parts that are done.

- For the first read: what step 1 of the first-read step asks (body weight, the races
  and all-out efforts of the last year),
  and where their trainings are recorded: Garmin, Strava, another watch, or nowhere. When you
  can run no command that reaches the internet: whether a computer is at hand now, and which
  (Mac, Windows or Linux).
- For the schedule: what "Before a first schedule" of the schedule step asks (the race and its
  date, the days and hours they can train, what a usual week holds now, what they never want in a
  week).
- For the weekly check-in: the day and time of the week it runs, and their rules for it, in their
  own words: what may be changed in the coming week without asking, and what they want to be
  asked about first.

Store the answers as the steps say: the usual week with set_profile, each rule, also those for the
weekly check-in, as a note with save_notes (the schedule step, "The memory"). An athlete who
answers a part: go on with that part and ask no second round.

## 2. The first read

Follow the first-read step (steps/first-read.md, or get_guide with step "first-read") from its
step 2 on: its questions are asked. It says to set nothing up and to read no schedule: that holds
until its read is given, and steps 0 and 1 here are the exception. Give the read in full.

No recorded trainings anywhere, or the athlete does not want them read: skip this step and say
that the schedule then rests on what they told you. Nothing could be brought in now: say in two
lines how it is done later ("Start my first read."), and go on. The trainings come by the one
line the athlete pastes on their computer: give the line, do steps 3 and 4 while it runs, and
give the read when they say it has ended; then say what in the schedule the read changes, and
change it.

## 3. The first schedule

Follow the schedule step (steps/schedule.md, or get_guide with step "schedule"). The answers of
step 1 are the talk it asks for: write the schedule now, with the race, the phases and a reason
for every call, resting on the figures the first read saved where there are any. Then show it:
get_schedule with show: "overview". Tell the athlete in three lines what it rests on, that they
change it by saying what is wrong with it, and that every change can be undone for 30 days. Do
not wait for a yes: go on.

## 4. The weekly check-in

When the athlete says a weekly check-in runs already, or you can see one among your runs at set
times, make no second one. When you can run a prompt at set times (a scheduled task, an
automation), make one run, every
week, at the day and time the athlete named in step 1 (none named: Sunday at 19:00 their time,
and say so), with exactly this as its prompt:

"Run my weekly check-in: call the get_guide tool of Pacado with step "weekly" and
follow it for my schedule. Nobody is here to answer, so ask nothing."

Then say in three lines what you scheduled, when it runs, where its lines will show and how the
athlete stops it. When you cannot run anything at set times, say so in one line and give the
sentence to say once a week instead: "Run my weekly check-in."

Offer two more in one line, and set up only what the athlete says yes to, each a run of its own
with the same prompt and its own step: a check-in each evening after their trainings (step
"check-in") and a review every four weeks (step "review").

In a scheduled run nobody answers. Ask nothing; record only what the recorded trainings show;
change only what the athlete's rules allow; leave what is not clear as it is and name it, so the
athlete settles it in a chat. Never mark a workout missed and never fill in how it felt.

Where the lines of a scheduled run end up depends on where you run. When you are an assistant
that tells the athlete itself when a run is done, the lines reach them there: end the run with
them, and take what the athlete answers there as a chat. When you have no way to reach the
athlete, say that the lines of each run wait in its chat.

## 5. The end

Tell the athlete in a few lines what is set up, what runs when, and the sentences that start
each part by hand: "Run my weekly check-in.", "How was my run?", "How did the last weeks go?",
"Change my schedule." Each has its steps in get_guide. Say in one line that what is worth
remembering is kept as notes, and that "What do you know about me?" draws them.

Asked what you know or remember about them, call show_notes, which draws the memory map; do not
list the notes in text first.

If a tool answers that the schedule is not available, say so in one line and stop.
