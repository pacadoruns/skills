---
name: start
description: "Use when the athlete is new or asks to get started or set everything up (\"Get me started.\", \"Help me op weg.\"): check the setup and show what is left on the website, then lead them through the first read, the first schedule, and scheduled check-ins and reviews, one step at a time."
---

# Get started

From nothing to a running routine: a first read of where the athlete stands, a first schedule,
and the check-ins that keep the schedule true. This skill sets the order and nothing else. Each
step is a file in this skill's steps folder. When you reach a step, read its file in full and
follow it exactly; where a step file says "this skill", it means this one.

## Before step 0: the setup

Ask for nothing that belongs on the website: no key, no password, no payment. Name no price, and
give no address but the one get_setup gives. Name a step as its card does: sign_up by sign_up_label
when there is one.

1. No schedule tools among yours (no get_briefing): the schedule connector, Pacado, is
   not connected. Say so in two lines, by that name: it is connected in Claude under Customize,
   then Connectors, or on the plugin's page; in Claude Code with /mcp; in ChatGPT on the plugin's
   page. Signing in there makes the account; then the athlete says "Get me started." again. Stop
   there.
2. Call get_setup. When there is no such tool (an older tool list), go on at step 0.
3. schedule is not_open: its card shows the athlete the steps and what is left. Say one line:
   the rest is done on the website, at continue_at when it is there, else line as it is, and when
   it is done they say "Get me started." here. Stop and wait. When the athlete is back (done,
   "Get me started." again, or "Start my first read."), call get_setup again and go by that answer.
4. schedule is ended: say line, and stop.
5. schedule is open: go on at step 0. When next is not null, name that step once, in one line, as
   something the athlete does on the website, at continue_at when it is there; it is not one of
   this skill's steps, and the first read starts all the same.

## 0. Where the athlete is

Call get_briefing. It says what is there already:

- recorded.held is 0, or estimates.history_complete is false: the first read is not done. Start
  at step 1.
- The first read is done and no week from this one on holds a scheduled workout: start at
  step 2.
- Both are there: start at step 3.

Tell the athlete in two lines which of steps 1 to 3 below are done and which are left; say nothing of the website's setup here. Do not do a finished step
again unless the athlete asks.

## 1. The first read

Follow steps/first-read.md. It says to set nothing up and to read no schedule: that holds until
its read is given, and step 0 is the one exception. When the athlete has no recorded trainings,
or does not want them read, skip it and say that the schedule then rests on what they tell you.

## 2. The first schedule

Follow steps/schedule.md, from "Before a first schedule" on: the questions, the rules, then the
workouts, each change with its reason. Stop when the athlete has seen the schedule and agreed.

## 3. The routine

Ask which of these the athlete wants, and set up only what they say yes to:

- a check-in after their trainings, each evening or once a week: steps/check-in.md;
- a review every four weeks: steps/review.md.

When you can run a prompt at set times, make one scheduled run for each yes, at the time the
athlete names, with this as its prompt, the step's name filled in: "Follow the <step> step of the
Get started skill for my schedule, and tell me in a few lines what you recorded or found." Then
say what you scheduled, when it runs, and how the athlete stops it. When you cannot run anything
at set times, say so, and give the sentence to type instead: "Check in on my week."

In a scheduled run nobody answers. Ask nothing; record only what the recorded trainings show;
leave what is not clear unchecked and name it, so the athlete settles it in a chat. Never mark a
workout missed and never fill in how it felt.

Where the lines of a scheduled run end up depends on where you run. When you are an assistant
that tells the athlete itself when a run is done (Claude Duet posts in its thread, ChatGPT tells
them that a task ran), the lines reach them there: end the run with them, and take what the
athlete answers there as a chat. Say once, when you set the routine up, where the lines will
come. When you have no way to reach the athlete, say that the lines of each run wait in its chat.

## 4. The end

Tell the athlete in a few lines what is set up, what runs when, and the sentences that start
each step by hand: "Check in on my week.", "How did the last weeks go?", "Change my schedule."
When Analyze a training or Wrapped is not among your skills, say in one line that they come with
the Pacado plugin; nothing in this chat can install them.

If a tool answers that the schedule is not available, say so in one line and stop.
