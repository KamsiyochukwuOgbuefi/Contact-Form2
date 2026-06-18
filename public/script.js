
const fullname = document.querySelector('#name');
const email = document.querySelector('#email');
const phone = document.querySelector('#phone');
const subject = document.querySelector('#subject');
const message = document.querySelector('#message');
const form = document.querySelector('#form');
const submitBtn = document.querySelector('#button');
const btnLabel = submitBtn.querySelector('.btn-label');
const success = document.querySelector('.success');


const ERROR_CLASSES = ['border-rose', 'ring-[5px]', 'ring-rose/[0.18]'];
const SUCCESS_CLASSES = ['border-sage', 'ring-[5px]', 'ring-sage/[0.18]'];

const fields = [
    { input: fullname, errorEl: document.querySelector('#name-error') },
    { input: email, errorEl: document.querySelector('#email-error') },
    { input: phone, errorEl: document.querySelector('#phone-error') },
    { input: subject, errorEl: document.querySelector('#subject-error') },
    { input: message, errorEl: document.querySelector('#message-error') },
];

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^\+?[\d\s\-()]{7,20}$/;

let successTimeoutId = null;


function showError(field, msg) {
    field.errorEl.textContent = msg;
    field.errorEl.classList.remove('hidden');
    field.input.classList.remove(...SUCCESS_CLASSES);
    field.input.classList.add(...ERROR_CLASSES);
    field.input.setAttribute('aria-invalid', 'true');
}

function clearError(field) {
    field.errorEl.textContent = '';
    field.errorEl.classList.add('hidden');
    field.input.classList.remove(...ERROR_CLASSES);
    field.input.removeAttribute('aria-invalid');
}

function markSuccess(field) {
    field.input.classList.add(...SUCCESS_CLASSES);
}

function resetFieldStyles() {
    fields.forEach(({ input }) => {
        input.classList.remove(...ERROR_CLASSES, ...SUCCESS_CLASSES);
        input.removeAttribute('aria-invalid');
    });
}

function validateField(field) {
    const value = field.input.value.trim();

    switch (field.input) {
        case fullname:
            if (value.length < 2) {
                showError(field, 'Please enter your full name.');
                return false;
            }
            if (value.length < 6) {
                showError(field, 'Name should be at least 6 characters.');
                return false;
            }
            break;

        case email:
            if (!value) {
                showError(field, 'Please enter your email address.');
                return false;
            }
            if (!emailRegex.test(value)) {
                showError(field, 'Please enter a valid email address.');
                return false;
            }
            break;

        case phone:
            if (!value) {
                showError(field, 'Please enter your phone number.');
                return false;
            }
            if (!phoneRegex.test(value)) {
                showError(field, 'Please enter a valid phone number.');
                return false;
            }
            break;

        case subject:
            if (!value) {
                showError(field, 'Please enter a subject.');
                return false;
            }
            break;

        case message:
            if (!value) {
                showError(field, 'Please enter a message.');
                return false;
            }
            if (value.length < 10) {
                showError(field, 'Message should be at least 10 characters.');
                return false;
            }
            break;
    }

    clearError(field);

    field.input.classList.remove(...ERROR_CLASSES);
    field.input.classList.add(...SUCCESS_CLASSES);

    return true;
}

function setLoading(isLoading) {
    submitBtn.disabled = isLoading;
    if (isLoading) {
        btnLabel.textContent = 'Sending...';
        submitBtn.insertAdjacentHTML(
            'afterbegin',
            '<span class="spinner inline-block w-4 h-4 rounded-full border-2 border-ink/25 border-t-ink animate-spin" aria-hidden="true"></span>'
        );
    } else {
        const spinner = submitBtn.querySelector('.spinner');
        if (spinner) spinner.remove();
        btnLabel.textContent = 'Submit';
    }
}

fields.forEach((field) => {
    field.input.addEventListener('blur', () => {
        if (field.input.value.trim() !== '') {
            validateField(field);
        }
    });

    field.input.addEventListener('input', () => {
        const value = field.input.value.trim();

        if (!value) {
            clearError(field);
            field.input.classList.remove(
                ...ERROR_CLASSES,
                ...SUCCESS_CLASSES
            );
            return;
        }

        validateField(field);
    });
});

form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (successTimeoutId) clearTimeout(successTimeoutId);
    success.classList.add('hidden');
    resetFieldStyles();

    let isValid = true;
    let firstInvalid = null;

    fields.forEach((field) => {
        const fieldIsValid = validateField(field);
        if (!fieldIsValid) {
            isValid = false;
            if (!firstInvalid) firstInvalid = field.input;
        }
    });

    if (!isValid) {
        firstInvalid.focus();
        return;
    }

    fields.forEach(markSuccess);
    setLoading(true);

    setTimeout(() => {
        setLoading(false);
        success.textContent = 'Form submitted successfully!';
        success.classList.remove('hidden');
        form.reset();
        resetFieldStyles();

        successTimeoutId = setTimeout(() => {
            success.classList.add('hidden');
            success.textContent = '';
        }, 4000);
    }, 1000);
});
