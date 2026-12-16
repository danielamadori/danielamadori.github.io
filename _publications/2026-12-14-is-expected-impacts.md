---
title: "On-the-fly strategy synthesis for expected impacts"
authors: 'Chini, E., Amadori, D., Sala, P.'
collection: publications
permalink: /publication/2026-is-expected-impacts
excerpt: >-
  Business processes with choices, probabilities and multi-dimensional impacts pose a question the
  process owner must answer before the first instance runs: is there a strategy that keeps the
  expected impact, in every component at once, under a threshold fixed in advance? We answer it
  for BPMN+CPI, whose tasks carry a duration and an impact vector and whose exclusive gateways
  come in two kinds, a choice, decided by the process owner, and a nature node, drawn with a
  probability. The semantics of a process is given directly as a Markov decision process with
  multi-valued costs. One recursion on the process tree computes residual upper and lower bounds
  that enclose the expected value of every strategy, and an on-the-fly search accepts early by the
  upper bound, rejects early by the lower one, and returns a partial strategy every completion of
  which meets the threshold.
date: 2026-12-14
venue: 'Information Systems, vol. 145, art. 102843'
paperurl: 'https://doi.org/10.1016/j.is.2026.102843'
doi: '10.1016/j.is.2026.102843'
citation: 'Chini, E., Amadori, D., Sala, P. (2027). &quot;On-the-fly strategy synthesis for expected impacts.&quot; <i>Information Systems</i>, vol. 145, 102843. https://doi.org/10.1016/j.is.2026.102843'
---
Published online in December 2026 in *Information Systems* (Elsevier), vol. 145, art. 102843,
with the April 2027 print issue. DOI:
[10.1016/j.is.2026.102843](https://doi.org/10.1016/j.is.2026.102843)

The paper grows out of the master's thesis *Explaining Strategies for Expected Impacts*, whose
tool part appeared as PACO at Petri Nets 2026.

A BPMN+CPI process carries a duration and an impact vector on each task, and its exclusive
gateways are of two kinds: a choice, which the process owner decides, and a nature node, which is
drawn with a probability. The question is whether a strategy exists that keeps the expected
impact under a threshold in every component at once. The semantics is given directly as a Markov
decision process with multi-valued costs, and a single recursion on the process tree yields
residual upper and lower bounds that enclose the expected value of every strategy. The search
accepts early by the upper bound and rejects early by the lower one, and what it returns is a
partial strategy, every completion of which meets the threshold.

On 26 988 benchmark instances the search agrees with the model checker Storm on every question
both answer, and on the 9 695 instances Storm completed it is close to three orders of magnitude
faster. The ablation study separates the two bounds: the lower one buys the time, the upper one
buys the answer, a partial strategy about a third smaller.

The library, the benchmark generator, the recorded answers and the scripts that regenerate every
number and figure are public at
[strategy-determination-bpmn-cpi](https://github.com/PietroSala/strategy-determination-bpmn-cpi).

Recommended citation: Chini, E., Amadori, D., Sala, P. (2027). "On-the-fly strategy synthesis for expected impacts." <i>Information Systems</i>, vol. 145, 102843. https://doi.org/10.1016/j.is.2026.102843
