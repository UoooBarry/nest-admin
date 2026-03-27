import { Entity, Column } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { UserStatus } from '../enums/user-status.enum';
import * as bcrypt from 'bcrypt';

@Entity('users')
export class User extends BaseEntity {
  @Column({ unique: true })
  username: string;

  @Column({ select: false, length: 255 })
  passwordHash: string;

  @Column({ nullable: true })
  nickname: string;

  @Column({
    type: 'enum',
    enum: UserStatus,
    default: UserStatus.ENABLED,
  })
  status: UserStatus;

  @Column({ nullable: true })
  remark: string;

  private _password: string;

  set password(val: string) {
    this._password = val;
    const salt = bcrypt.genSaltSync(10);
    this.passwordHash = bcrypt.hashSync(val, salt);
  }

  get password(): string {
    return this._password;
  }
}
