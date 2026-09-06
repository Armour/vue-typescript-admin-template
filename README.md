<p align="center">
  <img width="120" src="public/img/icons/android-chrome-512x512.png">
</p>

<p align="center">
  <a href="https://github.com/vuejs/vue">
    <img src="https://img.shields.io/badge/vue-2.6.10-brightgreen.svg" alt="vue">
  </a>
  <a href="https://github.com/ElemeFE/element">
    <img src="https://img.shields.io/badge/element--ui-2.15.1-brightgreen.svg" alt="element-ui">
  </a>
  <a href="https://circleci.com/gh/Armour/vue-typescript-admin-template/tree/master">
    <img src="https://circleci.com/gh/Armour/vue-typescript-admin-template/tree/master.svg?style=shield" alt="CircleCI">
  </a>
  <a href="http://makeapullrequest.com">
    <img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat" alt="PRs Welcome">
  </a>
  <a href="https://opensource.org/licenses/MIT">
    <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT">
  </a>
  <a href="https://github.com/Armour/Jarvis">
    <img src="https://img.shields.io/badge/Hi-Jarvis-ff69b4.svg" alt="Template from jarvis">
  </a>
</p>

English | [简体中文](./README-zh.md)

## Overview

[vue-typescript-admin-template](http://armour.github.io/vue-typescript-admin-template) is a production-ready front-end solution for admin interfaces based on [vue](https://github.com/vuejs/vue), [typescript](https://www.typescriptlang.org/) and UI Toolkit [element-ui](https://github.com/ElemeFE/element). The original Javascript version code [vue-element-admin](https://github.com/PanJiaChen/vue-element-admin/) was written by [PanJiaChen](https://github.com/PanJiaChen), many thanks to him for the awesome open source project! :)

If you want to get started with a minimal template code instead of integration solution, you can take a look at the [minimal](https://github.com/Armour/vue-typescript-admin-template/tree/minimal) branch.

## Documentation

[Docs](https://armour.github.io/vue-typescript-admin-docs)

## Live demo

[Demo](https://armour.github.io/vue-typescript-admin-template)

## Screenshots

![dashboard](./demo/dashboard.png)

## Related Projects

[Armour/vue-typescript-admin-mock-server](https://github.com/armour/vue-typescript-admin-mock-server) (mock server for this project)

[Armour/vue-typescript-admin-docs](https://github.com/armour/vue-typescript-admin-docs) (documentation source for this project)

Javascript version:

[PanJiaChen/vue-admin-template](https://github.com/PanJiaChen/vue-admin-template) (a vue2.0 minimal admin template) 

[PanJiaChen/vue-element-admin](https://github.com/PanJiaChen/vue-element-admin) (full features supported vue admin) 

[PanJiaChen/electron-vue-admin](https://github.com/PanJiaChen/electron-vue-admin) (a vue electron admin project)

## Features

```txt
- Login / Logout

- Permission Authentication
  - Page permission
  - Directive permission
  - Permission configuration page
  - Two-step login

- Multi-environment build
  - Dev / Stage / Prod

- Global Features
  - I18n
  - Dynamic themes
  - Dynamic sidebar (supports multi-level routing)
  - Dynamic breadcrumb
  - Tags-view (supports right-click operation)
  - Clipboard
  - Svg icons
  - Search
  - Screenfull
  - Settings
  - Mock data / Mock server
  - PWA support

- Components
  - Editors
    - Rich Text Editor
    - Markdown Editor
    - JSON Editor
  - Avatar Upload
  - Back To Top
  - CountTo
  - Dropzone
  - Draggable Dialog
  - Draggable Kanban
  - Draggable List
  - Draggable Select
  - ECharts
  - Mixin
  - SplitPane
  - Sticky

- Table
  - Dynamic Table
  - Draggable Table
  - Inline Edit Table
  - Complex Table

- Excel
  - Export Excel
  - Upload Excel
  - Excel Visualization

- Zip
  - Export zip

- PDF
  - Download pdf

- Dashboard
- Guide Page
- Advanced Example Page
- Error Log
- Error Page
  - 401
  - 404
```

## Preparation

You need to install [node](http://nodejs.org/) and [git](https://git-scm.com/) locally. The project is based on [typescript](https://www.typescriptlang.org/), [vue](https://vuejs.org/index.html), [vuex](https://vuex.vuejs.org/), [vue-router](https://router.vuejs.org/), [vue-cli](https://github.com/vuejs/vue-cli) , [axios](https://github.com/axios/axios) and [element-ui](https://github.com/ElemeFE/element), all request data is simulated using [faker.js](https://github.com/Marak/Faker.js).
Understanding and learning these knowledge in advance will greatly help you on using this project.

## Project Structure

```bash
├── mock/                      # mock server & mock data
├── public                     # public static assets (directly copied)
│   │── favicon.ico            # favicon
│   │── manifest.json          # PWA config file
│   └── index.html             # index.html template
├── src                        # main source code
│   ├── api                    # api service
│   ├── assets                 # module assets like fonts, images (processed by webpack)
│   ├── components             # global components
│   ├── directives             # global directives
│   ├── filters                # global filter
│   ├── icons                  # svg icons
│   ├── lang                   # i18n language
│   ├── layout                 # global layout
│   ├── pwa                    # PWA service worker related files
│   ├── router                 # router
│   ├── store                  # store
│   ├── styles                 # global css
│   ├── utils                  # global utils
│   ├── views                  # views
│   ├── App.vue                # main app component
│   ├── main.ts                # app entry file
│   ├── permission.ts          # permission authentication
│   ├── settings.ts            # setting file
│   └── shims.d.ts             # type definition shims
├── tests/                     # tests
├── .circleci/                 # automated CI configuration
├── .browserslistrc            # browserslist config file (to support Autoprefixer)
├── .editorconfig              # editor code format consistency config
├── .env.xxx                   # env variable configuration
├── .eslintrc.js               # eslint config
├── babel.config.js            # babel config
├── jest.config.js             # jest unit test config
├── package.json               # package.json
├── postcss.config.js          # postcss config
├── tsconfig.json              # typescript config
└── vue.config.js              # vue-cli config
```

## Project setup

With [yarn](https://yarnpkg.com/lang/en/) or [npm](https://www.npmjs.com/get-npm)

#### Install dependencies

```bash
yarn install
```

#### Compiles and hot-reloads for development

```bash
yarn run serve
```

#### Compiles and minifies for production

```bash
yarn run build:prod
```

#### Lints and fixes files

```bash
yarn run lint
```

#### Run your unit tests

```bash
yarn run test:unit
```

#### Generate all svg components

```bash
yarn run svg
```

#### Customize Vue configuration

See [Configuration Reference](https://cli.vuejs.org/config/).

## Browsers support

Modern browsers and Internet Explorer 10+.

| [<img src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/edge/edge_48x48.png" alt="IE / Edge" width="24px" height="24px" />](http://godban.github.io/browsers-support-badges/)</br>IE / Edge | [<img src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/firefox/firefox_48x48.png" alt="Firefox" width="24px" height="24px" />](http://godban.github.io/browsers-support-badges/)</br>Firefox | [<img src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/chrome/chrome_48x48.png" alt="Chrome" width="24px" height="24px" />](http://godban.github.io/browsers-support-badges/)</br>Chrome | [<img src="https://raw.githubusercontent.com/alrra/browser-logos/master/src/safari/safari_48x48.png" alt="Safari" width="24px" height="24px" />](http://godban.github.io/browsers-support-badges/)</br>Safari |
| --------- | --------- | --------- | --------- |
| IE10, IE11, Edge| last 2 versions| last 2 versions| last 2 versions

## Contributing

See [CONTRIBUTING.md](https://github.com/Armour/vue-typescript-admin-template/blob/master/.github/CONTRIBUTING.md)

## License

[MIT License](https://github.com/Armour/vue-typescript-admin-template/blob/master/LICENSE)


## 🌐 Web Resources & Interactive Index
- [ANIMAL BLOCK POP PUZZLE](https://ilearnworldjp.pages.dev/animal-block-pop-puzzle.html)
- [SAVE THE CROP](https://themindplay.pages.dev/save-the-crop.html)
- [INDEX10](https://themindplaying.web.app/index10.html)
- [KNIT RESCUE](https://thelearnquesters.pages.dev/knit-rescue.html)
- [EXTREME CAR DRIVING SIMULATOR](https://thequizzone.pages.dev/extreme-car-driving-simulator.html)
- [CATEGORY GITHUB IO](https://quizverses-9d2f2.web.app/category-github-io.html)
- [DUCK LUCK](https://studyquests.pages.dev/duck-luck.html)
- [CATEGORY 2048](https://iskillquest.pages.dev/category-2048.html)
- [SAVE THE BEES](https://thequizzone.pages.dev/save-the-bees.html)
- [DAILY SOLITAIRE MAHJONG CLASSIC](https://studyquests.github.io/daily-solitaire-mahjong-classic.html)
- [BFFS SPRING BREAK FASHIONISTA](https://quizverses.github.io/bffs-spring-break-fashionista.html)
- [CATEGORY FPS](https://themindzone.pages.dev/category-fps.html)
- [PAWS OFF MY CLUES](https://themindplays.pages.dev/paws-off-my-clues.html)
- [CATEGORY CUTE](https://quizverses.github.io/category-cute.html)
- [ITALIAN BRAINROT DRAG MERGE PUZZLE](https://studyquests.github.io/italian-brainrot-drag-merge-puzzle.html)
- [WATER JUNK WARRIORS](https://thelearnquesters.pages.dev/water-junk-warriors.html)
- [CITY BUILDER](https://thequizzone.pages.dev/city-builder.html)
- [WORD JAM ASSOCIATION PUZZLE](https://quizverses.github.io/word-jam-association-puzzle.html)
- [DOMINO SOLITAIRE](https://studyquests.github.io/domino-solitaire.html)
- [CATEGORY RUNNING107](https://thequizzone.pages.dev/category-running107.html)
- [HIT KNOCK DOWN](https://studyquests.github.io/hit-knock-down.html)
- [FOOTBALL DUEL](https://themindplay.github.io/football-duel.html)
- [STRATEGY OF WAR TANKS AND HELICOPTERS](https://themindplays.pages.dev/strategy-of-war-tanks-and-helicopters.html)
- [JELLY RUN 2048](https://thequizzone.pages.dev/jelly-run-2048.html)
- [GOON BALL](https://thelearnquesters.pages.dev/goon-ball.html)
- [PARKOUR WORLD 2](https://studyquests.github.io/parkour-world-2.html)
- [MAGIC CHRISTMAS TREE MATCH 3](https://quizverses.github.io/magic-christmas-tree-match-3.html)
- [CATEGORY IDLE GAMES](https://themindplays.pages.dev/category-idle-games.html)
- [NINJA OBBY PARKOUR](https://themindplays.pages.dev/ninja-obby-parkour.html)
- [PRINCESS ROYAL WEDDING](https://quizverses.github.io/princess-royal-wedding.html)
- [SNAKE CLASH](https://quizverses.github.io/snake-clash.html)
- [MY TINY LAND](https://studyquests.github.io/my-tiny-land.html)
- [DEVIL DASH](https://quizverses.github.io/devil-dash.html)
- [PRINCESSES AT HORROR SCHOOL](https://quizverses.github.io/princesses-at-horror-school.html)
- [DEAD FACES CLONE ONLINE](https://studyquests.github.io/dead-faces-clone-online.html)
- [WORD SEARCH WITH HINTS](https://studyquests.github.io/word-search-with-hints.html)
- [NITRO SPEED 2 UNDERGROUND](https://studyquests.github.io/nitro-speed-2-underground.html)
- [CATEGORY AVOID](https://quizverses.github.io/category-avoid.html)
- [TOWER OF FALL](https://studyquests.github.io/tower-of-fall.html)
- [CELEBRITY SPRING FASHION TRENDS](https://thequizzone.pages.dev/celebrity-spring-fashion-trends.html)
- [THREAD MATCH 2](https://thequizzone.pages.dev/thread-match-2.html)
- [STICKMAN ROCKET](https://studyquests.github.io/stickman-rocket.html)
- [FASHION MAKEOVER DASH](https://quizverses.github.io/fashion-makeover-dash.html)
- [MY TINY LAND](https://iskillquest.pages.dev/my-tiny-land.html)
- [CANDY JEWELS](https://studyquests.github.io/candy-jewels.html)
- [MAHJONG TOUR](https://themindplay.pages.dev/mahjong-tour.html)
- [MEMORY WARS](https://quizverses.github.io/memory-wars.html)
- [CATEGORY 1 PLAYER139](https://quizverses.github.io/category-1-player139.html)
- [DRAW BRIDGE CHALLENGE](https://studyquests.github.io/draw-bridge-challenge.html)
- [QUACKVENTURE](https://studyquests.github.io/quackventure.html)
- [REFLECT BEAM LASER LOGIC](https://quizverses.github.io/reflect-beam-laser-logic.html)
- [SEEK FIND](https://studyquests.github.io/seek-find.html)
- [END OF WORLD](https://studyquests.github.io/end-of-world.html)
- [STICKMAN DISMOUNT SIMULATOR](https://studyquests.github.io/stickman-dismount-simulator.html)
- [BLOCK CUT CLEANER](https://quizverses.github.io/block-cut-cleaner.html)
- [BLACK CAT STACKING POP](https://themindplaying.web.app/black-cat-stacking-pop.html)
- [SAND SORT COLOR PUZZLE GAME](https://thelearnquesters.pages.dev/sand-sort-color-puzzle-game.html)
- [WARPING BAT](https://thelearnquesters.pages.dev/warping-bat.html)
- [CATEGORY WAR137](https://thequizzone.pages.dev/category-war137.html)
- [RUSSIAN TREASURE HUNTER](https://themindplays.pages.dev/russian-treasure-hunter.html)
- [RAGDOLL JUMP](https://studyquests.github.io/ragdoll-jump.html)
- [SINGLE LINE PUZZLE DRAWING](https://quizverses.github.io/single-line-puzzle-drawing.html)
- [BFFS Y2K FASHION](https://themindplays.pages.dev/bffs-y2k-fashion.html)
- [SOCCER EURO CUP 2025](https://quizverses.github.io/soccer-euro-cup-2025.html)
- [TANK STRIKE WASTELAND ROGUE](https://themindplays.pages.dev/tank-strike-wasteland-rogue.html)
- [CATEGORY HUNTING16](https://quizverses.github.io/category-hunting16.html)
- [RESCUE RIFT](https://iskillquest.pages.dev/rescue-rift.html)
- [KINDER GARDEN](https://themindplaying.web.app/kinder-garden.html)
- [ON FIRE BASKETBALL SHOTS](https://themindplay.github.io/on-fire-basketball-shots.html)
- [ARCADE ROPE](https://studyquests.github.io/arcade-rope.html)
- [TURBO RACE 3D](https://themindplay.pages.dev/turbo-race-3d.html)
- [OBBY YARD SALE](https://quizverses.github.io/obby-yard-sale.html)
- [LAMPHEAD](https://studyquests.github.io/lamphead.html)
- [HIDE SEEK GO AND FIND](https://quizverses.github.io/hide-seek-go-and-find.html)
- [DADDY CACTUS](https://thelearnquesters.pages.dev/daddy-cactus.html)
- [MERGE FUSION](https://quizverses.github.io/merge-fusion.html)
- [MINI SCRAPBOOK PAPER](https://thelearnquesters.pages.dev/mini-scrapbook-paper.html)
- [COCKTAILZ](https://studyquests.github.io/cocktailz.html)
- [MAHJONG CONNECT COOKWARE](https://studyquests.github.io/mahjong-connect-cookware.html)
- [LIQUIDS SORT PUZZLE](https://thequizzone.pages.dev/liquids-sort-puzzle.html)
- [FOOD TRUCK CHEF COOKING](https://studyquests.github.io/food-truck-chef-cooking.html)
- [ARROWTIX TRAIN YOUR BRAIN](https://learnquester.pages.dev/arrowtix-train-your-brain.html)
- [CATEGORY PUZZLE 12](https://thequizzone.pages.dev/category-puzzle-12.html)
- [LUDO STAR](https://thequizzone.pages.dev/ludo-star.html)
- [CLASSIC LABYRINTH 3D MAZE](https://thelearnquesters.pages.dev/classic-labyrinth-3d-maze.html)
- [COLOR BLOCK SORT](https://themindplays.pages.dev/color-block-sort.html)
- [CATEGORY PUZZLE 11](https://quizverses.github.io/category-puzzle-11.html)
- [MY PET CARE SALON](https://themindplaying.web.app/my-pet-care-salon.html)
- [CATEGORY FOOTBALL](https://studyplayings.web.app/category-football.html)
- [COLOR BRAIN TEST GAMES](https://learnquester.github.io/color-brain-test-games.html)
- [CUTE RABBITS CHALLENGING ADVENTURE](https://thequizzone.pages.dev/cute-rabbits-challenging-adventure.html)
- [GRAND THEFT NY](https://themindplays.pages.dev/grand-theft-ny.html)
- [CIRCLE SHOOTER MASTER](https://themindplays.pages.dev/circle-shooter-master.html)
- [MERGE BRICK BREAKER](https://studyquests.github.io/merge-brick-breaker.html)
- [FAIRYLAND MERGE AND MAGIC](https://thequizzone.pages.dev/fairyland-merge-and-magic.html)
- [CRAZY VAN](https://studyplayings.pages.dev/crazy-van.html)
- [FALLING BLOCKS HALLOWEEN CHALLENGE](https://thelearnquesters.pages.dev/falling-blocks-halloween-challenge.html)
- [LAVA JUMP](https://quizverses.github.io/lava-jump.html)
- [MINETAP](https://quizverses.github.io/minetap.html)
- [KNOCK AND RUN 100 DOORS ESCAPE](https://studyquests.github.io/knock-and-run-100-doors-escape.html)
- [CATEGORY COOKING](https://studyplayings.web.app/category-cooking.html)
- [CUBE TO HOLE PUZZLE](https://studyplayings.web.app/cube-to-hole-puzzle.html)
- [FASHION BATTLE FOR SURVIVAL](https://learnquesters.pages.dev/fashion-battle-for-survival.html)
- [PALKOVIL THE WAY HOME](https://themindplays.pages.dev/palkovil-the-way-home.html)
- [TAIL GUN CHARLIE](https://thelearnquesters.pages.dev/tail-gun-charlie.html)
- [CATEGORY SHOOTER 3](https://thequizzone.pages.dev/category-shooter-3.html)
- [TERMS](https://quizverses.github.io/terms.html)
- [BLUE MUSHROOM CAT RUN](https://thelearnquesters.pages.dev/blue-mushroom-cat-run.html)
- [LINK COLOR PICTURES](https://themindplay.github.io/link-color-pictures.html)
- [MONSTER ARENA](https://themindplays.pages.dev/monster-arena.html)
- [WORD GAME 2026](https://themindplays.pages.dev/word-game-2026.html)
- [DINO EGG SHOOTER](https://thequizzone.pages.dev/dino-egg-shooter.html)
- [BACK 2 SCHOOL MAKEOVER](https://thelearnquesters.pages.dev/back-2-school-makeover.html)
- [SUSHI PUZZLE](https://learnquesters.pages.dev/sushi-puzzle.html)
- [AGE OF APES RUN](https://themindplay.github.io/age-of-apes-run.html)
- [URBAN ASSAULT FORCE](https://learnquester.github.io/urban-assault-force.html)
- [CATEGORY MAHJONG CONNECT](https://studyplayings.web.app/category-mahjong-connect.html)
- [MERGE HOTEL DEV](https://themindzone.pages.dev/merge-hotel-dev.html)
- [CATEGORY SOCCER](https://themindzone.pages.dev/category-soccer.html)
- [MONONINJA](https://quizverses.github.io/mononinja.html)
- [CATEGORY FOOD95](https://studyplayings.pages.dev/category-food95.html)
- [DOG MERGE MANIA](https://themindzone.pages.dev/dog-merge-mania.html)
- [MAGECLASH IO](https://studyquests.github.io/mageclash-io.html)
- [SAVAGE DEFENDERS](https://themindzone.pages.dev/savage-defenders.html)
- [CATEGORY 2048](https://themindzone.pages.dev/category-2048.html)
- [ORGANIZE IT](https://themindplay.pages.dev/organize-it.html)
- [RAMP CAR JUMPING](https://themindplaying.web.app/ramp-car-jumping.html)
- [PACXON NEW REALMS](https://studyquests.github.io/pacxon-new-realms.html)
- [BATTLE ARENA](https://quizverses.github.io/battle-arena.html)
- [POOPY ESCAPE THE PRISON](https://themindzone.pages.dev/poopy-escape-the-prison.html)
