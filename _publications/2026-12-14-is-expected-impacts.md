---
title: "On-the-fly strategy synthesis for expected impacts"
collection: publications
permalink: /publication/2026-is-expected-impacts
excerpt: >-
  We study the problem of synthesising, on the fly, a strategy for a BPMN+CPI process that
  minimises or maximises a vector of expected impacts under hard constraints. The process is
  modelled as a Markov decision process; the algorithm maintains a Pareto frontier of certified
  non-dominated points and expands a search tree branch-and-bound style, pruning histories whose
  expected cost cannot improve the frontier. The search runs in parallel across multiple workers
  that share a single overflow stack and steal the oldest subtree from a predecessor in a ring
  topology, so the shared data structure is touched only when the local queue runs dry. We
  compare the tool against Storm on a benchmark of 54 000 instances.
date: 2026-12-14
venue: 'Information Systems, vol. 145, art. 102843'
paperurl: 'https://doi.org/10.1016/j.is.2026.102843'
citation: 'Chini, E., Amadori, D., Sala, P. (2027). &quot;On-the-fly strategy synthesis for expected impacts.&quot; <i>Information Systems</i>, vol. 145, 102843. https://doi.org/10.1016/j.is.2026.102843'
---
Published online December 2026 in *Information Systems* (Elsevier), vol. 145, art. 102843
(print April 2027). DOI: [10.1016/j.is.2026.102843](https://doi.org/10.1016/j.is.2026.102843)

A BPMN+CPI process combines tasks with durations and impact vectors, exclusive gateways
(choices or nature nodes) and parallel gateways into a block-structured workflow. The synthesis
problem asks for a strategy — a function from histories to choices — that keeps the expected
total impact within a Pareto-optimal trade-off. The algorithm builds a search tree on the fly,
maintains a frontier of certified non-dominated points, and prunes every history whose expected
cost cannot improve the frontier using a window of accepting and rejecting sums.

The parallel version distributes the search across workers in a ring: each worker owns a private
deque and feeds a shared overflow stack only when it is empty, then steals the oldest entry from
its predecessor. The shared state is touched at most once per local-queue exhaustion, so the
critical section is not on the expansion hot path.

The code is available as part of [PACO](https://github.com/danielamadori/paco).

Recommended citation: Chini, E., Amadori, D., Sala, P. (2027). "On-the-fly strategy synthesis for expected impacts." <i>Information Systems</i>, vol. 145, 102843. https://doi.org/10.1016/j.is.2026.102843
