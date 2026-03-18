import { Component, inject, OnInit } from '@angular/core';
import { FollowersService } from './followers.service';
import { Follower } from './follower.interface';

@Component({
  selector: 'app-side-right',
  imports: [],
  templateUrl: './side-right.component.html',
  styleUrl: './side-right.component.css',
})
export class SideRightComponent implements OnInit {
  private readonly followersService = inject(FollowersService)
  fowllwers:Follower[] = []

  ngOnInit(): void {
     this.showfollowers()
  }


  showfollowers():void{
    this.followersService.getfollwers().subscribe({
      next:(res)=>{
        console.log(res.data.suggestions)
        this.fowllwers = res.data.suggestions
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }
}
