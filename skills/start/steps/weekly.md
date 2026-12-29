# Weekly check-in

Once a week: what was done set beside what was scheduled, and the coming week changed by the
athlete's own rules. The rules are the athlete's: their words, or the one the start step stated and
they let stand. This text gives none, and neither do you.

## Steps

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
3. Set the last 7 days side by side, scheduled next to recorded, and the coming 7 days as
   scheduled: plain figures, no verdict.
4. Go through the rules one by one. For each rule the week touches, name the change it calls for
   in the coming 7 days. Read the schedule again, then save the changes the rules allow without
   asking, with save_workouts, each call with a reason that names the rule in the athlete's
   words. A change no rule covers is not written: it becomes a question. No rules stored: change
   nothing. A change that goes against a rule note is not written until the athlete says so in
   this chat.
5. When notes.count.active is above 0 and notes.owed.days_since_tidy is null or 28 or more: tidy
   the memory as section 4 of the review step says (this skill's steps/review.md, or get_guide with step
   "review").
6. Report in a few lines: what you recorded, what you changed and by which rule, what you left
   unchecked, and the questions that are open. When you changed a workout, say once that it is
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
