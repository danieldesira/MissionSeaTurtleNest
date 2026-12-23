# 0.9.0 RC (Christmas Edition) - 23/12/2026 22:30 UTC+1

- Internal:
  - Adjust logic for Prey Escape AI
  - Upgrade to Typescript 6.0.3 (and fix broken build)
  - `MenuItem`: Drop `callback` setter in favour of `on("click", callback)` method pattern
  - `GameControl`: Drop `callback` setter in favour of `onAction(callback)` method pattern
  - `SocialLink`: Drop `action` setter in favour of `on("click", callback)` method pattern
  - Adapt high scores player check to use the new `guid` field from API 0.5.0 as well as other minor changes attributed to the same API version
  - `MenuItem`, `PrettyButton`:
    `dialog-target` and `dialog-action` attributes replacing `closeButtonIds` array and custom logic
  - `LastGameStore`: Remove `hasData()` so checks now rely directly on the `store` property
  - Simplify filenames for all bundles and update `precacheResources.json`
  - Simplify `mergeHtml` Vite plugin and add build date to generated HTML
  - Uninstall `prettier`
  - Add `npm run preview` to preview production env in development
  - Update Tailwind CSS to 4.3.5 and Vite to 8.4.4
  - Delete notifications service worker
  - Use `friendlyName` from `package.json` in codebase
  - Resize images and use AVIF format for much smaller footprint
  - Use lazy loading for image in instructions dialog
  - Added Lucide icons to JS bundle and Simple Icons to public assets
  - Removed `<image-uploader>` web component
  - `<pretty-dialog>` content got a horizontal auto overflow
  - Moved `ui` folder outside of `utils`
- Authentication:
  - Implement Facebook SSO
- Settings:
  - Fix: Date of Birth cleared when switching to an account without a set DOB
  - Revamped the avatar upload field
  - Updated buttons to pink/red border with hover effect
- Main menu:
  - Brand icons migrated to Simple Icons (with fill modification)
  - Remove Linkedin link
  - `Continue Game` menu item text changed to include level number:
    `Continue Level ${lastLevel}`
  - Remove the weird text display when the page is still being loaded
- Gameplay:
  - Vertically center game canvas
  - Desktop notification when user switches tab, closes or minimises
  - Gamepad support (tested on cheap Playstation-compatible gamepad - Brand Mueller):
    1. Up, Right, Left, Down buttons
    2. Options for back to menu
    3. Cross for pause
    4. Vibrations on Chromium-based browsers
  - New designs for some characters (main turtle, sardines, shrimps and crabs) 
- PWA:
  - Fix offline resource caching

# 0.8.12 Beta - 20/03/2026 23:30 UTC+1

- Internal:
  - Update Vite to 8.0.1
  - Update Tailwindcss to 4.2.2 (resolves conflict with Vite 8)
  - Update @types/node to 25.5.0
  - Uninstall gh-pages
- Gameplay: Improve prey escape "AI"

# 0.8.11 Beta - 03/03/2026 10:35 UTC+1

- Internal:
  - Remove the level start custom event
  - Send `remainingResets` to `PUT /game` and `POST /points` (API 0.4.6)
  - Refactor `launchGameEndDialog` to accept parameters as an options object
  - Add `connectedCallback` handler to `PrettyDialog`
  - `PrettyButton`: callback setter changed to `on` method
  - `ImageUploader`: change callback setter changed to `onChange` method
  - Introduce DOM query shortcut methods defined in `domQuery.ts`
  - Encode public key for web notifications
- 3 global game resets:
  - Comes with UI and internal changes
  - Improve personal best computation in frontend by taking into account rewards
- Scores dialog:
  - Hide broken images
  - Fix visual border spacing
  - If game was won, no text will be shown for Level
  - Show `resetsUsed` field (API 0.4.6)
  - Change player marker in high scores to brand pink
  - Improve alignment of personal best values

# 0.8.10 Beta - 26/02/2026 21:30 UTC+1

- Internal:
  - Construct interactions object and string to pass to `POST /points` (API 0.4.2)
- Social icons:
  - Correct Github URL to the new repository name
  - Add link to our new homepage

# 0.8.9 Beta - 18/02/2026 10:30 UTC+1

- Internal:
  - Update some dev dependencies: Tailwindcss, GH Pages, TS ESLint
  - Refactor `FetchRequest` method parameters to options-based
  - Fix endless logout loop if 401 is returned
  - Introduction of a notification permission change handler
  - Align `POST /login` payload with API 0.4.1
- UI:
  - Enable notification icon
  - Add random hint in main menu
  - Remove Valentine's animation
- Authentication:
  - Add Microsoft Entra ID option
  - Signout of Google and Microsoft accounts

# 0.8.8.2 Beta Valentine's Edition - 10/02/2026 20:10 UTC+1

- Fix: Game progress overwrite dialog no longer shows after a game is complete
  (before completing score save)
- Fix: Main menu keyboard navigation not effective when a dialog is open
- Internal: Add static utility method in `PrettyDialog`: `isAnyDialogOpen()`

# 0.8.8.1 Beta Valentine's Edition - 10/02/2026 19:00 UTC+1

- Internal: Remove `hasWon` payload property from `POST /points` (API 0.3.3)

# 0.8.8 Beta Valentine's Edition - 09/02/2026 13:00 UTC+1

- Authentication:
  - Fix bug when date is not defined
- Scores:
  - Save duration in seconds
  - Show duration in high scores and personal best
  - Add outcome to personal best
  - Readjust personal best layout
  - Internal changes regarding scores
  - Add 300 XP increase for game times within 5 minutes
- Gameplay:
  - Bugfix: Escape key now only closes the game if no dialogs are open
  - Bugfix: Game no longer resumes if login dialog is open
- Settings dialog:
  - Date of Birth updated to optional
  - Introduce audio volume slider
  - Label for "Screen Controls Position" now consistent with the styles of the rest
- Internal:
  - Remove `radio-selection` component and general cleanup
  - Update authentication to read `lastGame` from `player` property (API 0.3.2 change)
  - Refactor `FetchRequest`: decouple more from logout logic and add `abort()` method (not used)
  - Manual image caching for characters
- Add Valentine's animation

# 0.8.7 Beta - 02/02/2026 13:30 UTC+1

- UI:
  - Update all error messages to the tiny top-right auto-close notice
  - Add in-game keyboard shortcuts for back to menu menu (`Esc`) and pause (` `)
  - Add keyboard navigation for main menu via up and down arrow keys
  - Add accesskeys for all relevant buttons on the main menu header
  - Instructions dialog: Introduce small gap between text and photo
  - Highscores: Highlight scores for current player
- Internal:
  - Add `accesskey` support in `<pretty-button>`
  - Add `playerIdentifier` property to `ProfileStore`
  - Update `HighScore` interface to include `playerIdentifier` as per API 0.2
  - Update all API interfaces to use camelCase in line with API 0.2.x

# 0.8.6 Beta - 29/01/2026 19:30 UTC+1

- Asset loading progress bar for music loading progress
- Use wallet icon for stomach capacity gauge/meter
- Use primary colour for gauges/meters
- Music converted to `.ogg` for smaller and faster transfers with `.mp3` fallback
- Tool to update music total size for the respective format
- Mobile:
  - Disable touch on dialogs and overlays
  - Update version in PWA manifest

# 0.8.5.1 Beta - 27/01/2026 19:45 UTC+1

- Music: Add overlay to block UI until music download is complete

# 0.8.5 Beta - 27/01/2026 19:00 UTC+1

- Internal:
  - Upgrade to Vite 7.3.1 and change it to a developer dependency
  - Update to Typescript 5.9.3
  - Refactor `<text-link>` Web Component to read `data-external` attribute and improve `data-tooltip`
  - Version printing moved to build-step
  - Remove redundant `ts-loader` package
  - Code cleanup
- Settings dialog:
  - Remove About tab
  - Change button back to show only for authenticated users
- Mobile:
  - Screen for portrait error now occupies full screen height
- Fullscreen:
  - Clicking button once already in fullscreen now exits fullscreen mode
- Main menu:
  - Add notifications icon
  - Add bounce effect to the header
- Update music tracks as per #94
- Fix initial calculation of canvas dimensions as per #96

# 0.8.4 Beta - 06/01/2026 17:45 UTC+1

- Music:
  - Added music tracks to precache and add a brief developer documentation section about music
  - Fix issue with music tracks failing to play without interactions
  - Refactor to use Web Audio API
  - Pause music when user switches to another window/browser tab
- Apply new light pink on hover for buttons and main menu

# 0.8.3 Beta - 05/01/2026 15:10 UTC+1

- Social links:
  - Refactor into Web Component
  - Add border on hover and opt for lighter shade of pink
  - Move links to bottom of main menu
  - Add personal Linkedin
  - Add NTM-FEE site
  - Add links to Credits, License, Dedications and Changelog
  - Move Beta text to footer
  - Fix dedications tooltip in about tab
- Update title in main menu to "Mission Sea Turtle Nest" and reduce text size
- Music:
  - Remove Christmas song
  - Introduce 2 alternating songs from same site
  - Move music credits to `contributors.md`

# 0.8.2 Beta (Christmas Edition) - 01/01/2026 23:25 UTC+1

- Change dialog animation to 500ms bounce
- Internal: Refactoring in `TabPill` component
- Settings dialog:
  - Move about section back to settings
  - Settings button also visible for unauthenticated users
- New fullscreen button
- Look and feel: Add color transition to main menu and social icons

# 0.8.1 Beta (Christmas Edition) - 01/01/2026 01:20 UTC+1

- Rename `npm run prettier` to `npm run format`
- Settings dialog: add check to reduce requests to serverless function
- Retain SSO (Google) token in `localStorage` to preserve logins between page reloads
- Scores dialog: In-dialog loading message and also visible for unauthenticated users
- Look & feel: Lighter hover colours for buttons, fix transition for XP update effect and
  apply a one-time rotation animation to dialogs
- Move About back to its own dialog with a new about button

# 0.8.0 Beta (Christmas Edition) - 29/12/2025 13:35 UTC+1

- Internal:
  - Extract some logic to the new `commonCharacterBehavior.ts` file for less code repetition
  - Upgrade Tailwindcss to 4.1.x and migrate to their Vite plugin over Postcss
  - Character spawns: Apply options if available
  - Create `HorizontalDirection` type [#88](https://github.com/danieldesira/MissionSeaTurtleNest/issues/88)
  - Remove `jsdoc`
  - Setup `eslint` and `prettier`
  - Update documentation regarding character mapping
- UI:
  - Fix unclickable back&pause in-game buttons (due to `z-index` conflict with XP update container)
  - Show waiting notice when uploading profile picture [#81](https://github.com/danieldesira/MissionSeaTurtleNest/issues/81)
- Gameplay:
  - Level 5: Western Current [#82](https://github.com/danieldesira/MissionSeaTurtleNest/issues/82)
  - Apply possibility for right current direction in level
  - Speed up keyboard controls applying a 5 time callback execution rather than 3 times
  - Fix level start render quirks [#89](https://github.com/danieldesira/MissionSeaTurtleNest/issues/89)
  - Set initial character spawning to happen from at the 150th horizontal pixel onwards to
    prevent collision with turtle [#89](https://github.com/danieldesira/MissionSeaTurtleNest/issues/89)
  - New obstacle: jagged plastic
  - Level 6: Getting Closer [#83](https://github.com/danieldesira/MissionSeaTurtleNest/issues/83)
  - Level 7: Beaching Time [#84](https://github.com/danieldesira/MissionSeaTurtleNest/issues/84)
  - Level 8: Second Try [#85](https://github.com/danieldesira/MissionSeaTurtleNest/issues/85)
- Game progress recovery:
  - Simplification by swapping `localStorage` for in-memory store
  - Keep track of the new `isMama` property
  - Add new character types to `factory.ts` fixing recovery of new levels
  - Keep attempting to save every 500ms when request fails and enhance failure message UI
- Include temporary Christmas song from freetouse.com

# 0.7.11 Beta - 02/12/2025 12:00 UTC+1

- Add obstacles spawnable every 30 seconds to the level start dialog
- Add `nurdle.svg` and `level3.png` to array of cachable items in service worker
- Double shrimp in visual height/width
- Spawnable obstacles: fix: new obstacles where not showing on screen
- Adjust `create` scripts to add new SVGs to `precacheResources.json`
- Adjust offscreen indicators to a triangular shape positioned and directed respectively
  [#77](https://github.com/danieldesira/MissionSeaTurtleNest/issues/77)
- Code cleanup/refactoring
- Introduce obstacles: rope and ghost net
- Add Level 4 - Navigate Ghost Nets
- Fix turtle not "breathing" [#78](https://github.com/danieldesira/MissionSeaTurtleNest/issues/78)
- `benthicOffsetY` set to optional value [#79](https://github.com/danieldesira/MissionSeaTurtleNest/issues/79)
- Distribute spawnable obstacles over a wider horizontal area
  [#80](https://github.com/danieldesira/MissionSeaTurtleNest/issues/80)

# 0.7.10 Beta - 24/11/2025 18:20 UTC+1

- Remove mouse wheel control
- More accurate boat collisions and character paint cleanup
- Organise characters into `prey` and `obstacles` folders and introduce CLI tool for
  quick creation of prey and obstacles
- New obstacle: nurdles/micro-plastic
- Add Prey and Obstacles sections to level start dialog
- Fix: update score in UI when advancing to next level
- Add XP update (increment/decrement) effect
- Fix glitches when turtle is out of bounds
- Add `ProspectiveMate` abstract class
- Add Level 3 - Love Abound
- Implement experimental obstacle spawning per 30 seconds

# 0.7.9.2 Beta - 19:00 UTC+1

- Add level title to level start dialog
- Fix edge case in `FloatingGuidedObstacle`'s `paint` method
- Add off-screen character (prey/obstacle) indicators on the right
- Login Invitation Dialog: Adjust `flex-direction` for the footer to `row` and
  update title to **Please Consider Logging-in**

# 0.7.9.1 Beta - 15/11/2025 9:45 UTC+1

- Refactor `merge-html-plugin` to compute full path of currently processed file
- Unify personal best and game end dialogs

# 0.7.9 Beta - 14/11/2025 11:00 UTC+1

- Convert mergeHtml script to a Vite plugin allowing for a continuous watch
  of fragment edits with recursive processing
- Readjust spacing for in-game header (Horizontal padding and space between)
- Move turtle around center
- Modify bounding box calculation to reflect character positioning on screen and
  introduce internal function for bounding box on-screen debugging
- Delete redundant method return type definitions for cleaner code along
  with other refactoring, move `index.base.html` to `src` folder and drop
  Tailwind check for `tsx` files

# 0.7.8 Beta - 08/11/2025 18:45 UTC+1

- Refactor API interfaces to match new endpoint signatures (API 0.1.5)
- Improve settings submission and game end UI response with new waiting notice
- Refine gameplay UI to include same background as in menu and place controls
  relative to gameplay section and provide a more responsive design
- Build internal HTML fragment merging pre-build tool to split up `index.base.html`
- Introduce dialog when guest player clicks Back button during game
- Extend automatic game pause for all dialogs
- Fix a couple of quirks around the _Continue Game_ menu item
- Improve look of scores dialog
- Allow for multiple dialog close handlers

# 0.7.7 Beta - 02/11/2025 18:00 UTC+1

- Migrate to vanilla JS and web components reducing the JS bundle size by over 75%
- Minor UI changes including tabbed settings dialog, smooth transitions and adopting Lucide icons
- Rename game to _Mission Sea Turtle Nest_ or _MissioIntroduce dialog when guest player clicks Back button during gamen Turtle_ in short
- Initial work on desktop notifications (currently not available in UI)
- Mobile: Add 300ms vibration on collision with obstacles
- Gameplay: Bugfix: Only handle left click on onscreen controls [#55](https://github.com/danieldesira/TurtleQuest/issues/55)
- Implement game pause on tab/window change
- Change license to GNU GPL3 and update contibutor manual
- Refactor level selection eliminating class inheritance
- Transform image uploader to a field-like `<div>` and set a 10mb limit

# 0.7.6.2 Beta (Malta&Gozo hatching Edition) - 27/08/2025 15:00 UTC+1

- [Turtle-14]: Add Vercel rewrite rule

# 0.7.6.1 Beta (Malta&Gozo hatching Edition) - 25/08/2025 17:20 UTC+1

- [Turtle-14]: Attempt to fix Vercel PWA issue

# 0.7.6 Beta (Malta&Gozo hatching Edition) - 25/08/2025 17:05 UTC+1

- Improve responsive layout in menu and a few dialogs
- Add social media config file and add YouTube
- Minor app manifest changes

# 0.7.5 Beta (Malta&Gozo hatching Edition) - 25/08/2025 13:25 UTC+1

- Add Share button in win/lose dialog
- Open login dialog on initial page load
- Move edition section to about dialog
- Adjust `/player` PUT service method to only send necessary properties in payload
- Adopt pink primary brand colour more consistently
- Upload image on profile picture change event
- Refactor request helper methods as static `Request` class
- Add player profile pictures to high scores dialog
- Rename `LoadingIndicator` to `LoadingOverlay` and increase its z-index to match dialog
- Show player profile picture in members area instead of generic icon
- Fix bug [TURTLE-10]: Reset personal best on logout
- Fix bug [TURTLE-11]: Do not show login dialog if authenticated
- New Game dialog when there is already a saved game for authenticated player

# 0.7.4 Beta - 14/08/2025 14:10 UTC+1

- Include game screenshot in build and refactor image paths
- Close login dialog on successful Google login

# 0.7.3 Beta - 14/08/2025 10:10 UTC+1

- Show _Completed_ rather than `finalLevel+1`
- Move instructions to a menu item and reformat dialog plus add a cute picture
- Logout if a request returns a 401
- Move Google SSO button to a login dialog
- Set menu background to always cover full screen
- Set brand colour in Tailwind config

# 0.7.2 Beta - 13/08/2025 00:35 UTC+1

- Fix build to include character and level background images
- Add `@static` path alias

# 0.7.1 Beta - 12/08/2025 13:15 UTC+1

- Fix dialog icon by replacing with React Icons
- Refactor api interfacing especially in points saving drastically simplifying logic

# 0.7.0 Beta - 11/08/2025 18:15 UTC+1

- Internal:
  - Switch build system to Vite from Webpack
  - Disable service worker on localhost
  - Fix React warnings
  - Configure project to read environment variables
  - Update dependencies
  - Restructure and update Redux store
  - Refactor level change types
- Player authentication:
  - Add Google login
  - Introduce high scores
  - Add personal best notification dialog
  - Move settings to online account
  - Move game progress to online account
  - Introduce player profiles
  - Introduce periodical game progress saves in `localStorage`
  - Add cookie usage notice
- Dialogs:
  - Refactor `Dialog` component and introduce `FormDialog`
  - Implement better vertical centering
  - Allow user to close through `Escape` key
  - Add 500ms transition on opacity
  - Improve button look-n-feel
  - Add turtle icon to title area
- Gameplay:
  - Pause game until dialogs are closed
  - Custom dialog messages for new levels
  - Pause game functionality

# 0.6.2 Beta - 21/09/2024 17:00 UTC+1

- Organised md documents into sections
- Fixed game play issues including level over-incrementing after restoring game
- Refactored static `Background` class into simple function exports
- Applied check to make sure character image has loaded before drawing it

# 0.6.1 Beta - 31/08/2024 19:15 UTC+1

- Fix Facebook thumbnails
- Move Instagram icon to main menu

# 0.6.0 Beta - 31/08/2024 0:15 UTC+1

- Speed up keyboard controls
- Added button to close and save current game
- Applied new theme regardless of OS options
- Boat now starts from middle of screen or beyond
- User Experience:
  - User is now forced to play in landscape mode
  - Moved controls to right hand side by default
  - New cute background design
  - Prevent accidental game close
  - Prevent text selection or touch on mobile
  - Menu reorganisation
  - Game title now also about button
- Internal:
  - Optimised character loading with `Promise.all()`
  - Code cleanups and documentation updates
  - Offline PWA
  - Excluded docs from Git repository
  - Added instructions on how to add characters in `readme.md`
  - Updated `dedications.md` and `contributors.md`
  - Character and level constructors now properly mapped

# 0.5.1 Alpha - 24/04/2024 22:45 UTC+1

- Fix dedications link
- Update packages

# 0.5.0 Alpha - 24/04/2024 22:30 UTC+1

- Mobile:
  - Correct orientation for onscreen controls
  - Fit canvas and menu in the screen when device is in landscape mode
- Disabled context menu (right click)
- Fixed bug causing control buttons to stay activated after finishing a level
- Introduced boat and associated collision detection improvements
- Moved dedications to a .md file on Github and made the logo take much less screen space
- Prevent text selection in game and menu
- Change prey direction accordingly
- Internal:
  - Document methods for abstract classes and utility functions
  - Refactored collision detection
  - Developer documentation made available at `./dev/docs`

# 0.4.3 Alpha - 03/04/2024 18:15 UTC+1

- Added a thumbnail for sharing on social media
- Locked app to landscape mode on mobile devices
- Enabled Vercel analytics

# 0.4.2 Alpha - 02/04/2024 23:15 UTC+1

- SEO
- Moved dedications to About dialog

# 0.4.1 Alpha (Easter Edition) - 31/03/2024 00:50 UTC+1

- **Loading Level** message
- New backgrounds for Level 1 and 2
- Added link to License and game logo in About dialog
- Added dedications section in menu

# 0.4.0 Alpha - 25/03/2024 19:35 UTC+1

- Redesign characters
- Code cleanup:
  - Introduced width and height properties for characters which control character image
  - Refactor `MainSection` component as 2 possible child components
- Rebrand to Turtle Quest
- Added instructions to welcome dialog
- UI changes:
  - Background colour and header text colour follow system theme scheme (dark/light)
  - Header is hidden in menu;
  - Canvas centered on bigger screens
  - Video in menu background muted
  - Replaced text in footer by About dialog

# 0.3.4 Preview - 11/03/2024 20:00 UTC+1

- Refactoring described in ticket #10
- Game menu shown by default

# 0.3.3 Preview - 09/03/2024 18:00 UTC+1

- Further characters cleanup
- Fix 0.3.2 regression: Canvas size does not restore after restarting the game

# 0.3.2 Preview - 08/03/2024 19:45 UTC+1

- Increased font size for **Play again** button and **Next level** arrow
- Centered **Play again** button and **Next level** arrow appropriately
- Stopped canvas being put on focus by default
- Reset turtle position and direction when **Play again** button is clicked
- Show baby turtles hatching video after game ends

# 0.3.1 Preview - 06/03/2024 23:05 UTC+1

- Cleanup character code
- Slow down currents and plastic bag movement
- Points gained when completing a Level
- Introduced benthic crab

# 0.3 Preview - 05/03/2024 19:35 UTC+1

- Game logic split in more and smaller classes
- Level character specification is now in the declarative format `[{ "type": string, "amount": number }]`
- Adapt swim method for prey to respond to turtle **up** and **down** directions
- Smaller dimensions for _sardine.png_ and _shrimp.png_
- Obstacle speed dependant on current speed for given level
- Enlarge **Play again** button

# 0.2.2 Preview - 23/02/2024 19:10 UTC+1

- Bug fix: Turtle visible when changing direction outside screen boundaries
- Reintroduced **up** and **down** directions and updated collision detection for such directions

# 0.2.1 Preview - 20/02/2024 17:45 UTC+1

- Introduced point system
- Realigned header components
- Added Play Again button when game ends
- Vastly sped up stomach recovery
- Show direction to the next level

# 0.2.0 Preview - 16/02/2024 17:00 UTC+1

- Refactoring:
  - Using React components and hooks
  - Introduced `Game` singleton to share turtle and level data more easily
  - Using Redux for global state management
- Introduced plastic bag
- Introduced Neptune grass as a benthic character
- Minor UI improvements
- Randomised character movement and experimental prey movement
- Improved collision detection
- Introduced stomach capacity meter

# 0.1.2 Preview - 29/01/2024 19:40 UTC+1

- Massive refactor
- Introduced breathing and oxygen level

# 0.1.1 Preview - 28/01/2024 13:45 UTC+1

- Fix: Could not load small fish image on GH Pages environment
- Improved error and character image handling

# 0.1.0 Preview - 28/01/2024 12:30 UTC+1

- Food and damage meters
- Shrimp and small fish as additional characters
- Code cleanup and ability to "eat"

# 0.0.10 Preview - 19/01/2024 23:30 UTC+1

- Resolved regression not completing the last level and code cleanup making the flow more readable
- Attempt to disable zoom when tapping controls on mobile
- Attempt to lock orientation to landscape on mobile

# 0.0.9 Preview - 18/01/2024 17:45 UTC+1

- Removed orientation check
- Added web app manifest.json
- Optimized image rendering for backgrounds and turtle
- Onscreen controls are now much larger
- Code cleanup

# 0.0.8 Preview - 17/01/2024 17:05 UTC+1

- Detection of device orientation and asking users to play in landscape mode
- Increased size for onscreen controls

# 0.0.7 Preview - 16/01/2024 23:40 UTC+1

- Code cleanup
- Tripled turtle speed
- Solved issue where level was sometimes automatically "completed" due to fetching background width prematurely
- Introduced onscreen controls

# 0.0.6 Preview - 14/01/2024 23:45 UTC+1

- Demo of switching from a level to the next
- Included dialog library used in Daniel's Connect4
- Installed and configured Tailwind
- Some general styling improvements

# 0.0.5 Preview - 11/01/2024 23:15 UTC+1

- Resize canvas depending on window size
- Demo turtle observer `function`

# 0.0.4 Preview - 10/01/2024 23:00 UTC+1

- Background moves with turtle
- Set upper limits for turtle movement
- Shifted initial turtle position a little to the right

# 0.0.3 Preview - 08/01/2024 17:00 UTC+1

- Respond to any pointing device on browsers with `PointerEvent` support (Edge/Chrome)

# 0.0.2 Preview - 05/01/2024 12:15 UTC+1

- Prevent default touch behavior

# 0.0.1 Preview - 04/01/2024 23:15 UTC+1

- Added experimental support for touchscreen swipes

# 0.0.0 Preview - 03/01/2024

- Initial version with turtle movable by keyboard or mouse wheel/touchpad gestures
