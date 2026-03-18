import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class FollowersService {
  private readonly httpClient = inject(HttpClient)

  header: object = {
      headers:{
        'AUTHORIZATION' : `Bearer ${localStorage.getItem('socialToken')}`
      }
    }
  getfollwers():Observable<any>{
    return this.httpClient.get(environment.baseUrl + '/users/suggestions?limit=10', this.header)
  }
}
