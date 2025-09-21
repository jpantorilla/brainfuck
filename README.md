brainfuck
========

Brainfuck interpreter written in Typescript.


Examples
----
```
++>+++++[<+>-]++++++++[<++++++>-]<.
```
```bash
$ deno run examples/seven.ts

================== TOKENS ==================
0 	 { kind: "data", change: 2 }
1 	 { kind: "move", direction: 1 }
2 	 { kind: "data", change: 5 }
3 	 { kind: "jmp_fwd", index: 8 }
4 	 { kind: "move", direction: -1 }
5 	 { kind: "data", change: 1 }
6 	 { kind: "move", direction: 1 }
7 	 { kind: "data", change: -1 }
8 	 { kind: "jmp_bck", index: 3 }
9 	 { kind: "data", change: 8 }
10 	 { kind: "jmp_fwd", index: 15 }
11 	 { kind: "move", direction: -1 }
12 	 { kind: "data", change: 6 }
13 	 { kind: "move", direction: 1 }
14 	 { kind: "data", change: -1 }
15 	 { kind: "jmp_bck", index: 10 }
16 	 { kind: "move", direction: -1 }
17 	 { kind: "io" }
============================================

7
```