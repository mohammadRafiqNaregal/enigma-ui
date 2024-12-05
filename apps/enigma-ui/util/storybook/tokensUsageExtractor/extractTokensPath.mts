/* eslint-disable import/no-named-as-default-member */
import ts from "typescript";

export function extractTokensPaths(
    checker: ts.TypeChecker,
    sourceFile: ts.Node,
    tokenVariables: string[]
): string[] {
    const tokenVariable = tokenVariables?.[0];
    if (!tokenVariable) return [];

    const paths: Set<string> = new Set();
    const destructuredIdentifiers: { [key: string]: string } = {};
    const dynamicKeys: { [key: string]: string[] } = {};

    function visit(node: ts.Node) {
        if (
            ts.isPropertyAccessExpression(node) ||
            ts.isPropertyAccessChain(node)
        ) {
            processPropertyAccessExpression(
                node as ts.PropertyAccessExpression
            );
        } else if (
            ts.isElementAccessExpression(node) ||
            ts.isElementAccessChain(node)
        ) {
            processElementAccessExpression(node as ts.ElementAccessExpression);
        } else if (ts.isVariableDeclaration(node) || ts.isParameter(node)) {
            processVariableDeclarationOrParameter(node);
        }

        ts.forEachChild(node, visit);
    }

    function processPropertyAccessExpression(
        node: ts.PropertyAccessExpression
    ) {
        const expression = node.expression;
        if (
            ts.isIdentifier(expression) &&
            tokenVariables.includes(expression.text)
        ) {
            paths.add(`${tokenVariable}.${node.name.text}`);
        } else if (
            ts.isIdentifier(expression) &&
            destructuredIdentifiers[expression.text]
        ) {
            const parentPath = destructuredIdentifiers[expression.text];
            paths.add(`${parentPath}.${node.name.text}`);
        } else {
            const parentPaths = extractPathsFromExpression(expression);
            parentPaths.forEach((subPath) => {
                paths.add(`${subPath}.${node.name.text}`);
            });
        }
    }

    function processElementAccessExpression(
        node: ts.ElementAccessExpression | ts.ElementAccessChain
    ) {
        const expression = node.expression;
        if (
            ts.isIdentifier(expression) &&
            tokenVariables.includes(expression.text)
        ) {
            addElementAccessPath(node, tokenVariable);
        } else if (
            ts.isIdentifier(expression) &&
            destructuredIdentifiers[expression.text]
        ) {
            const parentPath = destructuredIdentifiers[expression.text];
            addElementAccessPath(node, parentPath);
        } else {
            const parentPaths = extractPathsFromExpression(expression);
            parentPaths.forEach((subPath) => {
                addElementAccessPath(node, subPath);
            });
        }
    }

    function addElementAccessPath(
        node: ts.ElementAccessExpression | ts.ElementAccessChain,
        parentPath: string
    ) {
        if (ts.isStringLiteral(node.argumentExpression)) {
            paths.add(`${parentPath}.${node.argumentExpression.text}`);
        } else if (ts.isIdentifier(node.argumentExpression)) {
            const possibleKeys = getPossibleKeysForDynamicKey(
                node.argumentExpression
            );
            possibleKeys.forEach((key) => {
                paths.add(`${parentPath}.${key}`);
            });
        }
    }

    function getPossibleKeysForDynamicKey(identifier: ts.Identifier): string[] {
        if (dynamicKeys[identifier.text]) {
            return dynamicKeys[identifier.text];
        }

        const symbol = checker.getSymbolAtLocation(identifier);
        if (!symbol) {
            return [];
        }

        const type = checker.getTypeOfSymbolAtLocation(symbol, identifier);
        if (!type) {
            return [];
        }

        const keys: string[] = [];
        if (type.isUnion()) {
            type.types.forEach((subType) => {
                if (subType.isStringLiteral()) {
                    keys.push(subType.value);
                }
            });
        }

        dynamicKeys[identifier.text] = keys;
        return keys;
    }

    function extractPathsFromExpression(expression: ts.Expression): string[] {
        const paths: string[] = [];

        if (
            ts.isPropertyAccessExpression(expression) ||
            ts.isPropertyAccessChain(expression)
        ) {
            const subPaths = extractPathsFromExpression(expression.expression);
            subPaths.forEach((subPath) => {
                paths.push(`${subPath}.${expression.name.text}`);
            });
        } else if (
            ts.isElementAccessExpression(expression) ||
            ts.isElementAccessChain(expression)
        ) {
            const subPaths = extractPathsFromExpression(expression.expression);
            subPaths.forEach((subPath) => {
                if (ts.isStringLiteral(expression.argumentExpression)) {
                    paths.push(
                        `${subPath}.${expression.argumentExpression.text}`
                    );
                } else if (ts.isIdentifier(expression.argumentExpression)) {
                    const possibleKeys = getPossibleKeysForDynamicKey(
                        expression.argumentExpression
                    );
                    possibleKeys.forEach((key) => {
                        paths.push(`${subPath}.${key}`);
                    });
                }
            });
        } else if (ts.isIdentifier(expression)) {
            const identifierName = expression.text;
            if (tokenVariables.includes(identifierName)) {
                paths.push(tokenVariable);
            } else if (destructuredIdentifiers[identifierName]) {
                paths.push(destructuredIdentifiers[identifierName]);
            }
        } else if (
            ts.isNonNullExpression(expression) ||
            ts.isParenthesizedExpression(expression) ||
            ts.isAsExpression(expression) ||
            ts.isTypeAssertionExpression(expression)
        ) {
            const subPaths = extractPathsFromExpression(expression.expression);
            subPaths.forEach((subPath) => paths.push(subPath));
        }

        return paths;
    }

    function processVariableDeclarationOrParameter(
        node: ts.VariableDeclaration | ts.ParameterDeclaration
    ) {
        if (
            node.initializer &&
            ts.isIdentifier(node.initializer) &&
            tokenVariables.includes(node.initializer.text) &&
            ts.isObjectBindingPattern(node.name)
        ) {
            const properties = extractPropertiesFromBindingPattern(
                node.name,
                tokenVariable
            );
            properties.forEach(([path, identifier]) => {
                destructuredIdentifiers[identifier] = path;
                paths.add(path);
            });
        }

        if (
            node.initializer &&
            (ts.isPropertyAccessExpression(node.initializer) ||
                ts.isElementAccessExpression(node.initializer))
        ) {
            const parentPaths = extractPathsFromExpression(node.initializer);
            parentPaths.forEach((basePath) => {
                if (ts.isObjectBindingPattern(node.name)) {
                    const properties = extractPropertiesFromBindingPattern(
                        node.name,
                        basePath
                    );
                    properties.forEach(([path, identifier]) => {
                        destructuredIdentifiers[identifier] = path;
                        paths.add(path);
                    });
                }
            });
        }
    }

    function extractPropertiesFromBindingPattern(
        pattern: ts.ObjectBindingPattern,
        basePath: string
    ): [string, string][] {
        const properties: [string, string][] = [];
        pattern.elements.forEach((element) => {
            if (!ts.isBindingElement(element)) return;
            const name = element.name;
            const propertyName = element.propertyName
                ? getPropertyNameText(element.propertyName)
                : getPropertyNameText(name);

            if (ts.isIdentifier(name)) {
                properties.push([`${basePath}.${propertyName}`, name.text]);
            } else if (ts.isObjectBindingPattern(name)) {
                const nestedProperties = extractPropertiesFromBindingPattern(
                    name,
                    `${basePath}.${propertyName}`
                );
                properties.push(...nestedProperties);
            }
        });
        return properties;
    }

    function getPropertyNameText(
        propertyName: ts.PropertyName | ts.BindingName
    ): string {
        if (ts.isIdentifier(propertyName)) {
            return propertyName.text;
        } else if (
            ts.isStringLiteral(propertyName) ||
            ts.isNumericLiteral(propertyName)
        ) {
            return propertyName.text;
        } else {
            throw new Error("Unsupported property name type");
        }
    }

    visit(sourceFile);

    return [...paths].map((path) =>
        path.replace(new RegExp(`^${tokenVariable}.`), "")
    );
}
