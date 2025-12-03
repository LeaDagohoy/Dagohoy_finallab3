import { Routes } from '@angular/router';
import { DailyServiceRecordComponent } from './daily-service-record/daily-service-record.component';
import { RabiesCaseComponent } from './rabies-case/rabies-case.component';
import { WaterAnalysisComponent } from './water-analysis/water-analysis.component';

export const routes: Routes = [
  { path: '', redirectTo: 'daily-service', pathMatch: 'full' },
  { path: 'daily-service', component: DailyServiceRecordComponent },
  { path: 'rabies-case', component: RabiesCaseComponent },
  { path: 'water-analysis', component: WaterAnalysisComponent }
];
