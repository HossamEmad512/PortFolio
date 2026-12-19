import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-contact',
  styleUrl: './contact.scss',
  templateUrl: './contact.html',
})
export class Contact {
  contact = {
    name: '',
    email: '',
    message: '',
  };

  sendMessage() {
    const email = '7sam3mad@gmail.com';

    const subject = encodeURIComponent(`Portfolio Contact - ${this.contact.name}`);

    const body = encodeURIComponent(
      `Hello,

Name: ${this.contact.name}
Email: ${this.contact.email}

Message:
${this.contact.message}

Best regards,
${this.contact.name}`,
    );

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }
}
