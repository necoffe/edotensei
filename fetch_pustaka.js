import axios from "axios";
import fs from "fs";

async function run() {
    const r = await axios.get('https://komiku.org/pustaka/', {
        headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
        }
    });
    fs.writeFileSync('full_pustaka.html', r.data);
}
run();
