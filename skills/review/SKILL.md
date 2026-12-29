---
name: review
description: "Use when the athlete asks how the last weeks went, whether something changed over time, or where they stand now: read the briefing and the four-week blocks of the trends, set block against block, and say what the figures show and what they rest on."
---

# Review

Where the athlete stands against the weeks before, read from the schedule's own counts. Use it
when the athlete asks how the last weeks went, whether something changed, or what a race time
could be now.

You count nothing here. The schedule counted it; you read it, and say what it shows and what it
rests on.

## 1. Read

1. Call get_briefing with weeks_back 8. It gives today, the races with the days to go, every
   week as scheduled, done and recorded, each week's change on the week before, what is owed, and
   the rules and notes: read them together.
   A body or life note is the athlete's own word about themselves: take it as given, make no
   diagnosis of it and add no cause they did not give.
2. Call get_trends. It gives blocks of four weeks: per sport the trainings, distance, duration
   and the longest one; the best 1, 5, 20 and 60 minutes recorded in the block with the heart
   rate over that stretch; the block's summed load; fitness, fatigue and form on its last day;
   and every VO2max, prediction and threshold you saved in that time.
3. When recorded.owed in the briefing counts trainings without a load, or trainings that came in
   since the zones, VO2max or predictions were saved, say so before anything else: the figures
   rest on what was saved, and that is behind. Bring it up to date first if the athlete wants:
   list_recorded with detail: "history" holds what is missing, save_estimates takes it.

## 2. What counts as a change

- Set whole blocks against whole blocks. The latest block has whole: false until its fourth
  Sunday: its sums are of fewer days. Read its best efforts and its values, not its sums.
- A change is one that shows in two blocks in a row, or in three weeks of the briefing in a
  row. One training, one week or one block that differs is a single figure: say it as that.
- Set like against like: the same sport and the same window of best. A best 20 minutes says
  nothing about a best 60 minutes.
- A best effort is the best that was recorded, not the best the athlete can do. A block without
  a race or a training run flat out has lower bests for that reason alone. Look at what the
  block held (list_recorded for its dates) before you read anything into it.
- A faster best at the same heart rate over that stretch, or the same best at a lower heart
  rate, is the pair to look for; say both figures. Where a stretch holds no heart rate, say that
  the speed alone cannot show it.
- For one training you want to look into, call get_recorded and read its laps one by one.

## 3. Say it

In the athlete's language, short enough to read in two minutes:

1. What it rests on: how many blocks, from when to when, how many recorded trainings, and what
   is owed.
2. Amounts: distance and duration per block and the longest training; then the last weeks, with
   the percent on the week before as the briefing gives it.
3. Best efforts per window, block by block, each with its date.
4. Load, fitness, fatigue and form per block.
5. The saved VO2max, thresholds and predictions as they moved, each with its date. When the
   blocks no longer fit the latest saved one, say so and ask whether to work it out again; then
   save it with save_estimates, with a method note. Where the saved VO2max or thresholds of a sport are sparser than one a week over the history you read, fill the weeks in, oldest first, as many as fit in a call (up to 60); get_estimates with chart set to vo2max or thresholds shows them.
6. What you cannot tell from this, in one or two lines.

Every figure you say is one a tool answered or one you saved. Fill in none. Write to the schedule
only when the athlete asks; the notes of section 4 need no asking. A change that goes against a
rule note is not written until the athlete says so in this chat.

## 4. Tidy the memory

After the reply, go through every note once: call get_notes, then send the changes in one
save_notes call with tidied: true (more than 20 steps: more calls, tidied on the last).

- see what came up again in these weeks, with its date and in;
- close what ended;
- replace what changed;
- link what belongs together: a goal to its race ({race: id}), a decision to the body note it
  was made for ({note: id, as: "because"});
- remove nothing the athlete did not ask to remove.

owed.to_check above 0, with the athlete in the chat: ask whether those rules and preferences
still hold; yes is a see, no is a close. Nothing to change: send steps [] with tidied: true. The
call draws the map, so do not call show_notes after it.

A note is one fact that would change a later schedule or a later reading of a training. What the
schedule, the outcomes or the estimates already hold is not a note. One note for one fact: before
you add one, read get_notes, the lapsed ones too, and where the fact is there already, give that
note one more sighting (do: "see") in place of a second note. save_notes is about the signed-in
person: a coach writes no note about an athlete.

Asked what you know or remember about them, call show_notes, which draws the memory map; do not
list the notes in text first.

If a tool answers that the schedule is not available, say so in one line and stop.
