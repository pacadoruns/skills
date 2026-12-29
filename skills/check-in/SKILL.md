---
name: check-in
description: "Use when the athlete wants to compare what they actually did with their schedule, or asks to fill in past workouts: read the unchecked workouts, match the athlete's runs and record outcomes through the schedule connector."
---

# Check in

Compare what the athlete actually did with the schedule, and record outcomes with the schedule
connector. The connector never decides an outcome; you record what the athlete's runs show, or
what the athlete tells you.

## Steps

1. Call get_schedule. Its unchecked list holds the past workouts without an outcome, newest first.
2. Get the athlete's runs for those dates into the schedule. Call start_import: it answers
   garmin_sync, ticket, send_to, script_at, latest and garmin_key. When garmin_sync.server_reads
   and failing_since is null, our server brings the Garmin trainings in by itself: carry no Garmin
   file and ask for no computer; list_recorded holds them. With failing_since set, our server
   cannot reach Garmin right now: say so in one line, with since when, and carry them as below. When garmin_sync.available and garmin_key is none or
   refused, call link_garmin_key and give the athlete its taps, as step 2 of the first-read step
   names them; from then on the server brings them in. When garmin_sync.relink, say in one line
   that linking the key again lets the server fetch the trainings, sleep, HRV and resting heart
   rate by itself, call link_garmin_key and carry them as below until then. Otherwise you carry them yourself, where
   you can run a command (your own sandbox in a chat, or the athlete's computer); try before you
   say you cannot. From Garmin, with garmin_key linked:
   run this skill's scripts/garmin_carry.py with python3 (without this skill's folder: the same
   script from script_at), with --send-to, --ticket and those dates as --from and --to. With
   garmin_key none or refused, or when the script says no_key or key_refused, call
   link_garmin_key: it shows the athlete where to link their Garmin key, once; never ask for the
   key, and go on without Garmin meanwhile. When it says
   garmin_blocked or schedule_blocked, the athlete allows the host it names once in their
   assistant's settings. From Strava's connector (our servers never read Strava): post the file as
   start_import's description says. Either way the answer says whether each run was accepted (sent
   or stored, or not_sent or refused with a reason; unavailable: the schedule had a fault, send it
   again in a minute) and holds its line, as the schedule now holds it: its sport, date,
   distance and duration; it also carries owed. Work from that line; do not list the run again.
   A run held before (already_held above 0) is in list_recorded. Where you can run no command
   and the athlete is in the chat: for Garmin that the server does not read, give them the one
   line for their computer, below; else read the runs from Strava's connector in the chat, or ask
   the athlete.
3. Match each run to a workout by date and sport. When the laps do not have the shape of that
   day's workout, look at the other workouts of the days around it before you match: days get
   swapped without a word. Found there: ask the athlete, on their yes save both with save_workouts,
   each with its own id and the other's date, and only then record. For a workout with steps, call get_recorded for
   that run once, for what the line lacks: its laps, and lines_up, which names the workout and
   carries the step_results. Read the laps one by one. The average of the whole run says nothing
   about a workout with steps: do not save it or say it as the pace of the work. When a match is
   not clear, ask the athlete.
4. Call record_outcomes once for all of them:
   - status done, with actual_distance_m and actual_duration_s from the run, and run: {source, id}
     naming where the run came from;
   - status missed only when the athlete tells you the workout was not done, or you can see for
     yourself that it was not. Finding no run is not enough: the athlete may have trained without
     recording it. Otherwise leave the workout unchecked, or ask;
   - status skipped when the athlete tells you they chose not to do it;
   - step_results for a done workout when the run has laps that line up with the work steps:
     position counts the workout's steps from 1 with repeats written out, and each result carries
     what the lap shows (average pace, swim pace, heart rate, power, cadence, distance, duration);
   - as_run for a done workout when lines_up is null and the run has laps: the run as it went,
     one part per lap in order, each {kind, duration_s, distance_m, and the averages the lap
     shows}. This is the case when the athlete ran more or fewer repeats, cut one short or
     changed the order. Take kind from the lap where the watch gave one; where it gave none,
     read it from the laps (a fast lap between slow ones is work) and ask when you cannot tell.
     Never press the laps into the workout's steps;
   - note: what the athlete told you about the day, in their words (heat, wind, indoors, how it
     felt). Do not write an outcome note of your own;
   - feel, 1 (very light) to 5 (all out), only as the athlete said it. Ask once how the workouts
     felt when they have not said; never fill it in from the figures.
5. Keep what will matter again, as "The memory" says.
6. Tell the athlete what you recorded: for a workout with steps, each repeat as it was run next
   to what the workout asked, in a few lines. Say figures only as the laps give them.

Outcomes are for workouts dated today or earlier. status none clears an outcome.

### One line on the athlete's computer

For Garmin, when our server does not read it (garmin_sync.server_reads false, or failing_since set)
and you can run no command that reaches the internet. With garmin_key none or
refused, call link_garmin_key first and wait until the key is linked. Then call start_import and
give the athlete one line to paste, with send_to, ticket and script_at from that answer and the
dates filled in by you: the dates of the unchecked workouts, or in the weekly check-in from the day after the latest recorded training held to today; at most 370 days in one line.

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

## The memory

What the athlete says about a day that will matter again (a sore calf, an illness and the day it
ended, a week away) goes into the memory with save_notes: a body or life note, source said, in
their words, or see on the note that exists. Give date, the day it was, and in, the workout
({workout: id}) or the recorded training ({recorded: {source, id}}). What only matters for that
day stays in the outcome's note. In a run at a set time nobody said anything: write no said note;
a read note only with the training it was read from.

A note is one fact that would change a later schedule or a later reading of a training. What the
schedule, the outcomes or the estimates already hold is not a note. One note for one fact: before
you add one, read get_notes, the lapsed ones too, and where the fact is there already, give that
note one more sighting (do: "see") in place of a second note. save_notes is about the signed-in
person: a coach writes no note about an athlete.
A body or life note is the athlete's own word about themselves: take it as given, make no
diagnosis of it and add no cause they did not give.

Asked what you know or remember about them, call show_notes, which draws the memory map; do not
list the notes in text first.

## Scheduling

The athlete can run this check-in on a schedule if their assistant can run a prompt at set times.
The connector runs nothing on its own. The check-in that also changes the coming week by the
athlete's rules is the weekly one: get_guide with step "weekly".
The morning check-in with the readiness for the day is the daily one: get_guide with step "daily".

If a tool answers that the schedule is not available, say so in one line and stop.
