import { Component, inject, OnInit } from '@angular/core';
import { PostsService } from '../../../../core/auth/service/posts.service';
import { Post } from '../../../../core/models/post.interface';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommentPostComponent } from './comment-post/comment-post.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-feed-content',
  imports: [ReactiveFormsModule,CommentPostComponent, RouterLink],
  templateUrl: './feed-content.component.html',
  styleUrl: './feed-content.component.css',
})
export class FeedContentComponent implements OnInit {
    private readonly postsService = inject(PostsService);

    content:FormControl = new FormControl("")
    privacy:FormControl = new FormControl("public")
    userName:string ="";
    userNickname:string="";
    userPhoto:string = "";
    postList:Post[] = [];
    userId : string = "";
    saveFile!:File
    imgUrl:string | ArrayBuffer | null | undefined
  ngOnInit(): void {
    this.getAllPostData()
    this.userId = JSON.parse(localStorage.getItem('socialUser')!)?._id
    this.userName = JSON.parse(localStorage.getItem('socialUser')!)?.name
    this.userNickname = JSON.parse(localStorage.getItem('socialUser')!)?.username
    this.userPhoto = JSON.parse(localStorage.getItem('socialUser')!)?.photo
    
  }
  getAllPostData():void{
    this.postsService.getAllPosts().subscribe({
      next:(res)=>{
        console.log(res.data.posts)
        this.postList = res.data.posts;
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }

  changeImg(e:Event):void{

   let inPut =  e.target as HTMLInputElement
    if(inPut.files && inPut.files.length > 0){
      this.saveFile = inPut.files[0]

      let fileReader = new FileReader();

      fileReader.readAsDataURL(this.saveFile);

      fileReader.onload=(e:ProgressEvent<FileReader>)=>{
       this.imgUrl = e.target?.result
      }
    }
   
  }
  removeImg():void{
    this.imgUrl = null
  }

  submitForm(e:Event , form:HTMLFormElement):void{
    e.preventDefault();
    console.log(this.content.value)
    console.log(this.privacy.value)
    console.log(this.saveFile)
    let formData = new FormData();

    if(this.content.value){
      formData.append('body' , this.content.value)
    }
    if(this.saveFile){
      formData.append('image' , this.saveFile)
    }
    if(this.privacy.value){
      formData.append('privacy',this.privacy.value)
    }
    this.postsService.createPost(formData).subscribe({
      next:(res)=>{
        console.log(res)
        if(res.success){
          this.getAllPostData();
          this.imgUrl = null
          form.reset();
        }
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }

  deletePostItem(id:string):void{
    this.postsService.deletePost(id).subscribe({
      next:(res)=>{
        console.log(res)
        if(res.success){
          this.getAllPostData()
        }
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }
}
