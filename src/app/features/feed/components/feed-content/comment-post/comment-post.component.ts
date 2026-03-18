import { FormControl, ReactiveFormsModule, ɵInternalFormsSharedModule } from '@angular/forms';
import { Component, inject, Input, OnInit } from '@angular/core';
import { CommentsService } from './comments.service';
import { Comment } from './comment.interface';

@Component({
  selector: 'app-comment-post',
  imports: [ɵInternalFormsSharedModule , ReactiveFormsModule],
  templateUrl: './comment-post.component.html',
  styleUrl: './comment-post.component.css',
})
export class CommentPostComponent implements OnInit{
  private readonly commentsService = inject(CommentsService);
  content:FormControl = new FormControl("");
  saveFile!:File
  imgUrl:string | ArrayBuffer | null | undefined
@Input() postId:string=""

 commentsList:Comment[] = []

  ngOnInit(): void {
    this.getCommentPost();

  }

  getCommentPost():void{
    this.commentsService.getPostComment(this.postId).subscribe({
      next:(res)=>{
        console.log(res)
       this.commentsList = res.data.comments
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
    
    console.log(this.saveFile)
    let formData = new FormData();

    if(this.content.value){
      formData.append('content' , this.content.value)
    }
    if(this.saveFile){
      formData.append('image' , this.saveFile)
    }
   
    this.commentsService.creatteComment(this.postId ,formData ).subscribe({
      next:(res)=>{
        console.log(res)
        if(res.success){
          this.getCommentPost();
          this.imgUrl = null
          form.reset();
        }
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }

}
