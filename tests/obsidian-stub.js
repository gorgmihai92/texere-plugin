const base = { Notice: class { constructor(){} hide(){} setMessage(){} }, requestUrl: async () => ({}), Platform: { isDesktopApp: true }, loadPdfJs: async () => null, setIcon(){}, normalizePath: p => p, debounce: f => f, moment: () => ({}) };
module.exports = new Proxy(base, { get: (o, k) => k in o ? o[k] : (o[k] = class { constructor() {} }) });
