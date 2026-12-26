import { Component } from '@angular/core'
import { httpResource } from '@angular/common/http'
import { environment } from '../../../../environments/environment.development'

interface IUserRow {
  _id: string
  name: string
  email: string
  role: string
  isConfirmed?: boolean
}

@Component({
  imports: [],
  selector: 'app-manage-users',
  styleUrl: './manage-users.css',
  templateUrl: './manage-users.html',
})
export class ManageUsers {
  private apiLink = `${environment.apiLink}/users`
  users = httpResource<{ data: IUserRow[] }>(() => this.apiLink)
}