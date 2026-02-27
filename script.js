const students = {
    "hanain": { character: "Intelligent & Helper", games: ["Algebra Puzzle", "Word Search"] },
    "muneeba": { character: "Attractive - Makeup/Mehndi", games: ["Dress Up", "Mehndi Design"] },
    "fahad riaz": { character: "Funny", games: ["Funny Quiz", "Joke Teller"] },
    "amina": { character: "Helper & Dramas", games: ["Drama Quiz", "Helping Hands Game"] },
    "salwa": { character: "Rule Maker - Intelligent", games: ["Rules Puzzle", "Memory Challenge"] },
    "malika": { character: "Islamic Innocent", games: ["Islamic Quiz", "Find the Mosque"] },
    "zoraiz": { character: "Makeup Lover - Shopping", games: ["Makeup Match", "Shopping Spree"] },
    "aeman": { character: "Hardworking Listener", games: ["Listening Test", "Work Hard Game"] },
    "muskan": { character: "Joy Maker - Intelligent", games: ["Joy Hunt", "Smile Puzzle"] },
    "taiba": { character: "Funny", games: ["Funny Clicker", "Laugh Race"] }
  };
  
  let currentStudent = null;
  let isMuted = false;
  let score = 0;
  function startGame() {
    const name = document.getElementById('nameInput').value.trim().toLowerCase();
    if (students[name]) {
      const music = document.getElementById('bgMusic');
      music.play();
  
      currentStudent = students[name];
      document.getElementById('homeScreen').classList.add('hidden');
      document.getElementById('characterScreen').classList.remove('hidden');
      document.getElementById('characterName').innerText = name.toUpperCase();
      document.getElementById('characterDesc').innerText = currentStudent.character;
    } else {
      alert("Student not found! Try again.");
    }
  }
  
  function toggleMute() {
    const music = document.getElementById('bgMusic');
    isMuted = !isMuted;
  
    if (isMuted) {
      music.muted = true;
      document.body.style.background = "linear-gradient(to right, #8e44ad, #c0392b)"; // purple to red
      document.getElementById('muteButton').innerText = "Unmute";
    } else {
      music.muted = false;
      document.body.style.background = "linear-gradient(to right, #2c3e50, #4ca1af)"; // Back to default
      document.getElementById('muteButton').innerText = "Mute";
    }
  }
  
  
  function goToGames() {
    document.getElementById('characterScreen').classList.add('hidden');
    document.getElementById('gamesScreen').classList.remove('hidden');
  
    const gameOptions = document.getElementById('gameOptions');
    gameOptions.innerHTML = '';
  
    currentStudent.games.forEach(game => {
      const btn = document.createElement('button');
      btn.innerText = game;
      btn.onclick = () => playMiniGame(game);
      gameOptions.appendChild(btn);
    });
  }
  
  function playMiniGame(gameName) {
    document.getElementById('gamesScreen').classList.add('hidden');
    document.getElementById('playGameScreen').classList.remove('hidden');
    document.getElementById('gameTitle').innerText = gameName;
  
    const gameArea = document.getElementById('gameArea');
    gameArea.innerHTML = '';
    if (gameName === "Algebra Puzzle") {
        const puzzles = [
          {
            question: "If x + 3 = 10, what is the value of x?",
            correctAnswer: "7",
             
            options: ["7", "6"]
          },
          {
            question: "Solve for x: 2x - 4 = 8, what is the value of x?",
            correctAnswer: "6",
            options: ["6", "5"]
          },
          {
            question: "If 3x + 5 = 20, what is the value of x?",
            correctAnswer: "5",
            options: ["5", "6"]
          },
          {
            question: "Solve for x: 5x + 10 = 35, what is the value of x?",
            correctAnswer: "5",
            options: ["5", "4"]
          },
          {
            question: "If 4x - 7 = 21, what is the value of x?",
            correctAnswer: "7",
            options: ["7", "8"]
          }
        ];
      
        // Randomly select a puzzle from the list
        const randomIndex = Math.floor(Math.random() * puzzles.length);
        const selectedPuzzle = puzzles[randomIndex];
      
        // Display the puzzle with options
        gameArea.innerHTML = `
          <p><strong>Algebra Puzzle:</strong> ${selectedPuzzle.question}</p>
          <button onclick="checkAnswer('${selectedPuzzle.options[0]}', '${selectedPuzzle.correctAnswer}')">${selectedPuzzle.options[0]}</button>
          <button onclick="checkAnswer('${selectedPuzzle.options[1]}', '${selectedPuzzle.correctAnswer}')">${selectedPuzzle.options[1]}</button>
        `;
      
        // Check the answer
        window.checkAnswer = function (selectedAnswer, correctAnswer) {
          if (selectedAnswer === correctAnswer) {
            alert("Correct! 🎉 Well done!");
            score=score+10;
          } else {
            alert("Wrong! Try Again.");
            score=score-5;
          }
          document.getElementById('score').innerText = `Score: ${score}`;
        };
      }
      
      else if (gameName === "Word Search") {
        const words = [
          { word: "intelligence", hint: "Brain power, smart decision making" },
          { word: "puzzle", hint: "Mind challenge, often fun & tricky" },
          { word: "technology", hint: "Modern tools and machines" },
          { word: "galaxy", hint: "Stars, planets and space" },
          { word: "strategy", hint: "Planning and clever moves" },
          { word: "adventure", hint: "Exciting journey, usually unknown" }
        ];
      
        const randomIndex = Math.floor(Math.random() * words.length);
        const selected = words[randomIndex];
      
        gameArea.innerHTML = `
          <p><strong>Hint:</strong> ${selected.hint}</p>
          <input type="text" id="wordGuess" placeholder="Type the hidden word..." />
          <button onclick="checkWord()">Submit</button>
        `;
      
        window.checkWord = function () {
          const guess = document.getElementById('wordGuess').value.toLowerCase();
          if (guess === selected.word.toLowerCase()) {
            alert("Correct! 🎉 You found the hidden word!");
            score=score+10;
          } else {
            alert("Oops! Try again.");
            score=score-5;
          }
          document.getElementById('score').innerText = `Score: ${score}`;
        };
      }
      else if (gameName === "Makeup Match") {
        gameArea.innerHTML = `
          <p><strong>Makeup Match:</strong> Choose makeup items and apply them to the avatar!</p>
          <div id="avatar">
            <img src="avatar.png" alt="Avatar" id="avatarImage" style="width:200px;">
          </div>
          <div id="makeupOptions">
            <button onclick="applyMakeup('lipstick')">Lipstick</button>
            <button onclick="applyMakeup('mascara')">Mascara</button>
            <button onclick="applyMakeup('foundation')">Foundation</button>
            <button onclick="applyMakeup('blush')">Blush</button>
          </div>
          <button onclick="finishMakeup()">Finish Makeup</button>
        `;
      }
    
      else if (gameName === "Shopping Spree") {
        const products = [
          { name: "Lipstick", price: 10 },
          { name: "Mascara", price: 15 },
          { name: "Foundation", price: 20 },
          { name: "Blush", price: 12 },
          { name: "Eye Shadow", price: 18 }
        ];
    
        let cart = [];
        let totalPrice = 0;
    
        gameArea.innerHTML = `
          <p><strong>Shopping Spree:</strong> Choose your items!</p>
          <div id="productsList"></div>
          <button onclick="completeShopping()">Complete Shopping</button>
        `;
    
        const productsList = document.getElementById('productsList');
        products.forEach(product => {
          const productButton = document.createElement('button');
          productButton.innerText = `${product.name} - $${product.price}`;
          productButton.onclick = () => addToCart(product);
          productsList.appendChild(productButton);
        });
    
        // Add product to cart
        function addToCart(product) {
          cart.push(product);
          totalPrice += product.price;
          alert(`${product.name} added to cart!`);
        }
    
        // Complete shopping and show total price
        window.completeShopping = function() {
          alert(`Shopping Complete! Total Price: $${totalPrice}`);
        };
      }
      else if (gameName === "Dress Up") {
        const dressOptions = ["👗 Casual", "👗 Party", "👗 Traditional", "👗 Fancy"];
        const shuffledDress = dressOptions.sort(() => 0.5 - Math.random()).slice(0, 3);
      
        gameArea.innerHTML = `
          <p><strong>Dress Up:</strong> Click a card to choose your outfit!</p>
          <div class="card-grid">
            ${shuffledDress.map(dress => `<div class="card" onclick="chooseDress('${dress}')">${dress}</div>`).join("")}
          </div>
        `;
      
        window.chooseDress = function(dress) {
          alert(`You chose: ${dress}! Your avatar looks stunning! ✨`);
          score=score+10;
        };
      }
      else if (gameName === "Joke Teller") {
        const jokes = [
          "🤣 Biwi: Aghr mein kho ghi to? Shukhar: Akhbar mein ishtehaar de dun ga.Biwi: Khush ho kr ,kaya Likho gay? Shukar:Jis ko mili wapis na karay",
          "😂 wo mur mur k dekh rahay tha , hum mur mur k dekh rahay thay unhain , wo humay hum unhin , hum unhain wo humay Kun k imtihaan mein na unhain kuch ata tha aur humay",
          "😄 Arz kiya ha Dhoop mein pak rahay thay chawal , Gou farmay Dhoop mein pak rahay thay chawal , Kuch b likh do bharay gour se suntay hain pagal, Kbahi Dhoop mein b Pakay hain chawal .",
          "😁 Zindaghi mein kanhi haar maat manu, Itna agay barho k Samnay wala Ruk kr kahay ,JA PEHLAY RU DAFA HO JA"
        ];
        const shuffledJokes = jokes.sort(() => 0.5 - Math.random()).slice(0, 3);
      
        gameArea.innerHTML = `
          <p><strong>Joke Teller:</strong> Click a card to hear a joke!</p>
          <div class="card-grid">
            ${shuffledJokes.map((_, i) => `<div class="card" onclick="revealJoke(${i})">😂 Joke ${i + 1}</div>`).join("")}
          </div>
        `;
      
        window.revealJoke = function(index) {
          alert(shuffledJokes[index]);
        };
      }
      else if (gameName === "Mehndi Design") {
        const designs = ["🌸 Floral", "🦚 Peacock", "🔆 Mandala", "🌀 Spiral"];
        const shuffled = designs.sort(() => 0.5 - Math.random()).slice(0, 3);
      
        gameArea.innerHTML = `
          <p><strong>Mehndi Design:</strong> Pick your favorite pattern!</p>
          <div class="card-grid">
            ${shuffled.map(design => `<div class="card" onclick="selectMehndi('${design}')">${design}</div>`).join("")}
          </div>
        `;
      
        window.selectMehndi = function(design) {
          alert(`You applied: ${design}! Beautiful hands! 💖`);
        };
      }
       else {
      gameArea.innerHTML = `<p>Mini-game coming soon!</p>`;
    }
  }
  
  function goBackHome() {
    document.getElementById('characterScreen').classList.add('hidden');
    document.getElementById('homeScreen').classList.remove('hidden');
  }
  
  function goBackCharacter() {
    document.getElementById('gamesScreen').classList.add('hidden');
    document.getElementById('characterScreen').classList.remove('hidden');
  }
  
  function goBackGames() {
    document.getElementById('playGameScreen').classList.add('hidden');
    document.getElementById('gamesScreen').classList.remove('hidden');
  }
  
  window.onload = function () {
    const music = document.getElementById('bgMusic');
    music.volume = 0.3;
  };
  