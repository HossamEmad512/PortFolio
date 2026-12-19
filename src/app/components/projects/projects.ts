import { Component } from '@angular/core';
import { IProject } from '../../inerfaces/iproject';
import { ProjectService } from '../../services/project-service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-projects',
  styleUrl: './projects.scss',
  templateUrl: './projects.html',
})
export class Projects {
  projects: IProject[];
  constructor(private _projectService: ProjectService) {
    this.projects = this._projectService.projects;
    console.log(this.projects);
  }
}
