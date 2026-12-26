import { httpResource } from '@angular/common/http'
import { Service } from '@angular/core'
import { environment } from '../../environments/environment.development'
import { ApiResponse } from '../models/api-response'
import { IStats } from '../models/iorder'

@Service()
export class StatsService {
  apiLink = `${environment.apiLink}/stats`
  stats = httpResource<ApiResponse<IStats>>(() => this.apiLink)
}
