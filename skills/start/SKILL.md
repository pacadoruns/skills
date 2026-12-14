---
name: start
description: "Use when the athlete is new or asks to get started or set everything up: find out what is done already, then lead them through the first read, the first schedule, and scheduled check-ins and reviews, one step at a time."
---

# Get started

From nothing to a running routine: a first read of where the athlete stands, a first schedule,
and the check-ins that keep the schedule true. This skill sets the order and nothing else. Each
step is a file in this skill's steps folder. When you reach a step, read its file in full and
follow it exactly; where a step file says "this skill", it means this one.

## 0. Where the athlete is

Call get_briefing. It says what is there already:

- recorded.held is 0, or estimates.history_complete is false: the first read is not done. Start
  at step 1.
- The first read is done and no week from this one on holds a scheduled workout: start at
  step 2.
- Both are there: start at step 3.

Tell the athlete in two lines which steps are done and which are left. Do not do a finished step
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

A scheduled run ends where nobody reads it. Call get_messages once when you set the routine up.
When it answers channels, the athlete has the premium subscription: ask whether the lines of
each scheduled run should reach them by email or WhatsApp, and on a yes add this to the run's
prompt: "Send me those lines with send_message." A scheduled run then sends its lines as one
message, starts by reading get_messages for what the athlete wrote back since the last run, and
treats that as the athlete's answer in the chat. When get_messages answers not_allowed, the
lines stay in the chat; say that once and leave it there.

## 4. The end

Tell the athlete in a few lines what is set up, what runs when, and the sentences that start
each step by hand: "Check in on my week.", "How did the last weeks go?", "Change my schedule."

If a tool answers that the schedule is not available, say so in one line and stop.
