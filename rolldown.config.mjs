import { defineConfig } from "rolldown";

export default defineConfig({
    input: ['./src/entry.js'],
    experimental: {
        resolveNewUrlToAsset: true,
    },
})