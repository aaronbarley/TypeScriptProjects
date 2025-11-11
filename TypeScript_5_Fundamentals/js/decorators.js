"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logMethodInfo = logMethodInfo;
function logMethodInfo(originMethod, _context) {
    function replacementMethod(...args) {
        console.log(`Decorated construct: ${_context.kind}`);
        console.log(`Decorated construct name: ${_context.name}`);
        const result = originMethod.call(this, ...args);
        return result;
    }
    return replacementMethod;
}
//# sourceMappingURL=decorators.js.map