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
2. Get the athlete's runs for those dates into the schedule. You carry them yourself, where you
   can run a command (your own sandbox in a chat, or the athlete's computer): call start_import,
   which answers ticket, send_to, script_at and garmin_key. From Garmin, with garmin_key linked:
   run this skill's scripts/garmin_carry.py with python3 (without this skill's folder: the same
   script from script_at), with --send-to, --ticket and those dates as --from and --to. With
   garmin_key none or refused, or when the script says no_key or key_refused, call
   link_garmin_key: it shows the athlete where to link their Garmin key, once; never ask for the
   key, and go on without Garmin meanwhile. When it says
   garmin_blocked or schedule_blocked, the athlete allows the host it names once in their
   assistant's settings. From Strava's connector: post the file as start_import's description
   says. Either way the answer says whether each run was accepted (sent or stored, or not_sent
   or refused with a reason; unavailable: the schedule had a fault, send it again in a minute)
   and holds its line, as the schedule now holds it: its sport, date,
   distance and duration; it also carries owed. Work from that line; do not list the run again.
   A run held before (already_held above 0) is in list_recorded. Where you can run no command,
   read the runs from Strava's connector in the chat, or ask the athlete.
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
     felt). Do not write a note of your own;
   - feel, 1 (very light) to 5 (all out), only as the athlete said it. Ask once how the workouts
     felt when they have not said; never fill it in from the figures.
5. Tell the athlete what you recorded: for a workout with steps, each repeat as it was run next
   to what the workout asked, in a few lines. Say figures only as the laps give them.

Outcomes are for workouts dated today or earlier. status none clears an outcome.

## Scheduling

The athlete can run this check-in on a schedule if their assistant can run a prompt at set times.
The connector runs nothing on its own.

If a tool answers that the schedule is not available, say so in one line and stop.
