import helmet from "helmet";

export const getHelmetConfig = () => {
    const isDevelopment = process.env.NODE_ENV === "development";

    // Base configuration for APIs
    const baseConfig = {
        // Disabled because this API only returns JSON. Content-Security-Policy
        // is a browser mechanism that restricts what resources loads on a page,
        // so it has no benefit for JSON APIs.
        contentSecurityPolicy: false,

        // X-Powered-By header should always be hidden so attackers cannot
        // identify the technology stack and target known vulnerabilities.
        hidePoweredBy: true,

        // Prevent MIME-type sniffing, as without it, the browser may misinterpret
        // the content type of a response, which can lead to XSS attacks.
        noSniff: true,

        // Prevent responses from being embedded in an iframe, protecting
        // against clickjacking attacks.
        frameguard: { action: "deny" as const },
    };

    if (isDevelopment) {
        return helmet({
            ...baseConfig,
            // HSTS is disabled in development because the local server runs
            // over plain HTTP. Using HTTPS breaks local testing.
            hsts: false,
        });
    }

    // Production gets full security
    return helmet({
        ...baseConfig,
        // HSTS tells clients to only communicate over HTTPS for the next year.
        // includeSubDomains extends the policy to all sub-domains.
        // preload allows the domain to be submitted to browser preload lists.
        hsts: {
            maxAge: 31536000,
            includeSubDomains: true,
            preload: true,
        },
        // Do not send the referer header to prevent leaking internal
        // endpoint paths to third-party services.
        referrerPolicy: { policy: "no-referrer" },
    });
};