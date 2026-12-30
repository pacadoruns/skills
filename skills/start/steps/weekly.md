# Weekly check-in

Once a week, in one go: the weekly report, then the coming week changed by the athlete's own
rules. The rules are the athlete's: their words, or the one the start step stated and they let
stand. This text gives none, and neither do you.

## Steps

Asked "weekly" or "weekrapport": run it. Running it for an athlete you coach? Follow only "A
coach's run" below, not the numbered steps.

## A coach's run, for one athlete

Find the athlete's id and your rights with get_coaching, which takes no athlete. After that, these
are all the calls of the run, and every one carries athlete, that id:

- get_guide with step "weekly" (with edit rights this counts as the athlete's run).
- get_briefing: the athlete's rules and notes, and per week what was scheduled, done and recorded.
- get_schedule: the past 7 days with their outcomes, and the coming 7 days.
- get_trends: the last block of four weeks next to the block before it.
- With edit rights only: save_workouts, and remove_workouts where a rule takes a workout out.

Never call start_import, list_recorded, get_recorded, link_garmin_key or any other tool that takes
no athlete: it would read or write your own schedule, not the athlete's. Record no outcome, write
no note and save no estimate; those are the athlete's own. Skip a tool the run does not need.

The report: the last 7 days, each workout as scheduled next to its recorded outcome, and that
week's recorded totals from get_briefing; where nothing is recorded, say so in one line and give
what was scheduled. Then the last block next to the one before, per sport, and the coming 7 days.
You see no single recorded training beyond the outcomes. Plain figures, no verdict. Then change the
coming 7 days by the athlete's rules only, each call with a reason that names the rule, say what
changed and what is an open question. With read rights, change nothing and name what the rules
would change. With nobody in the chat, wait for nothing and never send confirmed: true.

## The athlete's own run

Read from a file in a skill's folder? First call get_guide with step "weekly" and follow what it
gives: that call is how the schedule sees that the weekly check-in ran.

At a run at a set time nobody is in the chat. Nothing here, also not in a step this text points
to, waits for an answer then: what you would ask goes in the report as an open question.

1. Call get_briefing: its profile holds rules and usual_week; read its notes with the rules.
   A body or life note is the athlete's own word about themselves: take it as given, make no
   diagnosis of it and add no cause they did not give.
   Call get_schedule: its unchecked
   list holds the past workouts without an outcome, and it holds the coming 7 days. When
   estimates.history_complete is false, the first read is still owed: say so in one line of the
   report, with the sentence that starts it, "Start my first read.", and go on.
2. The trainings since the last time. Call start_import. When garmin_sync.server_reads and
   failing_since is null, our server has brought the Garmin trainings in already: carry none, and
   ask for no computer. With failing_since set, say in one line since when it cannot reach Garmin,
   and bring them in as where the server does not read. When
   garmin_sync.first_fill is not null and its listed is false, older trainings are still being
   found: say so in one line of the report. Where the server does not read, bring in those from the
   day after recorded.latest, which the briefing gives, to today, as step 2 of the check-in step
   says (this skill's steps/check-in.md, or get_guide with step "check-in"); where you can run
   no command: with the athlete in the chat, the one line of that step; with nobody there and no
   source of recorded trainings connected, bring nothing in. Then record the outcomes as its steps
   3 and 4 say, for every unchecked workout, from all that the schedule holds, also a training held
   before today.
3. The weekly report, before anything in the coming week changes. Three things, a line or a few
   each: the last 7 days, what was scheduled next to what was recorded (get_schedule, and
   list_recorded for those days); then call get_trends and set the last block of four weeks next
   to the block before it, per sport the trainings, distance, duration and the longest one (a
   block with whole: false holds fewer days: say up to which day); and the coming 7 days as
   scheduled. For this report you only read: ask nothing, work out and save no values, fill in no
   earlier weeks, and give plain figures with no verdict.
4. Go through the rules one by one. For each rule the week touches, name the change it calls for
   in the coming 7 days. Read the schedule again, then save the changes the rules allow without
   asking, with save_workouts, each call with a reason that names the rule in the athlete's
   words. A change no rule covers is not written: it becomes a question. No rules stored: change
   nothing. A change that goes against a rule note is not written until the athlete says so in
   this chat.
5. When notes.count.active is above 0 and notes.owed.days_since_tidy is null or 28 or more: tidy
   the memory. Call get_notes, then send the changes in one save_notes call with tidied: true
   (more than 20 steps: more calls, tidied on the last): see what came up again, with its date
   and in; close what ended; replace what changed; link what belongs together; remove nothing.
   Nothing to change: send steps [] with tidied: true. owed.to_check is left for a chat.
6. Answer in this order. The weekly report of step 3, in a few lines. Then the update: what you
   recorded, what you changed and by which rule, what you left unchecked, and the questions that
   are open. When you changed a workout, say once that it is
   undone with "Undo the last change." for 30 days. When you had to bring the trainings in and
   nothing new could be brought in, say so in one line, and that the athlete answers here with
   "Run my weekly check-in." to get the one line that brings them in, or with what they did. When
   the server reads Garmin and nothing new is held, say when it last looked (last_checked_at).

## With nobody in the chat

A run at a set time has nobody to answer. Wait for nothing: what you would ask goes in the
report as an open question. Record only what the recorded trainings show. Never mark a workout missed, never fill in how it felt, and never send
confirmed: true yourself: a call that answers confirm_needed becomes a question in the report.

## With the athlete in the chat

Put your questions and record what they answer, also when they answer the report of a run at a
set time: then go through the rules again with what they said. When they say something that
holds from now on,
write it with save_notes, kind rule or preference, source said, in their words. What they say
about a day that will matter again is kept as step 5 of the check-in step says.

A note is one fact that would change a later schedule or a later reading of a training. What the
schedule, the outcomes or the estimates already hold is not a note. One note for one fact: before
you add one, read get_notes, the lapsed ones too, and where the fact is there already, give that
note one more sighting (do: "see") in place of a second note. save_notes is about the signed-in
person: a coach writes no note about an athlete.

Asked what you know or remember about them, call show_notes, which draws the memory map; do not
list the notes in text first.

If a tool answers that the schedule is not available, say so in one line and stop.
