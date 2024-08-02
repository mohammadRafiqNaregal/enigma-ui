const React = require("react");

const handler = {
    get: function (_, prop) {
        return () =>
            React.createElement("div", { className: `mock_${prop}Icon` });
    },
};

module.exports = new Proxy({}, handler);
