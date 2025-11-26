import { Routes } from '@angular/router';
import { IncidentReportComponent } from './incident-report/incident-report.component';
import { ReliefDistributionComponent } from './relief-distribution/relief-distribution.component';
import { EvacuationCenterComponent } from './evacuation-center/evacuation-center.component';

export const routes: Routes = [
  { path: '', redirectTo: '/incidents', pathMatch: 'full' },
  { path: 'incidents-record', component: IncidentReportComponent },
  { path: 'relief-distribution', component: ReliefDistributionComponent },
  { path: 'evacuation-center', component: EvacuationCenterComponent }
];
