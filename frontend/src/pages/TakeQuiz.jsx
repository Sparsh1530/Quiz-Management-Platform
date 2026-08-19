import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

const TakeQuiz = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(1200);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const quizNames = {
    "1": "Java Core & OOPs Assessment",
    "2": "DBMS & SQL Mastery",
    "3": "Computer Networks Protocols",
    "4": "DSA - Data Structures & Algorithms",
  };

  const quizCategories = {
    "1": "Java",
    "2": "DBMS",
    "3": "CN",
    "4": "DSA",
  };

  const fullQuestionBank = {
    "1": [
      {
        id: 1,
        questionText: "Which of the following is not a feature of Java?",
        options: [
          { id: 101, optionText: "Object-Oriented", correct: false },
          { id: 102, optionText: "Platform Independent", correct: false },
          { id: 103, optionText: "Pointer-based", correct: true },
          { id: 104, optionText: "Robust", correct: false },
        ],
      },
      {
        id: 2,
        questionText: "Which keyword is used to inherit a class in Java?",
        options: [
          { id: 105, optionText: "implements", correct: false },
          { id: 106, optionText: "extends", correct: true },
          { id: 107, optionText: "inherits", correct: false },
          { id: 108, optionText: "super", correct: false },
        ],
      },
      {
        id: 3,
        questionText: "Which method is the entry point of a Java program?",
        options: [
          { id: 109, optionText: "start()", correct: false },
          { id: 110, optionText: "run()", correct: false },
          { id: 111, optionText: "main()", correct: true },
          { id: 112, optionText: "execute()", correct: false },
        ],
      },
      {
        id: 4,
        questionText: "What is the default value of an int instance variable?",
        options: [
          { id: 113, optionText: "0", correct: true },
          { id: 114, optionText: "1", correct: false },
          { id: 115, optionText: "null", correct: false },
          { id: 116, optionText: "undefined", correct: false },
        ],
      },
      {
        id: 5,
        questionText: "Which keyword is used to create an object?",
        options: [
          { id: 117, optionText: "object", correct: false },
          { id: 118, optionText: "create", correct: false },
          { id: 119, optionText: "new", correct: true },
          { id: 120, optionText: "class", correct: false },
        ],
      },
      {
        id: 6,
        questionText: "Which of these supports runtime polymorphism?",
        options: [
          { id: 121, optionText: "Method overloading", correct: false },
          { id: 122, optionText: "Method overriding", correct: true },
          { id: 123, optionText: "Constructor overloading", correct: false },
          { id: 124, optionText: "Variable hiding", correct: false },
        ],
      },
      {
        id: 7,
        questionText: "Which keyword prevents a class from being inherited?",
        options: [
          { id: 125, optionText: "static", correct: false },
          { id: 126, optionText: "constant", correct: false },
          { id: 127, optionText: "final", correct: true },
          { id: 128, optionText: "private", correct: false },
        ],
      },
      {
        id: 8,
        questionText: "Which collection does not allow duplicate elements?",
        options: [
          { id: 129, optionText: "List", correct: false },
          { id: 130, optionText: "ArrayList", correct: false },
          { id: 131, optionText: "Set", correct: true },
          { id: 132, optionText: "LinkedList", correct: false },
        ],
      },
      {
        id: 9,
        questionText:
          "Which exception occurs when dividing an integer by zero?",
        options: [
          { id: 133, optionText: "NullPointerException", correct: false },
          { id: 134, optionText: "ArithmeticException", correct: true },
          { id: 135, optionText: "IOException", correct: false },
          { id: 136, optionText: "NumberFormatException", correct: false },
        ],
      },
      {
        id: 10,
        questionText: "Which keyword is used to handle an exception?",
        options: [
          { id: 137, optionText: "catch", correct: true },
          { id: 138, optionText: "exception", correct: false },
          { id: 139, optionText: "handle", correct: false },
          { id: 140, optionText: "error", correct: false },
        ],
      },
      {
        id: 11,
        questionText: "Which of the following is an interface?",
        options: [
          { id: 141, optionText: "ArrayList", correct: false },
          { id: 142, optionText: "HashMap", correct: false },
          { id: 143, optionText: "Runnable", correct: true },
          { id: 144, optionText: "String", correct: false },
        ],
      },
      {
        id: 12,
        questionText: "What does JVM stand for?",
        options: [
          { id: 145, optionText: "Java Variable Machine", correct: false },
          {
            id: 146,
            optionText: "Java Virtual Machine",
            correct: true,
          },
          {
            id: 147,
            optionText: "Java Verified Machine",
            correct: false,
          },
          {
            id: 148,
            optionText: "Java Visual Machine",
            correct: false,
          },
        ],
      },
      {
        id: 13,
        questionText: "Which memory area stores objects in Java?",
        options: [
          { id: 149, optionText: "Stack", correct: false },
          { id: 150, optionText: "Heap", correct: true },
          { id: 151, optionText: "Register", correct: false },
          { id: 152, optionText: "Cache", correct: false },
        ],
      },
      {
        id: 14,
        questionText: "Which keyword refers to the current object?",
        options: [
          { id: 153, optionText: "self", correct: false },
          { id: 154, optionText: "current", correct: false },
          { id: 155, optionText: "this", correct: true },
          { id: 156, optionText: "object", correct: false },
        ],
      },
      {
        id: 15,
        questionText:
          "Which method is called automatically when an object is created?",
        options: [
          { id: 157, optionText: "main()", correct: false },
          { id: 158, optionText: "constructor", correct: true },
          { id: 159, optionText: "finalize()", correct: false },
          { id: 160, optionText: "initialize()", correct: false },
        ],
      },
      {
        id: 16,
        questionText: "Which class is immutable in Java?",
        options: [
          { id: 161, optionText: "String", correct: true },
          { id: 162, optionText: "StringBuilder", correct: false },
          { id: 163, optionText: "StringBuffer", correct: false },
          { id: 164, optionText: "ArrayList", correct: false },
        ],
      },
      {
        id: 17,
        questionText:
          "Which access modifier provides the widest accessibility?",
        options: [
          { id: 165, optionText: "private", correct: false },
          { id: 166, optionText: "protected", correct: false },
          { id: 167, optionText: "default", correct: false },
          { id: 168, optionText: "public", correct: true },
        ],
      },
      {
        id: 18,
        questionText: "What is method overloading?",
        options: [
          {
            id: 169,
            optionText: "Same method name with different parameters",
            correct: true,
          },
          {
            id: 170,
            optionText: "Same method name with same parameters",
            correct: false,
          },
          {
            id: 171,
            optionText: "Different method names with same parameters",
            correct: false,
          },
          {
            id: 172,
            optionText: "Overriding a parent method",
            correct: false,
          },
        ],
      },
      {
        id: 19,
        questionText:
          "Which keyword is used to call the parent class constructor?",
        options: [
          { id: 173, optionText: "this", correct: false },
          { id: 174, optionText: "parent", correct: false },
          { id: 175, optionText: "super", correct: true },
          { id: 176, optionText: "base", correct: false },
        ],
      },
      {
        id: 20,
        questionText:
          "Which Java feature allows multiple classes to be treated through a common interface?",
        options: [
          { id: 177, optionText: "Encapsulation", correct: false },
          { id: 178, optionText: "Polymorphism", correct: true },
          { id: 179, optionText: "Compilation", correct: false },
          { id: 180, optionText: "Serialization", correct: false },
        ],
      },
    ],

    "2": [
      {
        id: 21,
        questionText: "What does DBMS stand for?",
        options: [
          {
            id: 201,
            optionText: "Database Management System",
            correct: true,
          },
          {
            id: 202,
            optionText: "Data Backup Management System",
            correct: false,
          },
          {
            id: 203,
            optionText: "Database Monitoring Service",
            correct: false,
          },
          {
            id: 204,
            optionText: "Data Management Software",
            correct: false,
          },
        ],
      },
      {
        id: 22,
        questionText:
          "Which key uniquely identifies each record in a table?",
        options: [
          { id: 205, optionText: "Foreign Key", correct: false },
          { id: 206, optionText: "Primary Key", correct: true },
          { id: 207, optionText: "Candidate Key", correct: false },
          { id: 208, optionText: "Composite Key", correct: false },
        ],
      },
      {
        id: 23,
        questionText: "Which SQL command is used to retrieve data?",
        options: [
          { id: 209, optionText: "GET", correct: false },
          { id: 210, optionText: "SELECT", correct: true },
          { id: 211, optionText: "FETCH", correct: false },
          { id: 212, optionText: "READ", correct: false },
        ],
      },
      {
        id: 24,
        questionText: "Which SQL clause is used to filter rows?",
        options: [
          { id: 213, optionText: "SORT BY", correct: false },
          { id: 214, optionText: "GROUP BY", correct: false },
          { id: 215, optionText: "WHERE", correct: true },
          { id: 216, optionText: "FILTER", correct: false },
        ],
      },
      {
        id: 25,
        questionText: "Which command removes a table completely?",
        options: [
          { id: 217, optionText: "DELETE", correct: false },
          { id: 218, optionText: "REMOVE", correct: false },
          { id: 219, optionText: "DROP", correct: true },
          { id: 220, optionText: "CLEAR", correct: false },
        ],
      },
      {
        id: 26,
        questionText: "Which SQL command modifies existing records?",
        options: [
          { id: 221, optionText: "UPDATE", correct: true },
          { id: 222, optionText: "MODIFY", correct: false },
          { id: 223, optionText: "CHANGE", correct: false },
          { id: 224, optionText: "ALTER", correct: false },
        ],
      },
      {
        id: 27,
        questionText: "Which SQL command adds a new record?",
        options: [
          { id: 225, optionText: "ADD", correct: false },
          { id: 226, optionText: "INSERT", correct: true },
          { id: 227, optionText: "CREATE", correct: false },
          { id: 228, optionText: "APPEND", correct: false },
        ],
      },
      {
        id: 28,
        questionText: "A foreign key is used to:",
        options: [
          {
            id: 229,
            optionText: "Uniquely identify a database",
            correct: false,
          },
          {
            id: 230,
            optionText: "Establish a relationship between tables",
            correct: true,
          },
          {
            id: 231,
            optionText: "Delete duplicate records",
            correct: false,
          },
          { id: 232, optionText: "Encrypt data", correct: false },
        ],
      },
      {
        id: 29,
        questionText: "Which normal form removes partial dependency?",
        options: [
          { id: 233, optionText: "1NF", correct: false },
          { id: 234, optionText: "2NF", correct: true },
          { id: 235, optionText: "3NF", correct: false },
          { id: 236, optionText: "BCNF", correct: false },
        ],
      },
      {
        id: 30,
        questionText: "Which normal form removes transitive dependency?",
        options: [
          { id: 237, optionText: "1NF", correct: false },
          { id: 238, optionText: "2NF", correct: false },
          { id: 239, optionText: "3NF", correct: true },
          { id: 240, optionText: "4NF", correct: false },
        ],
      },
      {
        id: 31,
        questionText: "Which SQL keyword eliminates duplicate results?",
        options: [
          { id: 241, optionText: "UNIQUE", correct: false },
          { id: 242, optionText: "DISTINCT", correct: true },
          { id: 243, optionText: "DIFFERENT", correct: false },
          { id: 244, optionText: "REMOVE", correct: false },
        ],
      },
      {
        id: 32,
        questionText:
          "Which JOIN returns only matching records from both tables?",
        options: [
          { id: 245, optionText: "LEFT JOIN", correct: false },
          { id: 246, optionText: "RIGHT JOIN", correct: false },
          { id: 247, optionText: "FULL JOIN", correct: false },
          { id: 248, optionText: "INNER JOIN", correct: true },
        ],
      },
      {
        id: 33,
        questionText: "Which function returns the number of rows?",
        options: [
          { id: 249, optionText: "SUM()", correct: false },
          { id: 250, optionText: "COUNT()", correct: true },
          { id: 251, optionText: "TOTAL()", correct: false },
          { id: 252, optionText: "NUMBER()", correct: false },
        ],
      },
      {
        id: 34,
        questionText:
          "Which clause is used to group rows with the same values?",
        options: [
          { id: 253, optionText: "ORDER BY", correct: false },
          { id: 254, optionText: "GROUP BY", correct: true },
          { id: 255, optionText: "SORT BY", correct: false },
          { id: 256, optionText: "ARRANGE BY", correct: false },
        ],
      },
      {
        id: 35,
        questionText: "Which clause is used to sort query results?",
        options: [
          { id: 257, optionText: "ORDER BY", correct: true },
          { id: 258, optionText: "SORT BY", correct: false },
          { id: 259, optionText: "GROUP BY", correct: false },
          { id: 260, optionText: "ARRANGE BY", correct: false },
        ],
      },
      {
        id: 36,
        questionText: "Which command permanently saves a transaction?",
        options: [
          { id: 261, optionText: "SAVE", correct: false },
          { id: 262, optionText: "COMMIT", correct: true },
          { id: 263, optionText: "APPLY", correct: false },
          { id: 264, optionText: "ACCEPT", correct: false },
        ],
      },
      {
        id: 37,
        questionText:
          "Which command reverses changes made in a transaction?",
        options: [
          { id: 265, optionText: "CANCEL", correct: false },
          { id: 266, optionText: "ROLLBACK", correct: true },
          { id: 267, optionText: "REVERSE", correct: false },
          { id: 268, optionText: "UNDO", correct: false },
        ],
      },
      {
        id: 38,
        questionText:
          "Which property of a transaction means 'all or nothing'?",
        options: [
          { id: 269, optionText: "Consistency", correct: false },
          { id: 270, optionText: "Isolation", correct: false },
          { id: 271, optionText: "Atomicity", correct: true },
          { id: 272, optionText: "Durability", correct: false },
        ],
      },
      {
        id: 39,
        questionText: "Which SQL constraint prevents NULL values?",
        options: [
          { id: 273, optionText: "UNIQUE", correct: false },
          { id: 274, optionText: "NOT NULL", correct: true },
          { id: 275, optionText: "CHECK", correct: false },
          { id: 276, optionText: "DEFAULT", correct: false },
        ],
      },
      {
        id: 40,
        questionText:
          "Which command is used to change the structure of an existing table?",
        options: [
          { id: 277, optionText: "UPDATE", correct: false },
          { id: 278, optionText: "MODIFY", correct: false },
          { id: 279, optionText: "ALTER", correct: true },
          { id: 280, optionText: "CHANGE", correct: false },
        ],
      },
    ],

    "3": [
      {
        id: 41,
        questionText: "What does LAN stand for?",
        options: [
          { id: 301, optionText: "Large Area Network", correct: false },
          { id: 302, optionText: "Local Area Network", correct: true },
          { id: 303, optionText: "Logical Area Network", correct: false },
          { id: 304, optionText: "Long Access Network", correct: false },
        ],
      },
      {
        id: 42,
        questionText:
          "Which device forwards packets between different networks?",
        options: [
          { id: 305, optionText: "Hub", correct: false },
          { id: 306, optionText: "Switch", correct: false },
          { id: 307, optionText: "Router", correct: true },
          { id: 308, optionText: "Repeater", correct: false },
        ],
      },
      {
        id: 43,
        questionText: "Which protocol is used to transfer web pages?",
        options: [
          { id: 309, optionText: "FTP", correct: false },
          { id: 310, optionText: "HTTP", correct: true },
          { id: 311, optionText: "SMTP", correct: false },
          { id: 312, optionText: "SSH", correct: false },
        ],
      },
      {
        id: 44,
        questionText:
          "Which protocol is commonly used for secure web communication?",
        options: [
          { id: 313, optionText: "HTTP", correct: false },
          { id: 314, optionText: "FTP", correct: false },
          { id: 315, optionText: "HTTPS", correct: true },
          { id: 316, optionText: "Telnet", correct: false },
        ],
      },
      {
        id: 45,
        questionText:
          "Which layer of the OSI model is responsible for routing?",
        options: [
          { id: 317, optionText: "Physical", correct: false },
          { id: 318, optionText: "Data Link", correct: false },
          { id: 319, optionText: "Network", correct: true },
          { id: 320, optionText: "Transport", correct: false },
        ],
      },
      {
        id: 46,
        questionText: "How many layers are present in the OSI model?",
        options: [
          { id: 321, optionText: "5", correct: false },
          { id: 322, optionText: "6", correct: false },
          { id: 323, optionText: "7", correct: true },
          { id: 324, optionText: "8", correct: false },
        ],
      },
      {
        id: 47,
        questionText:
          "Which protocol provides reliable, connection-oriented communication?",
        options: [
          { id: 325, optionText: "UDP", correct: false },
          { id: 326, optionText: "TCP", correct: true },
          { id: 327, optionText: "IP", correct: false },
          { id: 328, optionText: "ARP", correct: false },
        ],
      },
      {
        id: 48,
        questionText: "Which protocol is connectionless?",
        options: [
          { id: 329, optionText: "TCP", correct: false },
          { id: 330, optionText: "HTTP", correct: false },
          { id: 331, optionText: "UDP", correct: true },
          { id: 332, optionText: "FTP", correct: false },
        ],
      },
      {
        id: 49,
        questionText: "What does IP stand for?",
        options: [
          { id: 333, optionText: "Internet Protocol", correct: true },
          { id: 334, optionText: "Internet Process", correct: false },
          { id: 335, optionText: "Internal Protocol", correct: false },
          { id: 336, optionText: "Information Protocol", correct: false },
        ],
      },
      {
        id: 50,
        questionText:
          "Which device operates primarily at the Data Link layer?",
        options: [
          { id: 337, optionText: "Router", correct: false },
          { id: 338, optionText: "Switch", correct: true },
          { id: 339, optionText: "Gateway", correct: false },
          { id: 340, optionText: "Modem", correct: false },
        ],
      },
      {
        id: 51,
        questionText:
          "Which protocol translates domain names into IP addresses?",
        options: [
          { id: 341, optionText: "DHCP", correct: false },
          { id: 342, optionText: "DNS", correct: true },
          { id: 343, optionText: "ARP", correct: false },
          { id: 344, optionText: "FTP", correct: false },
        ],
      },
      {
        id: 52,
        questionText:
          "Which protocol automatically assigns IP addresses to devices?",
        options: [
          { id: 345, optionText: "DNS", correct: false },
          { id: 346, optionText: "DHCP", correct: true },
          { id: 347, optionText: "HTTP", correct: false },
          { id: 348, optionText: "ICMP", correct: false },
        ],
      },
      {
        id: 53,
        questionText:
          "Which protocol is used to find the MAC address associated with an IPv4 address?",
        options: [
          { id: 349, optionText: "DNS", correct: false },
          { id: 350, optionText: "DHCP", correct: false },
          { id: 351, optionText: "ARP", correct: true },
          { id: 352, optionText: "FTP", correct: false },
        ],
      },
      {
        id: 54,
        questionText: "What is the standard size of an IPv4 address?",
        options: [
          { id: 353, optionText: "16 bits", correct: false },
          { id: 354, optionText: "32 bits", correct: true },
          { id: 355, optionText: "64 bits", correct: false },
          { id: 356, optionText: "128 bits", correct: false },
        ],
      },
      {
        id: 55,
        questionText: "What is the standard size of an IPv6 address?",
        options: [
          { id: 357, optionText: "32 bits", correct: false },
          { id: 358, optionText: "64 bits", correct: false },
          { id: 359, optionText: "128 bits", correct: true },
          { id: 360, optionText: "256 bits", correct: false },
        ],
      },
      {
        id: 56,
        questionText:
          "Which OSI layer is responsible for end-to-end delivery?",
        options: [
          { id: 361, optionText: "Network", correct: false },
          { id: 362, optionText: "Transport", correct: true },
          { id: 363, optionText: "Session", correct: false },
          { id: 364, optionText: "Presentation", correct: false },
        ],
      },
      {
        id: 57,
        questionText: "Which protocol is used to send emails?",
        options: [
          { id: 365, optionText: "SMTP", correct: true },
          { id: 366, optionText: "POP3", correct: false },
          { id: 367, optionText: "FTP", correct: false },
          { id: 368, optionText: "DNS", correct: false },
        ],
      },
      {
        id: 58,
        questionText:
          "Which topology connects all devices to a central device?",
        options: [
          { id: 369, optionText: "Bus", correct: false },
          { id: 370, optionText: "Ring", correct: false },
          { id: 371, optionText: "Star", correct: true },
          { id: 372, optionText: "Mesh", correct: false },
        ],
      },
      {
        id: 59,
        questionText:
          "Which networking device broadcasts data to all connected ports?",
        options: [
          { id: 373, optionText: "Router", correct: false },
          { id: 374, optionText: "Hub", correct: true },
          { id: 375, optionText: "Switch", correct: false },
          { id: 376, optionText: "Gateway", correct: false },
        ],
      },
      {
        id: 60,
        questionText: "What is the main purpose of a firewall?",
        options: [
          { id: 377, optionText: "Increase CPU speed", correct: false },
          { id: 378, optionText: "Store files", correct: false },
          {
            id: 379,
            optionText: "Filter and control network traffic",
            correct: true,
          },
          {
            id: 380,
            optionText: "Assign MAC addresses",
            correct: false,
          },
        ],
      },
    ],

    "4": [
      {
        id: 61,
        questionText: "Which data structure follows LIFO?",
        options: [
          { id: 401, optionText: "Queue", correct: false },
          { id: 402, optionText: "Stack", correct: true },
          { id: 403, optionText: "Array", correct: false },
          { id: 404, optionText: "Linked List", correct: false },
        ],
      },
      {
        id: 62,
        questionText: "Which data structure follows FIFO?",
        options: [
          { id: 405, optionText: "Stack", correct: false },
          { id: 406, optionText: "Tree", correct: false },
          { id: 407, optionText: "Queue", correct: true },
          { id: 408, optionText: "Graph", correct: false },
        ],
      },
      {
        id: 63,
        questionText:
          "What is the time complexity of accessing an element by index in an array?",
        options: [
          { id: 409, optionText: "O(n)", correct: false },
          { id: 410, optionText: "O(log n)", correct: false },
          { id: 411, optionText: "O(1)", correct: true },
          { id: 412, optionText: "O(n²)", correct: false },
        ],
      },
      {
        id: 64,
        questionText:
          "Which data structure is commonly used for implementing recursion?",
        options: [
          { id: 413, optionText: "Queue", correct: false },
          { id: 414, optionText: "Stack", correct: true },
          { id: 415, optionText: "Heap", correct: false },
          { id: 416, optionText: "Graph", correct: false },
        ],
      },
      {
        id: 65,
        questionText:
          "What is the worst-case time complexity of linear search?",
        options: [
          { id: 417, optionText: "O(1)", correct: false },
          { id: 418, optionText: "O(log n)", correct: false },
          { id: 419, optionText: "O(n)", correct: true },
          { id: 420, optionText: "O(n log n)", correct: false },
        ],
      },
      {
        id: 66,
        questionText: "Binary search requires the array to be:",
        options: [
          { id: 421, optionText: "Random", correct: false },
          { id: 422, optionText: "Sorted", correct: true },
          { id: 423, optionText: "Reversed", correct: false },
          { id: 424, optionText: "Circular", correct: false },
        ],
      },
      {
        id: 67,
        questionText:
          "What is the worst-case time complexity of binary search?",
        options: [
          { id: 425, optionText: "O(n)", correct: false },
          { id: 426, optionText: "O(n²)", correct: false },
          { id: 427, optionText: "O(log n)", correct: true },
          { id: 428, optionText: "O(1)", correct: false },
        ],
      },
      {
        id: 68,
        questionText:
          "Which data structure uses nodes connected by pointers?",
        options: [
          { id: 429, optionText: "Array", correct: false },
          { id: 430, optionText: "Linked List", correct: true },
          { id: 431, optionText: "Stack only", correct: false },
          { id: 432, optionText: "Hash Table", correct: false },
        ],
      },
      {
        id: 69,
        questionText:
          "Which linked list allows traversal in both directions?",
        options: [
          { id: 433, optionText: "Singly linked list", correct: false },
          { id: 434, optionText: "Circular linked list", correct: false },
          { id: 435, optionText: "Doubly linked list", correct: true },
          { id: 436, optionText: "Linear list", correct: false },
        ],
      },
      {
        id: 70,
        questionText: "Which data structure is used in BFS?",
        options: [
          { id: 437, optionText: "Stack", correct: false },
          { id: 438, optionText: "Queue", correct: true },
          { id: 439, optionText: "Heap", correct: false },
          { id: 440, optionText: "Array only", correct: false },
        ],
      },
      {
        id: 71,
        questionText: "Which data structure is commonly used in DFS?",
        options: [
          { id: 441, optionText: "Queue", correct: false },
          { id: 442, optionText: "Stack", correct: true },
          { id: 443, optionText: "HashMap", correct: false },
          { id: 444, optionText: "Priority Queue", correct: false },
        ],
      },
      {
        id: 72,
        questionText:
          "In a Binary Search Tree, values in the left subtree are generally:",
        options: [
          {
            id: 445,
            optionText: "Greater than the root",
            correct: false,
          },
          { id: 446, optionText: "Equal to the root", correct: false },
          {
            id: 447,
            optionText: "Smaller than the root",
            correct: true,
          },
          { id: 448, optionText: "Random", correct: false },
        ],
      },
      {
        id: 73,
        questionText:
          "Which traversal of a BST produces sorted order?",
        options: [
          { id: 449, optionText: "Preorder", correct: false },
          { id: 450, optionText: "Postorder", correct: false },
          { id: 451, optionText: "Inorder", correct: true },
          { id: 452, optionText: "Level order", correct: false },
        ],
      },
      {
        id: 74,
        questionText:
          "Which data structure is commonly used to implement a priority queue efficiently?",
        options: [
          { id: 453, optionText: "Heap", correct: true },
          { id: 454, optionText: "Stack", correct: false },
          {
            id: 455,
            optionText: "Linked List only",
            correct: false,
          },
          { id: 456, optionText: "Graph", correct: false },
        ],
      },
      {
        id: 75,
        questionText:
          "What is the average-case search complexity of a hash table?",
        options: [
          { id: 457, optionText: "O(n)", correct: false },
          { id: 458, optionText: "O(log n)", correct: false },
          { id: 459, optionText: "O(1)", correct: true },
          { id: 460, optionText: "O(n²)", correct: false },
        ],
      },
      {
        id: 76,
        questionText:
          "Which sorting algorithm repeatedly selects the smallest element?",
        options: [
          { id: 461, optionText: "Bubble Sort", correct: false },
          { id: 462, optionText: "Selection Sort", correct: true },
          { id: 463, optionText: "Merge Sort", correct: false },
          { id: 464, optionText: "Quick Sort", correct: false },
        ],
      },
      {
        id: 77,
        questionText: "What is the average time complexity of Merge Sort?",
        options: [
          { id: 465, optionText: "O(n)", correct: false },
          { id: 466, optionText: "O(log n)", correct: false },
          { id: 467, optionText: "O(n log n)", correct: true },
          { id: 468, optionText: "O(n²)", correct: false },
        ],
      },
      {
        id: 78,
        questionText:
          "Which algorithm uses a divide-and-conquer approach?",
        options: [
          { id: 469, optionText: "Merge Sort", correct: true },
          { id: 470, optionText: "Linear Search", correct: false },
          { id: 471, optionText: "Bubble Sort", correct: false },
          { id: 472, optionText: "Selection Sort", correct: false },
        ],
      },
      {
        id: 79,
        questionText:
          "Which data structure is best suited for representing relationships between connected entities?",
        options: [
          { id: 473, optionText: "Stack", correct: false },
          { id: 474, optionText: "Queue", correct: false },
          { id: 475, optionText: "Graph", correct: true },
          { id: 476, optionText: "Array", correct: false },
        ],
      },
      {
        id: 80,
        questionText:
          "What is the maximum number of children a node can have in a binary tree?",
        options: [
          { id: 477, optionText: "1", correct: false },
          { id: 478, optionText: "2", correct: true },
          { id: 479, optionText: "3", correct: false },
          { id: 480, optionText: "Unlimited", correct: false },
        ],
      },
    ],
  };

  // --------------------------------------------------
  // LOAD QUESTIONS
  // --------------------------------------------------

  useEffect(() => {
    const localQuestions =
      fullQuestionBank[quizId] || fullQuestionBank["1"];

    setQuestions(localQuestions);

    api
      .get(`/quizzes/${quizId}/questions`)
      .then((res) => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          setQuestions(res.data);
        }
      })
      .catch(() => {
        console.log("Using local question set.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [quizId]);

  // --------------------------------------------------
  // TIMER
  // --------------------------------------------------

  useEffect(() => {
    if (loading || submitting) return;

    if (timeLeft <= 0) {
      handleSubmit(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, loading, submitting]);

  // --------------------------------------------------
  // SELECT ANSWER
  // --------------------------------------------------

  const handleOptionSelect = (questionId, optionId) => {
    if (submitting) return;

    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }));
  };

  // --------------------------------------------------
  // SUBMIT QUIZ
  // --------------------------------------------------

  const handleSubmit = async (autoSubmitted = false) => {
    if (submitting) return;

    if (!questions.length) return;

    setSubmitting(true);

    let score = 0;

    questions.forEach((question) => {
      const selectedOptionId = selectedAnswers[question.id];

      const correctOption = question.options?.find(
        (option) => option.correct === true || option.isCorrect === true
      );

      if (
        selectedOptionId !== undefined &&
        correctOption &&
        String(selectedOptionId) === String(correctOption.id)
      ) {
        score++;
      }
    });

    const totalQuestions = questions.length;

    const percentage =
      totalQuestions > 0
        ? Math.round((score / totalQuestions) * 100)
        : 0;

    // --------------------------------------------------
    // GET CURRENT USER
    // --------------------------------------------------

    let currentUser = null;

    try {
      const storedUser = localStorage.getItem("user");

      if (storedUser) {
        currentUser = JSON.parse(storedUser);
      }
    } catch (error) {
      console.warn("Unable to read logged-in user.");
    }

    const studentName =
      currentUser?.name ||
      currentUser?.fullName ||
      currentUser?.username ||
      "Student";

    // --------------------------------------------------
    // CREATE ATTEMPT
    // --------------------------------------------------

    const newAttempt = {
      attemptId: Date.now(),

      quizId: String(quizId),

      quizTitle:
        quizNames[quizId] || "Subject Assessment",

      categoryName:
        quizCategories[quizId] || "General",

      studentName,

      score,

      totalQuestions,

      percentage,

      passingScore: 60,

      passed: percentage >= 60,

      timestamp: new Date().toISOString(),

      date: new Date().toLocaleDateString(),

      answers: selectedAnswers,

      autoSubmitted,
    };

    // --------------------------------------------------
    // SAVE LATEST RESULT
    // --------------------------------------------------

    localStorage.setItem(
      "latestAttempt",
      JSON.stringify(newAttempt)
    );

    // --------------------------------------------------
    // SAVE ATTEMPT HISTORY
    // --------------------------------------------------

    let existingHistory = [];

    try {
      existingHistory = JSON.parse(
        localStorage.getItem("quizAttempts") || "[]"
      );

      if (!Array.isArray(existingHistory)) {
        existingHistory = [];
      }
    } catch (error) {
      existingHistory = [];
    }

    const updatedHistory = [
      newAttempt,
      ...existingHistory,
    ];

    localStorage.setItem(
      "quizAttempts",
      JSON.stringify(updatedHistory)
    );

    // --------------------------------------------------
    // SEND RESULT TO BACKEND
    // --------------------------------------------------

    try {
      await api.post(
        `/student/quizzes/${quizId}/submit`,
        {
          answers: selectedAnswers,
        }
      );

      console.log("Quiz submitted to backend successfully.");
    } catch (error) {
      console.log(
        "Backend submission unavailable. Result saved locally."
      );
    }

    // --------------------------------------------------
    // GO TO RESULT PAGE
    // --------------------------------------------------

    navigate(
      `/student/results/${newAttempt.attemptId}`,
      {
        replace: true,
      }
    );
  };

  // --------------------------------------------------
  // LOADING
  // --------------------------------------------------

  if (loading) {
    return (
      <div
        style={{
          padding: "60px 24px",
          textAlign: "center",
          fontFamily: "Segoe UI, sans-serif",
          color: "#475569",
        }}
      >
        <div
          style={{
            fontSize: "36px",
            marginBottom: "12px",
          }}
        >
          ⌛
        </div>

        <h2
          style={{
            margin: 0,
            color: "#0f172a",
          }}
        >
          Loading assessment...
        </h2>

        <p>
          Please wait while we prepare your questions.
        </p>
      </div>
    );
  }

  // --------------------------------------------------
  // SAFETY CHECK
  // --------------------------------------------------

  if (!questions.length) {
    return (
      <div
        style={{
          padding: "60px 24px",
          textAlign: "center",
          fontFamily: "Segoe UI, sans-serif",
        }}
      >
        <h2>No questions available</h2>

        <button
          onClick={() => navigate("/student/quizzes")}
          style={{
            padding: "12px 22px",
            border: "none",
            borderRadius: "8px",
            backgroundColor: "#4f46e5",
            color: "#ffffff",
            fontWeight: "700",
            cursor: "pointer",
          }}
        >
          ← Back to Assessments
        </button>
      </div>
    );
  }

  const currentQ = questions[currentIdx];

  const minutes = Math.floor(timeLeft / 60);

  const seconds = timeLeft % 60;

  const answeredCount =
    Object.keys(selectedAnswers).length;

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <div
      style={{
        padding: "32px 24px",
        maxWidth: "900px",
        margin: "0 auto",
        fontFamily: "Segoe UI, sans-serif",
      }}
    >
      {/* HEADER */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "16px",
          backgroundColor: "#ffffff",
          padding: "16px 24px",
          borderRadius: "12px",
          border: "1px solid #e2e8f0",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        <div>
          <div
            style={{
              fontSize: "14px",
              fontWeight: "700",
              color: "#64748b",
            }}
          >
            Question {currentIdx + 1} of{" "}
            {questions.length}
          </div>

          <div
            style={{
              fontSize: "13px",
              color: "#94a3b8",
              marginTop: "4px",
            }}
          >
            {answeredCount} of {questions.length} answered
          </div>
        </div>

        <div
          style={{
            backgroundColor:
              timeLeft <= 60
                ? "#fecaca"
                : "#fee2e2",

            color:
              timeLeft <= 60
                ? "#7f1d1d"
                : "#991b1b",

            padding: "8px 18px",

            borderRadius: "20px",

            fontWeight: "800",

            fontSize: "15px",
          }}
        >
          ⏱️ {minutes}:
          {seconds < 10
            ? `0${seconds}`
            : seconds}
        </div>
      </div>

      {/* QUESTION CARD */}

      <div
        style={{
          backgroundColor: "#ffffff",
          padding: "32px",
          borderRadius: "16px",
          border: "1px solid #e2e8f0",
          boxShadow:
            "0 4px 12px rgba(0,0,0,0.04)",
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: "#e0e7ff",
            color: "#3730a3",
            padding: "5px 10px",
            borderRadius: "6px",
            fontSize: "12px",
            fontWeight: "700",
            marginBottom: "16px",
          }}
        >
          {quizCategories[quizId] || "Assessment"}
        </div>

        <h2
          style={{
            fontSize: "20px",
            fontWeight: "600",
            color: "#0f172a",
            marginBottom: "24px",
            lineHeight: "1.5",
          }}
        >
          {currentQ.questionText ||
            currentQ.question_text}
        </h2>

        {/* OPTIONS */}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            marginBottom: "32px",
          }}
        >
          {currentQ.options?.map((option, index) => {
            const isSelected =
              String(
                selectedAnswers[currentQ.id]
              ) === String(option.id);

            return (
              <button
                key={option.id}
                type="button"
                disabled={submitting}
                onClick={() =>
                  handleOptionSelect(
                    currentQ.id,
                    option.id
                  )
                }
                style={{
                  textAlign: "left",

                  padding: "16px 20px",

                  borderRadius: "10px",

                  border: isSelected
                    ? "2px solid #4f46e5"
                    : "1px solid #cbd5e1",

                  backgroundColor: isSelected
                    ? "#e0e7ff"
                    : "#ffffff",

                  color: isSelected
                    ? "#3730a3"
                    : "#1e293b",

                  fontWeight: isSelected
                    ? "700"
                    : "500",

                  fontSize: "15px",

                  cursor: submitting
                    ? "not-allowed"
                    : "pointer",

                  transition:
                    "all 0.15s ease",
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    width: "28px",
                    height: "28px",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "50%",
                    marginRight: "12px",
                    backgroundColor:
                      isSelected
                        ? "#4f46e5"
                        : "#f1f5f9",
                    color: isSelected
                      ? "#ffffff"
                      : "#475569",
                    fontWeight: "700",
                    fontSize: "13px",
                  }}
                >
                  {String.fromCharCode(
                    65 + index
                  )}
                </span>

                {option.optionText ||
                  option.option_text}
              </button>
            );
          })}
        </div>

        {/* NAVIGATION */}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            paddingTop: "16px",
            borderTop:
              "1px solid #f1f5f9",
          }}
        >
          <button
            type="button"
            disabled={
              currentIdx === 0 || submitting
            }
            onClick={() =>
              setCurrentIdx(
                (prev) => prev - 1
              )
            }
            style={{
              padding: "10px 20px",

              borderRadius: "8px",

              border:
                "1px solid #cbd5e1",

              backgroundColor:
                currentIdx === 0 ||
                submitting
                  ? "#f1f5f9"
                  : "#ffffff",

              color:
                currentIdx === 0 ||
                submitting
                  ? "#94a3b8"
                  : "#334155",

              fontWeight: "600",

              cursor:
                currentIdx === 0 ||
                submitting
                  ? "not-allowed"
                  : "pointer",
            }}
          >
            ← Previous
          </button>

          {currentIdx <
          questions.length - 1 ? (
            <button
              type="button"
              disabled={submitting}
              onClick={() =>
                setCurrentIdx(
                  (prev) => prev + 1
                )
              }
              style={{
                padding: "10px 24px",
                borderRadius: "8px",
                border: "none",
                backgroundColor:
                  "#4f46e5",
                color: "#ffffff",
                fontWeight: "700",
                cursor: "pointer",
              }}
            >
              Next Question →
            </button>
          ) : (
            <button
              type="button"
              disabled={submitting}
              onClick={() =>
                handleSubmit(false)
              }
              style={{
                padding: "10px 28px",
                borderRadius: "8px",
                border: "none",
                backgroundColor:
                  submitting
                    ? "#94a3b8"
                    : "#16a34a",
                color: "#ffffff",
                fontWeight: "700",
                fontSize: "15px",
                cursor: submitting
                  ? "not-allowed"
                  : "pointer",
              }}
            >
              {submitting
                ? "Submitting..."
                : "✅ Submit Assessment"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TakeQuiz;