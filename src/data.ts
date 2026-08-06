import { Question } from './types';

export const questions: Question[] = [
  {
    id: 1,
    text: "Which number system forms the basic foundation for all digital computers and electronic devices?",
    options: [
      "Decimal Number System",
      "Binary Number System",
      "Octal Number System",
      "Hexadecimal Number System"
    ],
    correctAnswer: 1,
    difficulty: "Easy",
    explanation: "Digital computers process data using binary states (0 and 1)."
  },
  {
    id: 2,
    text: "What is the base (or radix) of the Octal number system?",
    options: [
      "Base 2",
      "Base 8",
      "Base 10",
      "Base 16"
    ],
    correctAnswer: 1,
    difficulty: "Easy",
    explanation: "Octal number system uses base 8 (0 to 7)."
  },
  {
    id: 3,
    text: "The Decimal number system uses how many distinct digits (from 0 to 9) to represent values?",
    options: [
      "2 digits",
      "8 digits",
      "10 digits",
      "16 digits"
    ],
    correctAnswer: 2,
    difficulty: "Easy",
    explanation: "Decimal system uses 10 digits (0, 1, 2, 3, 4, 5, 6, 7, 8, 9)."
  },
  {
    id: 4,
    text: "Which base is used by the Hexadecimal number system?",
    options: [
      "Base 2",
      "Base 8",
      "Base 10",
      "Base 16"
    ],
    correctAnswer: 3,
    difficulty: "Easy",
    explanation: "Hexadecimal system uses base 16 (0-9 and A-F)."
  },
  {
    id: 5,
    text: "In a positional number system, what determines the actual value of a digit in a number?",
    options: [
      "Only the symbol itself",
      "Its position and base weight",
      "The size of the screen",
      "The color of the font"
    ],
    correctAnswer: 1,
    difficulty: "Medium",
    explanation: "Digit value depends on position and position base weight (b^n)."
  },
  {
    id: 6,
    text: "How many binary digits (bits) are represented by a single Hexadecimal digit?",
    options: [
      "2 binary digits",
      "3 binary digits",
      "4 binary digits",
      "8 binary digits"
    ],
    correctAnswer: 2,
    difficulty: "Medium",
    explanation: "One Hex digit (16 = 2^4) corresponds to exactly 4 binary bits."
  },
  {
    id: 7,
    text: "Which letters are used in the Hexadecimal system to represent values from 10 to 15?",
    options: [
      "A, B, C, D, E, F",
      "U, V, W, X, Y, Z",
      "P, Q, R, S, T, U",
      "A, E, I, O, U, X"
    ],
    correctAnswer: 0,
    difficulty: "Medium",
    explanation: "Hex uses A=10, B=11, C=12, D=13, E=14, F=15."
  },
  {
    id: 8,
    text: "What is the binary product when you multiply 1_2 × 0_2?",
    options: [
      "1_2",
      "0_2",
      "10_2",
      "11_2"
    ],
    correctAnswer: 1,
    difficulty: "Easy",
    explanation: "Binary multiplication rule: 1 × 0 = 0."
  },
  {
    id: 9,
    text: "Which arithmetic operation in binary follows the rule 1_2 × 1_2 = 1_2?",
    options: [
      "Binary Addition",
      "Binary Subtraction",
      "Binary Multiplication",
      "Binary Division"
    ],
    correctAnswer: 2,
    difficulty: "Easy",
    explanation: "Multiplication of 1 by 1 equals 1 in binary arithmetic."
  },
  {
    id: 10,
    text: "What is the result of binary addition 1_2 + 1_2?",
    options: [
      "2_2",
      "0_2 with carry 0",
      "10_2 (0 with carry 1)",
      "11_2"
    ],
    correctAnswer: 2,
    difficulty: "Medium",
    explanation: "1_2 + 1_2 = 2_10, which is written as 10_2 (0 carry 1)."
  },
  {
    id: 11,
    text: "Calculate the binary product of 10_2 × 11_2:",
    options: [
      "100_2",
      "101_2",
      "110_2",
      "111_2"
    ],
    correctAnswer: 2,
    difficulty: "Challenging",
    explanation: "10_2 = 2_10 and 11_2 = 3_10. 2 × 3 = 6_10 = 110_2."
  },
  {
    id: 12,
    text: "Why do computer systems use the Hexadecimal system alongside Binary?",
    options: [
      "Because computers cannot calculate binary numbers",
      "To make long binary codes shorter and easier for humans to read",
      "To turn off computer processors automatically",
      "Because hexadecimal uses fewer electronic chips"
    ],
    correctAnswer: 1,
    difficulty: "Medium",
    explanation: "Hex representation compresses long binary sequences into fewer digits."
  },
  {
    id: 13,
    text: "In the number system (271)_16, what does the subscript 16 indicate?",
    options: [
      "The number of digits in the answer",
      "The base of the Hexadecimal system",
      "The total multiplication factor",
      "The number of bits in memory"
    ],
    correctAnswer: 1,
    difficulty: "Easy",
    explanation: "Subscript specifies the number system base (e.g., base 16)."
  },
  {
    id: 14,
    text: "What does \"conversion of number systems\" mean in computer science?",
    options: [
      "Changing the font style of digits on screen",
      "Transforming a number from one base representation into another without changing its value",
      "Deleting old numbers from computer memory",
      "Multiplying numbers by 10 continuously"
    ],
    correctAnswer: 1,
    difficulty: "Easy",
    explanation: "Base conversion changes numeric representation while preserving value."
  },
  {
    id: 15,
    text: "What is the binary representation of the decimal number (13)_10?",
    options: [
      "(1011)_2",
      "(1001)_2",
      "(1110)_2",
      "(1101)_2"
    ],
    correctAnswer: 3,
    difficulty: "Medium",
    explanation: "13_10 = 8 + 4 + 0 + 1 = (1101)_2."
  },
  {
    id: 16,
    text: "Which mathematical method is used to convert a decimal number into binary?",
    options: [
      "Repeated multiplication by 2",
      "Repeated division by 2, keeping track of remainders",
      "Adding 10 to the decimal number",
      "Squaring the decimal number"
    ],
    correctAnswer: 1,
    difficulty: "Medium",
    explanation: "Decimal-to-binary conversion uses repeated division by 2."
  },
  {
    id: 17,
    text: "What is the decimal value of the binary number (1010)_2?",
    options: [
      "8",
      "10",
      "12",
      "14"
    ],
    correctAnswer: 1,
    difficulty: "Medium",
    explanation: "(1010)_2 = 8 + 0 + 2 + 0 = 10_10."
  },
  {
    id: 18,
    text: "In Hexadecimal, which letter represents the decimal number 13?",
    options: [
      "A",
      "B",
      "C",
      "D"
    ],
    correctAnswer: 3,
    difficulty: "Medium",
    explanation: "In Hexadecimal, D represents decimal value 13."
  },
  {
    id: 19,
    text: "What is the hexadecimal equivalent of the decimal number (625)_10?",
    options: [
      "(271)_16",
      "(281)_16",
      "(371)_16",
      "(261)_16"
    ],
    correctAnswer: 0,
    difficulty: "Challenging",
    explanation: "625 ÷ 16 = 39 R 1; 39 ÷ 16 = 2 R 7; 2 ÷ 16 = 0 R 2 ⟹ (271)_16."
  },
  {
    id: 20,
    text: "Convert the decimal number (845)_10 into its Hexadecimal equivalent:",
    options: [
      "(34C)_16",
      "(34D)_16",
      "(35D)_16",
      "(34E)_16"
    ],
    correctAnswer: 1,
    difficulty: "Challenging",
    explanation: "845 ÷ 16 = 52 R 13(D); 52 ÷ 16 = 3 R 4; 3 ÷ 16 = 0 R 3 ⟹ (34D)_16."
  },
  {
    id: 21,
    text: "When converting a decimal number into hexadecimal, what do you divide the decimal number by repeatedly?",
    options: [
      "2",
      "8",
      "10",
      "16"
    ],
    correctAnswer: 3,
    difficulty: "Medium",
    explanation: "Decimal to Hexadecimal requires division by base 16."
  },
  {
    id: 22,
    text: "Convert the decimal number (15)_10 into Hexadecimal:",
    options: [
      "(10)_16",
      "(E)_16",
      "(F)_16",
      "(15)_16"
    ],
    correctAnswer: 2,
    difficulty: "Easy",
    explanation: "15_10 equals single Hex digit F_16."
  },
  {
    id: 23,
    text: "Convert the decimal number (16)_10 into Hexadecimal:",
    options: [
      "(10)_16",
      "(F)_16",
      "(A)_16",
      "(11)_16"
    ],
    correctAnswer: 0,
    difficulty: "Medium",
    explanation: "16 ÷ 16 = 1 R 0 ⟹ (10)_16."
  },
  {
    id: 24,
    text: "What is the binary equivalent of the decimal number (7)_10?",
    options: [
      "(100)_2",
      "(101)_2",
      "(110)_2",
      "(111)_2"
    ],
    correctAnswer: 3,
    difficulty: "Easy",
    explanation: "7_10 = 4 + 2 + 1 = (111)_2."
  },
  {
    id: 25,
    text: "Convert the binary number (1111)_2 to its decimal equivalent:",
    options: [
      "13",
      "14",
      "15",
      "16"
    ],
    correctAnswer: 2,
    difficulty: "Medium",
    explanation: "(1111)_2 = 8 + 4 + 2 + 1 = 15_10."
  },
  {
    id: 26,
    text: "Which remainder sequence is recorded when converting decimal (25)_10 to binary (11001)_2?",
    options: [
      "From top to bottom",
      "From bottom to top (Reverse Order)",
      "In alphabetical order",
      "In random order"
    ],
    correctAnswer: 1,
    difficulty: "Challenging",
    explanation: "Division remainders are collected from bottom to top (LSD to MSD)."
  },
  {
    id: 27,
    text: "Which technology overlay digital elements, sound, or graphics onto the real-world view through a camera?",
    options: [
      "Virtual Reality (VR)",
      "Augmented Reality (AR)",
      "Cloud Computing",
      "Bioinformatics"
    ],
    correctAnswer: 1,
    difficulty: "Easy",
    explanation: "AR overlays digital content on top of real-world physical views."
  },
  {
    id: 28,
    text: "Which technology creates a completely artificial, 3D computer-generated digital environment that shuts out the physical world?",
    options: [
      "Augmented Reality (AR)",
      "Virtual Reality (VR)",
      "Robotic Process Automation",
      "Quantum Computing"
    ],
    correctAnswer: 1,
    difficulty: "Easy",
    explanation: "VR replaces the physical world with a simulated 3D environment."
  },
  {
    id: 29,
    text: "Popular mobile games like Pokémon GO and shopping apps that let you preview furniture in your living room use which technology?",
    options: [
      "Virtual Reality",
      "Augmented Reality",
      "Blockchain",
      "Quantum Computing"
    ],
    correctAnswer: 1,
    difficulty: "Medium",
    explanation: "Pokémon GO overlays digital creatures onto real live camera feeds (AR)."
  },
  {
    id: 30,
    text: "A flight simulator headset used by pilots to train in a total digital 3D virtual sky is an example of:",
    options: [
      "Augmented Reality (AR)",
      "Virtual Reality (VR)",
      "Cloud Computing",
      "Bioinformatics"
    ],
    correctAnswer: 1,
    difficulty: "Medium",
    explanation: "Fully immersive 3D headsets provide Virtual Reality (VR) experience."
  },
  {
    id: 31,
    text: "What is the main difference between Augmented Reality (AR) and Virtual Reality (VR)?",
    options: [
      "AR replaces the real world; VR keeps the real world visible.",
      "AR adds digital content to the real world; VR creates a fully simulated separate digital world.",
      "AR requires supercomputers; VR runs without electricity.",
      "There is no difference between AR and VR."
    ],
    correctAnswer: 1,
    difficulty: "Medium",
    explanation: "AR enhances physical reality; VR replaces it entirely."
  },
  {
    id: 32,
    text: "What technology allows physical devices like home appliances, vehicles, and sensors to connect to the Internet and exchange data?",
    options: [
      "Virtual Reality (VR)",
      "Internet of Things (IoT)",
      "Bioinformatics",
      "Quantum Computing"
    ],
    correctAnswer: 1,
    difficulty: "Easy",
    explanation: "Internet of Things (IoT) connects physical hardware over internet."
  },
  {
    id: 33,
    text: "Which of the following is a real-world example of an IoT device?",
    options: [
      "A standard wooden table",
      "A smart AC controlled remotely via a smartphone app",
      "A printed paper notebook",
      "A offline mechanical wall clock"
    ],
    correctAnswer: 1,
    difficulty: "Medium",
    explanation: "App-controlled smart air conditioner is an internet-connected IoT device."
  },
  {
    id: 34,
    text: "How do IoT devices collect data from their surrounding physical environment?",
    options: [
      "By using built-in sensors",
      "By printing paper sheets",
      "By using floppy disks",
      "By scanning barcode stickers manually"
    ],
    correctAnswer: 0,
    difficulty: "Medium",
    explanation: "IoT devices use hardware sensors to collect real-world physical data."
  },
  {
    id: 35,
    text: "A smart smartwatch tracking your heart rate and uploading health stats to your phone app is an application of:",
    options: [
      "Quantum Computing",
      "Internet of Things (IoT)",
      "Robotic Process Automation",
      "Octal Number System"
    ],
    correctAnswer: 1,
    difficulty: "Medium",
    explanation: "Wearable smart devices collecting health data are part of IoT."
  },
  {
    id: 36,
    text: "Which network infrastructure allows IoT devices to send data across long distances to user smartphones?",
    options: [
      "Offline pen drives",
      "The Internet",
      "Binary convertors",
      "High-speed printers"
    ],
    correctAnswer: 1,
    difficulty: "Easy",
    explanation: "IoT communication relies on internet connectivity."
  },
  {
    id: 37,
    text: "Which smart home device automatically turns off lights when no person is detected in a room?",
    options: [
      "An IoT smart lighting system",
      "A standalone offline switch",
      "A manual kerosene lamp",
      "A printout worksheet"
    ],
    correctAnswer: 0,
    difficulty: "Medium",
    explanation: "Smart sensors detect occupancy and trigger automated lighting (IoT)."
  },
  {
    id: 38,
    text: "Which component in an IoT smart thermostat measures ambient temperature changes?",
    options: [
      "Software Bot",
      "Temperature Sensor",
      "Quantum Qubit",
      "Blockchain Ledger"
    ],
    correctAnswer: 1,
    difficulty: "Challenging",
    explanation: "Thermostats use temperature sensors to monitor heat conditions."
  },
  {
    id: 39,
    text: "What are the powerful internet-connected remote computers called that store and manage files in Cloud Computing?",
    options: [
      "Desktop PCs",
      "Cloud Servers",
      "Calculators",
      "Microcontrollers"
    ],
    correctAnswer: 1,
    difficulty: "Easy",
    explanation: "Cloud computing relies on remote cloud servers for storage/processing."
  },
  {
    id: 40,
    text: "Which of the following service is a popular example of Cloud Computing storage?",
    options: [
      "Microsoft Word offline file",
      "Google Drive / Google Cloud",
      "Paint application",
      "Windows Calculator"
    ],
    correctAnswer: 1,
    difficulty: "Medium",
    explanation: "Google Drive stores files on cloud infrastructure via the internet."
  },
  {
    id: 41,
    text: "What is a key benefit of using Cloud Computing for storing personal photos and documents?",
    options: [
      "Files can only be opened on one specific computer",
      "Files can be accessed anywhere from any device with an internet connection",
      "Files are deleted automatically every 24 hours",
      "Internet access is not required at all"
    ],
    correctAnswer: 1,
    difficulty: "Medium",
    explanation: "Cloud storage allows cross-device file access from any location."
  },
  {
    id: 42,
    text: "Which technology uses software bots to automate repetitive, rule-based tasks like form filling and data entry?",
    options: [
      "Augmented Reality (AR)",
      "Robotic Process Automation (RPA)",
      "Bioinformatics",
      "Quantum Computing"
    ],
    correctAnswer: 1,
    difficulty: "Easy",
    explanation: "RPA automates repetitive, rule-based software tasks using bots."
  },
  {
    id: 43,
    text: "Software programs used in RPA to perform automated repetitive computer operations are called:",
    options: [
      "Hardware Drivers",
      "Software Bots / Robots",
      "Qubits",
      "Augmentations"
    ],
    correctAnswer: 1,
    difficulty: "Medium",
    explanation: "Software bots execute automated routines in RPA workflows."
  },
  {
    id: 44,
    text: "Which task is best suited for implementation using Robotic Process Automation (RPA)?",
    options: [
      "Painting a creative canvas artwork",
      "Automatically processing thousand standardized bank invoice forms",
      "Composing a original music tune",
      "Playing sports outdoors"
    ],
    correctAnswer: 1,
    difficulty: "Medium",
    explanation: "Rule-based form processing is a prime application for RPA automation."
  },
  {
    id: 45,
    text: "Which advanced branch of computing uses principles of quantum mechanics to perform complex calculations at unbelievable speeds?",
    options: [
      "Traditional Computing",
      "Quantum Computing",
      "Cloud Computing",
      "Mechanical Computing"
    ],
    correctAnswer: 1,
    difficulty: "Easy",
    explanation: "Quantum computing utilizes quantum mechanics principles."
  },
  {
    id: 46,
    text: "What is the basic unit of information in Quantum Computing (equivalent to binary bits in regular computers)?",
    options: [
      "Binary Digit (Bit)",
      "Qubit (Quantum Bit)",
      "Byte",
      "Pixel"
    ],
    correctAnswer: 1,
    difficulty: "Medium",
    explanation: "Quantum bit (Qubit) is the fundamental unit of quantum information."
  },
  {
    id: 47,
    text: "Unlike traditional computer bits that can only be 0 or 1, a Qubit can exist in a state representing both 0 and 1 at the same time due to:",
    options: [
      "Superposition",
      "High Font Size",
      "Flash Fill",
      "Cell Merging"
    ],
    correctAnswer: 0,
    difficulty: "Challenging",
    explanation: "Superposition enables qubits to represent multiple states simultaneously."
  },
  {
    id: 48,
    text: "Why are quantum computers not used as regular home computers for everyday web browsing?",
    options: [
      "They are designed for extreme complex scientific research and require ultra-cold specialized lab environments",
      "They cannot display color pictures",
      "They do not connect to electricity",
      "They work slower than pocket calculators"
    ],
    correctAnswer: 0,
    difficulty: "Challenging",
    explanation: "Quantum computers require specialized environmental control (cryogenics)."
  },
  {
    id: 49,
    text: "Which technology allows multiple employees in different cities to work on the exact same document simultaneously over the internet?",
    options: [
      "Quantum Computing",
      "Cloud Computing",
      "Octal Arithmetic",
      "Offline Pen Drives"
    ],
    correctAnswer: 1,
    difficulty: "Medium",
    explanation: "Cloud platforms enable real-time remote collaboration on files."
  },
  {
    id: 50,
    text: "What is Blockchain technology?",
    options: [
      "A tool to edit digital photos",
      "A decentralized, secure, digital ledger system that records transactions across a network",
      "A software used to convert numbers to binary",
      "A display cable used for monitors"
    ],
    correctAnswer: 1,
    difficulty: "Easy",
    explanation: "Blockchain is an immutable, distributed digital ledger."
  },
  {
    id: 51,
    text: "Why is data stored in a Blockchain considered highly secure and tamper-proof?",
    options: [
      "Because anyone can delete records easily",
      "Because once a block of data is recorded, it is cryptographically linked and cannot be altered without changing all subsequent blocks",
      "Because it is stored on floppy disks",
      "Because it turns off automatically when hacked"
    ],
    correctAnswer: 1,
    difficulty: "Challenging",
    explanation: "Cryptographic hash chaining prevents unauthorized data alteration."
  },
  {
    id: 52,
    text: "Which of the following is a famous everyday application of Blockchain technology?",
    options: [
      "Digital Cryptocurrencies (e.g., Bitcoin)",
      "MS PowerPoint presentations",
      "Offline calculators",
      "Audio music players"
    ],
    correctAnswer: 0,
    difficulty: "Medium",
    explanation: "Bitcoin and digital currencies run on decentralized blockchains."
  },
  {
    id: 53,
    text: "How does Blockchain help in everyday international supply chain tracking (e.g., food safety)?",
    options: [
      "By drawing pictures of vegetables",
      "By providing a transparent, immutable record tracking products from farm origin to store shelves",
      "By increasing the weight of products",
      "By predicting the weather forecast"
    ],
    correctAnswer: 1,
    difficulty: "Challenging",
    explanation: "Immutable ledger entries track product history across supply chains."
  },
  {
    id: 54,
    text: "Which interdisciplinary field combines Biology, Computer Science, and Information Technology?",
    options: [
      "Bioinformatics",
      "Quantum Physics",
      "Robotic Process Automation",
      "Augmented Reality"
    ],
    correctAnswer: 0,
    difficulty: "Easy",
    explanation: "Bioinformatics integrates biology, computer science, and IT."
  },
  {
    id: 55,
    text: "What primary type of data do scientists analyze using Bioinformatics tools?",
    options: [
      "Car engine speeds",
      "Biological data like DNA sequences, genes, and protein structures",
      "Bank account numbers",
      "Slide presentation graphics"
    ],
    correctAnswer: 1,
    difficulty: "Medium",
    explanation: "Bioinformatics processes genetic sequences, DNA, and proteins."
  },
  {
    id: 56,
    text: "How did Bioinformatics contribute during modern medical healthcare challenges (e.g., virus outbreaks)?",
    options: [
      "By generating automatic invoice forms",
      "By analyzing virus genetic codes quickly to help design vaccines and treatments",
      "By printing paper certificates",
      "By creating 3D gaming avatars"
    ],
    correctAnswer: 1,
    difficulty: "Challenging",
    explanation: "Genomic sequence analysis accelerates vaccine and drug research."
  },
  {
    id: 57,
    text: "In Blockchain technology, data transactions are grouped together into units called:",
    options: [
      "Cells",
      "Blocks",
      "Qubits",
      "Slides"
    ],
    correctAnswer: 1,
    difficulty: "Medium",
    explanation: "Transactions are bundled into cryptographic units called blocks."
  },
  {
    id: 58,
    text: "What key characteristic defines a \"decentralized\" network in Blockchain?",
    options: [
      "Control is held by a single central company owner",
      "Control is distributed across many computer nodes without a single central authority",
      "The network functions without electricity",
      "The system only operates during daylight hours"
    ],
    correctAnswer: 1,
    difficulty: "Medium",
    explanation: "Decentralized networks operate across peer nodes without central authority."
  },
  {
    id: 59,
    text: "Identifying genetic disease risks by comparing human DNA sequence data using supercomputers is a task in:",
    options: [
      "Bioinformatics",
      "Augmented Reality",
      "Virtual Reality",
      "Octal Base System"
    ],
    correctAnswer: 0,
    difficulty: "Medium",
    explanation: "Analyzing genomic sequence data is a core application of Bioinformatics."
  },
  {
    id: 60,
    text: "Digital self-executing agreements stored on a blockchain that automatically run when conditions are met are called:",
    options: [
      "Smart Contracts",
      "Custom Lists",
      "Flash Fills",
      "Slide Transitions"
    ],
    correctAnswer: 0,
    difficulty: "Challenging",
    explanation: "Smart contracts execute automatically when predefined terms are fulfilled."
  }
];
