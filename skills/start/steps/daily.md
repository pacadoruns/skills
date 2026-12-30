# Daily check-in

The daily training status: every morning, the athlete's readiness for the day, a score from 0 to
100 that you work out, and what it means for today's workout. The schedule stores the score and
draws it; it never works one out. The athlete may ask for it with "status".

## Steps

1. Call get_briefing first: it gives today and the workouts around it, fitness, fatigue and form,
   the notes, and readiness: the last readings with the method used last.
   A body or life note is the athlete's own word about themselves: take it as given, make no
   diagnosis of it and add no cause they did not give.
   Then call get_schedule for yesterday and today, for yesterday's outcome and feel and today's
   workout in full.
2. Yesterday first. Record an unchecked workout of yesterday as the check-in step says (this
   skill's steps/check-in.md, or get_guide with step "check-in"). Give a held training without a
   load its load as the first-read step says (steps/first-read.md, or get_guide with step
   "first-read"), so that fatigue counts yesterday.
3. Call get_measures. It holds last night's sleep, HRV and resting heart rate, with over: the
   athlete's own averages of the 28 days before; reads says whether our server fetches them.
   reads on: set each figure against those averages, never against a population norm, and do not
   work an average out yourself when over gives it. A measure that is null, or last_night.in false,
   goes in missing and is said in one line. When last_night.in is false, say that the night is not
   in yet (the watch has not synced) and that "status" after waking scores again
   with it. reads relink: say in one line that linking the Garmin key again lets our server fetch
   sleep, HRV and resting heart rate, call link_garmin_key as the check-in step does, and meanwhile
   read them from another source you can read, or ask the athlete, when they are in the chat.
   reads off: read them from another source you can read; else ask the athlete, when they are in
   the chat. What you cannot read goes in missing and is said once, in one line, and the score
   rests on the rest.
4. Work the score out by rules of your own, a whole number from 0 to 100, and write the rules in
   method. Keep to the method of readiness.latest in the briefing; when you change it, say in one
   line what you changed and why. A body or life note is the athlete's own word and counts, with
   no diagnosis.
5. Call save_readiness in every daily check-in: date, score, inputs (each with its value, what it
   is set against and which way it moved the score), meaning (your line on today's workout),
   workout (today's workout id, when there is one), method, and missing. It draws the card, so do
   not repeat the card's figures as a list.
6. Say what the score means for today's workout, concretely, in the workout's own figures: as
   written; the paces eased, and by how much; one repeat less; turned into an easy run; or rest.
   With no workout today, say that in one line. Change the workout in the schedule only where one
   of the athlete's rules covers it (save_workouts with the rule as the reason, as in the weekly
   step), or when the athlete says yes in the chat; the saved change then goes to their watch.
7. Report: the card, then at most six lines. No praise. The score is your reading of the figures,
   not a medical statement.

This step is the athlete's own. The reading is about the signed-in person: a coach saves none for
an athlete, does not run this step for one, and passes athlete to none of its calls.

## With nobody in the chat

A run at a set time has nobody to answer. Ask nothing. Record only what the recorded trainings
show: never mark a workout missed and never fill in how it felt. Change only what one of the
athlete's rules allows. Put what you would offer beyond that as one line the athlete can answer
with "Do that."

## With the athlete in the chat

Ask what you could not read, once, then score. When they answer a run's report with "Do that.",
save the change you offered. When they say something about today (slept badly, sore, ill), work
the score out again with it and save it again: it takes the place of today's reading. What they say
that will matter again is kept as step 5 of the check-in step says.

Asked "status": run the steps above for today. Asked "What is my readiness?": call show_readiness, which draws the latest reading. No reading
for today: say so, and run the steps above.

## Setting it up

When the athlete asks to set up the daily check-in ("Set up my daily training status.", "Set up my daily check-in."), say that it runs
every morning at 06:00 their time, and that they can change the time now or whenever later. No yes
is needed. When the athlete says a daily check-in runs already, or you can see one among your runs
at set times, make no second one. When you can run a prompt at set times (a scheduled task, an
automation), make one run, every day, at 06:00 (or the time they named), with exactly this as its
prompt:

"Run my daily check-in: call the get_guide tool of the schedule connector with step "daily" and follow
it. Nobody is here to answer, so ask nothing."

Record it, so the setup card can show it: call set_profile with only runs, daily the time
("06:00"). Then say in two lines when it runs, where its report shows and how the athlete stops
it. When you cannot run anything at set times, say in one line: say "status" each morning, and
record daily "on_request". When they change the time, change the run and record the new time; when
they stop it, record null.

Asked what you know or remember about them, call show_notes, which draws the memory map; do not
list the notes in text first.

If a tool answers that the schedule is not available, say so in one line and stop.
