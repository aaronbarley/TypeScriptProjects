export function logMethodInfo(originMethod: any, _context: ClassMethodDecoratorContext)
{
    function replacementMethod(this: any, ...args: any[])
    {
        console.log(`Decorated construct: ${_context.kind}`);
        console.log(`Decorated construct name: ${_context.name as string}`);

        const result = originMethod.call(this, ...args);
        return result;
    }

    return replacementMethod;
}