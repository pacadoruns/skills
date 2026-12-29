---
name: wrapped
description: "Use when the athlete asks for their year in training: a wrapped, a year in review, a recap or their running year. Reads the year's recorded trainings, races and best efforts from the schedule connector, finds the trainings that stand out as a race does, counts them, and tells the year as a story of cards, one figure a card, as a page in the schedule's own look where the assistant can make one."
---

# Wrapped

The athlete's year of training, wrapped: a story of cards, one figure a card, a short line under
it, in the manner of the year recaps that music and sports apps send in December. Use it when the
athlete asks for their year, a wrapped, a year in review or a recap.

It is a look back and nothing else. It plans nothing, and it writes nothing to the schedule.

## 1. Read

1. Call get_briefing. Keep today, recorded.held, recorded.first, recorded.latest and notes.
2. Set the stretch: 1 January of this year to today, unless the athlete names another. It never
   starts before recorded.first. When it starts later than the athlete asked, or recorded.held is
   0, say so first; with nothing held, say that their recorded trainings have to come in first,
   which the first read does, and stop.
3. Call list_recorded with from and to for the stretch, in parts of three months. Where an
   answer says more: true, it was cut: ask for that part again in shorter parts. Each line is one
   training: sport, date, start, duration_s and distance_m. This list is the one source of every
   sum on the cards.
4. Call get_trends with blocks 13, and until set to the last day of the stretch when that is not
   today. It gives the best 1, 5, 20 and 60 minutes of each four-week block per sport, each with
   its date. Thirteen blocks are 52 weeks: keep the bests dated inside the stretch, and say on
   the card which dates they cover when that is a day or two short of it. For the stretch
   before, call it once more with until set to the day before the stretch starts.
5. Call get_schedule with detail: "outline". It gives all races. Keep the ones dated inside the
   stretch: name, date and distance. What was run there is the recorded training of that date.
6. Find the highlights: the trainings that stand out from the rest of the stretch as a race
   does, whether or not the schedule holds a race that day. Look in the list, in every sport, for
   these signs:
   - length: far past the athlete's usual long training, or past every distance its sport is
     raced over;
   - distance: a distance its sport is raced over, or a little more, as a watch reads long, in
     one go and not in repeats (the watch's own laps, not a workout's);
   - speed: the fastest of all the trainings of its sport in the stretch within a fifth of its
     length either way;
   - the day: a short training recorded just before it that morning, as a warm-up is;
   - a best effort of the stretch from get_trends that falls inside it;
   - the athlete's own words that name it: the profile and notes in the briefing, a title from
     another connector, the title of a workout of that date (get_schedule with from and to that
     day).
   A training is a highlight when the athlete's words name it, or when two signs point to it and
   one of them is its length, distance or speed. Keep the five that stand out most, at most, and
   none that is held as a race already.
7. For the trainings a card is about (the longest, each race and highlight, the one that holds a
   best effort), call get_recorded, so the card can say more than a total.

When another connector of the athlete's own is at hand that holds the same trainings, such as
Strava's, you may read from it what the schedule does not hold: where a training was, the
athlete's own titles, the shoes. Take no sum from it, and keep its name off the cards: name it
in your reply, as a source.

## 2. Count

Count with code when you can run it, and by hand twice when you cannot. From the list, per sport
and over all sports:

- trainings, distance, duration; the average distance of a training;
- days with a training, of the days in the stretch; days with two or more; the longest run of
  days in a row with one;
- per week (Monday to Sunday) and per month: distance and trainings; the week and the month with
  the most, and the week with the least;
- per weekday: trainings; per hour of the day: starts;
- the longest training by distance and the longest by duration; how many trainings went over a
  round mark of the sport, such as a half marathon for a runner.

From the trends: per window the best of the stretch, with its date, and beside it the best of
the same window in the stretch before, when trainings are held that far back.

For each highlight: distance, duration and pace or speed, and what it is set against: for
speed, how many trainings of its sport lie within a fifth of its length and the next fastest of
them; for length, the next longest.

Set against the year before only when the held trainings cover the same dates of that year, and
then the same dates only: 1 January to 14 December against 1 January to 14 December.

## 3. Pick the cards

Ten to fourteen cards. Each holds one figure the athlete can check and at most three small ones
under it. A card that would be dull for this athlete is left out; a figure that surprises is
moved forward. In this order, as far as the figures are there:

1. The cover: the stretch, and three things of the year in one line.
2. Distance, with a picture of how far that is: a straight line on the map from where they live
   to a city about that far, with the true distance of that line beside it.
3. Time, said in days as well.
4. The weeks as bars, with the biggest week named and the weeks of races and highlights marked.
5. The rhythm: the weekday they train most and the one they train least, and the hours.
6. The longest day, with what get_recorded shows of it.
7. Each race and each highlight, in date order: a race by its name and date and what was
   recorded that day, a highlight by its date and figures and what they are set against.
8. Best efforts, window by window, against the stretch before.
9. This year against the same dates of the year before, when rule 2 allows it.
10. Places, shoes and the athlete's own titles, when another connector gave them.
11. The year on one card, with the dates under it and the credit of section 5.

## 4. Say it

- The athlete's own words lead where you have them: a title they wrote, a note on a workout.
  Quote them exactly and add nothing to them.
- A card is made to be shown to others: what a note of the memory says about their body or life
  goes on none.
- Say a figure and what it is set against, and leave the cheering to the athlete. No grade and
  no medal words. A year with less in it than the one before is said as plainly as one with more.
- A best effort is the best that was recorded in a stretch of minutes, inside any training. It
  is not a race result and not a personal record: call it "your fastest 20 minutes of the year".
- A highlight is named by its figures: its distance and, where it matches one, the distance its
  sport is raced over. It is called a race, with the name they gave it, only where the schedule
  or the athlete's own words call it one; from the figures alone, "a race" is a guess.
- A comparison picture is a picture. Give the real distance of the thing compared with, and say
  how far off it is.
- Leave out what a card would have to guess at: why a month was thin, what a title about
  something other than training means, how the athlete felt.
- Other sports get their own card when they hold more than a tenth of the hours; under that, a
  line on the time card.

## 5. Make it

When you can make a page the athlete opens (an artifact, a canvas, an HTML file): one page, one
card a screen, moved through with a swipe, the arrow keys and two buttons, with a row of marks
that shows which card is open. Bars are drawn from the counted figures, on one scale a chart. It
reads on a phone. Every card is complete without motion.

The page is long, longer than one answer can write: an answer that holds all of it is cut off and
leaves no page. Make it in parts. First the frame: the style, the cover with its land, an empty
place for the cards, and the script at the end. Then the cards, two or three at a time, each part
added to the page with an edit, until the last card is in.

The page wears the schedule's own look, so it reads as a page of the athlete's training log, and
the schedule's figure is on it:

- A white page and flat blocks of one colour. Page #FFFFFF, a pale ground #F3F6EC, ink
  #163B22, quiet text #4F6A56, hairlines #E3E9DA. Green #6DB33F is the colour of
  the story.
- One family for everything, Archivo: figures and headings very heavy and set tight, in
  sentence case and never in capitals; labels and running text regular. Without that family, the
  heaviest plain sans the page has.
- For rhythm, cards change ground, and each card takes all three of its colours from one line:
  - the cover: ground #6DB33F, shape #FBF0A6, text #163B22;
  - the longest day: ground #BFE3F2, shape #163B22, text #163B22;
  - a race or a highlight: ground #FFC93C, shape #163B22, text #163B22;
  - the best efforts: ground #FF7350, shape #FFFFFF, text #163B22;
  - the year against the year before: ground #9FD356, shape #163B22, text #163B22;
  - a card of another sport: a ride ground #35B8A8, shape #FBF0A6, text #163B22; a swim ground #1F5F9E, shape #FBF0A6, text #FFFFFF; strength ground #163B22, shape #9FD356, text #FFFFFF;
  - the other cards: ground white or pale, shape #4C8F27, text ink;
  - the last card, the one night card: ground #0F1E14, shape #9FD356, text #EEF3E6.

  Quiet text stands only on white and pale cards. A colour says what a card is about, never how
  well it went.
- The figure comes from the file figure.md beside this skill: one shape with a round stone, an
  outline for each pose and the card each is for. On the cards named there he stands large, on
  the ground line of the card; in the corner of every card he is small, in the logo pose, beside
  the name. Draw him only from those outlines. He says nothing: no line is his, and he never
  stands beside a figure as a cheer. He is the same on a thin year as on a full one.
- The cover is the first screen of the schedule's home page: the sun, the rolling hills and the
  dark ground of "The cover's land" in figure.md, and he runs on that ground. He leaves a row of
  small dots behind him, in his shape colour, as if from the landings of a run. They are drawing:
  no number is read from them.
- Motion is a bonus, and it is the home page's. He runs in on the cover and runs on in his place;
  each time a card opens he hops to it from the card before, leaves a dot where he lands that
  fades, and takes the new card's colours on the way. There he moves in his pose: on the cards of
  figure.md in that pose, on the others in the logo in the corner. The file figure-motion.js
  beside this skill does all of it: put it whole into one script at the end of the page, call
  figureMotion() once, and show(card) with the cover first and then with each card as it opens,
  once it is on the screen.
  Write no motion of your own for him, and change nothing in that file. With reduced motion
  nothing moves.
- Bars are ink, and the one bar a card is about is #3B7A22. A second series, such as the year
  before, is #A9D583. No other hue, no gradient, no shadow, and no picture that is not the figure
  or drawn from the figures.
- Corners are generously round, and round all the way for a button.

The story is the athlete's, and the schedule tells it. The schedule's name is the name of the
connector these tools belong to, as your list of connectors shows it; write it exactly so.

- Each card carries that name, small and heavy, in a top corner, beside the figure in the logo
  pose.
- The last card ends with a credit under a hairline: the name, then "Made with Wrapped, one of
  the free and open skills of" and the name, "for your own assistant." Add the address of the
  skills only when you know it for certain, from where this skill was installed; never guess one.
- No card names another app, a watch maker or a source of the trainings, and none uses another
  app's own words for its counts. What came from where goes in your reply.

When the athlete wants to send the story to someone, make each card an image as well where you
can, in the shape of a phone screen, without the buttons and with the motion stopped (stop()): a chat app shows those at once, and
a link to a private page opens for nobody else.

When you cannot, write the cards as short blocks of text, in the same order, with a line between
them.

Then say in two lines what the page rests on: how many trainings, from when to when, and which
figures came from which source. Name the highlights that are not races in the schedule, and the
signs each rests on, so the athlete can say which were races. Offer one thing only: the same for
another stretch.

Every figure comes from a tool's answer or is counted here from such figures. Fill in none.

Asked what you know or remember about them, call show_notes, which draws the memory map; do not
list the notes in text first.

If a tool answers that the schedule is not available, say so in one line and stop.
