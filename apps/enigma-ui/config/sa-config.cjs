const fs = require("fs");
const path = require("path");
const yaml = require("js-yaml");

function mergeObjects(obj1, obj2) {
    if (obj2 instanceof Array) {
        return [...(obj1 ?? []), ...obj2];
    }
    return { ...(obj1 ?? {}), ...obj2 };
}

function getProcessedRegexFilters(filters) {
    return (fileName) => {
        let processedValue = null;
        for (const filter of filters) {
            const [pattern, value] = Object.entries(filter)[0];
            if (new RegExp(pattern).test(fileName)) {
                if (typeof value === "object") {
                    processedValue = mergeObjects(processedValue, value);
                } else {
                    processedValue = value;
                }
            }
        }
        return processedValue;
    };
}

function getSaConfig(path) {
    let file = fs.readFileSync(path, "utf8");

    file = file.replace(/\${(.*?)}/g, (_, name) => {
        return process.env[name] ?? "";
    });

    const config = yaml.load(file);

    config.docstoreConfig.headers = getProcessedRegexFilters(
        config.docstoreConfig.headers
    );

    config.docstoreConfig.cdnCacheTTL = getProcessedRegexFilters(
        config.docstoreConfig.cdnCacheTTL
    );

    return config;
}

module.exports = {
    ...getSaConfig(path.join(__dirname, "docstore-config.yml")),
};
