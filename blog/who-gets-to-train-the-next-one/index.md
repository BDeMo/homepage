---
layout: single
title: "Who Gets to Train the Next One?"
permalink: /blog/who-gets-to-train-the-next-one/
date: 2026-12-21
essay: true
essay_number: 2
excerpt: "The more I watched the agents in OpenAI’s Voyager demos, the more I wanted to work on the models behind them."
---

I keep thinking about a raindrop in [OpenAI’s Voyager tour](https://openai.com/index/voyager/#visual-tour).

There’s a rally car tearing down a wet forest road in a scene one of the models built in Blender. When you hear a drop hit the windshield, you can see that very same drop on the glass until the wiper sweeps it away.

I wrote about taste in AI-generated video in [my last post](https://bdemo.github.io/homepage/blog/what-is-knowledge-worth/). I’d love to know whose idea it was to make the rain sound that way.

Then there’s GPT-Ada, the first model available through Voyager. In one demo, it’s guiding a robot as it lifts a vase out of a 3D printer. The vase tilts a little. The robot raises its free hand to get a better look from the side.

There’s a camera on its wrist.

This thing is absurdly good.

Then I got to the JavaScript engine. According to OpenAI, a Codex engineer laid out the initial design, picked the tests, and had a working prototype two days later with the help of roughly seventy GPT-Ada agents running in parallel.

I went back and read the part about why they needed a new JavaScript engine in the first place.

For every JavaScript program actively running in OpenAI’s tool-calling setup, about a hundred are sitting around waiting for something. The team wanted to be able to pause a program at any point, save its state, and pick up where it left off. Their existing engine couldn’t do that.

Imagine sitting down with the engineer who maintains that system to design a coding agent for them. They can tell you where the memory goes, which programs you have to be able to resume, and what might quietly break when you do. They know what to test. Give them a model this capable and they can start building the agent themselves.

Now take that same model to a chip designer. Almost everything you just learned about what makes a good solution, or even a good test, changes.

That’s why, much as I enjoyed watching those agents work, I’m inclined to stay out of the race to build one. As models improve, I’d expect the advantage to shift toward people who know their field inside out.

There’s a question about those seventy agents I’d happily spend the next few years on, though.

Suppose one of them runs a series of experiments. Something odd happens in experiment 973 that makes a throwaway observation from experiment 14 suddenly very interesting.

I could give the agent a search tool and a log of every run. What I’d love to know is how to train the model to think of looking in the first place. What would a good training example look like? And how little information would the model need to keep in memory to recognize when it’s worth looking back?

That’s what draws me to research on foundation models. If a model learned when to look back while debugging a JavaScript engine, would it carry that habit over to chip design? I’d be especially pleased if it turned out to be useful in a field I’d never even thought of.

The part I’m less sure about is how many places will still be training these models a few years from now.

There’s a Chinese expression that comes to mind, [养蛊](https://ctext.org/dictionary.pl?char=%E8%A0%B1&if=gb) (*yǎng gǔ*). In one telling, you put a bunch of venomous creatures in a jar, close the lid, and wait to see which one survives.

In my head, the companies training frontier models are all in that jar.

I suspect only a handful will come out. Even in those companies, I’d expect a fairly small group of researchers to decide what goes into the next big training run. Some of the most consequential research jobs in AI may also be among the scarcest.

![A researcher with a résumé joins a winding line for a single orange chair in a miniature AI lab inside a glass jar.](one-chair.png)

I can easily imagine thousands of teams building agents on top of the same model.

How many people will get to train the next one?
