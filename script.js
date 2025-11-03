// A simple chatbot that responds with some predefined answers
function chatbot(input) {
    let output = "";
    input = input.toLowerCase();
  
    // Greetings and basic interaction
    if (input.includes("hello") || input.includes("hi")) {
      output = "Hello, nice to meet you!";
    } else if (input.includes("how are you")) {
      output = "I'm doing fine, thank you for asking.";
    }
  
    // Locations near Pune
    else if (input.includes("locations near pune") || input.includes("one day picnic in pune")) {
      output = "Here are some popular one-day picnic spots near Pune:\n" +
               "- Lonavala\n" +
               "- Mahabaleshwar\n" +
               "- Alibaug\n" +
               "- Lavasa\n" +
               "- Ratnagiri\n" +
               "I can tell you more about each location if you'd like!";
    }
  
    // More details about each location
    else if (input.includes("lonavala")) {
      output = "Lonavala is a hill station famous for its pleasant weather and scenic views.\n" +
               "Hotel: The Lagoona Resort\n" +
               "Transport: Easily accessible via car, buses, or local trains from Pune (approx. 2 hours drive).\n" +
               "Popular Activities: Bhushi Dam, Lion's Point, Karla Caves.";
    } else if (input.includes("mahabaleshwar")) {
      output = "Mahabaleshwar is known for its beautiful viewpoints and strawberry farms.\n" +
               "Hotel: Evershine Resort\n" +
               "Transport: Private cabs or buses (around 3-4 hours drive from Pune).\n" +
               "Popular Activities: Venna Lake, Pratapgad Fort, Elphinstone Point.";
    } else if (input.includes("alibaug")) {
      output = "Alibaug is a coastal town with beautiful beaches and resorts.\n" +
               "Hotel: Radisson Blu Resort & Spa\n" +
               "Transport: Reachable by ferry from Mumbai or a 3-hour drive from Pune.\n" +
               "Popular Activities: Alibaug Beach, Kolaba Fort.";
    } else if (input.includes("lavasa")) {
      output = "Lavasa is a planned hill station offering scenic views and lakeside activities.\n" +
               "Hotel: Lavasa Waterfront Shaw Resort\n" +
               "Transport: Accessible via car (about 1.5 hours from Pune).\n" +
               "Popular Activities: Boating in the lake, Nature Trails.";
    } else if (input.includes("ratnagiri")) {
      output = "Ratnagiri is a coastal town known for its beaches and mangoes.\n" +
               "Hotel: The Blue Pearl\n" +
               "Transport: Accessible by train or bus from Pune (approx. 5-6 hours).\n" +
               "Popular Activities: Ganapatipule Beach, Ratnadurg Fort.";
    }
    else if (input.includes("hotels") || input.includes("stay") || input.includes("accommodation")) {
      output = "I can suggest some popular hotels in Pune or nearby areas if you'd like!";
    }
    else if (input.includes("transport") || input.includes("how to reach")) {
      output = "You can travel by bus, train, or car to any of these locations. Would you like more specific details?";
    }
    else if (input.includes("activities") || input.includes("things to do")) {
      output = "For activities, you can try sightseeing, trekking, or visiting local attractions like forts and lakes.";
    }
  
    else {
      output = "Sorry, I don't understand that. Please try something else.";
    }
  
    return output;
  }
  
  // Display the user message on the chat
  function displayUserMessage(message) {
    let chat = document.getElementById("chat");
    let userMessage = document.createElement("div");
    userMessage.classList.add("message");
    userMessage.classList.add("user");
    let userAvatar = document.createElement("div");
    userAvatar.classList.add("avatar");
    let userText = document.createElement("div");
    userText.classList.add("text");
    userText.innerHTML = message;
    
    // Append in correct order for user (Avatar on the right)
    userMessage.appendChild(userText);
    userMessage.appendChild(userAvatar); 

    chat.appendChild(userMessage);
    chat.scrollTop = chat.scrollHeight;
  }
  
  // Display the bot message on the chat
  function displayBotMessage(message) {
    let chat = document.getElementById("chat");
    let botMessage = document.createElement("div");
    botMessage.classList.add("message");
    botMessage.classList.add("bot");
    let botAvatar = document.createElement("div");
    botAvatar.classList.add("avatar");
    let botText = document.createElement("div");
    botText.classList.add("text");
    botText.innerHTML = message;

    // Append in correct order for bot (Avatar on the left)
    botMessage.appendChild(botAvatar);
    botMessage.appendChild(botText);
    
    chat.appendChild(botMessage);
    chat.scrollTop = chat.scrollHeight;
  }
  
  // Send a message when button is clicked
  document.getElementById("button").addEventListener("click", function() {
    let userInput = document.getElementById("input").value;
    if (userInput.trim() !== "") {
      displayUserMessage(userInput);
      let botResponse = chatbot(userInput);
      setTimeout(function() {
        displayBotMessage(botResponse);
      }, 1000); // Simulate typing delay
    }
    document.getElementById("input").value = "";
  });
  
  // Send a message when Enter key is pressed
  document.getElementById("input").addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
      document.getElementById("button").click();
    }
  });