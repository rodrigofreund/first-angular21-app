import { Component, signal } from '@angular/core';
import { Header } from './header/header';
import { User } from './user/user';
import { DUMMY_USERS } from './user/dummy-users';
import { TaksComponent } from "./taks/taks";
import { UserVo } from './user/user.model';

@Component({
  selector: 'app-root',
  imports: [Header, User, TaksComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  protected readonly title = signal('first-angular-app');
  protected readonly users = DUMMY_USERS;

  selectedUser = signal<UserVo>({} as UserVo);

  onSelectUser(userId: string) {
    console.log('Selected user with id: ' + userId);
    this.selectedUser.set(this.users.find(user => user.id === userId)!);
  }

}
