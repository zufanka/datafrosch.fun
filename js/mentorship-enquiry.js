(function () {
    const form = document.getElementById('mentoring-enquiry');
    const status = document.getElementById('enquiry-status');
    const fields = form.elements;

    for (const field of [fields.namedItem('name'), fields.project]) {
        field.addEventListener('input', () => field.setCustomValidity(''));
    }

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const name = fields.namedItem('name');
        const project = fields.project;
        name.setCustomValidity(name.value.trim() ? '' : 'Please enter your name.');
        project.setCustomValidity(project.value.trim() ? '' : 'Please tell us a little about what you need.');
        if (!form.reportValidity()) return;

        const mentor = fields.mentor.selectedOptions[0].textContent;
        const subject = encodeURIComponent(`Mentoring enquiry: ${mentor}`);
        const body = encodeURIComponent([
            `Name: ${name.value.trim()}`,
            `Reply email: ${fields.email.value.trim()}`,
            `Mentor preference: ${mentor}`,
            '',
            project.value.trim()
        ].join('\n').replace(/\r?\n/g, '\r\n'));
        const contactId = fields.mentor.value === 'jonathan' ? 'email-jonathan' : 'email-ada';
        const contact = document.getElementById(contactId).href;
        status.textContent = 'Nothing has been sent yet. If no draft opens, use one of the email links below.';
        window.location.href = `${contact}?subject=${subject}&body=${body}`;
    });

    form.hidden = false;
})();
