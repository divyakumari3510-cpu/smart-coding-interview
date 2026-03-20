const { exec, spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

const executeCode = (language, code, input = "") => {

              return new Promise((resolve, reject) => {

                            if (!language) {
                                          return reject("Language not provided");
                            }

                            language = language.toLowerCase().trim();

                            const root = path.join(__dirname, "..");

                            let filePath = "";
                            let command = "";

                            /* ================= JAVASCRIPT ================= */

                            if (language === "javascript" || language === "js") {

                                          filePath = path.join(root, "temp.js");
                                          fs.writeFileSync(filePath, code);

                                          const process = spawn("node", [filePath]);

                                          let output = "";
                                          let error = "";

                                          process.stdout.on("data", (data) => {
                                                        output += data.toString();
                                          });

                                          process.stderr.on("data", (data) => {
                                                        error += data.toString();
                                          });

                                          process.on("close", () => {
                                                        if (error) return reject(error);
                                                        resolve(output || "No Output");
                                          });

                                          if (input) process.stdin.write(input);
                                          process.stdin.end();

                                          return;
                            }

                            /* ================= PYTHON ================= */

                            else if (language === "python" || language === "py") {

                                          filePath = path.join(root, "temp.py");
                                          fs.writeFileSync(filePath, code);

                                          const process = spawn("python", [filePath]);

                                          let output = "";
                                          let error = "";

                                          process.stdout.on("data", (data) => {
                                                        output += data.toString();
                                          });

                                          process.stderr.on("data", (data) => {
                                                        error += data.toString();
                                          });

                                          process.on("close", () => {
                                                        if (error) return reject(error);
                                                        resolve(output || "No Output");
                                          });

                                          if (input) process.stdin.write(input);
                                          process.stdin.end();

                                          return;
                            }

                            /* ================= JAVA ================= */

                            else if (language === "java") {

                                          filePath = path.join(root, "Main.java");
                                          fs.writeFileSync(filePath, code);

                                          command = `javac "${filePath}" && java -cp "${root}" Main`;
                            }

                            /* ================= C ================= */
                            else if (language === "c") {

                                          filePath = path.join(root, "main.c");
                                          fs.writeFileSync(filePath, code);

                                          const exePath = path.join(root, "main.exe");

                                          const gccPath = "C:\\msys64\\ucrt64\\bin\\gcc.exe";

                                          command = `"${gccPath}" "${filePath}" -o "${exePath}" && "${exePath}"`;

                            }



                            /* ================= C++ ================= */
                            else if (language === "cpp" || language === "c++") {

                                          filePath = path.join(root, "main.cpp");
                                          fs.writeFileSync(filePath, code);

                                          const exePath = path.join(root, "main.exe");
                                          const gpp = "C:\\msys64\\ucrt64\\bin\\g++.exe";

                                          const compile = spawn(gpp, [filePath, "-o", exePath], {
                                                        cwd: root
                                          });

                                          let compileError = "";

                                          compile.stderr.on("data", (data) => {
                                                        compileError += data.toString();
                                          });

                                          compile.on("close", (code) => {

                                                        if (code !== 0) {
                                                                      return reject(compileError || "Compilation Error");
                                                        }

                                                        const run = spawn(exePath, [], {
                                                                      cwd: root
                                                        });

                                                        let output = "";
                                                        let error = "";

                                                        run.stdout.on("data", (data) => {
                                                                      output += data.toString();
                                                        });

                                                        run.stderr.on("data", (data) => {
                                                                      error += data.toString();
                                                        });

                                                        run.on("close", () => {

                                                                      if (error) return reject(error);

                                                                      resolve(output || "No Output");

                                                        });

                                                        if (input) run.stdin.write(input);

                                                        run.stdin.end();

                                          });

                                          return;
                            }





                            /* ================= EXECUTE ================= */

                            exec(command, { timeout: 10000 }, (error, stdout, stderr) => {

                                          if (error) {
                                                        return reject(stderr || error.message);
                                          }

                                          resolve(stdout || stderr || "No Output");

                            });

              });
};

module.exports = executeCode;