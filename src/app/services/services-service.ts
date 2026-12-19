import { Service } from '@angular/core';
import { IService } from '../inerfaces/iservice';

@Service()
export class ServicesService {
  Services: IService[] = [
    {
      title: 'Web Application Development',
      description:
        'Building responsive and scalable web applications using Angular and ASP.NET Core.',
    },
    {
      title: 'Backend Development',
      description: 'Developing RESTful APIs, business logic, authentication, and backend services.',
    },
    {
      title: 'Database Design & Management',
      description:
        'Designing relational databases, optimizing queries, and managing data using SQL Server.',
    },
    {
      title: 'Frontend Development',
      description:
        'Creating modern user interfaces with Angular, TypeScript, HTML, SCSS, and Bootstrap.',
    },
    {
      title: 'Authentication & Authorization',
      description:
        'Implementing secure authentication, JWT, role-based access control, and permissions.',
    },
    {
      title: 'API Integration',
      description: 'Integrating third-party APIs, payment gateways, and external services.',
    },
  ];
}
