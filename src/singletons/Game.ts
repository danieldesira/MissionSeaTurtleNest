import type Obstacle from "../characters/abstract/Obstacle";
import type Prey from "../characters/abstract/Prey";
import type { INonMainCharacter } from "../characters/interfaces";
import type { ILevel } from "../levels/interfaces";
import CurrentGameCharacterList from "../characters/CurrentGameCharacterList";
import Turtle from "../characters/Turtle";
import { eventEmitter } from "../events/EventEmitter";
import { paintLevelBg } from "../levels/background";
import { createLevelInstance, levelExists } from "../levels/levels";
import {
  checkIfBestPersonalScore,
  deleteLastGameAndSaveScore,
  cacheGameProgress,
} from "../utils/gameplay";
import { restoreGameProgress } from "../utils/gameProgressRecovery";
import { resizeCanvas, vibrate } from "../utils/generic";
import { launchCustomDialog } from "../ui/customDialog";
import {
  getCanvas,
  launchGameEndDialog,
  launchHeartMatingAnimation,
} from "../ui/gameplay";
import { toggleMode } from "../ui/mainMenu";
import { hideOverlay, showOverlay } from "../ui/overlay";
import { showXpUpdate, updateXpSpan } from "../ui/xp";
import { GameLossReason } from "../events/types";
import { showErrorNotice } from "../ui/waitingNotice";
import { levelStartSnapshot } from "../inMemoryStores/LevelStartSnapshot";
import { showResetCurrentGameDialog } from "../ui/resetCurrentGameDialog";
import { checkIfGamePadButtonPressed } from "../utils/controls";

type GameOptions = {
  canvas: HTMLCanvasElement;
  isNewGame: boolean;
};

class Game {
  private constructor() {
    this._turtle = new Turtle();
    this.reset();
  }

  private static _instance: Game | null = null;
  private _animationTimer: number = 0;
  private _turtle: Turtle;
  private _level: ILevel | null = null;
  private _xp: number = 0;
  private _currentLevelNo: number = 1;
  private _isPaused: boolean = false;
  private _isGameScreenActive: boolean = false;
  private _isPersonalBest: boolean = false;
  private _currentFrameCount: number = 0;
  private _currentGameCharacterList: CurrentGameCharacterList =
    new CurrentGameCharacterList();
  private _cleanCollisionEventHandler: () => void = () => {};
  private _cleanMateDeathEventHandler: () => void = () => {};
  private _interactions: Record<string, number> = {};
  private _remainingLevelResets: number = 3;

  static get instance() {
    if (!this._instance) {
      this._instance = new Game();
    }
    return this._instance;
  }

  get turtle() {
    return this._turtle;
  }

  get level() {
    return this._level;
  }

  get xp() {
    return this._xp;
  }

  set xp(value) {
    this._xp = value;
  }

  get currentLevelNo() {
    return this._currentLevelNo;
  }

  set currentLevelNo(value) {
    this._currentLevelNo = value;
  }

  get isPaused() {
    return this._isPaused;
  }

  get isGameScreenActive() {
    return this._isGameScreenActive;
  }

  set isPersonalBest(value) {
    this._isPersonalBest = value;
  }

  get isPersonalBest() {
    return this._isPersonalBest;
  }

  get currentGameCharacterList() {
    return this._currentGameCharacterList;
  }

  get timeInSeconds() {
    return Math.floor(this._currentFrameCount / 60);
  }

  set timeInSeconds(value) {
    this._currentFrameCount = value * 60;
  }

  get interactions() {
    return this._interactions;
  }

  set interactions(value) {
    this._interactions = value;
  }

  get remainingLevelResets() {
    return this._remainingLevelResets;
  }

  set remainingLevelResets(value) {
    this._remainingLevelResets = value;
  }

  reset() {
    this._currentLevelNo = 1;
    this._xp = 0;
    this._isPersonalBest = false;
    this._turtle.resetDirection();
    this._turtle.resetGauges();
    this._turtle.isMama = false;
    this._currentFrameCount = 0;
    this._currentGameCharacterList = new CurrentGameCharacterList();
    this._level = null;
    this._interactions = {};
    this._remainingLevelResets = 3;
  }

  pause() {
    this._isPaused = true;
  }

  resume() {
    this._isPaused = false;
  }

  incrementCurrentLevelNo() {
    this._currentLevelNo++;
  }

  gainPoints(xp: number) {
    this._xp += xp;
    showXpUpdate(xp);
  }

  async loadNewLevel(
    context: CanvasRenderingContext2D,
    isFreshLevel: boolean = true,
  ) {
    showOverlay(`Loading level ${this.currentLevelNo}`);
    try {
      this._level = createLevelInstance(this._currentLevelNo);
      if (this._level) {
        await this._level.init(context, isFreshLevel);
      }
      if (isFreshLevel) {
        this._turtle.resetDirection();
        this._turtle.x = 50;
        this._turtle.y = (this._level?.bgImg?.height ?? 0) / 2;
      }
      levelStartSnapshot.save();
    } catch (error) {
      showErrorNotice(error as string, 500);
    } finally {
      hideOverlay();
    }
  }

  async start({ canvas, isNewGame }: GameOptions) {
    try {
      this.reset();

      this.setupEvents();

      await this._turtle.loadImage();

      if (!isNewGame) {
        restoreGameProgress();
      }

      this._isGameScreenActive = true;

      this.runGameLoop(canvas);
    } catch (error) {
      console.error(error);
    }
  }

  exit() {
    this._isGameScreenActive = false;
    this.clearAnimationFrameTimer();
    this.teardownEvents();
  }

  private clearAnimationFrameTimer() {
    cancelAnimationFrame(this._animationTimer);
  }

  private async runGameLoop(canvas: HTMLCanvasElement) {
    if (!this._isGameScreenActive) {
      this.clearAnimationFrameTimer();
      return;
    }

    if (!this._isPaused) {
      cacheGameProgress();

      if (!this._level) {
        await this.loadNewLevel(
          canvas.getContext("2d") as CanvasRenderingContext2D,
          this._currentGameCharacterList.characters.size === 0,
        );
        resizeCanvas(canvas, this._level!.bgImg ?? new Image());
      }

      checkIfGamePadButtonPressed();

      const gameRunning = await this.checkTurtleAndGameProgress();
      const context = canvas.getContext("2d") as CanvasRenderingContext2D;

      paintLevelBg({ canvas, context });
      this._turtle.paint(context);
      this._currentGameCharacterList.paintCharacters(context);

      if (!gameRunning) {
        this.clearAnimationFrameTimer();
        return;
      }
    }

    this._animationTimer = requestAnimationFrame(
      async () => await this.runGameLoop(canvas),
    );
  }

  private async checkTurtleAndGameProgress() {
    const mainCharacter = this._turtle;

    mainCharacter.useFood();
    mainCharacter.recoverApetite();

    if (mainCharacter.foodGauge <= 0) {
      return this.handleTurtleDeath("out_of_food");
    }

    if (mainCharacter.oxygenGauge <= 0) {
      return this.handleTurtleDeath("out_of_oxygen");
    }

    if (mainCharacter.lifeGauge <= 0) {
      return this.handleTurtleDeath("damage");
    }

    if (mainCharacter.y - (mainCharacter.image?.height ?? 0) <= 0) {
      mainCharacter.breath();
    } else {
      mainCharacter.useOxygen();
    }

    this._currentGameCharacterList.checkIfTurtleMeetsCharacters();
    this._currentGameCharacterList.checkProspectiveMates();

    this._currentGameCharacterList.moveCharacters();

    if (this._currentFrameCount % (60 * 30) === 0) {
      this._level?.spawnPer30SecondObstacles();
    }

    this.incrementFrameCount();

    const backgroundImage = this._level?.bgImg;
    if (
      backgroundImage &&
      mainCharacter.x + mainCharacter.width / 2 >= backgroundImage.width
    ) {
      return await this.handleOffBgWidth();
    }

    return true;
  }

  private async handleOffBgWidth() {
    if (this._level?.objectivesMet()) {
      this.gainPoints(this._level.points);
      updateXpSpan();
      this.incrementCurrentLevelNo();
      this._currentGameCharacterList.reset();
      if (levelExists(this._currentLevelNo)) {
        const context = getCanvas()?.getContext(
          "2d",
        ) as CanvasRenderingContext2D;
        await this.loadNewLevel(context);
        return true;
      } else {
        this.handleWin();
        return false;
      }
    } else {
      return true;
    }
  }

  private handleTurtleDeath(reason: GameLossReason) {
    if (this._remainingLevelResets > 0) {
      levelStartSnapshot.resetCurrentLevel();
      showResetCurrentGameDialog(this._remainingLevelResets);
      return true;
    } else {
      this.handleLoss(reason);
      return false;
    }
  }

  private handleLoss(reason: GameLossReason) {
    this.handleGameEnd();
    const dialogContent: Record<
      GameLossReason,
      { title: string; instruction: string }
    > = {
      out_of_food: {
        title: "Out of Food",
        instruction: "eat more food.",
      },
      out_of_oxygen: {
        title: "Out of Oxygen",
        instruction: " resurface more periodically",
      },
      damage: {
        title: "Too Much Damage",
        instruction: "stay clear of obstacles",
      },
      mate_died_before_mating: {
        title: "Mate died before Mating",
        instruction: "mate earlier",
      },
    };
    const { title, instruction } = dialogContent[reason];
    launchGameEndDialog({
      title,
      text: `You lose! Better luck and ${instruction} next time. `,
    });
  }

  private handleWin() {
    const completeWithin5Mins = this.timeInSeconds <= 60 * 5;
    this._xp += completeWithin5Mins ? 300 : 0;
    const remainingResetsRewards = this._remainingLevelResets * 50;
    this._xp += remainingResetsRewards;
    const perfectGame = this._remainingLevelResets === 3;
    this._xp += perfectGame ? 200 : 0;

    this.handleGameEnd();

    launchGameEndDialog({
      title: "Game Complete",
      text: "You win. Congratulations!",
      completeWithin5Mins,
      remainingResetsRewards,
      perfectGame,
    });
  }

  private async handleGameEnd() {
    checkIfBestPersonalScore();
    this.exit();
    toggleMode("menu");

    await deleteLastGameAndSaveScore();
  }

  private incrementFrameCount() {
    this._currentFrameCount++;
  }

  private setupEvents() {
    this._cleanCollisionEventHandler = eventEmitter.on(
      "collision",
      ({ character }) => {
        switch (character.gameClassification) {
          case "Mate":
            if (!this._turtle.isMama) {
              launchHeartMatingAnimation();
              this._turtle.isMama = true;
              this.addReducePoints(character.points);
              this.addInteraction(character);
            }
            break;
          case "Obstacle":
            this._turtle.takeDamage((character as Obstacle).damage);
            this.handlePreyObstacleConsumption(character);
            this.addReducePoints(character.points);
            vibrate();
            this.addInteraction(character);
            break;
          case "Prey":
          case "PackPrey":
            if (this._turtle.apetiteGauge - character.stomachImpact > 0) {
              this._turtle.eat((character as Prey).foodValue);
              this.handlePreyObstacleConsumption(character);
              this.addReducePoints(character.points);
              this.addInteraction(character);
            }
            break;
        }
      },
    );

    this._cleanMateDeathEventHandler = eventEmitter.on(
      "mateDeath",
      ({ character }) => {
        game.currentGameCharacterList.characters.delete(character);

        if (!this._turtle.isMama) {
          this.handleTurtleDeath("mate_died_before_mating");
        } else {
          launchCustomDialog(
            "Mate died",
            "But at least you are a mama. Survive to preserve the species!",
          );
        }
      },
    );
  }

  private handlePreyObstacleConsumption(character: INonMainCharacter) {
    this._turtle.decrementApetite(character.stomachImpact);
    this._currentGameCharacterList.characters.delete(character);
  }

  private addReducePoints(points: number) {
    this.gainPoints(points);
    updateXpSpan();
  }

  private teardownEvents() {
    this._cleanCollisionEventHandler();
    this._cleanMateDeathEventHandler();
  }

  private addInteraction(character: INonMainCharacter) {
    this._interactions[character.type] = !this._interactions[character.type]
      ? 1
      : this._interactions[character.type] + 1;
  }
}

export const game = new Proxy<Game>({} as Game, {
  get(target: Game, prop: string | symbol) {
    return Reflect.get(Game.instance, prop);
  },
  set(target: Game, prop: string | symbol, value: unknown) {
    return Reflect.set(Game.instance, prop, value);
  },
});
