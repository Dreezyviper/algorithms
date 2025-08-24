function analyzeSentence(sentence) {
    // Initialize counters
    let length = 0;
    let words = 0;
    let vowels = 0;

    // Define vowel set
    const vowelSet = "aeiouAEIOU";

    // Loop through each character
    for (let i = 0; i < sentence.length; i++) {
        let char = sentence[i];
        
        // Count characters
        length++;

        // Count words (if character is space)
        if (char === " ") {
            words++;
        }

        // Count vowels
        if (vowelSet.includes(char)) {
            vowels++;
        }
    }

    // Add 1 to words (because spaces = words - 1)
    // Example: "Hello world." → 1 space but 2 words
    words++;

    // Output results
    console.log("Sentence length: " + length);
    console.log("Number of words: " + words);
    console.log("Number of vowels: " + vowels);
}

let sentence = "I love programming.";
analyzeSentence(sentence);