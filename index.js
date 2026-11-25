import {env, loadEnvFile} from "node:process";
loadEnvFile();
console.log(process.env);
