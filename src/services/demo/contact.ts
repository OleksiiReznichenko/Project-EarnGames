// THE DEMO ACCEPTS ONLY CONTACT DETAILS THAT CANNOT BELONG TO A REAL PERSON:
// DOMAINS RESERVED FOR EXAMPLES (RFC 2606) AND THE FICTIONAL 555-0100 TO 555-0199 PHONE RANGE
export const EXAMPLE_EMAIL = 'name@example.com';
export const EXAMPLE_PHONE = '+1 202 555 0147';

const EMAIL_PATTERN = /^[a-z0-9._%+-]{1,40}@([a-z0-9-]{1,40}\.)*([a-z0-9-]{1,40})\.([a-z]{2,12})$/i;
const RESERVED_DOMAINS = ['example.com', 'example.net', 'example.org'];
const RESERVED_TOP_LEVEL = ['example', 'test', 'invalid'];

// OPTIONAL +1, ANY AREA CODE, THEN 555 01XX
const PHONE_PATTERN = /^(\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]?555[\s.-]?01\d{2}$/;

export const isFictionalEmail = (value: string): boolean => {
    const text = value.trim().toLowerCase();
    if (text.length > 60 || !EMAIL_PATTERN.test(text)) return false;

    const domain = text.slice(text.indexOf('@') + 1);
    const topLevel = domain.slice(domain.lastIndexOf('.') + 1);
    return RESERVED_TOP_LEVEL.includes(topLevel)
        || RESERVED_DOMAINS.some(reserved => domain === reserved || domain.endsWith(`.${reserved}`));
};

export const isFictionalPhone = (value: string): boolean => {
    const text = value.trim();
    return text.length <= 20 && PHONE_PATTERN.test(text);
};

export const EMAIL_ERROR = `Use a fictional address on a reserved domain, for example ${EXAMPLE_EMAIL}.`;
export const PHONE_ERROR = `Use a fictional number from 555-0100 to 555-0199, for example ${EXAMPLE_PHONE}.`;
