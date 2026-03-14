document.addEventListener('DOMContentLoaded', function () {
    const submitBtn = document.querySelector('#applyModal .btn-primary');
    const form = document.querySelector('#applyModal form');

    submitBtn.addEventListener('click', function () {
        if (form.checkValidity()) {
            alert('Application submitted successfully!');
            const modal = bootstrap.Modal.getInstance(document.getElementById('applyModal'));
            modal.hide();
        } else {
            form.reportValidity();
        }
    });
});

