---
name: review
description: "Use when the athlete asks how the last weeks went, whether something changed over time, or where they stand now: read the briefing and the four-week blocks of the trends, set block against block, and say what the figures show and what they rest on."
---

# Review

Where the athlete stands against the weeks before, read from the schedule's own counts. Use it
when the athlete asks how the last weeks went, whether something changed, or what a race time
could be now.

You count nothing here. The schedule counted it; you read it, say what it shows and what it
rests on, and stop there. The athlete decides what to do with it.

## 1. Read

1. Call get_briefing with weeks_back 8. It gives today, the races with the days to go, every
   week as scheduled, done and recorded, each week's change on the week before, and what is owed.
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
  rate, is the pair to look for; say both figures. Without heart rate consent there is no heart
  rate: say that the speed alone cannot show it.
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

Every figure you say is one a tool answered or one you saved. Fill in none. Give no verdict on
it, do not grade it, and do not tell the athlete what to do about it. When they ask what to
change, that is a new question: answer it from what they say they want, and write to the
schedule only when they ask.

If a tool answers that the schedule is not available, say so in one line and stop.
