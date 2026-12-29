// Type is team, boolean or gameResult (0 = loss, 1 = draw, 2 = win)
//
// All 9 game-type combinations found in the ROM, now identified (the two
// old "????" entries are "0002" and "0400" below). Field names in each
// entry below are short on purpose -- hover/see the per-entry comment above
// each block for the full explanation, or read FINDINGS.md /home/lucas/dev/ISSPasswordLogic.
/**
 Checklist (type = decoded header word $1648/$1649)

  #$0004 and #$0200 - Size 12 chars
  International elimination phase - game 2

  #$0004 - Size 15 chars
  International elimination phase - game 3

  #$0004 and #$0008 - Size 39 chars
  International cup phase

  #$1000 - Size 27 chars
  Scenarios

  #$0020 - Size 50 chars
  World series

  #$0020 and #$0080 - Size 11 chars
  (sub-variant of World Series, menu not identified)

  #$0020 and #$0100 - Size 8 chars
  (sub-variant of World Series, menu not identified)

  #$0002 - Size 20 chars
  (menu not identified -- see the Code Injection Probe entry at the bottom)

  #$0400 - Size 24 chars
  (menu not identified)
 */
const passwordMap = [
    /**
    International Elimination Phase game 2
    B~NCD GC5K* K1
    08 04
    08 02
    04 01
    07 01
    03 02
    06 1e
    06 20
    06 1f
    02 02
        */
    {
        passwordFor: "International Elimination Phase game 2",
        values: [
            { bits: 8, default: 0x04, type: "", description: "Game type (low)" },
            { bits: 8, default: 0x02, type: "", description: "Game type (high)" },
            { bits: 4, default: 0x01, type: "", description: "Phase index" },
            { bits: 7, default: 0x01, type: "", description: "Round counter" },
            { bits: 3, default: 0x02, type: "difficulty", description: "Difficulty" },
            { bits: 6, default: 0x1e, type: "team", description: "Player team" },
            { bits: 6, default: 0x20, type: "team", description: "Second team on group" },
            { bits: 6, default: 0x1f, type: "team", description: "Third team on group" },
            { bits: 2, default: 0x02, type: "gameResult", description: "Last game result" }
        ]
    },
    /**
    International Elimination Phase game 3
    B~jCB LBG(diamonds)j =DLBB
    08 05
    08 00
    04 02
    07 00
    03 02
    03 04
    06 1e
    06 0d
    06 16
    06 01
    06 44
    02 00
    02 00
    02 00
    02 00
    */
    {
        passwordFor: "International Elimination Phase game 3",
        values: [
            { bits: 8, default: 0x05, type: "", description: "Game type (low)" },
            { bits: 8, default: 0x00, type: "", description: "Game type (high)" },
            { bits: 4, default: 0x02, type: "", description: "Phase index" },
            { bits: 7, default: 0x00, type: "", description: "Round counter" },
            { bits: 3, default: 0x02, type: "difficulty", description: "Difficulty" },
            { bits: 3, default: 0x04, type: "", description: "Unknown" },
            { bits: 6, default: 0x1e, type: "team", description: "Player team" },
            { bits: 6, default: 0x0d, type: "team", description: "Second team on group" },
            { bits: 6, default: 0x16, type: "team", description: "Third team on group" },
            { bits: 6, default: 0x01, type: "", description: "Unknown" },
            { bits: 6, default: 0x44, type: "", description: "Unknown" },
            { bits: 2, default: 0x00, type: "gameResult", description: "Player last Game result" },
            { bits: 2, default: 0x00, type: "gameResult", description: "Team 1 last Game result" },
            { bits: 2, default: 0x00, type: "gameResult", description: "Team 2 last Game result" },
            { bits: 2, default: 0x00, type: "gameResult", description: "Team 3 last Game result" }
        ]
    },
    /**
    International Preliminary Phase game 1
    B*PCB QCG(diamonds)j =DB-B
    08 04
    08 00
    04 03
    07 01
    03 02
    03 04
    06 1e
    06 0d
    06 16
    06 01
    06 40
    02 02
    02 02
    02 00
    02 00
    */
    {
        passwordFor: "International Preliminary Phase game 1",
        values: [
            { bits: 8, default: 0x04, type: "", description: "Game type (low)" },
            { bits: 8, default: 0x00, type: "", description: "Game type (high)" },
            { bits: 4, default: 0x03, type: "", description: "Phase index" },
            { bits: 7, default: 0x01, type: "", description: "Round counter" },
            { bits: 3, default: 0x02, type: "difficulty", description: "Difficulty" },
            { bits: 3, default: 0x04, type: "", description: "Unknown" },
            { bits: 6, default: 0x1e, type: "team", description: "Player team" },
            { bits: 6, default: 0x0d, type: "team", description: "Second team on group" },
            { bits: 6, default: 0x16, type: "team", description: "Third team on group" },
            { bits: 6, default: 0x01, type: "", description: "Unknown" },
            { bits: 6, default: 0x40, type: "", description: "Unknown" },
            { bits: 2, default: 0x02, type: "", description: "Unknown" },
            { bits: 2, default: 0x02, type: "", description: "Unknown" },
            { bits: 2, default: 0x00, type: "", description: "Unknown" },
            { bits: 2, default: 0x00, type: "", description: "Unknown" }
        ]
    },
    /**
    International Preliminary Phase game 2
    B(spades)JCB VDG(diamonds)j =DB-N
    08 04
    08 00
    04 04
    07 02
    03 02
    03 04
    06 1e
    06 0d
    06 16
    06 01
    06 40
    02 02
    02 02
    02 02
    02 02
    */
    {
        passwordFor: "International Preliminary Phase game 2",
        values: [
            { bits: 8, default: 0x04, type: "", description: "Game type (low)" },
            { bits: 8, default: 0x00, type: "", description: "Game type (high)" },
            { bits: 4, default: 0x04, type: "", description: "Phase index" },
            { bits: 7, default: 0x02, type: "", description: "Round counter" },
            { bits: 3, default: 0x02, type: "difficulty", description: "Difficulty" },
            { bits: 3, default: 0x04, type: "", description: "Unknown" },
            { bits: 6, default: 0x1e, type: "team", description: "Player team" },
            { bits: 6, default: 0x0d, type: "team", description: "Second team on group" },
            { bits: 6, default: 0x16, type: "team", description: "Third team on group" },
            { bits: 6, default: 0x01, type: "", description: "Unknown" },
            { bits: 6, default: 0x40, type: "", description: "Unknown" },
            { bits: 2, default: 0x02, type: "", description: "Unknown" },
            { bits: 2, default: 0x02, type: "", description: "Unknown" },
            { bits: 2, default: 0x02, type: "", description: "Unknown" },
            { bits: 2, default: 0x02, type: "", description: "Unknown" }
        ]
    },
    /**
    International cup Phase game 1
    BLWFB bF5(arrowup)~ ?*DVL $7F!4
    5B3f" (heart)(heart)(heart)(heart)(heart) (heart)(heart)(heart)(heart)(heart) (heart)(heart)(heart)T
    08 0d
    08 40
    04 05
    07 03
    03 02
    06 1e
    06 03
    06 13
    06 23
    06 0b
    06 00
    06 21
    06 04
    06 1b
    06 0e
    06 14
    06 0f
    06 12
    06 02
    06 08
    06 1e
    06 0d
    06 7f
    06 7f
    06 7f
    06 7f
    06 7f
    06 7f
    06 7f
    06 7f
    06 7f
    06 7f
    06 7f
    06 7f
    06 7f
    06 7f
    */
    {
        passwordFor: "International cup Phase game 1",
        values: [
            { bits: 8, default: 0x0d, type: "", description: "Game type (low)" },
            { bits: 8, default: 0x40, type: "", description: "Game type (high)" },
            { bits: 4, default: 0x05, type: "", description: "Phase index" },
            { bits: 7, default: 0x03, type: "", description: "Round counter" },
            { bits: 3, default: 0x02, type: "difficulty", description: "Difficulty" },
            { bits: 6, default: 0x1e, type: "team", description: "Player team" },
            { bits: 6, default: 0x03, type: "team", description: "Roster slot 1" },
            { bits: 6, default: 0x13, type: "team", description: "Roster slot 2" },
            { bits: 6, default: 0x23, type: "team", description: "Roster slot 3" },
            { bits: 6, default: 0x0b, type: "team", description: "Roster slot 4" },
            { bits: 6, default: 0x00, type: "team", description: "Roster slot 5" },
            { bits: 6, default: 0x21, type: "team", description: "Roster slot 6" },
            { bits: 6, default: 0x04, type: "team", description: "Roster slot 7" },
            { bits: 6, default: 0x1b, type: "team", description: "Roster slot 8" },
            { bits: 6, default: 0x0e, type: "team", description: "Roster slot 9" },
            { bits: 6, default: 0x14, type: "team", description: "Roster slot 10" },
            { bits: 6, default: 0x0f, type: "team", description: "Roster slot 11" },
            { bits: 6, default: 0x12, type: "team", description: "Roster slot 12" },
            { bits: 6, default: 0x02, type: "team", description: "Roster slot 13" },
            { bits: 6, default: 0x08, type: "team", description: "Roster slot 14" },
            { bits: 6, default: 0x1e, type: "team", description: "Roster slot 15" },
            { bits: 6, default: 0x0d, type: "team", description: "Roster slot 16" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 17" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 18" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 19" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 20" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 21" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 22" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 23" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 24" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 25" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 26" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 27" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 28" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 29" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 30" }
        ]
    },
    /**
    International cup Quarterfinals
    BQJFB hD5(arrowup)~ (heart)*(heart)0* (heart)(arrow down)T!"
    >~(heart)0" ?DB24 G3(arrow up)(heart)(heart) (heart)(heart)(heart)T
    08 0c
    08 40
    04 06
    07 02
    03 02
    06 1e
    06 03
    06 7f
    06 23
    06 7f
    06 7f
    06 21
    06 7f
    06 1b
    06 7f
    06 14
    06 0f
    06 7f
    06 02
    06 7f
    06 7f
    06 0d
    06 13
    06 0b
    06 00
    06 04
    06 0e
    06 12
    06 08
    06 1e
    06 7f
    06 7f
    06 7f
    06 7f
    06 7f
    06 7f   
    */
    {
        passwordFor: "International cup Quarterfinals",
        values: [
            { bits: 8, default: 0x0c, type: "", description: "Game type (low)" },
            { bits: 8, default: 0x40, type: "", description: "Game type (high)" },
            { bits: 4, default: 0x06, type: "", description: "Phase index" },
            { bits: 7, default: 0x02, type: "", description: "Round counter" },
            { bits: 3, default: 0x02, type: "difficulty", description: "Difficulty" },
            { bits: 6, default: 0x1e, type: "team", description: "Player team" },
            { bits: 6, default: 0x03, type: "team", description: "Roster slot 1" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 2" },
            { bits: 6, default: 0x23, type: "team", description: "Roster slot 3" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 4" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 5" },
            { bits: 6, default: 0x21, type: "team", description: "Roster slot 6" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 7" },
            { bits: 6, default: 0x1b, type: "team", description: "Roster slot 8" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 9" },
            { bits: 6, default: 0x14, type: "team", description: "Roster slot 10" },
            { bits: 6, default: 0x0f, type: "team", description: "Roster slot 11" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 12" },
            { bits: 6, default: 0x02, type: "team", description: "Roster slot 13" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 14" },
            { bits: 6, default: 0x0d, type: "team", description: "Roster slot 15" },
            { bits: 6, default: 0x13, type: "team", description: "Roster slot 16" },
            { bits: 6, default: 0x0b, type: "team", description: "Roster slot 17" },
            { bits: 6, default: 0x00, type: "team", description: "Roster slot 18" },
            { bits: 6, default: 0x04, type: "team", description: "Roster slot 19" },
            { bits: 6, default: 0x0e, type: "team", description: "Roster slot 20" },
            { bits: 6, default: 0x12, type: "team", description: "Roster slot 21" },
            { bits: 6, default: 0x08, type: "team", description: "Roster slot 22" },
            { bits: 6, default: 0x1e, type: "team", description: "Roster slot 23" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 24" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 25" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 26" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 27" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 28" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 29" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 30" }
        ]
    },
    /**
    International cup Semifinals
    BLHFL rC5(arrowup)~ (heart)*(heart)0* (heart)(arrowdown)T!"
    >~(heart)0" ?T~>" T:(heart)D2 5(arrowup)(heart)T
    08 0c
    08 48
    04 07
    07 01
    03 02
    06 1e
    06 03
    06 7f
    06 23
    06 7f
    06 7f
    06 21
    06 7f
    06 1b
    06 7f
    06 14
    06 0f
    06 7f
    06 02
    06 7f
    06 7f
    06 0d
    06 13
    06 7f
    06 00
    06 7f
    06 0e
    06 7f
    06 08
    06 7f
    06 0b
    06 04
    06 12
    06 1e
    06 7f
    06 7f
    */ 
    {
        passwordFor: "International cup Semifinals",
        values: [
            { bits: 8, default: 0x0c, type: "", description: "Game type (low)" },
            { bits: 8, default: 0x48, type: "", description: "Game type (high)" },
            { bits: 4, default: 0x07, type: "", description: "Phase index" },
            { bits: 7, default: 0x01, type: "", description: "Round counter" },
            { bits: 3, default: 0x02, type: "difficulty", description: "Difficulty" },
            { bits: 6, default: 0x1e, type: "team", description: "Player team" },
            { bits: 6, default: 0x03, type: "team", description: "Roster slot 1" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 2" },
            { bits: 6, default: 0x23, type: "team", description: "Roster slot 3" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 4" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 5" },
            { bits: 6, default: 0x21, type: "team", description: "Roster slot 6" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 7" },
            { bits: 6, default: 0x1b, type: "team", description: "Roster slot 8" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 9" },
            { bits: 6, default: 0x14, type: "team", description: "Roster slot 10" },
            { bits: 6, default: 0x0f, type: "team", description: "Roster slot 11" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 12" },
            { bits: 6, default: 0x02, type: "team", description: "Roster slot 13" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 14" },
            { bits: 6, default: 0x0d, type: "team", description: "Roster slot 15" },
            { bits: 6, default: 0x13, type: "team", description: "Roster slot 16" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 17" },
            { bits: 6, default: 0x00, type: "team", description: "Roster slot 18" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 19" },
            { bits: 6, default: 0x0e, type: "team", description: "Roster slot 20" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 21" },
            { bits: 6, default: 0x08, type: "team", description: "Roster slot 22" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 23" },
            { bits: 6, default: 0x0b, type: "team", description: "Roster slot 24" },
            { bits: 6, default: 0x04, type: "team", description: "Roster slot 25" },
            { bits: 6, default: 0x12, type: "team", description: "Roster slot 26" },
            { bits: 6, default: 0x1e, type: "team", description: "Roster slot 27" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 28" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 29" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 30" }
        ]
    },
    /**
    International cup Final
    B(spades)BKB 2B5(arrowup)~ (heart)*(heart)0* (heart)(downarrow)T!"
    >~(heart)0" ?T~>" T:(heart)T2 ?(heart)3K
    08 1c
    08 40
    04 08
    07 00
    03 02
    06 1e
    06 03
    06 7f
    06 23
    06 7f
    06 7f
    06 21
    06 7f
    06 1b
    06 7f
    06 14
    06 0f
    06 7f
    06 02
    06 7f
    06 7f
    06 0d
    06 13
    06 7f
    06 00
    06 7f
    06 0e
    06 7f
    06 08
    06 7f
    06 7f
    06 04
    06 12
    06 7f
    06 0b
    06 1e
    */
    {
        passwordFor: "International cup Final",
        values: [
            { bits: 8, default: 0x1c, type: "", description: "Game type (low)" },
            { bits: 8, default: 0x40, type: "", description: "Game type (high)" },
            { bits: 4, default: 0x08, type: "", description: "Phase index" },
            { bits: 7, default: 0x00, type: "", description: "Round counter" },
            { bits: 3, default: 0x02, type: "difficulty", description: "Difficulty" },
            { bits: 6, default: 0x1e, type: "team", description: "Player team" },
            { bits: 6, default: 0x03, type: "team", description: "Roster slot 1" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 2" },
            { bits: 6, default: 0x23, type: "team", description: "Roster slot 3" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 4" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 5" },
            { bits: 6, default: 0x21, type: "team", description: "Roster slot 6" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 7" },
            { bits: 6, default: 0x1b, type: "team", description: "Roster slot 8" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 9" },
            { bits: 6, default: 0x14, type: "team", description: "Roster slot 10" },
            { bits: 6, default: 0x0f, type: "team", description: "Roster slot 11" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 12" },
            { bits: 6, default: 0x02, type: "team", description: "Roster slot 13" },   
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 14" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 15" },
            { bits: 6, default: 0x0d, type: "team", description: "Roster slot 16" },
            { bits: 6, default: 0x13, type: "team", description: "Roster slot 17" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 18" },
            { bits: 6, default: 0x00, type: "team", description: "Roster slot 19" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 20" },
            { bits: 6, default: 0x0e, type: "team", description: "Roster slot 21" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 22" },
            { bits: 6, default: 0x08, type: "team", description: "Roster slot 23" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 24" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 25" },
            { bits: 6, default: 0x04, type: "team", description: "Roster slot 26" },
            { bits: 6, default: 0x12, type: "team", description: "Roster slot 27" },
            { bits: 6, default: 0x7f, type: "team", description: "Roster slot 28" },
            { bits: 6, default: 0x0b, type: "team", description: "Other finalist team" },
            { bits: 6, default :0x1e, type: "team", description: "Player team" }
        ]
    },
    /*
    Scenarios
    BZMBV GB1CB BBBBB BBBBB
    BBBBF BB
    08 00
    08 10
    08 01
    08 80
    08 01
    08 00
    08 00
    08 00
    08 00
    08 00
    08 00
    08 00
    08 00
    08 00
    08 00
    08 00
    08 03
    08 00

    "Scenario N score" fields, traced this session: this 16-byte array (one byte
    per Scenario challenge; this captured example only has 15) is read by menu
    code at $8AA6F4-$8AA93E and $8ABA40-$8ABEC0. Two confirmed behaviours:
      - $8AA8C4 treats bit 0 of one slot as a one-shot "this challenge was
        completed" flag (set with `ORA #$0001`).
      - $8ABA40 sums 12 of these bytes whole (`AND #$00FF`, i.e. the full byte,
        not just that bit) into a total, then classifies that total against two
        thresholds (0x28 and 0x47) into a 3-tier result stored at $19C2 -- almost
        certainly the "clear rank" shown after finishing the scenarios (e.g. a
        medal or letter grade).
    So each byte is best described as that scenario's score/progress value,
    with its low bit doubling as a "completed" flag. I did not trace which of
    the 12-vs-16 slots feed the sum, or what the 3 resulting tiers look like on
    screen -- see FINDINGS.md.
    */
    {
        passwordFor: "Scenarios",
        values: [
            { bits: 8, default: 0x00, type: "", description: "Game type (low)" },
            { bits: 8, default: 0x10, type: "", description: "Game type (high)" },
            { bits: 8, default: 0x01, type: "", description: "Scenario 1 score" },
            { bits: 8, default: 0x80, type: "", description: "Scenario 2 score" },
            { bits: 8, default: 0x01, type: "", description: "Scenario 3 score" },
            { bits: 8, default: 0x00, type: "", description: "Scenario 4 score" },
            { bits: 8, default: 0x00, type: "", description: "Scenario 5 score" },
            { bits: 8, default: 0x00, type: "", description: "Scenario 6 score" },
            { bits: 8, default: 0x00, type: "", description: "Scenario 7 score" },
            { bits: 8, default: 0x00, type: "", description: "Scenario 8 score" },
            { bits: 8, default: 0x00, type: "", description: "Scenario 9 score" },
            { bits: 8, default: 0x00, type: "", description: "Scenario 10 score" },
            { bits: 8, default: 0x00, type: "", description: "Scenario 11 score" },
            { bits: 8, default: 0x00, type: "", description: "Scenario 12 score" },
            { bits: 8, default: 0x00, type: "", description: "Scenario 13 score" },
            { bits: 8, default: 0x03, type: "", description: "Scenario 14 score" },
            { bits: 8, default: 0x00, type: "", description: "Scenario 15 score" }
        ]
    },
    /*
    World series 6th game
    B-LLB GB$(pi)V FB1ML BQVZV
    VGBLG VLLGZ ZGQLL LQVLG
    QZQBQ ZGQBB
    08 20
    08 00
    04 01
    04 00
    04 04
    07 3c
    06 05
    03 02
    03 03
    07 00
    07 00
    03 03
    06 02
    06 02
    06 00
    06 03
    06 04
    06 05
    06 04
    06 04
    06 01
    06 00
    06 02
    06 01
    06 04
    06 02
    06 02
    06 01
    06 05
    06 05
    06 01
    06 03
    06 02
    06 02
    06 02
    06 03
    06 04
    06 02
    06 01
    06 03
    06 05
    06 03
    06 00
    06 03
    06 05
    06 01
    06 03
    06 00
    */
    {
        passwordFor: "World series",
        values: [
            { bits: 8, default: 0x20, type: "", description: "Game type (low)" },
            { bits: 8, default: 0x00, type: "", description: "Game type (high)" },
            { bits: 4, default: 0x01, type: "", description: "Sub-mode index" },
            { bits: 4, default: 0x00, type: "", description: "Step counter" },
            { bits: 4, default: 0x04, type: "", description: "Unknown" },
            { bits: 7, default: 0x3c, type: "", description: "Player 1 team (ID x2)" },
            { bits: 6, default: 0x05, type: "", description: "Game count" },
            { bits: 3, default: 0x02, type: "difficulty", description: "Difficulty" },
            { bits: 3, default: 0x03, type: "", description: "Unknown" },
            { bits: 7, default: 0x00, type: "", description: "Unknown" },
            { bits: 7, default: 0x00, type: "", description: "Unknown" },
            { bits: 3, default: 0x03, type: "", description: "Unknown" },
            { bits: 6, default: 0x02, type: "team", description: "Roster slot 1" },
            { bits: 6, default: 0x02, type: "team", description: "Roster slot 2" },
            { bits: 6, default: 0x00, type: "team", description: "Roster slot 3" },
            { bits: 6, default: 0x03, type: "team", description: "Roster slot 4" },
            { bits: 6, default: 0x04, type: "team", description: "Roster slot 5" },
            { bits: 6, default: 0x05, type: "team", description: "Roster slot 6" },
            { bits: 6, default: 0x04, type: "team", description: "Roster slot 7" },
            { bits: 6, default: 0x04, type: "team", description: "Roster slot 8" },
            { bits: 6, default: 0x01, type: "team", description: "Roster slot 9" },
            { bits: 6, default: 0x00, type: "team", description: "Roster slot 10" },
            { bits: 6, default: 0x02, type: "team", description: "Roster slot 11" },
            { bits: 6, default: 0x01, type: "team", description: "Roster slot 12" },
            { bits: 6, default: 0x04, type: "team", description: "Roster slot 13" },
            { bits: 6, default: 0x02, type: "team", description: "Roster slot 14" },
            { bits: 6, default: 0x02, type: "team", description: "Roster slot 15" },
            { bits: 6, default: 0x01, type: "team", description: "Roster slot 16" },
            { bits: 6, default: 0x05, type: "team", description: "Roster slot 17" },
            { bits: 6, default: 0x05, type: "team", description: "Roster slot 18" },
            { bits: 6, default: 0x01, type: "team", description: "Roster slot 19" },
            { bits: 6, default: 0x03, type: "team", description: "Roster slot 20" },
            { bits: 6, default: 0x02, type: "team", description: "Roster slot 21" },
            { bits: 6, default: 0x02, type: "team", description: "Roster slot 22" },
            { bits: 6, default: 0x02, type: "team", description: "Roster slot 23" },
            { bits: 6, default: 0x03, type: "team", description: "Roster slot 24" },
            { bits: 6, default: 0x04, type: "team", description: "Roster slot 25" },
            { bits: 6, default: 0x02, type: "team", description: "Roster slot 26" },
            { bits: 6, default: 0x01, type: "team", description: "Roster slot 27" },
            { bits: 6, default: 0x03, type: "team", description: "Roster slot 28" },
            { bits: 6, default: 0x05, type: "team", description: "Roster slot 29" },
            { bits: 6, default: 0x03, type: "team", description: "Roster slot 30" },
            { bits: 6, default: 0x00, type: "team", description: "Roster slot 31" },
            { bits: 6, default: 0x03, type: "team", description: "Roster slot 32" },
            { bits: 6, default: 0x05, type: "team", description: "Roster slot 33" },
            { bits: 6, default: 0x01, type: "team", description: "Roster slot 34" },
            { bits: 6, default: 0x03, type: "team", description: "Roster slot 35" },
            { bits: 6, default: 0x00, type: "team", description: "Roster slot 36" }
        ]
    },
    /*
    EXPERIMENTAL -- Code Injection Probe ($0002 game type)
    ========================================================
    Confirmed by static ROM disassembly, NOT yet confirmed live in an emulator.
    Full writeup: /home/lucas/dev/ISSPasswordLogic/FINDINGS.md (section "Code
    injection finding") and HANDOFF.md in the same folder.

    THE BUG, IN PLAIN TERMS:
    One password field ("Step index (unsafe)" below, RAM address $1644) tells
    the game which of 6 known steps of a particular menu/mode to run. The game
    picks that step by reading a 2-byte address out of a small table in the
    ROM and jumping there -- but it never checks that the number is actually
    0-5. If you set it to 11 (as this probe does), the game reads 2 bytes that
    aren't part of that table at all -- they're the next 2 bytes of actual
    game code sitting right after it in the ROM -- and jumps to THAT address
    instead. Those 2 bytes happen to equal $1648, which is the RAM address
    the game just copied this password's own "Game type (low)"/"Game type
    (high)" header bytes into. So: the CPU ends up running, as a program,
    the two header bytes YOU chose when you built this password.

    WHAT ACTUALLY HAPPENS IF IT FIRES (realistic expectation, not a trick):
    Those two bytes are decoded as 65816 machine code one instruction at a
    time. This probe's defaults decode as a single harmless instruction
    (0x1A = "INC A", increment a CPU register, no visible effect) and then
    immediately fall through into whatever bytes happen to sit in memory
    right after -- which this probe does NOT control. In practice that is
    very likely to crash, freeze, or soft-reset the game, not display
    anything in particular. We have not run this live to see which. If it
    does nothing visible or crashes, that is itself the expected and
    informative result: it still proves the CPU went somewhere it was never
    supposed to go, driven entirely by text in a password. Turning this into
    a reliable, cosmetic "trick" (e.g. a visible message) would need someone
    to single-step it in an emulator and chain several real instructions
    together in the header bytes -- harder than it sounds, because after the
    2nd header byte, the following bytes are NOT part of the password at all.

    Changing "Step index (unsafe)" back to 0-5 makes this a perfectly normal,
    harmless password of this type. Changing "Game type (low)" changes which
    single instruction runs if the bug fires -- try 0x1A (INC A), 0x3A
    (DEC A), 0xE8 (INX), 0xC8 (INY), 0x8A (TXA), 0x98 (TYA) -- all are
    harmless, single-byte, no-operand opcodes that also satisfy this game
    type's own header requirement (bit 0x02 set, bits 0x04/0x20 clear).
    */
    {
        passwordFor: "EXPERIMENTAL: Code Injection Probe ($0002 type, see FINDINGS.md)",
        values: [
            { bits: 8, default: 0x1a, type: "", description: "Game type (low) -- also the opcode byte that runs if the bug fires" },
            { bits: 8, default: 0x00, type: "", description: "Game type (high) -- also the 2nd opcode byte if the bug fires" },
            { bits: 7, default: 0x00, type: "", description: "Round counter" },
            { bits: 4, default: 0x00, type: "", description: "Step counter" },
            { bits: 3, default: 0x00, type: "", description: "Round index" },
            { bits: 3, default: 0x00, type: "difficulty", description: "Difficulty" },
            { bits: 4, default: 0x0b, type: "", description: "Step index (unsafe) -- 0-5 is normal, 11 triggers the bug" },
            { bits: 6, default: 0x00, type: "team", description: "Roster slot 1" },
            { bits: 6, default: 0x00, type: "team", description: "Roster slot 2" },
            { bits: 6, default: 0x00, type: "team", description: "Roster slot 3" },
            { bits: 6, default: 0x00, type: "team", description: "Roster slot 4" },
            { bits: 6, default: 0x00, type: "team", description: "Roster slot 5" },
            { bits: 6, default: 0x00, type: "team", description: "Roster slot 6" },
            { bits: 2, default: 0x00, type: "gameResult", description: "Last game result slot" },
            { bits: 2, default: 0x00, type: "gameResult", description: "Last game result slot" },
            { bits: 2, default: 0x00, type: "gameResult", description: "Last game result slot" },
            { bits: 2, default: 0x00, type: "gameResult", description: "Last game result slot" },
            { bits: 2, default: 0x00, type: "gameResult", description: "Last game result slot" },
            { bits: 2, default: 0x00, type: "gameResult", description: "Last game result slot" },
            { bits: 2, default: 0x00, type: "gameResult", description: "Last game result slot" },
            { bits: 2, default: 0x00, type: "gameResult", description: "Last game result slot" },
            { bits: 2, default: 0x00, type: "gameResult", description: "Last game result slot" },
            { bits: 2, default: 0x00, type: "gameResult", description: "Last game result slot" },
            { bits: 2, default: 0x00, type: "gameResult", description: "Last game result slot" },
            { bits: 2, default: 0x00, type: "gameResult", description: "Last game result slot" }
        ]
    }
];
