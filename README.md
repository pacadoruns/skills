# Pacado skills

Skills for an AI assistant that works with [Pacado](https://pacado.run), the training schedule a
runner keeps with their assistant. A skill is a short text that tells the assistant how to do one
job carefully. Pacado holds the schedule and runs no model; your assistant does the thinking.

This repository holds 7 skills.

| Skill | What it does | Say | Get it |
|---|---|---|---|
| [First read](skills/first-read/SKILL.md) | Your assistant reads up to a year of your recorded trainings from Garmin or Strava, works out your zones and thresholds, your VO2max, finish time ranges and a load for every training, saves them, tells you where you stand, and keeps its first notes about you. | "Give me my first read." | [ZIP](https://pacado.run/en/help/skills/first-read/first-read.zip) · [page](https://pacado.run/en/help/skills/first-read) |
| [Plan](skills/plan/SKILL.md) | Your assistant reads your schedule and your own rules before it changes anything, writes workouts in the format your Garmin watch takes, keeps a reason with every change, asks before it replaces more than a week, and keeps what you tell it that holds from now on. | "Change my schedule." | [ZIP](https://pacado.run/en/help/skills/plan/plan.zip) · [page](https://pacado.run/en/help/skills/plan) |
| [Check in](skills/check-in/SKILL.md) | Your assistant brings in the trainings you recorded, sets them beside what was scheduled, reads a workout with repeats lap by lap, records each outcome as it was run, and keeps what you said that will matter again. | "Check in on my week." | [ZIP](https://pacado.run/en/help/skills/check-in/check-in.zip) · [page](https://pacado.run/en/help/skills/check-in) |
| [Analyze a training](skills/analyze/SKILL.md) | Your assistant finds out which workout a training really was, also when you swapped days, reads it lap by lap against that workout, your race goal and earlier trainings of its kind, and draws it. | "How did my training go yesterday?" | [ZIP](https://pacado.run/en/help/skills/analyze/analyze.zip) · [page](https://pacado.run/en/help/skills/analyze) |
| [Review](skills/review/SKILL.md) | Your assistant sets four-week blocks side by side, amounts, best efforts, load and the values it saved, and says what changed, what did not, and what the figures rest on. Then it tidies the notes it keeps about you and draws them as a map. | "How did the last weeks go?" | [ZIP](https://pacado.run/en/help/skills/review/review.zip) · [page](https://pacado.run/en/help/skills/review) |
| [Wrapped](skills/wrapped/SKILL.md) | Your assistant counts your year of recorded trainings, the distance, the time, the weeks, your weekdays and hours, the longest day, your races, the trainings that stand out as a race does, and your best efforts, and tells it as a story of cards, one figure a card. | "Show me my year in training." | [ZIP](https://pacado.run/en/help/skills/wrapped/wrapped.zip) · [page](https://pacado.run/en/help/skills/wrapped) |
| [Get started](skills/start/SKILL.md) | Your assistant shows in a card what is left of your setup on the website, asks everything once, then does the rest in one go: a first read, your first schedule and a weekly check-in that changes the coming week by your own rules. | "Set me up." | [ZIP](https://pacado.run/en/help/skills/start/start.zip) · [page](https://pacado.run/en/help/skills/start) |

New here? Get started holds the others as its steps and takes them in order. The plugin and the
command line below bring every skill at once.

## What is a first read?

A first read is where you stand, worked out by your assistant from at most the last year of your
own recorded trainings. The assistant finds the source you connected, brings the recorded
trainings into Pacado, reads them back in a compact form, and saves what it works out: your zones
and thresholds, your VO2max, for a runner a finish time range for 5 km, 10 km, half marathon and
marathon, a load for every recorded training, and a short athlete profile. Then it tells you what
it read and what it noticed, in plain words.

The skill is strict about evidence:

- Your assistant uses only what was recorded: time, distance, heart rate, speed, power, cadence
  and elevation.
- It never uses or copies Garmin's or Strava's own derived figures: their zones, VO2max, load,
  status or predictions.
- It never fills in a number it cannot see, and it gives every figure as a range.

More on [the skill's page](https://pacado.run/en/help/skills/first-read).

## What you need

- Pacado added to your assistant: [Connect Claude](https://pacado.run/en/help/start/connect-claude) or
  [Connect ChatGPT](https://pacado.run/en/help/start/connect-chatgpt).
- A source of recorded trainings your assistant can reach:
  [Garmin](https://pacado.run/en/help/garmin/runs-to-your-assistant) or
  [Strava](https://pacado.run/en/help/garmin/strava-to-your-assistant).
- The tick at **Store the heart rate my assistant records with a workout** on your account page.
  Saving estimates needs it.

## Install

You do not need a GitHub account for any of these.

### Claude, by a download

1. Download a skill's ZIP from the table above, for the first read
   [first-read.zip](https://pacado.run/en/help/skills/first-read/first-read.zip).
2. In Claude, open **Customize**, then **Skills**.
3. Choose **+**, then **Upload a skill**, and upload the ZIP.
4. Switch **Code execution and file creation** on under **Settings**, then **Capabilities**.
   Skills need it.

Then say the skill's sentence from the table, for the first read: "Give me my first read."

Use the link above, not the green **Code** button's "Download ZIP" on this page. That one packs
the whole repository, and Claude takes one skill per ZIP.

### Claude, as a plugin

Where your Claude shows plugins, add this repository as a marketplace by its address,
`pacadoruns/skills`, and install the plugin `pacado`. It brings the Pacado connector and
every skill here together. In Claude Code:

```
/plugin marketplace add pacadoruns/skills
/plugin install pacado@pacado-skills
```

### ChatGPT, or any other assistant

A skill is plain text. Open its SKILL.md, for the first read
[SKILL.md](https://pacado.run/en/help/skills/first-read/SKILL.md), and paste it into a Project's instructions, or wherever the
assistant keeps lasting instructions, or at the start of a chat.

### Without installing anything

Where your assistant can open links, paste this into a chat:

> Read https://pacado.run/en/help/skills/first-read/SKILL.md and follow it.

### From a command line

```
npx skills add pacadoruns/skills
```

## Questions

### How do I get Claude to read my Garmin runs?

Link your own Garmin key once at Pacado. With this skill, your assistant brings your recorded
trainings from Garmin, hands each file to Pacado unopened, and reads them back lap by lap. Pacado
never reads from Garmin. It does this itself where it has code execution that may reach the
internet: Claude on the web or the desktop app on a paid plan, with code execution on and two
websites allowed, Claude Code on a computer, or ChatGPT in a Work chat with network access.
Anywhere else, such as ChatGPT otherwise, Grok, Mistral, Claude's Free plan or another assistant,
it gives you one line to paste into Terminal or PowerShell on your own computer, which needs
Python 3 and does the same. With only a phone, do it later from a computer. The steps are on
[Bring your Garmin runs to your assistant](https://pacado.run/en/help/garmin/runs-to-your-assistant).

### Can an assistant work out my heart rate zones and VO2max from my own trainings?

Yes. That is what the first read does. The skill gives the assistant no formula: how it works out
thresholds, zones, loads, VO2max and predictions is its own working, from what was recorded.
Pacado stores the figures as given, with a note on how each was worked out.

### Does it work with Strava?

In Claude, through Strava's own connector, whose trainings your assistant carries to Pacado
where it can run a command. See
[Connect Strava to Claude](https://pacado.run/en/help/garmin/strava-to-your-assistant).

### Is Pacado a coach?

No. Pacado holds the schedule, shows it and sends workouts to Garmin. It runs no model and gives
no training advice. You and your assistant decide what goes in the schedule.

### Where is everything else?

On [pacado.run](https://pacado.run): [the help pages](https://pacado.run/en/help), and
[how to install a skill](https://pacado.run/en/help/skills/install-a-skill).

## About this repository

The files here are written from Pacado's own source each time a skill changes, so a change made
here by hand is overwritten. If something in a skill is wrong or unclear, open an issue.

If a skill here was useful to you, a star helps other runners find it.

## Licence

[MIT](LICENSE). What Pacado stores and why is in its [privacy notice](https://pacado.run/en/privacy). Claude, ChatGPT, Garmin and Strava are trademarks of their owners; Pacado is not
affiliated with them.
