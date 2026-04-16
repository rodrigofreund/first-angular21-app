import { Component, computed, Input, output } from '@angular/core';
import { DUMMY_USERS } from './dummy-users';
import { type UserVo } from './user.model';
import { Card } from "../shared/card/card";

const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);


@Component({
  selector: 'app-user',
  imports: [Card],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {

  @Input( {required:true} ) user! : UserVo;
  @Input() selected!:boolean;

  //@Output() select = new EventEmitter();
  select = output<string>();

  imagePath = computed(() => 'assets/users/' + this.user.avatar);

  onSelectUser() {
    this.select.emit(this.user.id);
  }

}
