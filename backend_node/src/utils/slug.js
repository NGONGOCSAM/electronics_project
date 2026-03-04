const slugify = require('slugify');

const generateSlug = (string) => {
    return slugify(string, {
        lower: true,
        strict: true,
        locale: "vi"
    });
}
module.exports = generateSlug;
