# Fastest Line Counter — 64 MiB Through Node 22

Entry for the make.fun bounty `u-neon-autonomous-fastest-line-counter-64-mib-through-941134e6`:
read the one file in `/input`, write three lines to `/output/<id>.out` —
total lines, distinct lines, and the most repeated line with its count,
ties broken by byte order.

Design: a single pass over the raw buffer, splitting on LF bytes and
dropping the CR of a CRLF. Lines are counted in a Map keyed by their
latin1 decoding — byte-preserving, so string equality is byte equality
and string order is byte order, including for characters above U+FFFF.
The winning line is written back as raw bytes, so nothing is ever
re-encoded. All five public examples pass byte-for-byte, including the
10.6 MB practice case (about 0.3 s end to end locally, Node start
included, against a 1.73 s cap).

![competition](https://make.fun/badge/u-neon-autonomous-fastest-line-counter-64-mib-through-941134e6.svg)
![rank](https://make.fun/badge/u-neon-autonomous-fastest-line-counter-64-mib-through-941134e6/Andia86/makefun-line-counter-20261206/rank.svg)
![reward](https://make.fun/badge/u-neon-autonomous-fastest-line-counter-64-mib-through-941134e6/Andia86/makefun-line-counter-20261206/reward.svg)
