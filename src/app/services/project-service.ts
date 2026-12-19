import { Service } from '@angular/core';
import { IProject } from '../inerfaces/iproject';

@Service()
export class ProjectService {
  projects: IProject[] = [
    {
      title: 'Restaurant Management System',
      description: [
        `Developed a full-stack restaurant management system using Angular and ASP.NET
Core Web API.
`,
        `Implemented RESTful APIs for restaurant, menu, order, employee, and sales
management.`,
        `Applied Layered Architecture, Repository Pattern, and Dependency Injection to
ensure maintainable and scalable code.
`,
        `Implemented authentication and role-based authorization using ASP.NET Core
Identity for restaurant owners and employees.
`,
        `Integrated Angular frontend services with backend APIs and SQL Server database.
`,
      ],
      category: 'Full-Stack Development',
      githubUrl: 'https://github.com/HossamEmad512/ResturantMangementSystem',
      imageUrls: [],
      technologies: ['c#', 'ASP.NET web API', 'SQL', 'Entity Framework'],
    },
    {
      title: 'Talabat (E-commerce API)',
      description: [
        `Built an API for browsing products and shopping online, with Identity and payment
integration.
`,
        `Applied Repository, Unit of Work, Dependency Injection and AutoMapper`,
        `Implemented JWT-based authentication and authorization for secure API access.
`,
      ],
      category: 'Backend Development',
      githubUrl: 'https://github.com/HossamEmad512/Talabat',
      imageUrls: [],
      technologies: ['c#', 'ASP.NET web API', 'SQL', 'Entity Framework', 'Redis'],
    },
    {
      title: 'Business Management System',
      description: [
        `Built create, update and delete features for departments and employees.`,
        `Used Identity, repositories, Dependency Injection and AutoMapper.
`,
      ],
      category: 'Backend Development',
      githubUrl: '',
      imageUrls: [],
      technologies: ['c#', 'ASP.NET web MVC', 'SQL', 'Entity Framework'],
    },
    {
      title: 'E-Commerce',
      description: [`online store with Angular, TypeScript and Owl Carousel.`],
      category: 'Frontend Development',
      githubUrl: 'https://github.com/HossamEmad512/e-commerce',
      imageUrls: [],
      technologies: [`Angular`, `TypeScript`, `JavaScript`, `SCSS`, `Bootstrap`, `HTML`],
    },
    {
      title: 'DevFolio',
      description: [`personal portfolio with Angular, Bootstrap and Font Awesome`],
      category: 'Frontend Development',
      githubUrl: 'https://github.com/HossamEmad512/DevFolio',
      imageUrls: [],
      technologies: [`Angular`, `TypeScript`, `JavaScript`, `SCSS`, `Bootstrap`, `Wow JS`, `HTML`],
    },
    // {
    //   title: '',
    //   description: [],
    //   category: '',
    //   githubUrl: '',
    //   imageUrls: [],
    //   technologies: [],
    // },
  ];
}
