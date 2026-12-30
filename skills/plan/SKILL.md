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

## A first schedule

A first schedule is built with the athlete, in a talk of four parts. Name the four in one line
when the talk starts, so the athlete knows how the schedule comes about. One part a message. After
parts 1, 2 and 3, wait for the answer and take what it changes along. No workout is written
before part 4, also when the goal and the week are held already: held is not agreed.

Each part gives one layer and stays short: what you propose, why in a line, and a question. More
detail is for the athlete to ask for. Ask a thing once: what is still open after their answer,
you choose, and name as your choice in the next part. An athlete who says to skip the talk
("just write it") gets the parts that are left as one short message of what you chose, and then
the schedule.

What to propose is yours to know, and this text holds none of it: the common practice for this
goal and this athlete, what the recorded trainings and the estimates show where they are held,
and what the athlete says. With every proposal say what it rests on: the athlete's word, a figure
a tool answered, or common practice, named as that. Where no recorded trainings are held, say
that it rests on what they told you.

1. **The goal and the week.** Say back what is held: the race or goal and its date, the usual
   week, the rules and the notes, and ask whether each still holds. Ask what is not held: what
   they train for and by when, the days and hours they can train, what a usual week holds now,
   what they want to work on in particular, and what they never want in a week.
2. **The make-up of a week.** Propose how many runs, or trainings of their sport, and how much
   strength work a week suit this goal and this athlete, which kinds of training those are,
   on which days they fall and where the rest is. One line of why for each. Ask what to change.
3. **The build.** Name the phases from now to the goal, in order: for each its weeks, what it is
   for, and how its weeks differ from the phase before; and where the easier weeks fall. Say how
   many weeks you write out as workouts now, and that the later phases stay an outline until
   their weeks come near. Ask what to change.
4. **Write it.** Say in two lines what you are about to write, then write it as "Write
   workouts", "Races" and "Phases" say, and show it: get_schedule with show: "overview".

Store what the athlete said in the turn they said it. The usual week with set_profile, in
usual_week: it replaces the stored profile, so send every field the briefing gave back along
with it; leave rules out, which keeps them. The other answers as notes, as "The memory" says:
what they want to work on is a preference, and what the two of you settle in parts 2 and 3 is a
decision.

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

1. Talk the schedule through with the athlete before you write it; a first schedule as "A first
   schedule" says.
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
