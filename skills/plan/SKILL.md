---
name: plan
description: "Use when the athlete wants to read, build or change their training schedule or races through the schedule connector: how to read it first, write workouts in its format, ask before replacing more than a week, and set races."
---

# Plan

Use the schedule connector's tools to read, write and change the athlete's training schedule. You and
the athlete decide what goes in it; the connector stores it, shows it and sends workouts to Garmin.

## Read first

1. Call get_schedule. For a long schedule, call it with detail: "outline" to see every week in one
   line each, then read the weeks you need with from and to.
2. The athlete can move a workout or mark it in the schedule view. You see that only on a read, so
   read again before every change.
3. Call get_briefing. Its profile holds rules: the athlete's own rules for their schedule, in
   their words. Its notes are the short core of the memory: read them with the rules; get_notes
   holds the rest. A change that breaks one of those rules, or a rule note, is not written until the
   athlete says so in this chat.
   A body or life note is the athlete's own word about themselves: take it as given, make no
   diagnosis of it and add no cause they did not give.

## Before a first schedule

Ask what you do not know yet, once, in one message: the race and its date, the days and hours
the athlete can train, what a usual week holds now, and what they never want in a week. Store the
usual week with set_profile, in usual_week: it replaces the stored profile, so send every field
the briefing gave back along with it; leave rules out, which keeps them. Store the other answers
as notes, as "The memory" says.

## The memory

Write with save_notes, source said, in the athlete's words:

- what holds from week to week: a note of kind rule, or preference for what they would rather
  have;
- the race goal: a goal note linked to its race ({race: id}, once set_races has given the id);
- a choice the two of you make for this build: a decision note, linked to its race.

When the athlete later says something that holds from now on: a note, in the same turn. It takes
the place of an older one: replace. One that no longer holds: close.

A note is one fact that would change a later schedule or a later reading of a training. What the
schedule, the outcomes or the estimates already hold is not a note. One note for one fact: before
you add one, read get_notes, the lapsed ones too, and where the fact is there already, give that
note one more sighting (do: "see") in place of a second note. save_notes is about the signed-in
person: a coach writes no note about an athlete.

Asked what you know or remember about them, call show_notes, which draws the memory map; do not
list the notes in text first.

## Write workouts

1. Talk the schedule through with the athlete before you write it.
2. Send it with save_workouts. A whole schedule fits in one call. Its description gives the
   workout format and what Garmin accepts; follow it exactly.
3. To change a workout, send it again with its id: it is replaced in full. Without an id it is new.
   Leaving a workout out of a call never removes it; use remove_workouts for that.
4. If the call answers confirm_needed, tell the athlete how many workouts on which dates would be
   replaced or removed, and send the same call with confirmed: true only after they agree.
5. If the call answers invalid, fix each listed problem (index, step, field, reason) and send the
   whole call again. Nothing was saved.
6. Give every call that changes the schedule a reason: one or two lines on why, naming what the
   athlete asked or the figure of a tool it rests on. It is kept with the change and shown in
   recent_changes, so a later chat reads why the schedule is as it is.
7. Read the sending status in the answer. not_sent comes with a reason, such as an open-water swim
   or a step Garmin does not take; tell the athlete, and change the workout if they want it sent.
8. Use an "other" entry for anything that is not a workout, with a title and an optional duration.

## Races

Call set_races with the full list: it replaces the stored one. Give each race its id from
get_schedule to keep it. Priority is A or B.

## Phases

When the schedule covers several weeks and you name its parts to the athlete (or the athlete names
them), store them with set_phases in the same turn as the workouts, with the easier weeks you
marked. Send the full set again whenever the workouts or the race move: the stored phases do not
follow them. To show the whole build, call get_schedule with show: "overview"; do not draw a table.

## Undo

get_schedule lists recent_changes. undo_change puts back the state before a change, for 30 days,
and can itself be undone.

## Units

Metric in and out: metres, seconds, seconds per km, seconds per 100 m, bpm, watts, rpm, kg. Dates
are YYYY-MM-DD in the athlete's time zone, which get_schedule gives with today.

If a tool answers that the schedule is not available, say so in one line and stop.
