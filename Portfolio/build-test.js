import { build } from 'vite';

async function run() {
    try {
        await build();
    } catch (e) {
        console.error("BUILD ERROR DETAILS:");
        console.error(e);
    }
}
run();
