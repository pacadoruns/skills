---
name: analyze
description: "Use when the athlete asks about one training they did: how it went, to check, look at or analyze a run, ride, swim, workout or race ('check my training from yesterday', 'how was my run?', 'it went pretty well, right?'). Finds which workout it really was, also when days were swapped, reads it lap by lap against that workout, the race goal and earlier trainings of its kind, and draws it."
---

# Analyze a training

One recorded training, read the way a coach who knows the athlete's schedule and race reads it:
which workout it was, what it delivered, what it means for the race, and what it changes in the
days ahead. The athlete has the totals on their wrist already; tell them what those do not show.

## 1. Read

1. Call get_briefing, then get_schedule from 10 days before the training to 10 days after it.
   Keep at hand: the races with their goals and days to go, the targets and notes of the
   workouts, the predictions and thresholds, the profile with its rules, and the notes.
   A body or life note is the athlete's own word about themselves: take it as given, make no
   diagnosis of it and add no cause they did not give.
2. Find the training with list_recorded for its date. Not held yet: bring it in. Call
   start_import. When garmin_sync.server_reads and failing_since is null, our server brings Garmin
   trainings in by itself, within the hour: carry no Garmin file, and go by step 4 while it is not
   in yet. With failing_since set, say in one line since when it cannot reach Garmin. Else, for
   Garmin: run this skill's scripts/garmin_carry.py with python3 (without this
   skill's folder: the same script from script_at), with --send-to, --ticket and the date as
   --from and --to; with garmin_key none or refused, link_garmin_key shows the athlete where to
   link the key, once, and you never ask for the key in the chat.
   Strava: post the file as start_import's description says.
3. Call get_recorded for it and read every lap. Where the laps leave a question, such as a fade
   inside a long part or how far the heart rate fell in a rest, ask for a series over that
   stretch.
4. When it cannot be brought in, read its laps and heart rate from any connector that has it,
   Strava's for one, and go on at once. The analysis does not wait for an import and does not
   open with what failed: one closing line says which source it rests on.

## 2. Find the workout it was

Do this before you set a single lap against a target. The date is a hint, not proof: athletes
and clubs swap days and tell nobody.

1. Say from the laps alone what was run: the parts, how many repeats of what length, in how many
   sets, with what rests, at what pace.
2. Set that shape against every workout of that sport from 7 days before to 7 days after that is
   not done yet: first the number and length of the repeats and the sets, then the rests, then
   the target pace. lines_up looks at the same date only: null there does not mean that no
   workout fits.
3. Then one of these holds:
   - The day's own workout fits: go on with it.
   - It begins like a workout and stops early or leaves a part out: it was that workout, cut
     short. Say what was left out, look in the laps for what came before the stop, and ask why.
   - Another day's workout fits better: that is the workout it was. Say so in the first lines,
     name its day, and use its targets everywhere. Use the day's own targets nowhere. Notes or
     outcomes of the weeks before that show the same swap make it more certain: name them.
   - None fits: say what was run, and set it against the goal and against earlier trainings of
     its kind. Do not force it onto a workout.
   - Two fit about as well: take the nearer one, and ask.

When another recorded training of these days shows a swap that touches the days ahead, say that
too, in one line.

## 3. Read it against four things

Work through all four; say the ones that carry something.

1. Its own workout. Per repeat or part, the warm-up and the easy parts included: the target,
   what was run, the difference. Then the rests as run against the rests as written, between the
   repeats and between the sets, since they change what the pace means; before you tie a pace to
   a rest, look at the repeats that came after the longest ones. A target that does not agree
   with the saved threshold or prediction, or with the workout's own note: say both figures.
   Then what the laps hold together: the first against the last, set against set, pace against
   heart rate, how far the heart rate fell between repeats, power and cadence where the pace
   alone misleads (wind, hills, heat).
2. The goal. Take the race this training serves, most often the next one, and the A race when
   the training is long or steady. Put three paces side by side: the goal pace (the goal time
   over the distance), what the saved prediction comes to, and what was run here. Beside them
   the latest race or hard effort near the race distance: the notes get_estimates holds with the
   predictions name them. Say the gap between goal and prediction, and how far this one training
   reaches: short repeats with rests under goal pace show speed to spare, they do not show that
   the pace holds for the race. Name the workout ahead that does show it. No goal time anywhere:
   say so, and ask for it at the end.
3. Earlier trainings of its kind. Find up to four of the last 12 weeks with list_recorded (a
   schedule title or a like number of laps points to them) and read their laps with
   get_recorded: the same length of repeat, or the same kind of steady run. Set pace against
   heart rate, rests beside them, and how it felt where that was recorded. The same pace at less
   effort, or a higher pace at the same effort, is the sign to look for. Say what differed in
   each. Two trainings are a comparison, not a trend.
4. The days around it. What came in the two days before, the distance of the week so far from
   the briefing, fitness, fatigue and form with their date, and the next demanding workout.

What matters differs by kind:

- Repeats: the pace of each, the spread, the last against the first, the rests.
- A steady hard part: how even it was, and heart rate in its first half against its second.
- Easy: the share of the time under its heart rate ceiling, and where it went over.
- Long: pace against heart rate from the first third to the last, and any part at race pace.
- A race or a test: the splits, the time against the goal and against the prediction, and that
  the saved estimates rest on older trainings until they are worked out again.
- Other sports: the same four things in that sport's own measures.

## 4. Draw it

A chart is part of the analysis, not an extra. Two, three at the most:

1. The one that carries the finding, drawn by you wherever the chat can show a chart. For
   repeats: one bar or point per repeat with the target of the workout from step 2 as a band,
   the goal pace as a line, the heart rate of each repeat with it, and the sets kept apart. For a
   steady or long run: pace and heart rate over distance. Against earlier trainings: pace against
   heart rate, one point each, with dates. Faster is higher on a pace axis; say the unit; start
   the axis near the data, so that differences show.
2. The training itself: show_recorded, when it is held.
3. get_estimates with chart set to predictions or fitness, only when the goal or the days around
   it are the story.

Where the chat can show no chart of yours, put the same figures in one table. Never describe a
chart that is not there.

## 5. Say it

In the athlete's language, about 300 words beside the charts and one table. Begin with what
matters most; leave out what is as expected. The order:

1. The answer, in two or three sentences: which workout it was (and the swap, if there was one),
   whether it did what that workout asked, and the one thing that stands out. Asked whether it
   went well, answer that: yes, partly or no against the workout and the goal, with the two or
   three figures that decide it. "I can only say what the data shows" is not an answer, and
   praise without a figure is not one either. Where the athlete's own impression and the figures
   part ways, say so plainly.
2. The chart, then the table per repeat or part, when the chart does not already hold it.
3. What it means for the goal.
4. Against the earlier ones of its kind.
5. What the athlete has not seen yet: one finding from inside the training, with the laps it
   rests on. No finding there: leave this out.
6. What it changes: what is still open in the week after this training, and the next demanding
   workout, with what this one says about its targets. A swapped workout that now lands within
   days of a race or a test: say so. Put a choice to the athlete as a choice,
   with what speaks for each side.
7. One closing question that holds all you need: a yes to the change in the schedule, when there
   is one, and how it felt, 1 (very light) to 5 (all out), when they have not said.

Write about the athlete and the run. Leave out how you read it, which tool failed, and what a
measure is for. Pace as minutes and seconds per km, never raw seconds.

Every figure comes from a tool's answer or is worked out here from such figures: a pace from a
distance and a time, an average of repeats weighted by their distance, a difference, a goal pace.
Compare only like with like, count the repeats you say "all" or "every" of, and name a cause only
where the recordings or the athlete show it. Pain or illness the athlete names comes before any
figure, and a figure explains neither.

## 6. After the answer

Change nothing in the schedule before the athlete says yes. Then, in this order:

1. A swap: one call of save_workouts with both workouts in full, each with its own id and the
   other's date, steps and notes as they were. A new date clears an outcome that stood on a
   workout: a "missed" goes that way rightly, and anything else you name to the athlete first.
   Read the schedule again.
2. record_outcomes for the workout it was: status done, run, the distance and duration, feel as
   the athlete said it, and step_results from lines_up, or as_run with the laps as they went when
   lines_up is null.
3. Say in two lines what changed and what the week now holds.

A change that goes against a rule note is not written until the athlete says so in this chat.

## 7. What to remember

A note is no change to the schedule: write it with save_notes without asking. Something you read
in this training that will matter when later ones are read: an observation note, source read, with
in naming this recorded training ({recorded: {source, id}}; not held: its workout), or see on the
note that exists. Not the figures of this training said again. What the athlete says about
themselves that will matter again: a note, source said, in their words. Nothing of that kind:
write none.

A note is one fact that would change a later schedule or a later reading of a training. What the
schedule, the outcomes or the estimates already hold is not a note. One note for one fact: before
you add one, read get_notes, the lapsed ones too, and where the fact is there already, give that
note one more sighting (do: "see") in place of a second note. save_notes is about the signed-in
person: a coach writes no note about an athlete.

Asked what you know or remember about them, call show_notes, which draws the memory map; do not
list the notes in text first.

If a tool answers that the schedule is not available, say so in one line and stop.
