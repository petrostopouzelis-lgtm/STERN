/**
 * True in a static build for PHP hosting (next.config.mjs sets it when
 * NEXT_PUBLIC_BRAND is given). Safe in server and client code: the value is
 * written into the build.
 */
export const isStaticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "1";
