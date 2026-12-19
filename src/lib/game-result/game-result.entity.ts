import { TaonSessionUserEntity } from '@taon-dev/session/src';
import {
  Column,
  CreateDateColumn,
  Index,
  JoinColumn,
  ManyToOne,
  TaonBaseAbstractEntity,
  TaonEntity,
} from 'taon/src';

@TaonEntity<GameResultEntity>({
  className: 'GameResultEntity',
  createTable: true,
})
//#region @websql
@Index(['gameId'], { unique: true })
@Index(['puzzleSize', 'durationMs', 'movesCount'])
@Index(['playerId', 'puzzleSize', 'durationMs'])
//#endregion
export class GameResultEntity extends TaonBaseAbstractEntity<GameResultEntity> {
  //#region @websql
  @Column({ type: 'integer' })
  //#endregion
  playerId!: number;

  //#region @websql
  @ManyToOne(() => TaonSessionUserEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'playerId' })
  //#endregion
  player!: TaonSessionUserEntity;

  //#region @websql
  @Column({ type: 'varchar', length: 36 })
  //#endregion
  gameId!: string;

  //#region @websql
  @Column({ type: 'integer' })
  //#endregion
  puzzleSize!: number;

  //#region @websql
  @Column({ type: 'varchar', length: 2048 })
  //#endregion
  pictureId!: string;

  //#region @websql
  @Column({ type: 'integer' })
  //#endregion
  durationMs!: number;

  //#region @websql
  @Column({ type: 'integer' })
  //#endregion
  movesCount!: number;

  //#region @websql
  @CreateDateColumn()
  //#endregion
  createdAt!: Date;
}
