function getEnv(name: string, fallback?: string) {
    const value = process.env[name] ?? fallback;

    if (value === undefined) {
        throw new Error(`Missing environment variable: ${name}`)
    }

    return value;
}

export const env = {
    DATABASE_URL: getEnv("DATABASE_URL"),
    NEXT_PUBLIC_APP_NAME: getEnv("NEXT_PUBLIC_APP_NAME", "Noxa Shop"),
    NEXT_PUBLIC_APP_URL: getEnv("NEXT_PUBLIC_APP_URL", "http://localhost:3000"),
};
