/* eslint-disable import/no-named-as-default-member */
import ts from "typescript";

const typesToCheck = [
    "AliasToken & ComponentsConfig & IBaseTokens & IInternalTokens & ICustomTokens",
    "IBaseTokens",
];

function getTokenVariable(
    node: ts.VariableDeclaration | ts.ParameterDeclaration | ts.BindingElement,
    checker: ts.TypeChecker
) {
    const symbol = checker.getSymbolAtLocation(node.name);
    if (symbol) {
        const type = checker.getTypeOfSymbolAtLocation(
            symbol,
            symbol.valueDeclaration!
        );
        const variableType = checker.typeToString(type);

        if (typesToCheck.includes(variableType)) {
            return symbol.getName();
        }
    }
}

export function getTokenVariables(
    checker: ts.TypeChecker,
    sourceFile: ts.SourceFile
) {
    const tokenVariables = new Set<string>();
    function visit(node: ts.Node) {
        // handle variable declaration and function parameter
        // Ex: const token = useEnigmaToken() | function getStyle(token: EnigmaToken) {}
        if (ts.isVariableDeclaration(node) || ts.isParameter(node)) {
            const tokenName = getTokenVariable(node, checker);
            if (tokenName) {
                tokenVariables.add(tokenName);
            }
        }

        // Handle object destructuring
        if (ts.isParameter(node) && ts.isObjectBindingPattern(node.name)) {
            node.name.elements.forEach((element) => {
                const tokenName = getTokenVariable(element, checker);
                if (tokenName) {
                    tokenVariables.add(tokenName);
                }
            });
        }
        ts.forEachChild(node, visit);
    }

    visit(sourceFile);
    return tokenVariables;
}
