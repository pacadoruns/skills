---
name: first-read
description: "Use once, when the athlete asks for their first read: settle the heart rate question, bring up to a year of their recorded trainings into the schedule, read them back in compact form, save zones, VO2max, predictions, a load for every training and the athlete profile, and tell the athlete where they stand, with the schedule's charts."
---

# First read

Where the athlete stands, worked out by you from up to a year of their own recorded trainings.
One chat, start to finish.

You carry the original files from Garmin or from Strava's connector to the schedule, without
opening them. The schedule unwraps and normalizes them and hands them back small enough to read a
year at once. The schedule counts; the thinking is yours: thresholds and zones, the load of every
training, VO2max and the predictions. Your figures are saved in the schedule; your read is given in
the chat, with the schedule's charts.

What the athlete has when this chat ends:

- every recorded training of the year held once, with its heart rate where they agreed to it;
- thresholds and zones, VO2max, finish time ranges and a load for every training, saved and dated
  through the year, each with a note naming the recorded trainings it rests on, all telling one
  story;
- a read of two minutes: three charts, a few lines under each, and three to five findings;
- nothing to take on trust: every figure is one a tool answered or you saved, and every
  "this rests on" is the note saved with it.

Do only what is written here. Set nothing up and read no schedule. Ask the athlete only what
step 1 asks, once, and after that nothing until the read is given.

## 1. Ask once

Call get_estimates. Then put what is open to the athlete in one message, and wait:

- Heart rate, when heart_rate_consent is false: the question that set_heart_rate_consent gives,
  in their language. Record the answer with that tool, yes or no, before anything else:
  start_import opens only once the athlete has answered. A file that comes in before a yes loses
  its heart rate. On a no, go on: the trainings come in without heart rate and you work nothing
  out from heart rate (no zones in heart rate, no heart rates in the profile).
- Body weight in kg, when the profile get_estimates gave holds none. They may leave it out; it
  is saved only with a yes to heart rate.
- The races and all-out efforts of the last year they remember: date, distance, and the time if
  they know it. They may leave it out.

## 2. Bring the trainings in

You carry the files yourself, from the source to the schedule, without opening them; the schedule
reads no source. That needs a place where you can run a command: your own sandbox in a chat (code
execution), or the athlete's computer. Where you can run none, nothing is brought in: tell the
athlete in two lines that bringing trainings in needs Claude on the web or the desktop with code
execution on, or Claude Code on a computer, and go on only with what the schedule already holds.
Never read a source's recorded data into the chat in its place.

Call start_import once: it answers ticket, send_to, latest and garmin_key. Then look through your
own tool list and this skill's folder for a source of recorded trainings.

- Garmin: this skill's scripts/garmin_carry.py. When garmin_key is none or refused, first call
  link_garmin_key: it shows the athlete a card to paste their Garmin key into, once. Tell them
  in two lines that the key goes into the card, not into the chat (where no card shows: on the
  website at link_at), and go on when they say it is done. Then run the script with python3:
  --send-to and --ticket from start_import, and --from and --to for the last 365 days, a few
  months a run, oldest first, and the same run again while its output says left is above 0.
  One run at a time: wait for a run's output before you start the next, never two together. The
  script fetches the key from the schedule with the ticket, reads Garmin and posts the files;
  neither the key nor a file enters the chat. Its output says what was sent or not sent, and
  carries owed; its sent holds the trainings' lines, which you read in step 3.
  - state no_key or key_refused: link_garmin_key, as above.
  - state garmin_blocked or schedule_blocked: the place you run in may not reach the host the
    output names. Tell the athlete to allow that host once (in Claude: Settings, Capabilities,
    the websites code execution may reach), and go on when they say it is done.
  - state busy: a run is still going; wait for it.
  - state garmin_slow_down, or stopped_by: Garmin asked to wait. Go on with what is in, run the
    rest once more later in this chat, and say in the read what is still missing.
  - state ticket: the ticket ran out; call start_import again.
  - not_sent with too_many: the day's 500 files are used. Go on with what is in and say in the
    read from which date the rest comes in tomorrow, by the same run.
  Go on with Strava if that is connected.
- Strava's own connector: list the last 365 days with its list tool (100 a call, by cursor). A
  training whose elapsed_time in the list is 1,200 seconds or more: ask its streams tool for all
  twelve streams (time, location, heart_rate, watts, cadence, distance, altitude,
  velocity_smooth, grade_adjusted_speed, grade_smooth, moving, temp) with no resolution, so that
  the host saves the answer to a file (it saves only a large one). Post that file as
  start_import says, without opening it, with Strava's id, start_local and sport_type; the
  answer holds the training's line, which you read in step 3. Several files may go in one
  command, one post each; every post answers its own line. A shorter training: do not ask for
  its streams and do not import it; it is in the read only by the list's figures. When a full
  answer comes into the chat anyway, do not copy it out by hand: leave that training out of the
  import and say so in the read; so for a post answered too_large. A ticket lasts 30 minutes.
- A year is the most, not a target: with less recorded, read what there is. A race or all-out
  effort the athlete named in step 1 that is older is brought in as well, by its date.
- With both sources connected, bring both in. A training both hold is held once: the import answers
  stored: same with the held training's line, and its also names the other source. Save one load per
  line, never one for each source.
- owed.heart_rate above 0 in an answer: that many trainings came in without their heart rate
  before the athlete agreed to store it. A run over their dates brings them in again by itself.
  Do that before you read, and say in the read how many still lack it.
- Never ask for a key, a password or a token, and never open or print one.

## 3. Read

1. The lines the carry answered in step 2 are the year, and they are what you work from; read
   each answer first: accepted or not, and owed. A line gives a recorded training's sport, date
   and totals, its average power and cadence and its ascent, the seconds at each heart rate,
   speed and power, and its best 1, 5, 20 and 60 minutes. Do not list again what an answer
   already gave you. Call list_recorded with detail: "history" only for the dates of the 365
   days that no answer of this chat covered (trainings held before: already_held above 0, or a
   latest in start_import's answer), oldest range first, following next_from while more is true.
2. Nothing held and nothing brought in: tell the athlete in two lines that there is nothing to
   read yet, that /help/garmin/runs-to-your-assistant says how trainings come in, and stop.
3. Call get_trends with blocks: 13. It holds the year in blocks of four weeks, counted by the
   schedule: the amounts per sport and the best 1, 5, 20 and 60 minutes of each block, each
   with the heart rate over that stretch and the training it came from. Say those sums as given;
   count none of them again from the lines.
4. Call get_recorded for the laps of the trainings the figures will lean on, up to thirty: each
   training of the last six weeks whose line says laps_from workout or manual, the trainings
   that hold a block's best efforts, the ones the athlete named in step 1, and one that looks
   odd. Read the laps one by one: the best 5 minutes of a training of repeats holds its rests,
   the laps do not. Ask for a series (every_s of 5 to 30) only where the laps leave a question.
5. Use only what was recorded: time, distance, heart rate, speed, power, cadence, elevation.
   Never use a platform's own derived figures (zones, VO2max, load, status, predictions), and
   never fill in a number you cannot see.

## 4. Work it out

How is yours; this skill gives no formula. Give every figure as a range, wide where the
recordings are thin. Where they carry no figure, save none and say so.

- Thresholds and zones for each sport and each measure the recordings carry, through the year:
  one for each week that holds trainings to go on, oldest first. Where a week's recordings carry
  nothing to go on, save none for it: the one before stays in force.
- A load for every recorded training that is held, on one scale for every sport: 100 is one hour
  at that sport's threshold, the threshold in force on the training's date. A training that is
  not held gets no load. The schedule counts the seconds in each zone; you do not.
- VO2max for run and ride through the year, in the same weeks as the thresholds.
- Finish time ranges for today: for a runner 5 km, 10 km, half marathon and marathon.

Before you save, set the figures of today side by side: the threshold, the VO2max and the finish
times have to tell one story, and so do this week's and the weeks' before it. Where two of them
disagree, one is wrong: find which from the recorded trainings, and do not save both.

What a figure rests on is a recorded training, named by its date and what was run in it. Call
one a race only when the athlete named it as one in step 1; otherwise say what was run: its
date, distance and time. The schedule holds no race results and estimates nothing: never say
that it does.

## 5. Save

In this order, with save_estimates; its description and input schema give the fields.

1. Zones: every dated set, oldest first, each with its threshold, up to 60 a call; first for
   each sport that owed.zones names. Each method_note names the recorded trainings it rests on.
2. Read the lines again with list_recorded, detail "history" and owed: true (following next_from):
   each line without a load now carries the seconds counted against your zones. Then the load of
   every held recorded training, oldest first, up to 20 a call, by the run of its line (either
   name of a training held once). Its sport, date and duration are the held training's. A load
   for a training that is not held is refused: bring it in first. Send history_from in the first
   call and read_through with every call.
3. VO2max, every dated value, oldest first, up to 60 a call, each with based_on.
4. Predictions, each with based_on and a note that says what it rests on.
5. The athlete profile, with set_profile: the highest heart rate you saw, the sports, the usual
   week as the recordings show it, the sources, the weight the athlete gave or the one the
   profile already holds (the call replaces the whole profile), and in note the races and
   all-out efforts the athlete named in step 1, each with its date.

When a call is refused, mend what it names and send it again; do not skip a training.

## 6. The read

Give the read in the athlete's language, in plain words, short enough to read in two minutes.
Each chart is one call of get_estimates with range: "1_year" and the chart named; it draws the
chart in the chat and answers the figures. Call it, then write the lines that belong under it.
Where no chart shows, the lines stand on their own; draw none yourself.

1. What it rests on, in two lines: how many recorded trainings, from when to when, from which
   source, how many with heart rate, and what is missing.
2. chart: "fitness". Where the athlete stands today: fitness, fatigue and form. Then the year in
   its blocks, from get_trends: the amounts and the load. Before settled_from the line is the
   average filling in from nothing, not a change in the athlete: say so, and read no change into
   that stretch.
3. chart: "vo2max". VO2max through the year, the thresholds of today with their zones in one
   small table, and the finish time ranges. Under each, the recorded trainings it rests on, by
   date.
4. chart: "intensity". How the time was spread over low, medium and high, from the counted
   seconds.
5. What you noticed: three to five findings of your own, things the recordings show that the
   athlete may not know. Each names the recorded trainings and figures it rests on, and at
   least one comes from laps, cadence, ascent or heart rate against speed, not from totals.
   This part is yours: look for what is there, not for what a list expects.
6. What to check: the three or four recorded trainings the figures lean on most, by date, and
   how you read each. Ask the athlete to say when one was not run all out, or when a race is
   missing; the figures that rest on it are then worked out again.
7. One line: the figures are on the Estimates screen, and a save can be undone for 30 days.

Every figure you say is one you saved or one a tool answered. Say what the recordings show; give
no verdict on it and do not tell the athlete what to do about it.

## After the read

- Asked what a figure rests on: call get_estimates and answer from the note and based_on saved
  with that figure. Do not answer from memory, and add nothing the note does not hold.
- A saved figure changes only on recorded trainings that came in since it was saved, or on
  something the athlete tells you. Say the saved figure, the new one and what changed it before
  you save. Without one of the two, leave it as it is.

## If something stops you

- The chat runs out: say how far you got. A next chat calls get_estimates first and carries on
  after read_through.
- A tool answers that heart rate may not be stored, or that the schedule is not available: say
  so in one line and stop.
