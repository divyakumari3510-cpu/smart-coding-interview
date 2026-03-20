const mongoose = require("mongoose");
const Question = require("./models/Question");

async function seed() {

              await mongoose.connect("mongodb://127.0.0.1:27017/demoDB");

              console.log("MongoDB Connected");

              await Question.deleteMany({});

              await Question.insertMany([

                            {
                                          title: "Binary Search",
                                          description: "Binary search works on which type of array?",
                                          options: ["Sorted Array", "Unsorted Array", "Linked List", "Stack"],
                                          correctAnswer: "Sorted Array",
                                          difficulty: "medium",
                                          category: "Algorithms"
                            },

                            {
                                          title: "TCP vs UDP",
                                          description: "Which protocol is connection oriented?",
                                          options: ["UDP", "TCP", "HTTP", "FTP"],
                                          correctAnswer: "TCP",
                                          difficulty: "easy",
                                          category: "Networking"
                            },

                            {
                                          title: "SQL Join",
                                          description: "Which join returns only matching rows?",
                                          options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL JOIN"],
                                          correctAnswer: "INNER JOIN",
                                          difficulty: "easy",
                                          category: "Database"
                            },

                            {
                                          title: "Stack",
                                          description: "Stack follows which principle?",
                                          options: ["FIFO", "LIFO", "Random", "Priority"],
                                          correctAnswer: "LIFO",
                                          difficulty: "easy",
                                          category: "DSA"
                            },

                            {
                                          title: "Queue",
                                          description: "Queue follows which principle?",
                                          options: ["FIFO", "LIFO", "Random", "Priority"],
                                          correctAnswer: "FIFO",
                                          difficulty: "easy",
                                          category: "DSA"
                            },

                            {
                                          title: "Operating System",
                                          description: "Which is not an operating system?",
                                          options: ["Windows", "Linux", "Oracle", "MacOS"],
                                          correctAnswer: "Oracle",
                                          difficulty: "easy",
                                          category: "OS"
                            },

                            {
                                          title: "Deadlock",
                                          description: "Deadlock occurs in which system?",
                                          options: ["Operating System", "Compiler", "Database", "Network"],
                                          correctAnswer: "Operating System",
                                          difficulty: "medium",
                                          category: "OS"
                            },

                            {
                                          title: "IP Address",
                                          description: "IPv4 address size is?",
                                          options: ["32 bit", "64 bit", "128 bit", "16 bit"],
                                          correctAnswer: "32 bit",
                                          difficulty: "easy",
                                          category: "Networking"
                            },

                            {
                                          title: "HTTP",
                                          description: "HTTP stands for?",
                                          options: [
                                                        "Hyper Text Transfer Protocol",
                                                        "High Transfer Text Protocol",
                                                        "Hyper Transfer Text Process",
                                                        "None"
                                          ],
                                          correctAnswer: "Hyper Text Transfer Protocol",
                                          difficulty: "easy",
                                          category: "Networking"
                            },

                            {
                                          title: "Primary Key",
                                          description: "Primary key must be?",
                                          options: ["Unique", "Duplicate", "Null", "Optional"],
                                          correctAnswer: "Unique",
                                          difficulty: "easy",
                                          category: "Database"
                            },

                            {
                                          title: "Normalization",
                                          description: "Normalization is used to?",
                                          options: [
                                                        "Reduce redundancy",
                                                        "Increase redundancy",
                                                        "Delete data",
                                                        "Encrypt data"
                                          ],
                                          correctAnswer: "Reduce redundancy",
                                          difficulty: "medium",
                                          category: "Database"
                            },

                            {
                                          title: "Merge Sort",
                                          description: "Merge sort time complexity?",
                                          options: ["O(n log n)", "O(n²)", "O(log n)", "O(n)"],
                                          correctAnswer: "O(n log n)",
                                          difficulty: "medium",
                                          category: "Algorithms"
                            },

                            {
                                          title: "Quick Sort",
                                          description: "Quick sort average complexity?",
                                          options: ["O(n log n)", "O(n²)", "O(log n)", "O(n)"],
                                          correctAnswer: "O(n log n)",
                                          difficulty: "medium",
                                          category: "Algorithms"
                            },

                            {
                                          title: "Linked List",
                                          description: "Linked list stores elements using?",
                                          options: ["Pointers", "Arrays", "Index", "Stack"],
                                          correctAnswer: "Pointers",
                                          difficulty: "easy",
                                          category: "DSA"
                            },

                            {
                                          title: "Compiler",
                                          description: "Compiler converts?",
                                          options: [
                                                        "High level to machine code",
                                                        "Machine to high level",
                                                        "Binary to decimal",
                                                        "None"
                                          ],
                                          correctAnswer: "High level to machine code",
                                          difficulty: "easy",
                                          category: "Programming"
                            },

                            {
                                          title: "JavaScript",
                                          description: "JavaScript is a?",
                                          options: ["Programming Language", "Database", "Operating System", "Compiler"],
                                          correctAnswer: "Programming Language",
                                          difficulty: "easy",
                                          category: "Programming"
                            },

                            {
                                          title: "Array",
                                          description: "Array index starts from?",
                                          options: ["0", "1", "2", "-1"],
                                          correctAnswer: "0",
                                          difficulty: "easy",
                                          category: "DSA"
                            },

                            {
                                          title: "RAM",
                                          description: "RAM is?",
                                          options: [
                                                        "Volatile Memory",
                                                        "Permanent Memory",
                                                        "Cache Memory",
                                                        "Secondary Memory"
                                          ],
                                          correctAnswer: "Volatile Memory",
                                          difficulty: "easy",
                                          category: "Computer"
                            },

                            {
                                          title: "DNS",
                                          description: "DNS converts?",
                                          options: [
                                                        "Domain to IP",
                                                        "IP to Domain",
                                                        "Binary to decimal",
                                                        "None"
                                          ],
                                          correctAnswer: "Domain to IP",
                                          difficulty: "easy",
                                          category: "Networking"
                            },

                            {
                                          title: "HTML",
                                          description: "HTML stands for?",
                                          options: [
                                                        "Hyper Text Markup Language",
                                                        "High Text Machine Language",
                                                        "Hyper Tool Markup Language",
                                                        "None"
                                          ],
                                          correctAnswer: "Hyper Text Markup Language",
                                          difficulty: "easy",
                                          category: "Web"
                            },

                            {
                                          title: "CSS",
                                          description: "CSS is used for?",
                                          options: [
                                                        "Styling Web Pages",
                                                        "Database",
                                                        "Programming",
                                                        "Operating System"
                                          ],
                                          correctAnswer: "Styling Web Pages",
                                          difficulty: "easy",
                                          category: "Web"
                            },

                            {
                                          title: "Java",
                                          description: "Java is?",
                                          options: ["Programming Language", "Database", "Browser", "OS"],
                                          correctAnswer: "Programming Language",
                                          difficulty: "easy",
                                          category: "Programming"
                            },

                            {
                                          title: "Cloud Computing",
                                          description: "Which is a cloud platform?",
                                          options: ["AWS", "Windows", "Linux", "Oracle"],
                                          correctAnswer: "AWS",
                                          difficulty: "easy",
                                          category: "Cloud"
                            },

                            {
                                          title: "Git",
                                          description: "Git is used for?",
                                          options: [
                                                        "Version Control",
                                                        "Database",
                                                        "Compiler",
                                                        "Network"
                                          ],
                                          correctAnswer: "Version Control",
                                          difficulty: "easy",
                                          category: "Tools"
                            },

                            {
                                          title: "API",
                                          description: "API stands for?",
                                          options: [
                                                        "Application Programming Interface",
                                                        "Advanced Program Interface",
                                                        "Application Process Interface",
                                                        "None"
                                          ],
                                          correctAnswer: "Application Programming Interface",
                                          difficulty: "easy",
                                          category: "Programming"
                            }

              ]);

              console.log("25 Questions inserted successfully");

              process.exit();
}

seed();