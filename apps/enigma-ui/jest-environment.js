const JSDOMEnvironment = require("jest-environment-jsdom").default;

class CustomJSDOMEnvironment extends JSDOMEnvironment {
    constructor(...args) {
        super(...args);

        // Patch CSSStyleSheet.insertRule in the JSDOM window context
        const originalInsertRule =
            this.global.CSSStyleSheet.prototype.insertRule;
        this.global.CSSStyleSheet.prototype.insertRule = function (
            rule,
            index
        ) {
            try {
                return originalInsertRule.call(this, rule, index);
            } catch (e) {
                // Silently ignore invalid CSS selector errors from Ant Design
                if (
                    e.message &&
                    e.message.includes("is not a valid selector")
                ) {
                    return 0;
                }
                throw e;
            }
        };

        // Patch Element.matches to handle invalid selectors
        const originalMatches = this.global.Element.prototype.matches;
        this.global.Element.prototype.matches = function (selector) {
            try {
                return originalMatches.call(this, selector);
            } catch (e) {
                if (
                    e.message &&
                    e.message.includes("is not a valid selector")
                ) {
                    return false;
                }
                throw e;
            }
        };

        // Patch Element.closest to handle invalid selectors
        const originalClosest = this.global.Element.prototype.closest;
        this.global.Element.prototype.closest = function (selector) {
            try {
                return originalClosest.call(this, selector);
            } catch (e) {
                if (
                    e.message &&
                    e.message.includes("is not a valid selector")
                ) {
                    return null;
                }
                throw e;
            }
        };

        // Patch Element.querySelector
        const originalElementQS = this.global.Element.prototype.querySelector;
        this.global.Element.prototype.querySelector = function (selector) {
            try {
                return originalElementQS.call(this, selector);
            } catch (e) {
                if (
                    e.message &&
                    e.message.includes("is not a valid selector")
                ) {
                    return null;
                }
                throw e;
            }
        };

        // Patch Element.querySelectorAll
        const originalElementQSA =
            this.global.Element.prototype.querySelectorAll;
        this.global.Element.prototype.querySelectorAll = function (selector) {
            try {
                return originalElementQSA.call(this, selector);
            } catch (e) {
                if (
                    e.message &&
                    e.message.includes("is not a valid selector")
                ) {
                    return this.ownerDocument.createDocumentFragment()
                        .childNodes;
                }
                throw e;
            }
        };

        // Patch Document.querySelector
        const originalDocQS = this.global.Document.prototype.querySelector;
        this.global.Document.prototype.querySelector = function (selector) {
            try {
                return originalDocQS.call(this, selector);
            } catch (e) {
                if (
                    e.message &&
                    e.message.includes("is not a valid selector")
                ) {
                    return null;
                }
                throw e;
            }
        };

        // Patch Document.querySelectorAll
        const originalDocQSA = this.global.Document.prototype.querySelectorAll;
        this.global.Document.prototype.querySelectorAll = function (selector) {
            try {
                return originalDocQSA.call(this, selector);
            } catch (e) {
                if (
                    e.message &&
                    e.message.includes("is not a valid selector")
                ) {
                    return this.createDocumentFragment().childNodes;
                }
                throw e;
            }
        };
    }
}

module.exports = CustomJSDOMEnvironment;
