---
name: first-read
description: "Use once, when the athlete asks for their first read: bring up to a year of their recorded trainings into the schedule, read them back in compact form, save zones, VO2max, predictions, a load for every training and the athlete profile, and tell the athlete where they stand, with the schedule's charts."
---

# First read

Where the athlete stands, worked out by you from up to a year of their own recorded trainings.
One chat, start to finish.

The recorded trainings reach the schedule in one of two ways: our server fetches them from Garmin
with the athlete's own key, or you carry the original files from Garmin or from Strava's connector
to the schedule without opening them. The schedule unwraps and normalizes them and hands the year back week by week, small
enough to read at once. The schedule counts; the thinking is yours: thresholds and zones, the load of every
training, VO2max and the predictions. Your figures are saved in the schedule; your read is given in
the chat, with the schedule's charts.

What the athlete has when this chat ends:

- every recorded training of the year held once, with its heart rate where the watch recorded it;
- thresholds with their zones and a VO2max for every week of the year that holds a training, a
  load for every training and finish time ranges for today, each saved with a note naming the
  recorded trainings it rests on, all telling one story;
- a read of two minutes: three charts, a few lines under each, the year's weekly distance and
  load, and three to five findings;
- nothing to take on trust: every figure is one a tool answered or you saved, and every
  "this rests on" is the note saved with it.

Do only what is written here. Set nothing up and read no schedule. Ask the athlete only what
step 1 asks, once, and after that nothing until the read is given (linking the Garmin key in step
2 is something they do, not a question).

Run to finish an earlier first read ("Finish my first read."): skip step 1. With start_import's
garmin_sync.failing_since set, do steps 2 to 6: nothing waits. Else, when
garmin_sync.first_fill is not null and its listed is false, older trainings are still being found:
say so in one line and stop. Else do steps 3 to 6 over all that is held, with history_from the
earliest day held, and where garmin_sync.owed or given_up is above 0, say in one line how many
trainings are still owed and how many could not be fetched, and that those can be carried or
uploaded. With nobody in the chat, ask nothing.

## 1. Ask once

Call get_estimates. Then put what is open to the athlete in one message, and wait:

- Body weight in kg, when the profile get_estimates gave holds none. They may leave it out.
- The races and all-out efforts of the last year they remember: date, distance, and the time if
  they know it. They may leave it out.

## 2. Bring the trainings in

Call start_import once: it answers garmin_sync, ticket, send_to, script_at, latest and garmin_key.
Do not ask the athlete where you run or whether a computer is at hand: go by what the tools answer,
and try. No file and no recorded data of a source is read into the chat.

### Link the Garmin key

When the athlete records with Garmin and garmin_key is none or refused: call link_garmin_key. It
shows a card and answers link_at and key_at. Give the athlete the taps, on a phone as well:

1. Tap "Get your key at Garmin" on the card (or open key_at) and sign in to Garmin.
2. Make a Personal API key there and copy it.
3. Come back to this chat, paste it into the card and tap "Link key". No card, or no field on it:
   open link_at, sign in to the schedule's website, paste the key there and tap "Link key".
4. Say "done".

The key goes into the card or that page, never into the chat. Then call start_import again.

When garmin_sync.relink, their key is linked but our server does not use it yet: say in one line
that linking the key again lets the server fetch their trainings, sleep, HRV and resting heart
rate by itself, and call link_garmin_key. Do not wait for it: until then carry, as under "You carry them".

### Our server reads Garmin

When garmin_sync.failing_since is not null, our server cannot reach Garmin for this athlete right
now: say so in one line, with since when, and carry the Garmin files as under "You carry them".
Go on with what is held and what you carry; wait for nothing. Else, when garmin_sync.server_reads, our server fetches their Garmin trainings itself, newest first, also
while the chat is closed: carry no Garmin file, and no computer is needed. The newest weeks are in
within minutes; the year behind them comes over some days. While first_fill is not null and held is
0, look again with start_import a few times, a minute or so apart, where you can wait. Then read
what is held, and say in the read from which day it holds trainings (first_fill.from) and that
older ones are still coming. Nothing held after that: say so in one line, that they come in by
themselves, and that "Finish my first read." gives the read later; stop the read there.
With garmin_sync.owed above 0 some trainings are still coming. With given_up above 0 that many
could not be fetched: you can carry those, or the athlete uploads them.

With Strava connected too, its trainings are carried as below.

### You carry them

When the server does not read Garmin for this athlete or cannot reach it, and for Strava always: you carry the files
yourself, from the source to the schedule, without opening them. That needs a place where a command
can reach the internet. There are three, in this order; try one before you say it cannot be done:

1. Your own sandbox in this chat: code execution, a code interpreter, a Work chat.
2. The athlete's computer, where you run commands on it yourself.
3. The athlete's computer, by one line they paste: for when you can run no command, or yours may
   not reach the internet and the athlete cannot allow it. See "One line on the athlete's
   computer" below.

With none of the three (no command anywhere and no computer within reach, or Strava alone and no
command), nothing is carried now: tell the athlete in two lines that it is done later, with "Start
my first read.", and go on only with what the schedule already holds.

To carry, look through your own tool list and this skill's folder for a source of recorded trainings.

- Garmin: this skill's scripts/garmin_carry.py. Where this skill came without its folder (pasted
  as text, or one file in a Project), fetch the same script from script_at into the place you
  run in and run that, unchanged. When garmin_key is none or refused, link the key first, as
  above. Then run the script with python3:
  --send-to and --ticket from start_import, --brief, and --from and --to for the last 365 days,
  a few months a run, oldest first, and the same run again while its output says left is above 0.
  One run at a time: wait for a run's output before you start the next, never two together. The
  script fetches the key from the schedule with the ticket, reads Garmin and posts the files;
  neither the key nor a file enters the chat. Its output says what was sent or not sent, and
  carries owed; with --brief it prints no line of a training: the schedule gives the year back
  in step 3.
  - state no_key or key_refused: link_garmin_key, as above.
  - state garmin_blocked or schedule_blocked: the place you run in may not reach the host the
    output names. Tell the athlete to allow it once (in Claude: Settings, Capabilities, the
    websites code execution may reach; in ChatGPT: Settings, Data controls, Work network access,
    Allow public internet access; in another assistant: its setting for the network of code
    execution, where it has one), and go on when they say it is done. No such setting, or the
    athlete would sooner not: the one line on their computer, below.
  - state busy: a run is still going; wait for it.
  - state or stopped_by garmin_slow_down: Garmin asked to wait. Go on with what is in, run the
    rest once more later in this chat, and say in the read what is still missing.
  - state ticket: the ticket ran out; call start_import again.
  - not_sent with too_many: the day's 500 files are used. Go on with what is in and say in the
    read from which date the rest comes in tomorrow, by the same run.
  - state, stopped_by or not_sent unavailable: the schedule had a fault, the files are fine. Wait
    a minute and do the same run again. Still so after two more: go on with what is in, and say
    in the read which dates are missing.
  - not_sent with another reason (no_file: Garmin holds no file for that training): leave it
    out and say in the read how many were left out and why.
  Go on with Strava if that is connected.
- Strava's own connector: list the last 365 days with its list tool (100 a call, by cursor). A
  training whose elapsed_time in the list is 1,200 seconds or more: ask its streams tool for all
  twelve streams (time, location, heart_rate, watts, cadence, distance, altitude,
  velocity_smooth, grade_adjusted_speed, grade_smooth, moving, temp) with no resolution, so that
  the host saves the answer to a file (it saves only a large one). Post that file as
  start_import says, without opening it, with Strava's id, start_local and sport_type, and keep
  each post's answer out of the chat but for its stored and its refusal. Several files may go
  in one command, one post each. A shorter training: do not ask for
  its streams and do not import it; it is in the read only by the list's figures. When a full
  answer comes into the chat anyway, do not copy it out by hand: leave that training out of the
  import and say so in the read; so for a post answered too_large. A ticket lasts 30 minutes.
- A year is the most, not a target: with less recorded, read what there is. A race or all-out
  effort the athlete named in step 1 that is older is brought in as well, by its date.
- With both sources connected, bring both in. A training both hold is held once: the import answers
  stored: same with the held training's line, and its also names the other source. Save one load per
  line, never one for each source.
- Never ask for a key, a password or a token, and never open or print one.

### One line on the athlete's computer

For Garmin, when our server does not read it (garmin_sync.server_reads false, or failing_since set)
and you can run no command that reaches the internet. With garmin_key none or
refused, call link_garmin_key first and wait until the key is linked. Then call start_import and
give the athlete one line to paste, with send_to, ticket and script_at from that answer and the
dates filled in by you: the last 365 days.

In the Terminal of a Mac or a Linux computer:

    curl -fsSL "SCRIPT_AT" | python3 - --send-to "SEND_TO" --ticket "TICKET" --from YYYY-MM-DD --to YYYY-MM-DD --all --brief

In PowerShell on Windows:

    curl.exe -fsSL "SCRIPT_AT" -o carry.py; python carry.py --send-to "SEND_TO" --ticket "TICKET" --from YYYY-MM-DD --to YYYY-MM-DD --all --brief

Give the line for their computer (both when you do not know which it is), with a few words on how its Terminal or PowerShell is
opened. The line needs Python 3, and say so before they paste: a Mac offers to install its
command line tools at the first python3, and they say yes and paste the line again; on Windows,
when the line answers that Python was not found, they type python alone and press Enter, which
opens the Microsoft Store on it, install it and paste the line again. Say in three lines what the line does: it reads their own trainings at Garmin
with the key they linked and posts the files to their schedule; it runs until all are in and
shows how many; the ticket in it is theirs alone and ends after 30 minutes. They paste nothing
back: they say when it has ended. Then call start_import again: latest and owed say what is held,
and list_recorded lists the trainings that came in.
Not all in (the ticket ran out, or Garmin asked to wait): give the line once more with the new
ticket; what is held is not sent twice.

## 3. Read

1. Call get_trends with by: "week" and blocks: 18, three times: first as it is, then with
   until set to the day before the from that answer gave, and once more the same way. Together
   they are the year week by week, counted by the schedule, in three answers small enough to
   read, and they are what you work from: for each week and sport the trainings, the distance,
   the time and the longest, and the best 1, 5, 20 and 60 minutes of that week, each with the
   heart rate over that stretch and the training it came from. Say those sums as given; count
   none of them again.
2. Nothing held and nothing brought in: tell the athlete in two lines that there is nothing to
   read yet, that /help/garmin/runs-to-your-assistant says how trainings come in, and stop.
3. Call list_recorded for the last six weeks, without detail: it names each training's
   laps_from. Then call get_recorded for the laps of the trainings the figures lean on, twenty at
   the most, in this order until twenty are read: the trainings that hold the best 20 and 60
   minutes of the year and of the last six weeks, the ones the athlete named in step 1, the
   trainings of those six weeks whose laps_from is workout or manual, newest first, and one
   that looks odd. Read the laps one by one: the best 5 minutes
   of a training of repeats holds its rests, the laps do not. Ask for a series (every_s of 5 to
   30) only where the laps leave a question. Do not skip this step for size: a figure of today
   that rests on a training whose laps you did not read is not saved.
4. Do not list the year with detail: "history": it is too large to read at once. Step 5 lists
   it in its load form.
5. Use only what was recorded: time, distance, heart rate, speed, power, cadence, elevation.
   Never use a platform's own derived figures (zones, VO2max, load, status, predictions), and
   never fill in a number you cannot see.

## 4. Work it out

How is yours; this skill gives no formula. Give every figure as a range, wide where the
recordings are thin. Where they carry no figure, save none and say so.

- Thresholds and zones for each sport and each measure the recordings carry, week by week: one
  dated set for every week of the year that holds a training of that sport, oldest first, dated
  on that week's Monday. Every week is the least; a handful of dates through a year is not a
  first read. A week with a hard effort is read from it. A week without one is read from what
  it holds (its best 20 and 60 minutes and the heart rate over them) set against the weeks
  around it, with a wider range, and its note says so. Only a week with no training of the
  sport gets none: the one before stays in force.
- A load for every recorded training that is held, on one scale for every sport: 100 is one hour
  at that sport's threshold, the threshold in force on the training's date. A training that is
  not held gets no load. The schedule counts the seconds in each zone; you do not. A load is
  worked out from those counted seconds, never from a training's average pace, distance or time.
  A sport that takes no zones (strength, other) has no counted seconds: work its load out from
  its time and, where it holds one, its average heart rate set against the threshold heart rate
  of the athlete's main sport, and say so in its note.
- VO2max for run and ride, with its low and high: one for every week that holds a training of
  that sport, by the same rule as the thresholds.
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

1. Zones: every weekly set, oldest first, each with its threshold, up to 60 a call; first for
   each sport that owed.zones names. Each method_note names the recorded trainings it rests on.
2. The loads, a page at a time. Call list_recorded with detail: "load" and owed: true, from the
   first day of the year you read: up to 100 lines, each with zones_s, the seconds the schedule
   counted in each of your zones for that training, by measure. Work out the load of each line
   from those seconds, one method for a sport, and save that page, up to 100 a call, by the run
   of its line (either name of a training held once), before you read the next page from
   next_from. Its sport, date and duration are the held training's. A load for a training that
   is not held is refused: bring it in first. Send history_from in the first call and
   read_through with every call. When owed.loads is still above 0 at the end, a training is
   held from before the year: list with owed: true from an earlier date and save those too.
3. VO2max, every dated value, oldest first, up to 60 a call, each with based_on.
4. Predictions, each with based_on and a note that says what it rests on.
5. The athlete profile, with set_profile. Read it first (get_estimates, profile) and send back
   what is stored, since the call replaces the whole profile; leave rules out, which keeps them
   (never send a shorter list). Then add: the
   highest heart rate you saw, the sports, the sources, the weight the athlete gave, and in note
   the races and all-out efforts the athlete named in step 1, each with its date. Set usual_week
   from the recordings only where none is stored: do not overwrite one the athlete stated.

When a call is refused, mend what it names and send it again; do not skip a training.

## 6. The read

Give the read in the athlete's language, in plain words, short enough to read in two minutes:
about 400 words outside the tables, no table longer than eight rows, times as minutes and paces
per km, never raw seconds. When it runs longer, cut it before you send it: three findings, and
the lines under a chart down to what the chart does not already show.
Each chart is one call of get_estimates with range: "1_year" and the chart named, also when
your list of that tool's inputs shows no chart; it draws the chart in the chat. Call it, then
write the lines that belong under it, from get_trends and from what you saved. Where no chart
shows, the lines stand on their own; draw none yourself.

First read the year by week once more, in the same three calls of get_trends as in step 3:
now each week also holds its load, its seconds in low, medium and high, and fitness, fatigue
and form at its end.

1. What it rests on, in two lines: how many recorded trainings, from when to when, from which
   source, and what is missing.
2. chart: "fitness". Where the athlete stands today: fitness, fatigue and form. Then the year
   week by week, from get_trends: the weekly distance and the weekly load, said as the
   stretches of weeks that hold together (from which week to which, between how many km and
   what load a week), the highest and the lowest week by their dates, and the last six weeks
   one by one in a small table. Before settled_from the line is the average filling in from
   nothing, not a change in the athlete: say so, and read no change into that stretch.
3. chart: "vo2max". VO2max through the year, each value with its range: where it was lowest and
   highest and where it is now. The thresholds of today with their zones in one small table,
   and how each threshold moved through the year. The finish time ranges. Under each, the
   recorded trainings it rests on, by date.
4. chart: "intensity". How the time was spread over low, medium and high through the year, from
   the weeks of get_trends: the share of each over the year and over the last six weeks.
5. What you noticed: three to five findings of your own, things the recordings show that the
   athlete may not know. Each names the recorded trainings and figures it rests on, and at
   least one comes from laps, cadence, ascent or heart rate against speed, not from totals.
   This part is yours: look for what is there, not for what a list expects. A finding holds
   only as far as the recordings do. Set like against like: when you set trainings against each
   other, say what was run in each, and leave out one with a hard part the others lack. A change
   is one that holds over several weeks, never one training. Say "throughout" or "every" only
   when it is true of each lap you read. Name no cause the recordings do not show.
6. What to check: the three or four recorded trainings the figures lean on most, by date, and
   how you read each. Ask the athlete to say when one was not run all out, or when a race is
   missing; the figures that rest on it are then worked out again.
7. One line: the figures are on the Estimates screen, and a save can be undone for 30 days.

Every figure you say is one you saved or one a tool answered.

## 7. The first notes

Once the read is given, keep what a later chat needs, in one save_notes call. It draws the
map with the new notes lit, so call show_notes after it only when the athlete asks.

- What the athlete said in this chat: a goal, rule, preference, body or life note, source said,
  in their words.
- What you read from the year: an observation note, source read, each with in naming a recorded
  training it rests on ({recorded: {source, id}}). A figure you saved is not one: the estimates
  hold it.

A note is one fact that would change a later schedule or a later reading of a training. What the
schedule, the outcomes or the estimates already hold is not a note. One note for one fact: before
you add one, read get_notes, the lapsed ones too, and where the fact is there already, give that
note one more sighting (do: "see") in place of a second note. save_notes is about the signed-in
person: a coach writes no note about an athlete.
A body or life note is the athlete's own word about themselves: take it as given, make no
diagnosis of it and add no cause they did not give.

Asked what you know or remember about them, call show_notes, which draws the memory map; do not
list the notes in text first.

## After the read

- Asked what a figure rests on: call get_estimates and answer from the note and based_on saved
  with that figure. Do not answer from memory, and add nothing the note does not hold.
- A saved figure changes only on recorded trainings that came in since it was saved, or on
  something the athlete tells you. Say the saved figure, the new one and what changed it before
  you save. Without one of the two, leave it as it is.

## If something stops you

- A figure shows up that you did not save in this chat (a load on a training you have not
  saved, a zone set or a method note that is not yours): another chat is writing to the schedule.
  Save nothing more, tell the athlete what you saw, and ask which chat goes on.

- The chat runs out: say how far you got. A next chat calls get_estimates first and carries on
  after read_through.
- A tool answers that the schedule is not available: say so in one line and stop.
