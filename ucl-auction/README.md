# UCL player auction

Auction board for the University Cricket League. Plain HTML, CSS and JavaScript with no build step. Open `index.html` in a browser, online or offline.

## Running the auction

1. Rename the teams and add any missing player photos on the first screen.
2. **Auction.** Each captain buys four of the 12 other players with 100 points. Players come out Platinum, Gold, Silver and round again. The player inside a category is random.
3. Copy the results or download the CSV.

| Key | Action |
| --- | --- |
| 1, 2, 3 | Minimum bid for that team |
| Enter | Going once, going twice, sold, continue |
| X | Mark unsold |
| U | Undo, all the way back to the start |

Every step is saved in the browser, so a refresh loses nothing. **Projector window** opens a second window with no controls that follows the first one in the same browser.

## Where the app differs from the rulebook

There is no direct signing round. The rulebook's PKR round was dropped, so all 12 non-captains enter the points auction and each team buys four.

The rulebook has each team keep 10 points per open place. That does not guarantee it can afford who is left: a team with 20 points can end up facing only a Platinum at 30. The app warns when a bid would cause this. If that player goes unsold and still nobody can afford them in the next round, the organizer can open them at 10. The record marks it as a ruling.

## Files

- `engine.js` rules only, tested by `node --test test/engine.test.js`
- `app.js` screens and input, `styles.css` design
- `photos.js` maps a player to a file in `photos/`
