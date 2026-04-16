import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { Header } from "./header/header";
import { User } from "./user/user";
import { TaksComponent } from "./taks/taks";
import { App } from "./app";


@NgModule({
  declarations: [App],
  bootstrap: [App],
  imports: [BrowserModule, Header, User, TaksComponent]
})
export class AppModule {

}