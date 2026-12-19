import { Service } from '@angular/core';
import { ISkill } from '../inerfaces/iskill';

@Service()
export class SkillService {
  skills: ISkill[] = [
    {
      title: 'Angular',
      category: 'Frontend Development',
    },
    {
      title: 'TypeScript',
      category: 'Frontend Development',
    },
    {
      title: 'JavaScript',
      category: 'Frontend Development',
    },
    {
      title: 'HTML5',
      category: 'Frontend Development',
    },
    {
      title: 'CSS3',
      category: 'Frontend Development',
    },
    {
      title: 'SCSS',
      category: 'Frontend Development',
    },
    {
      title: 'Bootstrap',
      category: 'Frontend Development',
    },
    {
      title: 'RxJS',
      category: 'Frontend Development',
    },
    {
      title: 'C#',
      category: 'Backend Development',
    },
    {
      title: 'ASP.NET Core#',
      category: 'Backend Development',
    },
    {
      title: 'Web API',
      category: 'Backend Development',
    },
    {
      title: 'Entity Framework Core',
      category: 'Backend Development',
    },
    {
      title: 'LINQ',
      category: 'Backend Development',
    },
    {
      title: 'RESTful APIs',
      category: 'Backend Development',
    },
    {
      title: 'JWT',
      category: 'Backend Development',
    },
    {
      title: 'SignalR',
      category: 'Backend Development',
    },
    {
      title: 'OOP',
      category: 'Software Engineering',
    },
    {
      title: 'SOLID',
      category: 'Software Engineering',
    },
    {
      title: 'Clean Code',
      category: 'Software Engineering',
    },
    {
      title: 'Design Patterns',
      category: 'Software Engineering',
    },
    {
      title: 'Dependency Injection',
      category: 'Software Engineering',
    },
    {
      title: 'Clean Architecture',
      category: 'Software Engineering',
    },
    {
      title: 'Unit Testing',
      category: 'Software Engineering',
    },
    {
      title: 'Git',
      category: 'Tools',
    },
    {
      title: 'GitHub',
      category: 'Tools',
    },
    {
      title: 'Swagger',
      category: 'Tools',
    },
    {
      title: 'Postman',
      category: 'Tools',
    },
    {
      title: 'Visual Studio',
      category: 'Tools',
    },
    {
      title: 'VS Code',
      category: 'Tools',
    },
  ];
}
