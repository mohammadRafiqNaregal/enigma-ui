const { format, resolveConfig } = require("prettier");

function getPrettierParser(extension) {
    if (/\.tsx?$/.test(extension)) {
        return "typescript";
    } else if (/\.jsx?$/.test(extension)) {
        return "babel";
    }
    return null;
}

async function getFormattedContent(content, extension) {
    const parser = getPrettierParser(extension);
    const prettierConfig = await resolveConfig("./.prettierrc");
    return parser
        ? await format(content, {
              ...prettierConfig,
              parser,
          })
        : content;
}

module.exports = {
    getFormattedContent,
};
