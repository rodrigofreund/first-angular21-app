import { Component, signal } from '@angular/core';
import { DUMMY_USERS } from './user/dummy-users';
import { UserVo } from './user/user.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: false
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
