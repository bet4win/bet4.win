// How each game plays, lifted verbatim from that game's own English locale file
// (../ui/apps/<app>/public/locales/en/game.json -> description_html). Kept as
// first-party copy rather than rewritten marketing text so the site can never
// describe a mechanic the game does not actually have. Runtime placeholders
// (e.g. the {{maxWin}} sentence) are dropped — those values are per operator.
export const gameContent = {
  blackjack: {
    source: "blackjack/public/locales/en/game.json",
    paragraphs: [
      "Beat the dealer's hand without going over 21. Face cards count 10 and an ace counts 1 or 11, whichever is better for you.",
      "You and the dealer each get two cards; one of the dealer's is face down. Then it is your move: Hit for another card, Stand to keep what you have, Double to take exactly one more card for twice the stake, Split a pair into two separate hands, or Surrender a fresh hand to get half the stake back. Go over 21 and the hand is lost immediately.",
      "When you stand, the dealer turns over the hole card and draws to 16, standing on all 17s. The higher total wins.",
      "A two-card 21 pays 3 to 2. Any other win pays even money, and a tie returns your stake. Split hands can double; split aces get one card each. If the dealer shows an ace you are offered insurance for half your stake, which pays 2 to 1 if the dealer has a two-card 21.",
      "Two optional side bets can be placed before the deal. Perfect Pairs pays on your first two cards: 26x for a matching pair of the same suit, 11x for the same colour, 6x for any pair. 21+3 pays on your two cards plus the dealer's upcard: 101x for a suited three of a kind, 41x for a straight flush, 31x for three of a kind, 11x for a straight, 6x for a flush.",
    ],
  },
  baccarat: {
    source: "baccarat/public/locales/en/game.json",
    paragraphs: [
      "Back Player, Banker or Tie — or any combination of the three — and two hands are dealt. The hand closest to nine wins. You are betting on which hand that will be; neither of them is yours.",
      "Cards are worth their face value, an ace counts one, and tens, jacks, queens and kings count nothing. Only the last digit of a total counts, so a hand cannot go bust: nine plus five is fourteen, which is four.",
      "Two cards go to each hand. An eight or a nine on those two cards is a natural and ends the round immediately — no third card is drawn for either hand.",
      "If there is no natural, Player draws a third card on a total of nought to five and stands on six or seven. Banker then draws on nought to two; on three unless Player's third card was an eight; on four if it was a two to a seven; on five if it was a four to a seven; and on six if it was a six or a seven. Banker stands on seven. No hand ever takes more than three cards.",
      "Player pays even money. Banker pays 0.95 to 1, after a five per cent commission on the win. Tie pays 8 to 1. When the round is a tie, Player and Banker stakes are returned rather than lost.",
      // The locale's closing paragraph is kept whole rather than dropped as an
      // RTP restatement. Those three figures are not one game's RTP quoted
      // twice — they are the only strategy baccarat has, and the card above can
      // show the range but cannot say which spot earns which end of it.
      "Banker is the best bet on the table and Tie is the worst: the return to player is 98.94% on Banker, 98.77% on Player and 85.88% on Tie. Winnings are rounded down to the smallest unit of your currency.",
    ],
  },
  "video-poker": {
    source: "video-poker/public/locales/en/game.json",
    paragraphs: [
      "Video Poker deals you five cards face up. Tap the ones you want to keep, then press Draw: every card you did not hold is replaced once, and the hand you end up with is paid against the ladder.",
      "There is exactly one decision in a round, and it is the whole game. A pair of Jacks or better already pays, so holding it is a guaranteed return — but breaking it up is the only way to reach a flush, a full house, or the royal flush at the top of the ladder.",
    ],
  },
  roulette: {
    source: "roulette/public/locales/en/game.json",
    paragraphs: [
      "European roulette on a 37-pocket wheel: 0 and the numbers 1 to 36. Place chips on any mix of straight-up numbers, dozens, columns, red or black, odd or even, and low or high, then spin. A single spin settles every chip on the table at once.",
      "A straight-up number pays 36x, a dozen or a column pays 3x, and the even-chance fields pay 2x. 0 wins only for a chip placed directly on that pocket — it belongs to no dozen, column, colour, parity or half.",
      "Winnings are rounded down to the smallest currency unit (e.g., one cent).",
    ],
  },
  "american-roulette": {
    source: "american-roulette/public/locales/en/game.json",
    paragraphs: [
      "American roulette on a 38-pocket wheel: 0, 00 and the numbers 1 to 36. Place chips on any mix of straight-up numbers, dozens, columns, red or black, odd or even, and low or high, then spin. A single spin settles every chip on the table at once.",
      "A straight-up number pays 36x, a dozen or a column pays 3x, and the even-chance fields pay 2x. 0 and 00 win only for a chip placed directly on that pocket — they belong to no dozen, column, colour, parity or half.",
      "Winnings are rounded down to the smallest currency unit (e.g., one cent).",
    ],
  },
  coin: {
    source: "coin/public/locales/en/game.json",
    paragraphs: [
      "Stake once, then call the sun or the moon. Every call that lands doubles what the round is worth; one that misses ends it at nothing.",
      "Bank the streak whenever you like — but not before the first call lands, because until then there is nothing to bank. The coin is fair either way: the side you name changes the show, never the odds.",
      "A round runs until you bank it, you miss, or it reaches the limit set for it. That limit depends on your stake: a larger stake reaches fewer calls, so the payout stays inside the table maximum.",
      "Winnings are rounded down to the smallest currency unit (e.g., one cent).",
    ],
  },
  hilo: {
    source: "hilo/public/locales/en/game.json",
    paragraphs: [
      "HiLo deals you one card face up. Call whether the next card will be higher or lower — or burn the card and draw a fresh one without changing your multiplier.",
      "Every correct call multiplies your streak by the odds that call beat, so the safer the call the less it pays. The cards are drawn with replacement: the card on the table stays in the deck, so the chances shown on each button are always out of a full 52.",
      "A card of the same rank pays whichever side could still win — higher on Ace through Queen, lower on a King. On an Ace, lower can never win; on a King, higher can never win. Those calls stay available, but they cannot pay.",
      "From your first correct call onwards you can collect at any time and bank the whole streak. One wrong call ends the round and the stake is lost.",
      "Winnings are rounded down to the smallest currency unit (e.g., one cent).",
    ],
  },
  chicken: {
    // This game's locale ships `description` rather than `description_html`, so
    // the paragraphs below are its three newline-separated blocks, unchanged.
    source: "chicken/public/locales/en/game.json",
    paragraphs: [
      "Pick a risk level, then move the chicken forward one lane at a time. Every lane you clear raises your multiplier by one rung. Hitting a car ends the round and loses the stake.",
      "The cars are placed before your first move and never change position. Higher risk levels put more cars on the road and pay more for each lane you clear.",
      "You can cash out after any cleared lane. Clearing the last safe lane ends the round and pays the top rung automatically.",
    ],
  },
  "diamond-mine": {
    source: "diamond-mine/public/locales/en/game.json",
    paragraphs: [
      "Swing your picks at the load-bearing pillar. Every landed strike breaks more rock away and raises your multiplier.",
      "Cash out by hauling the cart at any time to bank what you have broken loose. Swing once too often and the pillar fails — the mine collapses and the round is lost.",
      "Winnings are rounded down to the smallest currency unit (e.g., one cent).",
    ],
  },
  "sunset-riders": {
    source: "sunset-riders/public/locales/en/game.json",
    paragraphs: [
      "Sunset Riders is a multiplayer crash game. A biker rides a desert highway into the sunset, and the multiplier climbs with his speed. Place your bet before the ride starts and cash out whenever you like to lock in your winnings.",
      "You can set an automatic cashout multiplier so the game cashes you out the moment the ride reaches your target.",
      "The ride can end at any moment: the camera stops following and the rider rides off alone into the sunset. Any bet still riding is lost. The longer you ride, the bigger the reward — and the bigger the risk.",
      "Multipliers are shown rounded down to two decimal places, and winnings are rounded down to the smallest currency unit (e.g., one cent).",
    ],
  },
  // A reel slot keeps its rules in the slot shell's own sheet, not in a
  // description_html: its copy is the locale's `description`, and the ladder
  // step of its how-to-play (how_to_play.ladder.body, with the values the game
  // passes it: x1 to x300), which says what the climb multiplies.
  "naga-queen": {
    source: "coils-of-the-naga/public/locales/en/game.json",
    paragraphs: [
      "5 reels, 3 rows, 25 fixed lines. Land 3 Eggs to hatch 5 free spins. Every free spin, the Naga queen climbs one rung of her ladder, from ×1 to ×300. Land 2 Eggs in one free spin for 2 more, up to 15.",
      "She climbs one rung every free spin. Each spin's wins take her multiplier, from ×1 to ×300.",
    ],
  },
  "santas-ride": {
    source: "santas-ride/public/locales/en/game.json",
    paragraphs: [
      "Santa's Ride is a multiplayer crash game. On Christmas Eve night Santa rides his motorbike up a snowy mountain road, and the multiplier climbs with his speed. Place your bet before the ride starts and cash out whenever you like to lock in your winnings. Every cashout, yours or another player's, is a present falling out of Santa's sack.",
      "You can set an automatic cashout multiplier so the game cashes you out the moment the ride reaches your target.",
      "The ride can end at any moment: the camera stops following and Santa rides on alone toward the North Pole glow on the horizon. Any bet still riding is lost. The longer you ride, the bigger the reward — and the bigger the risk.",
      "Multipliers are shown rounded down to two decimal places, and winnings are rounded down to the smallest currency unit (e.g., one cent).",
    ],
  },
  "neon-coast": {
    source: "neon-coast/public/locales/en/game.json",
    paragraphs: [
      "Neon Coast is a multiplayer crash game. A red supercar cruises a Miami beachfront road at midnight, and the multiplier climbs with its speed. Place your bet before the ride starts and cash out whenever you like to lock in your winnings.",
      "You can set an automatic cashout multiplier so the game cashes you out the moment the ride reaches your target.",
      "The ride can end at any moment: the camera stops following and the car pulls away alone down the coast road. Any bet still riding is lost. The longer you ride, the bigger the reward — and the bigger the risk.",
      "Multipliers are shown rounded down to two decimal places, and winnings are rounded down to the smallest currency unit (e.g., one cent).",
    ],
  },
  "scratch-files": {
    source: "scratch/public/locales/en/game.json",
    // The description's list of cards is lifted one card per paragraph; the
    // {{maxWin}} paragraph is dropped (per operator at runtime).
    paragraphs: [
      "Pick a card and a stake, then press Bet. Scratch the foil off all 9 cells — drag across the card, tap a cell, or press Reveal all.",
      "3 of the same symbol anywhere on the card win that symbol's multiplier times your stake. A card never shows more than one win. 3 1x symbols return your stake.",
      "Starter: 250x, 50x, 10x, 5x, 3x, 2x, 1x (top prize 250x).",
      "Classic: 1000x, 200x, 50x, 20x, 10x, 5x, 3x, 2x, 1x (top prize 1,000x).",
      "High Roller: 5000x, 1000x, 200x, 50x, 20x, 10x, 5x, 3x, 2x, 1x (top prize 5,000x).",
      "The result is decided when the card is dealt; scratching only reveals it.",
      "Winnings are rounded down to the smallest currency unit (e.g., one cent).",
      "The multiplier shown is floored to two decimal places; the win is calculated from the exact multiplier.",
    ],
  },
  "sunset-peak": {
    source: "sunset-peak/public/locales/en/game.json",
    paragraphs: [
      "Place a bet to start the climb. A young ibex stands at the foot of Sunset Peak, and above it are up to three rock ledges: one up to the left, one straight up, one up to the right. Each shows what your bet would be worth if the ibex lands on it.",
      "Choose a ledge and the ibex leaps. If the ledge holds, your multiplier rises to the figure on it and the next three ledges appear above. If it crumbles, the round ends and the stake is lost.",
      "Each ledge's rock shows how risky it is: a solid ledge pays the least and holds most often, a cracked one pays more, and a crumbling one pays the most and gives way most often. Every ledge is priced so that the more it pays, the less often it holds — the bold leap is not better or worse value than the safe one, only less predictable.",
      "Which way you leap also decides where you climb. Drifting away from the middle of the mountain narrows the routes ahead, and the mountain shows you that before you commit.",
      "You can collect after any successful leap. The round also ends on its own when the ibex reaches the summit, or once a win reaches the maximum.",
      "Multipliers are shown rounded down to two decimal places, and winnings are rounded down to the smallest currency unit (e.g., one cent).",
    ],
  },
  "keno-party": {
    source: "multiplayer-keno/public/locales/en/game.json",
    paragraphs: [
      "Keno Party is keno on a shared draw. Every player at the table picks up to 10 numbers from 1 to 40 while betting is open. When betting closes, 10 numbers are drawn at random for everyone at once.",
      "Your win depends on how many of your selected numbers match the drawn numbers and on the risk level you chose, following a predetermined payout structure. A bet placed after betting has closed joins the next draw.",
      "The more matches you get, the bigger your reward!",
      "Winnings are rounded down to the smallest currency unit (e.g., one cent).",
    ],
  },
  crash: {
    source: "crash/public/locales/en/game.json",
    paragraphs: [
      "Crash is a multiplier game where a climbing multiplier can crash at any moment. Place your bet before the round starts, watch the multiplier rise, and cash out before it crashes to lock in your winnings.",
      "You can set an automatic cashout multiplier so the game cashes you out instantly when the multiplier reaches your target — useful if you want a hands-off approach or a specific profit goal.",
      "If the multiplier crashes before you cash out, you lose your bet. The later you cash out, the higher your potential reward — but the greater the risk.",
    ],
  },
  dragon: {
    source: "dragon-tower/public/locales/en/game.json",
    paragraphs: [
      "Dragon Tower is an exciting climbing game where you ascend a mysterious tower guarded by a dragon! The tower has 9 rows, and your goal is to climb as high as possible by choosing the right tiles while avoiding the deadly skulls.",
      "Before starting, set your bet amount and choose your difficulty level. Higher difficulty means fewer safe tiles per row, but much bigger potential rewards. The difficulty levels are:",
      "Each row you successfully climb increases your multiplier. You can cash out at any time to secure your winnings, or keep climbing for bigger rewards. But beware - hitting a skull ends your round and you lose your bet!",
      "If you successfully climb all 9 rows without hitting a skull, you'll automatically receive your maximum payout for that difficulty level.",
    ],
  },
  punch: {
    source: "punch-game/public/locales/en/game.json",
    paragraphs: [
      "Punch Game is a first-person boxing crash game: step up to the heavy bag and punch your way up the multiplier ladder!",
      "Roll the wheel on the bag to set your bet amount, then hit BET to start the round. Every punch you land climbs the multiplier one rung — and every punch risks tearing the bag open. The knockout blow is hidden and provably fair, drawn before your first punch lands.",
      "Every rung has the same expected value, so there is no \"right\" time to cash out — climb as far as your nerve holds.",
      "Use the lightning toggle for autoplay: set your rounds and limits, and each auto round resolves instantly at a provably fair rung.",
    ],
  },
  mines: {
    source: "mines/public/locales/en/game.json",
    paragraphs: [
      "Mines is an exciting 5x5 grid game where you reveal tiles to find Gems while avoiding bombs! Every Gem you uncover increases your payout multiplier, giving you the choice to keep going, flip a random tile, or cash out. But watch out—hitting a bomb ends the round and you lose everything.",
      "Before starting, set your bet amount and choose how many mines to place on the grid (from 1 to 24). More mines mean higher volatility and bigger potential payouts, but also greater risk of hitting a bomb early. The mine count you choose reflects your risk tolerance and how much you're willing to chase big rewards.",
      "As you successfully reveal Gems, the game shows you the potential winnings for the next tile flip and your total profit so far. This helps you decide whether to cash out or continue. Once your bet and mine count are set, you can click as many tiles as you want during the round. The game continues until you hit a bomb or decide to cash out.",
      "If revealing a tile would result in a win exceeding the maximum limit, you will be automatically cashed out before this action occurs.",
    ],
  },
  plinko: {
    source: "plinko/public/locales/en/game.json",
    paragraphs: [
      "Plinko is a popular chance-based game where a ball drops from the top of a multi-row pyramid and bounces randomly off pegs as it falls. The pocket where the ball lands determines your win, with the highest-paying pockets located near the edges and lower-paying ones in the center. Inspired by Japanese Pachinko, Plinko lets you customize both risk levels and multipliers. You control your risk and rewards through two main settings:",
      "Risk Level: Choose from three volatility levels—low, medium, and high. Higher risk can mean bigger payouts or bigger losses, so managing risk is key.",
      "Number of Rows: Select between 8 and 16 rows in the pyramid. More rows mean more pegs that affect the ball's path, which impacts potential payouts. The number of payout pockets in each round depends on the row count, with each extra row adding one more pocket.",
      "Each Plinko round starts with the ball dropping down the pyramid, bouncing off pegs until it lands in a pocket. Payouts gradually increase from the center toward the edges, with both sides of the pyramid being symmetrical. Even-numbered rows create a single minimum payout pocket in the center, while odd-numbered rows create two. Since balls tend to fall toward the middle more often, edge pockets offer the highest payouts because they're less likely to be hit.",
    ],
  },
  dice: {
    source: "dice/public/locales/en/game.json",
    paragraphs: [
      "Dice is a virtual dice game where you set a \"Roll Over\" or \"Roll Under\" target number. Winning depends on whether your roll meets this threshold, and you can adjust the payout multiplier to control your potential rewards.",
      "If you choose \"Roll Over,\" you need to roll a number greater than your target. With \"Roll Under,\" you need to roll below the target number.",
      "You can see your expected profit from a winning roll based on your bet amount and the multiplier, which changes based on your Roll Over/Under setting. Setting a higher Roll Over value increases both the multiplier and potential payout, but it also reduces your chances of winning. The default setting is Roll Over 50.50, which gives a 2x multiplier, but you can change this anytime before placing your bet.",
    ],
  },
  wheel: {
    source: "wheel/public/locales/en/game.json",
    paragraphs: [
      "The Wheel provides 15 distinct game modes, allowing you to customize the experience to match your preferences. Each mode offers unique combinations of multipliers and risk levels. The color where the wheel stops determines your payout, which corresponds to that segment's multiplier.",
    ],
  },
  diamonds: {
    source: "diamonds/public/locales/en/game.json",
    paragraphs: [
      "Diamonds is a chance-based game where five gem slots reveal colored diamonds, and your payout depends on the combination of matching diamonds you get. Each round reveals five diamonds across the slots, and the matching pattern determines your win multiplier.",
      "There are seven possible outcomes based on the diamond combinations: 5 of a Kind (all five match), 4 of a Kind, Full House (three of one type and two of another), 3 of a Kind, Two Pairs, One Pair, or No Match. Each combination offers a different payout multiplier, with rarer combinations like 5 of a Kind providing the highest rewards.",
      "Before each round, set your bet amount. The game then reveals the five diamonds, and your winnings are calculated by multiplying your bet by the multiplier for the combination you received. Higher-value combinations are less common but offer significantly larger payouts.",
    ],
  },
  keno: {
    source: "keno/public/locales/en/game.json",
    paragraphs: [
      "Keno is a classic lottery-style game where players pick up to 10 numbers from 1 to 40. Once a bet is placed, 10 numbers are randomly drawn. Your payout depends on how many of your selected numbers match the drawn numbers, following a predetermined payout structure.",
      "The more matches you get, the bigger your reward!",
    ],
  },
  limbo: {
    source: "limbo/public/locales/en/game.json",
    paragraphs: [
      "Limbo plays similarly to dice games but is uniquely designed to remove upper limits and provide fair odds. When the round result exceeds your target payout, you instantly win your bet multiplied by that target value. What makes Limbo special is its ability to let you adjust both your winning probability and potential payouts, which is essential for managing your bankroll effectively. To improve your chances of winning (with smaller potential payouts), lower the multiplier. If you want the biggest possible payouts, raise the multiplier—just make sure you have enough funds to cover the bet!",
    ],
  },
};
