import { exec } from "child_process";

export function run(userInput: string) {
  exec("ls " + userInput);
}
