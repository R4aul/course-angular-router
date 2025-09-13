import { Component, OnInit } from '@angular/core';
import { AuthService } from "../../../services/auth.service";
import { User } from "../../../models/user.model";

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit{

  public user : User | null = null;

  constructor(
    private autService : AuthService,
  ){}

  ngOnInit(): void {
    this.autService.getProfile().subscribe((data)=>{
      this.user = data
    })
  }

}
