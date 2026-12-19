import { Component } from '@angular/core';
import { SkillService } from '../../services/skill-service';
import { ISkill } from '../../inerfaces/iskill';

@Component({
  imports: [],
  selector: 'app-skills',
  styleUrl: './skills.scss',
  templateUrl: './skills.html',
})
export class Skills {
  skills: ISkill[];
  constructor(private _skillService: SkillService) {
    this.skills = this._skillService.skills;
  }
}
